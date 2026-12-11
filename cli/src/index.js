import { promises as fs } from 'node:fs';
import path from 'node:path';

const SKIP_DIRS = new Set(['.git', 'node_modules', '.github', 'cli']);
export const MAX_BYTES = 1024 * 1024;

// Strip control chars (incl. ESC) so library content cannot inject terminal escapes.
export function sanitize(s) {
  return String(s).replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g, '');
}

async function walk(dir, root, out) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch (err) {
    if (dir === root) throw err;
    return;
  }
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const e of entries) {
    if (e.isSymbolicLink()) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) await walk(full, root, out);
    } else if (e.isFile() && e.name.toLowerCase().endsWith('.md')) {
      out.push(full);
    }
  }
}

export async function scan(root) {
  const files = [];
  await walk(root, root, files);
  const docs = [];
  for (const full of files) {
    const stat = await fs.stat(full);
    if (stat.size > MAX_BYTES) continue;
    const text = await fs.readFile(full, 'utf8');
    const lines = text.split(/\r?\n/);
    const rel = path.relative(root, full).split(path.sep).join('/');
    const h1 = lines.find((l) => /^#\s+\S/.test(l));
    const title = sanitize(h1 ? h1.replace(/^#\s+/, '').trim() : path.basename(full));
    docs.push({ rel, title, lines });
  }
  return docs;
}

export function search(docs, query, limit = 10) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const results = [];
  for (const d of docs) {
    const title = d.title.toLowerCase();
    const rel = d.rel.toLowerCase();
    const lower = d.lines.map((l) => l.toLowerCase());
    const all = lower.join('\n');
    if (!terms.every((t) => title.includes(t) || rel.includes(t) || all.includes(t))) continue;
    let score = 0;
    for (const t of terms) {
      if (title.includes(t)) score += 10;
      if (rel.includes(t)) score += 5;
      let body = 0;
      lower.forEach((l) => {
        if (l.includes(t)) body += /^#{1,6}\s/.test(l) ? 3 : 1;
      });
      score += Math.min(body, 20);
    }
    const matches = [];
    for (let i = 0; i < lower.length && matches.length < 3; i++) {
      if (terms.some((t) => lower[i].includes(t))) {
        matches.push({ line: i + 1, text: sanitize(d.lines[i]).trim().slice(0, 160) });
      }
    }
    results.push({ path: d.rel, title: d.title, score, matches });
  }
  results.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));
  return results.slice(0, limit);
}

export async function show(root, rel) {
  if (!rel || !rel.toLowerCase().endsWith('.md')) {
    throw new Error('only .md files can be shown');
  }
  const realRoot = await fs.realpath(root);
  const target = path.resolve(realRoot, rel);
  let real;
  try {
    real = await fs.realpath(target);
  } catch {
    throw new Error(`not found: ${sanitize(rel)}`);
  }
  const back = path.relative(realRoot, real);
  if (back.startsWith('..') || path.isAbsolute(back)) {
    throw new Error('path is outside the library root');
  }
  const stat = await fs.stat(real);
  if (!stat.isFile()) throw new Error(`not a file: ${sanitize(rel)}`);
  if (stat.size > MAX_BYTES) throw new Error('file too large to show');
  return sanitize(await fs.readFile(real, 'utf8'));
}
