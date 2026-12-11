import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collect } from '../scripts/collect.js';

const REAL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'snippets');
const SECRETS = [/AKIA[0-9A-Z]{16}/, /gh[pousr]_[A-Za-z0-9]{36,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /xox[baprs]-[A-Za-z0-9-]{10,}/, /\bsk-[A-Za-z0-9]{20,}/];
const VERIF = /^(executed|syntax-checked|type-checked|unverified)\b/;
const ORIGINAL_KEYS = ['title', 'language', 'license', 'source', 'verification', 'tags', 'sha256', 'created'];
const THIRD_PARTY_KEYS = ['title', 'language', 'license', 'copyright', 'source', 'source_repo', 'source_commit', 'sha256', 'retrieved'];

function files(root) {
  const out = [];
  for (const cat of readdirSync(root, { withFileTypes: true })) {
    if (!cat.isDirectory()) continue;
    for (const f of readdirSync(path.join(root, cat.name))) if (f.endsWith('.md')) out.push(`${cat.name}/${f}`);
  }
  return out.sort();
}
function parse(root, rel) {
  const text = readFileSync(path.join(root, rel), 'utf8');
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  assert.ok(m, `${rel}: front matter`);
  const fm = {};
  for (const l of m[1].split('\n')) {
    const i = l.indexOf(': ');
    fm[l.slice(0, i)] = l.slice(i + 2);
  }
  const code = /\n(`{3,})[^\n]*\n([\s\S]*?)\n\1\n/.exec(m[2]);
  assert.ok(code, `${rel}: one fenced code block`);
  return { text, fm, code: code[2] };
}

// Original snippets and collector-made third-party snippets are both valid, with different required fields.
export function validateRoot(root, minCount = 1) {
  const idx = JSON.parse(readFileSync(path.join(root, 'index.json'), 'utf8'));
  const list = files(root);
  assert.ok(list.length >= minCount, `only ${list.length} snippets`);
  assert.deepEqual(idx.snippets.map((s) => s.path).sort(), list);
  assert.equal(new Set(idx.snippets.map((s) => s.id)).size, idx.snippets.length);
  const byPath = new Map(idx.snippets.map((s) => [s.path, s]));
  const titles = new Set();
  const thirdParty = new Set();
  for (const rel of list) {
    const { text, fm, code } = parse(root, rel);
    const [cat] = rel.split('/');
    assert.equal(fm.category, cat, rel);
    const original = fm.source === 'original';
    for (const k of original ? ORIGINAL_KEYS : THIRD_PARTY_KEYS) assert.ok(fm[k], `${rel}: missing ${k}`);
    assert.equal(createHash('sha256').update(code).digest('hex'), fm.sha256, `${rel}: sha256`);
    assert.equal(byPath.get(rel).sha256, fm.sha256, `${rel}: index sha`);
    if (original) {
      assert.equal(fm.license, 'repository', rel);
      assert.match(JSON.parse(fm.verification), VERIF, rel);
    } else {
      assert.equal(fm.license, 'MIT', rel);
      assert.match(fm.source_commit, /^[0-9a-f]{40}$/, rel);
      assert.match(fm.copyright, /copyright/i, rel);
      thirdParty.add(JSON.parse(fm.source_repo));
    }
    assert.ok(code.trim().length > 0 && code.split('\n').length <= 80, `${rel}: size`);
    assert.ok(!/[\u0000-\u0008\u000B-\u001F\u007F]/.test(text.replace(/\n/g, '')), `${rel}: control chars`);
    for (const re of SECRETS) assert.ok(!re.test(text), `${rel}: secret pattern ${re}`);
    const key = `${cat}|${JSON.parse(fm.title)}|${fm.sha256}`;
    assert.ok(!titles.has(key), `${rel}: duplicate`);
    titles.add(key);
  }
  if (thirdParty.size) {
    const lic = readFileSync(path.join(root, 'THIRD_PARTY_LICENSES.md'), 'utf8');
    for (const repo of thirdParty) assert.ok(lic.includes(`## ${repo}`), `THIRD_PARTY_LICENSES.md missing ${repo}`);
  }
}

test('bundled snippets: at least 100, index matches files, all valid', { skip: existsSync(path.join(REAL, 'index.json')) ? false : 'snippets/ not present' }, () => {
  validateRoot(REAL, 100);
});

test('validator accepts collector output (third-party MIT snippets)', async () => {
  const MIT = 'MIT License\n\nCopyright (c) 2020 Jane Doe\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software.\n';
  const SHA = 'b'.repeat(40);
  const md = '# Tip\n\n```bash\necho hello from third party\n```\n\n# Ticks\n\n````md\nuse ```js\nlet a = 1;\n``` here\n````\n';
  const routes = {
    '/repos/a/b/license': { license: { spdx_id: 'MIT' }, encoding: 'base64', content: Buffer.from(MIT).toString('base64') },
    '/repos/a/b/commits/HEAD': { sha: SHA },
    [`/repos/a/b/contents/README.md?ref=${SHA}`]: md,
  };
  const fetchImpl = async (url) => {
    const v = routes[url.replace('https://api.github.com', '')];
    return v === undefined ? { ok: false, status: 404 } : { ok: true, status: 200, json: async () => v, text: async () => String(v) };
  };
  const out = mkdtempSync(path.join(tmpdir(), 'dv-val-'));
  const r = await collect({ sources: [{ category: 'shell', repo: 'a/b', path: 'README.md' }], out, fetchImpl });
  assert.equal(r.written.length, 2);
  validateRoot(out);
  rmSync(out, { recursive: true, force: true });
});

test('validator rejects a tampered snippet', async () => {
  const { writeFileSync } = await import('node:fs');
  const MIT = 'MIT License\n\nCopyright (c) 2020 Jane Doe\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software.\n';
  const SHA = 'c'.repeat(40);
  const routes = {
    '/repos/a/b/license': { license: { spdx_id: 'MIT' }, encoding: 'base64', content: Buffer.from(MIT).toString('base64') },
    '/repos/a/b/commits/HEAD': { sha: SHA },
    [`/repos/a/b/contents/README.md?ref=${SHA}`]: '# T\n\n```bash\necho original content here\n```\n',
  };
  const fetchImpl = async (url) => {
    const v = routes[url.replace('https://api.github.com', '')];
    return v === undefined ? { ok: false, status: 404 } : { ok: true, status: 200, json: async () => v, text: async () => String(v) };
  };
  const out = mkdtempSync(path.join(tmpdir(), 'dv-val2-'));
  const r = await collect({ sources: [{ category: 'shell', repo: 'a/b', path: 'README.md' }], out, fetchImpl });
  const f = path.join(out, r.written[0]);
  writeFileSync(f, readFileSync(f, 'utf8').replace('original content', 'tampered content'));
  assert.throws(() => validateRoot(out), /sha256/);
  rmSync(out, { recursive: true, force: true });
});
