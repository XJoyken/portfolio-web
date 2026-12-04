import { cp, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

export async function writeAssets(output) {
  const assets = join(output, 'assets');
  await mkdir(assets, { recursive: true });
  await cp(join(root, 'src/styles/site.css'), join(assets, 'site.css'));
  await cp(join(root, 'src/scripts'), assets, { recursive: true });
}
