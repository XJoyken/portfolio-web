import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));

export async function writeAssets(output) {
  const assets = join(output, 'assets');
  await mkdir(assets, { recursive: true });
  const styles = await Promise.all(['site.css', 'opening.css'].map((file) =>
    readFile(join(root, 'src/styles', file), 'utf8')));
  await Promise.all([
    writeFile(join(assets, 'site.css'), styles.join('\n')),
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
  const [three, gsap, lenis, threeLicense, lenisLicense] = await Promise.all([
    dependency('three', 'package.json').then(JSON.parse),
    dependency('gsap', 'package.json').then(JSON.parse),
    dependency('lenis', 'package.json').then(JSON.parse),
    dependency('three', 'LICENSE'),
    dependency('lenis', 'LICENSE'),
  ]);
  const notices = `three ${three.version}\n${threeLicense.trimEnd()}\n\ngsap ${gsap.version}\n${gsap.license}\n\nlenis ${lenis.version}\n${lenisLicense.trimEnd()}\n`;
  await writeFile(join(assets, 'third-party-licenses.txt'), notices);
}
