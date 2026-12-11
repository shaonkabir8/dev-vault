import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BIN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'dev-vault.js');
let root, outside;
const run = (...a) => spawnSync(process.execPath, [BIN, ...a, '--root', root], { encoding: 'utf8' });

before(() => {
  root = mkdtempSync(path.join(tmpdir(), 'dv-root-'));
  outside = mkdtempSync(path.join(tmpdir(), 'dv-out-'));
  mkdirSync(path.join(root, 'docs', 'git'), { recursive: true });
  mkdirSync(path.join(root, 'node_modules', 'x'), { recursive: true });
  writeFileSync(path.join(root, 'docs', 'git', 'rebase.md'), '# Git Rebase\n\nInteractive rebase tips.\n## Squash\nUse fixup.\n');
  writeFileSync(path.join(root, 'docs', 'docker.md'), '# Docker\n\nPrune: docker system prune\n\x1b[31mevil\x1b[0m\n');
  writeFileSync(path.join(root, 'node_modules', 'x', 'skip.md'), '# Skip rebase\n');
  writeFileSync(path.join(outside, 'secret.md'), '# SECRET\n');
  symlinkSync(path.join(outside, 'secret.md'), path.join(root, 'docs', 'link.md'));
});
after(() => { rmSync(root, { recursive: true, force: true }); rmSync(outside, { recursive: true, force: true }); });

test('list shows md files, skips node_modules and symlinks', () => {
  const r = run('list');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /docs\/git\/rebase\.md {2}- {2}Git Rebase/);
  assert.doesNotMatch(r.stdout, /skip\.md|link\.md/);
});
test('search ranks and shows line numbers', () => {
  const r = run('search', 'rebase');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /rebase\.md/);
  assert.match(r.stdout, /\n {2}1: # Git Rebase/);
});
test('search AND semantics + json', () => {
  const r = run('search', 'git', 'squash', '--json');
  assert.equal(JSON.parse(r.stdout).length, 1);
});
test('search no match exits 1', () => assert.equal(run('search', 'zzzzqq').status, 1));
test('show prints file', () => assert.match(run('show', 'docs/docker.md').stdout, /docker system prune/));
test('show strips terminal escapes', () => assert.ok(!run('show', 'docs/docker.md').stdout.includes('\x1b')));
test('show rejects traversal', () => {
  const r = run('show', '../../etc/passwd.md');
  assert.equal(r.status, 2);
});
test('show rejects symlink escaping root', () => {
  const r = run('show', 'docs/link.md');
  assert.equal(r.status, 2);
  assert.match(r.stderr, /outside/);
  assert.ok(!r.stdout.includes('SECRET'));
});
test('show rejects non-md', () => assert.equal(run('show', 'package.json').status, 2));
test('missing root errors cleanly', () => {
  const r = spawnSync(process.execPath, [BIN, 'list', '--root', '/no/such/dir'], { encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /not found/);
});
test('bad option / bad limit / no command', () => {
  assert.equal(run('list', '--nope').status, 2);
  assert.equal(run('search', 'a', '--limit', '0').status, 2);
  assert.equal(spawnSync(process.execPath, [BIN], { encoding: 'utf8' }).status, 2);
});
test('--version', () => assert.match(spawnSync(process.execPath, [BIN, '--version'], { encoding: 'utf8' }).stdout, /^0\.2\.0/));

test('installed layout: defaults to bundled snippets, --root overrides', async () => {
  const { cpSync } = await import('node:fs');
  const pkg = mkdtempSync(path.join(tmpdir(), 'dv-pkg-'));
  const here = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  cpSync(path.join(here, 'bin'), path.join(pkg, 'bin'), { recursive: true });
  cpSync(path.join(here, 'src'), path.join(pkg, 'src'), { recursive: true });
  cpSync(path.join(here, 'package.json'), path.join(pkg, 'package.json'));
  mkdirSync(path.join(pkg, 'snippets', 'git'), { recursive: true });
  writeFileSync(path.join(pkg, 'snippets', 'git', 'x.md'), '# Bundled marker\nbundledtoken here\n');
  const elsewhere = mkdtempSync(path.join(tmpdir(), 'dv-cwd-'));
  const bin = path.join(pkg, 'bin', 'dev-vault.js');
  const env = { ...process.env, DEV_VAULT_ROOT: '' };
  const a = spawnSync(process.execPath, [bin, 'search', 'bundledtoken'], { encoding: 'utf8', cwd: elsewhere, env });
  assert.equal(a.status, 0, a.stderr);
  assert.match(a.stdout, /git\/x\.md/);
  const b = spawnSync(process.execPath, [bin, 'search', 'bundledtoken', '--root', elsewhere], { encoding: 'utf8', cwd: elsewhere, env });
  assert.equal(b.status, 1);
  rmSync(pkg, { recursive: true, force: true }); rmSync(elsewhere, { recursive: true, force: true });
});
