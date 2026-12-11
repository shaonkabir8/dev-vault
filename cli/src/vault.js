import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { VaultError, MIN_PASSPHRASE, newState, seal, open } from './crypto.js';

export const NAME_RE = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,127}$/;
export const TYPES = ['secret', 'snippet'];
export const MAX_VALUE = 1024 * 1024;
const MAX_FILE = 16 * 1024 * 1024;

export function vaultPaths(env = process.env) {
  const dir = env.DEV_VAULT_HOME || path.join(os.homedir(), '.dev-vault');
  return { dir, file: path.join(dir, 'vault.json') };
}

export function checkName(name) {
  if (typeof name !== 'string' || !NAME_RE.test(name)) {
    throw new VaultError('USAGE', 'invalid name: use letters, digits, . _ / - (max 128, must start with a letter or digit)');
  }
}

async function exists(p) {
  try { await fs.lstat(p); return true; } catch { return false; }
}

async function assertSafeFile(file) {
  const st = await fs.lstat(file);
  if (st.isSymbolicLink() || !st.isFile()) throw new VaultError('PERMS', 'vault path is not a regular file');
  if (process.platform !== 'win32' && (st.mode & 0o077)) {
    throw new VaultError('PERMS', `vault file permissions too open (${(st.mode & 0o777).toString(8)}); run: chmod 600 "${file}"`);
  }
  if (st.size > MAX_FILE) throw new VaultError('BAD_FORMAT', 'vault file too large');
}

async function writeAtomic(paths, json) {
  await fs.mkdir(paths.dir, { recursive: true, mode: 0o700 });
  const tmp = path.join(paths.dir, `.vault.${process.pid}.${randomBytes(6).toString('hex')}.tmp`);
  let fh;
  try {
    fh = await fs.open(tmp, 'wx', 0o600);
    await fh.writeFile(json, 'utf8');
    await fh.sync();
    await fh.close();
    fh = undefined;
    if (await exists(paths.file)) {
      await fs.copyFile(paths.file, `${paths.file}.bak`);
      await fs.chmod(`${paths.file}.bak`, 0o600);
    }
    await fs.rename(tmp, paths.file);
  } catch (err) {
    if (fh) await fh.close().catch(() => {});
    await fs.rm(tmp, { force: true });
    throw err;
  }
}

async function persist(paths, vault) {
  const data = { entries: Object.fromEntries(vault.entries) };
  await writeAtomic(paths, JSON.stringify(seal(vault.state, data)) + '\n');
}

export async function initVault(paths, passphrase) {
  if (typeof passphrase !== 'string' || [...passphrase].length < MIN_PASSPHRASE) {
    throw new VaultError('USAGE', `passphrase must be at least ${MIN_PASSPHRASE} characters`);
  }
  if (await exists(paths.file)) throw new VaultError('EXISTS', `vault already exists: ${paths.file}`);
  const vault = { state: newState(passphrase), entries: new Map() };
  await persist(paths, vault);
  vault.state.key.fill(0);
}

export async function loadVault(paths, passphrase) {
  if (!(await exists(paths.file))) throw new VaultError('NO_VAULT', 'no vault found: run "dev-vault vault init"');
  await assertSafeFile(paths.file);
  let raw;
  try { raw = JSON.parse(await fs.readFile(paths.file, 'utf8')); }
  catch { throw new VaultError('BAD_FORMAT', 'vault file is not valid JSON'); }
  const { data, state } = open(raw, passphrase);
  const src = data && typeof data.entries === 'object' && data.entries !== null ? data.entries : null;
  if (!src) { state.key.fill(0); throw new VaultError('BAD_FORMAT', 'vault contents malformed'); }
  const entries = new Map();
  for (const [name, e] of Object.entries(src)) {
    if (!NAME_RE.test(name) || !e || !TYPES.includes(e.type) || typeof e.value !== 'string') {
      state.key.fill(0);
      throw new VaultError('BAD_FORMAT', 'vault contents malformed');
    }
    entries.set(name, { type: e.type, value: e.value, created: e.created, updated: e.updated });
  }
  return { state, entries };
}

export async function setEntry(paths, passphrase, name, type, value) {
  checkName(name);
  if (!TYPES.includes(type)) throw new VaultError('USAGE', `type must be one of: ${TYPES.join(', ')}`);
  if (typeof value !== 'string' || value.length === 0) throw new VaultError('USAGE', 'empty value');
  if (Buffer.byteLength(value) > MAX_VALUE) throw new VaultError('USAGE', 'value too large (max 1 MiB)');
  const v = await loadVault(paths, passphrase);
  try {
    const now = new Date().toISOString();
    const prev = v.entries.get(name);
    v.entries.set(name, { type, value, created: prev ? prev.created : now, updated: now });
    await persist(paths, v);
    return Boolean(prev);
  } finally { v.state.key.fill(0); }
}

export async function getEntry(paths, passphrase, name) {
  checkName(name);
  const v = await loadVault(paths, passphrase);
  v.state.key.fill(0);
  return v.entries.get(name) || null;
}

export async function listEntries(paths, passphrase) {
  const v = await loadVault(paths, passphrase);
  v.state.key.fill(0);
  return [...v.entries].map(([name, e]) => ({ name, type: e.type, updated: e.updated })).sort((a, b) => a.name.localeCompare(b.name));
}

export async function removeEntry(paths, passphrase, name) {
  checkName(name);
  const v = await loadVault(paths, passphrase);
  try {
    if (!v.entries.delete(name)) return false;
    await persist(paths, v);
    return true;
  } finally { v.state.key.fill(0); }
}
