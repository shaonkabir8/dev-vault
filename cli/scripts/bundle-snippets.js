// prepack: copy ../snippets into the package so installed users get the library.
// postpack ("clean"): remove the copy so the working tree stays clean.
import { cpSync, rmSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, '..', '..', 'snippets');
const dst = path.resolve(here, '..', 'snippets');

rmSync(dst, { recursive: true, force: true });
if (process.argv[2] !== 'clean') {
  if (!existsSync(path.join(src, 'index.json'))) {
    console.error('bundle-snippets: ../snippets/index.json not found');
    process.exit(1);
  }
  cpSync(src, dst, { recursive: true, dereference: false });
}
