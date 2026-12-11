import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, statSync, chmodSync, existsSync, symlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newState, seal, open, VaultError } from '../src/crypto.js';

const BIN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'dev-vault.js');
const PASS = 'correct horse battery';
const SECRET = 'sk-test-DUMMY-PLACEHOLDER-DO-NOT-USE';
let home;
const vault = (args, { input = '', pass = PASS, h = home } = {}) =>
  spawnSync(process.execPath, [BIN, 'vault', ...args], {
    encoding: 'utf8', input,
    env: { ...process.env, DEV_VAULT_HOME: h, ...(pass === null ? { DEV_VAULT_PASSPHRASE: '' } : { DEV_VAULT_PASSPHRASE: pass }) },
  });
const file = () => path.join(home, 'vault.json');
const fresh = () => { home = mkdtempSync(path.join(tmpdir(), 'dv-home-')); };
before(fresh);
after(() => rmSync(home, { recursive: true, force: true }));

test('init creates 0600 file with no plaintext', () => {
  const r = vault(['init']);
  assert.equal(r.status, 0, r.stderr);
  if (process.platform !== 'win32') assert.equal(statSync(file()).mode & 0o777, 0o600);
  const j = JSON.parse(readFileSync(file(), 'utf8'));
  assert.equal(j.cipher, 'aes-256-gcm');
  assert.equal(j.kdf.name, 'scrypt');
  assert.ok(!readFileSync(file(), 'utf8').includes(PASS));
});
test('init twice refuses', () => assert.equal(vault(['init']).status, 2));
test('init rejects short passphrase', () => {
  const h = mkdtempSync(path.join(tmpdir(), 'dv-short-'));
  const r = vault(['init'], { pass: 'short', h });
  assert.equal(r.status, 2);
  assert.ok(!existsSync(path.join(h, 'vault.json')));
  rmSync(h, { recursive: true, force: true });
});
test('secret round trip; file has no plaintext value or name', () => {
  assert.equal(vault(['set', 'github/token'], { input: SECRET + '\n' }).status, 0);
  const g = vault(['get', 'github/token']);
  assert.equal(g.stdout, SECRET);
  const raw = readFileSync(file(), 'utf8');
  assert.ok(!raw.includes('TOPSECRET') && !raw.includes('github'));
});
test('multiline snippet round trip', () => {
  const snip = 'git log --oneline \\\n  | head -5\n\tindented';
  assert.equal(vault(['set', 'cmds/log', '--type', 'snippet'], { input: snip + '\n' }).status, 0);
  assert.equal(vault(['get', 'cmds/log']).stdout, snip);
});
test('list never prints values', () => {
  const r = vault(['list']);
  assert.match(r.stdout, /github\/token {2}secret/);
  assert.match(r.stdout, /cmds\/log {2}snippet/);
  assert.ok(!r.stdout.includes('TOPSECRET') && !r.stdout.includes('head -5'));
  assert.equal(JSON.parse(vault(['list', '--json']).stdout).length, 2);
});
test('wrong passphrase fails without leaking', () => {
  const r = vault(['get', 'github/token'], { pass: 'wrong passphrase!!' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /decryption failed/);
  assert.ok(!r.stdout.includes('TOPSECRET') && !r.stderr.includes('TOPSECRET'));
});
test('missing passphrase on non-TTY fails', () => {
  const r = vault(['get', 'github/token'], { pass: null });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no passphrase/);
});
test('tampered ciphertext, tag and header are rejected', () => {
  const orig = readFileSync(file(), 'utf8');
  const j = JSON.parse(orig);
  const flip = (b64) => { const b = Buffer.from(b64, 'base64'); b[0] ^= 1; return b.toString('base64'); };
  for (const mutate of [(x) => (x.ct = flip(x.ct)), (x) => (x.tag = flip(x.tag)), (x) => (x.iv = flip(x.iv)), (x) => (x.kdf.N = 65536)]) {
    const t = JSON.parse(orig); mutate(t);
    writeFileSync(file(), JSON.stringify(t), { mode: 0o600 });
    const r = vault(['get', 'github/token']);
    assert.equal(r.status, 2);
    assert.ok(!r.stdout.includes('TOPSECRET'));
  }
  writeFileSync(file(), orig, { mode: 0o600 });
  assert.equal(vault(['get', 'github/token']).stdout, SECRET);
  assert.ok(j.v === 1);
});
test('unsafe kdf params rejected', () => {
  const orig = readFileSync(file(), 'utf8');
  const t = JSON.parse(orig); t.kdf.N = 2 ** 30;
  writeFileSync(file(), JSON.stringify(t), { mode: 0o600 });
  const r = vault(['get', 'github/token']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /unsafe/);
  writeFileSync(file(), orig, { mode: 0o600 });
});
test('fresh IV and ciphertext on every write; backup kept', () => {
  const a = JSON.parse(readFileSync(file(), 'utf8'));
  vault(['set', 'extra'], { input: 'v1\n' });
  const b = JSON.parse(readFileSync(file(), 'utf8'));
  assert.notEqual(a.iv, b.iv);
  assert.notEqual(a.ct, b.ct);
  assert.ok(existsSync(file() + '.bak'));
  if (process.platform !== 'win32') assert.equal(statSync(file() + '.bak').mode & 0o777, 0o600);
});
test('invalid names rejected', () => {
  for (const n of ['__proto__', '../x', '.hidden', '', 'a b', 'x'.repeat(129)]) {
    const r = vault(['set', n], { input: 'v\n' });
    assert.equal(r.status, 2, `name ${JSON.stringify(n)}`);
  }
});
test('empty value rejected', () => assert.equal(vault(['set', 'empty'], { input: '\n' }).status, 2));
test('rm removes; missing returns 1', () => {
  assert.equal(vault(['rm', 'extra']).status, 0);
  assert.equal(vault(['get', 'extra']).status, 1);
  assert.equal(vault(['rm', 'extra']).status, 1);
});
test('loose permissions refused', { skip: process.platform === 'win32' }, () => {
  chmodSync(file(), 0o644);
  const r = vault(['get', 'github/token']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /permissions too open/);
  assert.ok(!r.stdout.includes('TOPSECRET'));
  chmodSync(file(), 0o600);
});
test('symlinked vault file refused', { skip: process.platform === 'win32' }, () => {
  const h = mkdtempSync(path.join(tmpdir(), 'dv-link-'));
  symlinkSync(file(), path.join(h, 'vault.json'));
  const r = vault(['get', 'github/token'], { h });
  assert.equal(r.status, 2);
  rmSync(h, { recursive: true, force: true });
});
test('no vault gives guidance', () => {
  const h = mkdtempSync(path.join(tmpdir(), 'dv-none-'));
  const r = vault(['list'], { h });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /vault init/);
  rmSync(h, { recursive: true, force: true });
});
test('crypto: round trip, wrong passphrase, unicode normalization', () => {
  const st = newState('pässword-with-üñí-chars');
  const f = seal(st, { entries: {} });
  assert.deepEqual(open(f, 'pässword-with-üñí-chars').data, { entries: {} });
  assert.throws(() => open(f, 'other passphrase!'), (e) => e instanceof VaultError && e.code === 'AUTH');
});
