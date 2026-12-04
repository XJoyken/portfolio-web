import { cp, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { entries } from '../src/i18n/routes.ts';
import { render } from '../src/layouts/site.ts';
import { writeAssets } from './site-assets.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(root, 'dist');
const stage = resolve(root, `.dist-building-${process.pid}`);
const previous = resolve(root, `.dist-previous-${process.pid}`);
const lock = resolve(root, '.dist-build-lock');
let previousExists = false;

try {
  await mkdir(lock);
} catch (error) {
  if (error.code === 'EEXIST') throw new Error('Another build is active, or a previous build was interrupted. Check for a running build before removing .dist-build-lock.', { cause: error });
  throw error;
}

try {
  await mkdir(stage);
  await cp(join(root, 'public'), stage, { recursive: true });
  await writeAssets(stage);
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
  try {
    await rm(stage, { recursive: true, force: true });
  } finally {
    await rm(lock, { recursive: true, force: true });
  }
}
if (previousExists) await rm(previous, { recursive: true, force: true });
