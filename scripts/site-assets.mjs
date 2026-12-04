import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));

export async function writeAssets(output) {
  const assets = join(output, 'assets');
  await mkdir(assets, { recursive: true });
  await Promise.all([
    cp(join(root, 'src/styles/site.css'), join(assets, 'site.css')),
    build({
      absWorkingDir: root,
      entryPoints: ['src/scripts/site.js', 'src/scripts/project-transition.js'],
      outbase: 'src/scripts',
      outdir: assets,
      chunkNames: 'motion/[name]-[hash]',
      bundle: true,
      splitting: true,
      format: 'esm',
      platform: 'browser',
      minify: true,
      legalComments: 'eof',
      target: ['es2022'],
    }),
  ]);
  const dependency = (name, file) => readFile(join(root, 'node_modules', name, file), 'utf8');
  const [three, gsap, threeLicense] = await Promise.all([
    dependency('three', 'package.json').then(JSON.parse),
    dependency('gsap', 'package.json').then(JSON.parse),
    dependency('three', 'LICENSE'),
  ]);
  const notices = `three ${three.version}\n${threeLicense.trimEnd()}\n\ngsap ${gsap.version}\n${gsap.license}\n`;
  await writeFile(join(assets, 'third-party-licenses.txt'), notices);
}
