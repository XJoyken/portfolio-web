import { fileURLToPath } from 'node:url';
import { writeAssets } from './scripts/site-assets.mjs';

export default {
  output: 'static',
  outDir: './dist-astro',
  trailingSlash: 'always',
  compressHTML: false,
  build: { format: 'directory' },
  integrations: [{
    name: 'portfolio-static-assets',
    hooks: {
      'astro:build:done': ({ dir }) => writeAssets(fileURLToPath(dir)),
    },
  }],
};
