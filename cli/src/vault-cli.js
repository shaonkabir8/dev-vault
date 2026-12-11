import process from 'node:process';
import { VaultError } from './crypto.js';
import { vaultPaths, initVault, setEntry, getEntry, listEntries, removeEntry, MAX_VALUE } from './vault.js';

function promptHidden(label) {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    process.stderr.write(label);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    let buf = [];
    const done = (err) => {
      stdin.removeListener('data', onData);
      stdin.setRawMode(false);
      stdin.pause();
      process.stderr.write('\n');
      err ? reject(err) : resolve(buf.join(''));
    };
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === '\r' || ch === '\n') return done();
        if (ch === '\u0003') return done(new VaultError('USAGE', 'cancelled'));
        if (ch === '\u007f' || ch === '\b') buf.pop();
        else buf.push(ch);
      }
    };
    stdin.on('data', onData);
  });
}

async function getPassphrase(confirm) {
  const env = process.env.DEV_VAULT_PASSPHRASE;
  if (env) return env;
  if (!process.stdin.isTTY) {
    throw new VaultError('USAGE', 'no passphrase: set DEV_VAULT_PASSPHRASE or run in an interactive terminal');
  }
  const p = await promptHidden('Passphrase: ');
  if (confirm && (await promptHidden('Confirm passphrase: ')) !== p) throw new VaultError('USAGE', 'passphrases do not match');
  return p;
}

async function readStdin() {
  const chunks = [];
  let n = 0;
  for await (const c of process.stdin) {
    n += c.length;
    if (n > MAX_VALUE + 2) throw new VaultError('USAGE', 'value too large (max 1 MiB)');
    chunks.push(c);
  }
  return Buffer.concat(chunks).toString('utf8').replace(/\r?\n$/, '');
}

export const VAULT_HELP = `dev-vault vault - encrypted local store for secrets and snippets

  dev-vault vault init
  dev-vault vault set <name> [--type secret|snippet]   value from hidden prompt (secret) or stdin
  dev-vault vault get <name>                           prints the value to stdout
  dev-vault vault list [--json]                        names and types only, never values
  dev-vault vault rm <name>

Vault file: $DEV_VAULT_HOME/vault.json, else ~/.dev-vault/vault.json
Passphrase: hidden prompt, or $DEV_VAULT_PASSPHRASE (required when the value is piped).
`;

export async function runVault(args, opts) {
  const [sub, ...rest] = args;
  const paths = vaultPaths();
  const name = rest[0];
  const need = (n) => { if (rest.length !== n) throw new VaultError('USAGE', `"${sub}" takes ${n} argument(s)`); };
  switch (sub) {
    case 'init':
      need(0);
      await initVault(paths, await getPassphrase(true));
      console.error(`vault created: ${paths.file}`);
      return 0;
    case 'set': {
      need(1);
      const type = opts.type || 'secret';
      let value;
      const pass = await getPassphrase(false);
      if (process.stdin.isTTY) {
        if (type !== 'secret') throw new VaultError('USAGE', 'pipe snippet content via stdin');
        value = await promptHidden('Value: ');
      } else {
        value = await readStdin();
      }
      const updated = await setEntry(paths, pass, name, type, value);
      console.error(`${updated ? 'updated' : 'stored'}: ${name} (${type})`);
      return 0;
    }
    case 'get': {
      need(1);
      const e = await getEntry(paths, await getPassphrase(false), name);
      if (!e) { console.error(`not found: ${name}`); return 1; }
      process.stdout.write(e.value + (process.stdout.isTTY ? '\n' : ''));
      return 0;
    }
    case 'list': {
      need(0);
      const items = await listEntries(paths, await getPassphrase(false));
      if (opts.json) console.log(JSON.stringify(items, null, 2));
      else items.forEach((i) => console.log(`${i.name}  ${i.type}  ${i.updated || ''}`));
      return 0;
    }
    case 'rm': {
      need(1);
      const ok = await removeEntry(paths, await getPassphrase(false), name);
      if (!ok) { console.error(`not found: ${name}`); return 1; }
      console.error(`removed: ${name}`);
      return 0;
    }
    default:
      process.stdout.write(VAULT_HELP);
      return sub ? 2 : 0;
  }
}
