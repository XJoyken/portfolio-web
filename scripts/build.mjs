import { cp, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { entries } from '../src/i18n/routes.ts';
import { render } from '../src/layouts/site.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(root, 'dist');
const stage = resolve(root, `.dist-building-${process.pid}`);
const previous = resolve(root, `.dist-previous-${process.pid}`);
let previousExists = false;

try {
  await mkdir(stage);
  await cp(join(root, 'public'), stage, { recursive: true });
  await mkdir(join(stage, 'assets', 'motion'), { recursive: true });
  await cp(join(root, 'src/styles/site.css'), join(stage, 'assets/site.css'));
  await cp(join(root, 'src/scripts'), join(stage, 'assets'), {
    recursive: true,
    filter: (path) => !path.endsWith('.ts'),
  });
  for (const { locale, route, path } of entries) {
    const destination = join(stage, path.slice(1), path.endsWith('/') ? 'index.html' : '');
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, render(locale, route));
  }
  try {
    await rename(dist, previous);
    previousExists = true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  try {
    await rename(stage, dist);
  } catch (error) {
    if (previousExists) await rename(previous, dist);
    throw error;
  }
  console.log(`Built ${entries.length} static pages in dist/`);
} finally {
  await rm(stage, { recursive: true, force: true });
}
if (previousExists) await rm(previous, { recursive: true, force: true });
