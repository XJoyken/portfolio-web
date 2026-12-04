import { resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const outputUrl = process.env.PORTFOLIO_DIST_DIR
  ? pathToFileURL(resolve(process.env.PORTFOLIO_DIST_DIR) + sep)
  : new URL('../dist/', import.meta.url);
export const outputDirectory = fileURLToPath(outputUrl);
