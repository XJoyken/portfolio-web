import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const preview = fileURLToPath(new URL('../evidence/preview/', import.meta.url));

await readFile(join(root, 'index.html'));
await rm(preview, { recursive: true, force: true });
await mkdir(preview, { recursive: true });
await cp(root, preview, { recursive: true });
const files = await readdir(preview, { recursive: true });
for (const file of files.filter((name) => name.endsWith('.html'))) {
  const absolute = join(preview, file);
  const prefix = '../'.repeat(relative(preview, absolute).split(sep).length - 1);
  const markup = (await readFile(absolute, 'utf-8'))
    .replace(/<script\b[^>]*><\/script>/g, '')
    .replace(/(href|src)="(\/[^"#]*)(#[^"]*)?"/g, (_, attribute, path, hash = '') => {
      const target = path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
      return `${attribute}="${prefix}${target}${hash}"`;
    });
  await writeFile(absolute, markup);
}
console.log('Static file preview at evidence/preview/index.html');
