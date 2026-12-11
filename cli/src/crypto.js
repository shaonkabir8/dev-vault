import { scryptSync, randomBytes, createCipheriv, createDecipheriv } from 'node:crypto';

export const FORMAT_VERSION = 1;
export const DEFAULT_KDF = Object.freeze({ N: 131072, r: 8, p: 1 });
export const MIN_PASSPHRASE = 12;
const LIMITS = { Nmin: 16384, Nmax: 262144, rMin: 8, rMax: 16, pMin: 1, pMax: 4 };
const MAXMEM = 1024 ** 3;

export class VaultError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

const b64 = (buf) => buf.toString('base64');
function unb64(s, len, what) {
  if (typeof s !== 'string') throw new VaultError('BAD_FORMAT', `invalid ${what}`);
  const buf = Buffer.from(s, 'base64');
  if (buf.toString('base64') !== s || (len !== undefined && buf.length !== len)) {
    throw new VaultError('BAD_FORMAT', `invalid ${what}`);
  }
  return buf;
}

export function normalizePassphrase(p) {
  if (typeof p !== 'string' || p.length === 0) throw new VaultError('USAGE', 'empty passphrase');
  return p.normalize('NFKC');
}

function checkKdf(k) {
  const ok =
    k && k.name === 'scrypt' &&
    Number.isInteger(k.N) && Number.isInteger(k.r) && Number.isInteger(k.p) &&
    k.N >= LIMITS.Nmin && k.N <= LIMITS.Nmax && (k.N & (k.N - 1)) === 0 &&
    k.r >= LIMITS.rMin && k.r <= LIMITS.rMax && k.p >= LIMITS.pMin && k.p <= LIMITS.pMax;
  if (!ok) throw new VaultError('BAD_FORMAT', 'unsupported or unsafe key-derivation parameters');
}

export function deriveKey(passphrase, { N, r, p }, salt) {
  return scryptSync(normalizePassphrase(passphrase), salt, 32, { N, r, p, maxmem: MAXMEM });
}

// Additional authenticated data binds every header field to the ciphertext.
function aad(f) {
  const k = f.kdf;
  return Buffer.from(`dev-vault|v${f.v}|${k.name}|${k.N}|${k.r}|${k.p}|${k.salt}|${f.cipher}|${f.iv}`);
}

export function newState(passphrase) {
  const kdf = { name: 'scrypt', ...DEFAULT_KDF };
  const salt = randomBytes(32);
  return { key: deriveKey(passphrase, kdf, salt), kdf, salt: b64(salt) };
}

// Fresh random 96-bit IV on every seal.
export function seal(state, data) {
  const iv = randomBytes(12);
  const f = {
    v: FORMAT_VERSION,
    kdf: { name: 'scrypt', N: state.kdf.N, r: state.kdf.r, p: state.kdf.p, salt: state.salt },
    cipher: 'aes-256-gcm',
    iv: b64(iv),
  };
  const c = createCipheriv('aes-256-gcm', state.key, iv, { authTagLength: 16 });
  c.setAAD(aad(f));
  const ct = Buffer.concat([c.update(JSON.stringify(data), 'utf8'), c.final()]);
  f.tag = b64(c.getAuthTag());
  f.ct = b64(ct);
  return f;
}

export function open(f, passphrase) {
  if (!f || f.v !== FORMAT_VERSION || f.cipher !== 'aes-256-gcm') {
    throw new VaultError('BAD_FORMAT', 'unsupported vault format');
  }
  checkKdf(f.kdf);
  const salt = unb64(f.kdf.salt, 32, 'salt');
  const iv = unb64(f.iv, 12, 'iv');
  const tag = unb64(f.tag, 16, 'tag');
  const ct = unb64(f.ct, undefined, 'ciphertext');
  const key = deriveKey(passphrase, f.kdf, salt);
  try {
    const d = createDecipheriv('aes-256-gcm', key, iv, { authTagLength: 16 });
    d.setAAD(aad(f));
    d.setAuthTag(tag);
    const pt = Buffer.concat([d.update(ct), d.final()]).toString('utf8');
    return { data: JSON.parse(pt), state: { key, kdf: { ...f.kdf, salt: undefined }, salt: f.kdf.salt } };
  } catch {
    key.fill(0);
    throw new VaultError('AUTH', 'decryption failed: wrong passphrase or corrupted vault');
  }
}
