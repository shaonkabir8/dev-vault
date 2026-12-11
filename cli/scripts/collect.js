#!/usr/bin/env node
// Collects code snippets from an allowlist of GitHub repos, MIT-licensed only.
// Uses the GitHub REST API (no HTML scraping). Fails closed: a source is skipped
// unless the repo license is MIT, has a copyright line, and the path is safe.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const API = 'https://api.github.com';
const here = path.dirname(fileURLToPath(import.meta.url));
const LIMITS = { minChars: 20, maxLines: 80, maxBytes: 8192 };
const SECRET_PATTERNS = [
  /AKIA[0-9A-Z]{16}/, /gh[pousr]_[A-Za-z0-9]{36,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /xox[baprs]-[A-Za-z0-9-]{10,}/, /\bsk-[A-Za-z0-9]{20,}/,
];
const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const PATH_RE = /^[A-Za-z0-9_.\/-]+$/;
const CAT_RE = /^[a-z0-9][a-z0-9-]{0,40}$/;
const REF_RE = /^[A-Za-z0-9_.\/-]{1,100}$/;
const SHA_RE = /^[0-9a-f]{40}$/;

export class SkipError extends Error {}

export const clean = (s) => String(s).replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ').replace(/\s+/g, ' ').trim();
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const slugify = (s) => clean(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'snippet';

export function validateSource(s) {
  const bad = (m) => { throw new SkipError(`invalid source: ${m}`); };
  if (!s || typeof s !== 'object') bad('not an object');
  if (!REPO_RE.test(s.repo || '')) bad('repo must be owner/name');
  if (!PATH_RE.test(s.path || '') || s.path.startsWith('/') || s.path.split('/').includes('..')) bad('unsafe path');
  if (!CAT_RE.test(s.category || '')) bad('category must be lowercase letters, digits, hyphen');
  if (s.ref !== undefined && (!REF_RE.test(s.ref) || s.ref.split('/').includes('..'))) bad('unsafe ref');
  return s;
}

async function gh(fetchImpl, token, urlPath, raw = false) {
  const res = await fetchImpl(API + urlPath, {
    headers: {
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      'User-Agent': 'dev-vault-collector',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (res.status === 403 || res.status === 429) throw new Error(`GitHub rate limit or access denied (${res.status}); set GITHUB_TOKEN`);
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${urlPath}`);
  return raw ? res.text() : res.json();
}

async function licenseInfo(f, token, repo) {
  const d = await gh(f, token, `/repos/${repo}/license`);
  const spdx = d && d.license && d.license.spdx_id;
  if (spdx !== 'MIT') throw new SkipError(`license is ${clean(spdx || 'unknown')}, not MIT`);
  if (d.encoding !== 'base64' || typeof d.content !== 'string') throw new SkipError('license text unavailable');
  const text = Buffer.from(d.content, 'base64').toString('utf8');
  if (!/Permission is hereby granted, free of charge/i.test(text)) throw new SkipError('license text is not the MIT grant');
  const notices = text.match(/^[ \t]*copyright\b.*$/gim);
  if (!notices) throw new SkipError('no copyright notice in license; cannot preserve attribution');
  return { text, copyright: notices.map((l) => clean(l)).join(' | ') };
}

export function extractBlocks(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let heading = '';
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    const f = /^ {0,3}(`{3,}|~{3,})\s*([A-Za-z0-9_+#.-]*)/.exec(l);
    if (f) {
      const closer = new RegExp(`^ {0,3}${f[1][0]}{${f[1].length},}\\s*$`);
      const body = [];
      i++;
      while (i < lines.length && !closer.test(lines[i])) body.push(lines[i++]);
      const closed = i < lines.length;
      i++;
      if (closed) out.push({ heading, lang: f[2].toLowerCase(), code: body.join('\n') });
      continue;
    }
    const h = /^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$/.exec(l);
    if (h) heading = clean(h[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*_]/g, ''));
    i++;
  }
  return out;
}

function acceptCode(code) {
  const c = code.replace(/\r/g, '').replace(/\s+$/, '').replace(/^\s*\n/, '');
  if (c.length < LIMITS.minChars) return null;
  if (c.split('\n').length > LIMITS.maxLines || Buffer.byteLength(c) > LIMITS.maxBytes) return null;
  if (/[\u0000-\u0008\u000B-\u001F\u007F]/.test(c)) return null;
  if (SECRET_PATTERNS.some((re) => re.test(c))) return null;
  return c;
}

const fenceFor = (code) => '`'.repeat(Math.max(3, Math.max(0, ...(code.match(/`+/g) || []).map((m) => m.length)) + 1));

export function renderSnippet(m, code) {
  const q = JSON.stringify;
  const fence = fenceFor(code);
  return [
    '---',
    `title: ${q(m.title)}`, `category: ${m.category}`, `language: ${m.language}`,
    'license: MIT', `copyright: ${q(m.copyright)}`,
    `source: ${q(m.source)}`, `source_repo: ${q(m.repo)}`, `source_commit: ${m.commit}`,
    `sha256: ${m.sha256}`, `retrieved: ${m.retrieved}`,
    '---', '', `# ${m.title}`, '', `${fence}${m.language === 'text' ? '' : m.language}`, code, fence, '',
    `> Source: ${m.source}`,
    `> License: MIT. ${m.copyright}. Full text: THIRD_PARTY_LICENSES.md`, '',
  ].join('\n');
}

function renderLicenses(sources) {
  const parts = ['# Third-party licenses', '', 'Generated by `cli/scripts/collect.js`. Each snippet is MIT-licensed by its upstream authors.', ''];
  for (const s of [...sources].sort((a, b) => a.repo.localeCompare(b.repo))) {
    const fence = fenceFor(s.license_text);
    parts.push(`## ${s.repo}`, '', `- URL: https://github.com/${s.repo}`, `- Commit: ${s.commit}`, `- ${s.copyright}`, '', fence, s.license_text.trim(), fence, '');
  }
  return parts.join('\n');
}

async function readIndex(file) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (e) {
    if (e.code === 'ENOENT') return { sources: [], snippets: [] };
    throw new Error(`existing ${file} is unreadable; refusing to overwrite`);
  }
}

export async function collect({ sources, out, fetchImpl = fetch, token, now = new Date(), dryRun = false }) {
  const res = { written: [], skipped: [], failed: [], snippets: [], sources: new Map() };
  const seen = new Set();
  const lic = new Map();
  const commits = new Map();
  const retrieved = now.toISOString().slice(0, 10);
  for (const src of sources) {
    const label = `${src && src.repo}:${src && src.path}`;
    try {
      validateSource(src);
      if (!lic.has(src.repo)) lic.set(src.repo, await licenseInfo(fetchImpl, token, src.repo));
      const L = lic.get(src.repo);
      const ckey = `${src.repo}@${src.ref || 'HEAD'}`;
      if (!commits.has(ckey)) {
        const c = await gh(fetchImpl, token, `/repos/${src.repo}/commits/${encodeURIComponent(src.ref || 'HEAD')}`);
        if (!c || !SHA_RE.test(c.sha || '')) throw new Error('could not resolve commit sha');
        commits.set(ckey, c.sha);
      }
      const commit = commits.get(ckey);
      const enc = src.path.split('/').map(encodeURIComponent).join('/');
      const md = await gh(fetchImpl, token, `/repos/${src.repo}/contents/${enc}?ref=${commit}`, true);
      res.sources.set(src.repo, { repo: src.repo, commit, copyright: L.copyright, license_text: L.text });
      let n = 0;
      for (const b of extractBlocks(md)) {
        const code = acceptCode(b.code);
        if (!code) continue;
        const hash = sha256(code);
        if (seen.has(hash)) continue;
        seen.add(hash);
        n++;
        const title = clean(b.heading || `${src.repo.split('/')[1]} snippet ${n}`).slice(0, 100);
        const language = /^[a-z0-9_+#.-]{1,20}$/.test(b.lang) ? b.lang : 'text';
        const id = `${src.category}/${slugify(title)}-${hash.slice(0, 8)}`;
        const meta = {
          title, category: src.category, language, copyright: L.copyright, repo: src.repo, commit, sha256: hash, retrieved,
          source: `https://github.com/${src.repo}/blob/${commit}/${src.path}`,
        };
        res.snippets.push({ id, file: `${id}.md`, title, category: src.category, language, license: 'MIT', source: meta.source, source_repo: src.repo, source_commit: commit, sha256: hash, text: renderSnippet(meta, code) });
      }
      if (n === 0) res.skipped.push({ source: label, reason: 'no acceptable code blocks' });
    } catch (e) {
      const cause = e.cause ? ` (${e.cause.code || e.cause.message})` : '';
      (e instanceof SkipError ? res.skipped : res.failed).push({ source: label, reason: `${e.message}${cause}` });
    }
  }
  if (dryRun || res.snippets.length === 0) return res;

  const outDir = path.resolve(out);
  const indexFile = path.join(outDir, 'index.json');
  await fs.mkdir(outDir, { recursive: true });
  const prev = await readIndex(indexFile);
  for (const s of res.snippets) {
    const file = path.join(outDir, s.file);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, s.text, { mode: 0o644 });
    res.written.push(s.file);
  }
  const byId = new Map((prev.snippets || []).map((s) => [s.id, s]));
  for (const { text, ...entry } of res.snippets) byId.set(entry.id, { ...entry, path: entry.file });
  const bySrc = new Map((prev.sources || []).map((s) => [s.repo, s]));
  for (const [k, v] of res.sources) bySrc.set(k, v);
  const index = {
    generated: retrieved,
    sources: [...bySrc.values()],
    snippets: [...byId.values()].map(({ file, ...r }) => r).sort((a, b) => a.id.localeCompare(b.id)),
  };
  await fs.writeFile(indexFile, JSON.stringify(index, null, 2) + '\n');
  await fs.writeFile(path.join(outDir, 'THIRD_PARTY_LICENSES.md'), renderLicenses(index.sources));
  return res;
}

async function main() {
  const argv = process.argv.slice(2);
  const o = { sources: path.join(here, 'sources.json'), out: path.resolve(here, '..', '..', 'snippets'), dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--sources') o.sources = argv[++i];
    else if (argv[i] === '--out') o.out = argv[++i];
    else if (argv[i] === '--dry-run') o.dryRun = true;
    else { console.log('usage: node scripts/collect.js [--sources file] [--out dir] [--dry-run]\nenv: GITHUB_TOKEN (optional, raises rate limit; never stored)'); return argv[i] === '--help' ? 0 : 2; }
  }
  const cfg = JSON.parse(await fs.readFile(o.sources, 'utf8'));
  const r = await collect({ sources: cfg.sources, out: o.out, dryRun: o.dryRun, token: process.env.GITHUB_TOKEN });
  console.log(`snippets ${o.dryRun ? 'found' : 'written'}: ${o.dryRun ? r.snippets.length : r.written.length}`);
  r.skipped.forEach((s) => console.log(`SKIPPED ${s.source}: ${s.reason}`));
  r.failed.forEach((s) => console.log(`FAILED  ${s.source}: ${s.reason}`));
  return r.failed.length || r.snippets.length === 0 ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().then((c) => { process.exitCode = c; }, (e) => { console.error(`collect: ${e.message}`); process.exitCode = 2; });
}
