import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { collect, extractBlocks, validateSource } from '../scripts/collect.js';
import { scan, search } from '../src/index.js';

const SHA = 'a'.repeat(40);
const MIT = 'MIT License\n\nCopyright (c) 2020 Jane Doe\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software.\n';
const lic = (spdx = 'MIT', text = MIT) => ({ license: { spdx_id: spdx }, encoding: 'base64', content: Buffer.from(text).toString('base64') });

function mock(routes) {
  const calls = [];
  const f = async (url) => {
    const p = url.replace('https://api.github.com', '');
    calls.push(p);
    const hit = Object.entries(routes).find(([k]) => p === k);
    if (!hit) return { ok: false, status: 404 };
    const v = hit[1];
    return { ok: true, status: 200, json: async () => v, text: async () => String(v) };
  };
  f.calls = calls;
  return f;
}
const routes = (repo, md, l = lic()) => ({
  [`/repos/${repo}/license`]: l,
  [`/repos/${repo}/commits/HEAD`]: { sha: SHA },
  [`/repos/${repo}/contents/README.md?ref=${SHA}`]: md,
});
const tmp = () => mkdtempSync(path.join(tmpdir(), 'dv-col-'));
const src = (o = {}) => ({ category: 'shell', repo: 'a/b', path: 'README.md', ...o });
const MD = '# Intro\n\n## List files\n\n```bash\nls -la /tmp | sort -k5 -n\n```\n\n## Tiny\n\n```sh\nls\n```\n';

test('happy path: files, front matter, attribution, index, licenses', async () => {
  const out = tmp();
  const r = await collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', MD)), now: new Date('2026-12-11T00:00:00Z') });
  assert.equal(r.written.length, 1);
  const f = readFileSync(path.join(out, r.written[0]), 'utf8');
  assert.match(f, /^---\ntitle: "List files"\ncategory: shell\nlanguage: bash\nlicense: MIT\ncopyright: "Copyright \(c\) 2020 Jane Doe"/);
  assert.ok(f.includes(`https://github.com/a/b/blob/${SHA}/README.md`));
  assert.match(f, /retrieved: 2026-12-11/);
  const idx = JSON.parse(readFileSync(path.join(out, 'index.json'), 'utf8'));
  assert.equal(idx.snippets.length, 1);
  assert.ok(!('text' in idx.snippets[0]));
  assert.match(readFileSync(path.join(out, 'THIRD_PARTY_LICENSES.md'), 'utf8'), /Permission is hereby granted[\s\S]*## a\/b|## a\/b[\s\S]*Permission is hereby granted/);
  rmSync(out, { recursive: true });
});
test('non-MIT repo skipped, nothing written', async () => {
  const out = tmp();
  const r = await collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', MD, lic('GPL-3.0'))) });
  assert.equal(r.skipped.length, 1);
  assert.match(r.skipped[0].reason, /not MIT/);
  assert.equal(readdirSync(out).length, 0);
  rmSync(out, { recursive: true });
});
test('MIT without copyright line skipped', async () => {
  const out = tmp();
  const r = await collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', MD, lic('MIT', 'Permission is hereby granted, free of charge, to any person'))) });
  assert.match(r.skipped[0].reason, /copyright/);
  rmSync(out, { recursive: true });
});
test('secrets, control chars, oversize and duplicate blocks rejected', async () => {
  const aws = 'AKIA' + 'ABCDEFGHIJKLMNOP';
  const md = `# A\n\`\`\`bash\nexport KEY=${aws}\n\`\`\`\n# B\n\`\`\`bash\necho \u001b[31mred hello world\n\`\`\`\n# C\n\`\`\`bash\n${'echo long line here\n'.repeat(90)}\`\`\`\n# D\n\`\`\`bash\necho same same same same\n\`\`\`\n# E\n\`\`\`bash\necho same same same same\n\`\`\`\n`;
  const out = tmp();
  const r = await collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', md)) });
  assert.equal(r.written.length, 1);
  assert.ok(!readFileSync(path.join(out, r.written[0]), 'utf8').includes(aws));
  rmSync(out, { recursive: true });
});
test('code containing backticks gets a longer fence', async () => {
  const md = '# T\n\n````md\nuse ```js\nlet a = 1;\n``` here ok\n````\n';
  const out = tmp();
  const r = await collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', md)) });
  const f = readFileSync(path.join(out, r.written[0]), 'utf8');
  assert.match(f, /\n````md\n/);
  rmSync(out, { recursive: true });
});
test('titles are sanitized and front matter strings are JSON-quoted', async () => {
  const md = '# Evil "title"\u001b[2J\nstill: heading\n\n```bash\necho hello world, hello\n```\n';
  const out = tmp();
  const r = await collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', md)) });
  const f = readFileSync(path.join(out, r.written[0]), 'utf8');
  assert.ok(!f.includes('\u001b'));
  assert.match(f, /title: "Evil \\"title\\"/);
  rmSync(out, { recursive: true });
});
test('invalid sources rejected before any network call', async () => {
  const f = mock({});
  const out = tmp();
  const bad = [src({ path: '../x' }), src({ repo: 'nope' }), src({ category: 'Up/Case' }), src({ path: '/abs' }), src({ ref: '../x' })];
  const r = await collect({ sources: bad, out, fetchImpl: f });
  assert.equal(r.skipped.length, 5);
  assert.equal(f.calls.length, 0);
  assert.throws(() => validateSource({}));
  rmSync(out, { recursive: true });
});
test('network failure is reported as failed, not success', async () => {
  const out = tmp();
  const r = await collect({ sources: [src()], out, fetchImpl: async () => { throw Object.assign(new TypeError('fetch failed'), { cause: { code: 'ENOTFOUND' } }); } });
  assert.equal(r.failed.length, 1);
  assert.match(r.failed[0].reason, /ENOTFOUND/);
  assert.equal(readdirSync(out).length, 0);
  rmSync(out, { recursive: true });
});
test('dry run writes nothing; rerun is idempotent', async () => {
  const out = tmp();
  const f = () => mock(routes('a/b', MD));
  const d = await collect({ sources: [src()], out: path.join(out, 'x'), fetchImpl: f(), dryRun: true });
  assert.equal(d.snippets.length, 1);
  assert.ok(!existsSync(path.join(out, 'x')));
  await collect({ sources: [src()], out, fetchImpl: f() });
  await collect({ sources: [src()], out, fetchImpl: f() });
  const idx = JSON.parse(readFileSync(path.join(out, 'index.json'), 'utf8'));
  assert.equal(idx.snippets.length, 1);
  assert.equal(idx.sources.length, 1);
  rmSync(out, { recursive: true });
});
test('corrupt existing index is never overwritten', async () => {
  const out = tmp();
  await collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', MD)) });
  const { writeFileSync } = await import('node:fs');
  writeFileSync(path.join(out, 'index.json'), '{broken');
  await assert.rejects(collect({ sources: [src()], out, fetchImpl: mock(routes('a/b', MD)) }), /unreadable/);
  assert.equal(readFileSync(path.join(out, 'index.json'), 'utf8'), '{broken');
  rmSync(out, { recursive: true });
});
test('unclosed fence ignored; headings inside links cleaned', () => {
  assert.equal(extractBlocks('# x\n```bash\nnever closed\n').length, 0);
  assert.equal(extractBlocks('## [Link](http://x) `code`\n```sh\necho hi there friend\n```\n')[0].heading, 'Link code');
});
test('generated snippets are findable by dev-vault search', async () => {
  const out = tmp();
  await collect({ sources: [src({ category: 'git' })], out, fetchImpl: mock(routes('a/b', MD)) });
  const hits = search(await scan(out), 'list files');
  assert.ok(hits.some((h) => h.path.startsWith('git/list-files')));
  rmSync(out, { recursive: true });
});
