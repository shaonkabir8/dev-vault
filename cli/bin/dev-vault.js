#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import process from 'node:process';
import { scan, search, show, sanitize } from '../src/index.js';
import { runVault } from '../src/vault-cli.js';

const HELP = `dev-vault - search and browse a dev-vault library checkout

Usage:
  dev-vault list [--root <dir>] [--json]
  dev-vault search <query...> [--root <dir>] [--limit <n>] [--json]
  dev-vault show <path.md> [--root <dir>]
  dev-vault vault <init|set|get|list|rm>   encrypted secrets and snippets (see: dev-vault vault)
  dev-vault --help | --version

Root: --root, else $DEV_VAULT_ROOT, else the snippets bundled with the package, else the current directory.
Exit codes: 0 ok, 1 no match, 2 usage or runtime error.
`;

function parse(argv) {
  const bundled = new URL('../snippets', import.meta.url);
  const opts = { root: process.env.DEV_VAULT_ROOT || (existsSync(bundled) ? bundled.pathname : process.cwd()), limit: 10, json: false };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--root') opts.root = argv[++i];
    else if (a === '--limit') opts.limit = Number(argv[++i]);
    else if (a === '--json') opts.json = true;
    else if (a === '--type') opts.type = argv[++i];
    else if (a === '-h' || a === '--help') opts.help = true;
    else if (a === '-v' || a === '--version') opts.version = true;
    else if (a.startsWith('--')) throw new Error(`unknown option: ${sanitize(a)}`);
    else rest.push(a);
  }
  if (!opts.root) throw new Error('--root needs a value');
  if (!Number.isInteger(opts.limit) || opts.limit < 1) throw new Error('--limit must be a positive integer');
  return { opts, rest };
}

async function main() {
  const { opts, rest } = parse(process.argv.slice(2));
  if (opts.version) {
    const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
    console.log(pkg.version);
    return 0;
  }
  const [cmd, ...args] = rest;
  if (opts.help || !cmd) {
    process.stdout.write(HELP);
    return cmd || opts.help ? 0 : 2;
  }
  if (cmd === 'vault') return runVault(args, opts);
  if (cmd === 'list') {
    const docs = await scan(opts.root);
    if (opts.json) console.log(JSON.stringify(docs.map(({ rel, title }) => ({ path: rel, title })), null, 2));
    else docs.forEach((d) => console.log(`${d.rel}  -  ${d.title}`));
    return 0;
  }
  if (cmd === 'search') {
    if (args.length === 0) throw new Error('search needs a query');
    const results = search(await scan(opts.root), args.join(' '), opts.limit);
    if (opts.json) console.log(JSON.stringify(results, null, 2));
    else {
      for (const r of results) {
        console.log(`${r.path}  -  ${r.title}`);
        r.matches.forEach((m) => console.log(`  ${m.line}: ${m.text}`));
      }
    }
    return results.length ? 0 : 1;
  }
  if (cmd === 'show') {
    if (args.length !== 1) throw new Error('show needs exactly one path');
    process.stdout.write(await show(opts.root, args[0]));
    return 0;
  }
  throw new Error(`unknown command: ${sanitize(cmd)}`);
}

main().then(
  (code) => { process.exitCode = code; },
  (err) => {
    const msg = err.code === 'ENOENT' && err.path ? `not found (${err.path})` : err.message;
    console.error(`dev-vault: ${sanitize(msg)}`);
    process.exitCode = 2;
  },
);
