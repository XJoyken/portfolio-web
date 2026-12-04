import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { once } from 'node:events';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPreview } from './serve.mjs';

const runs = Number(process.argv[2] ?? 3);
if (!Number.isInteger(runs) || runs < 1 || runs > 10) {
  throw new Error('Provide a run count from 1 to 10');
}

const cli = fileURLToPath(new URL('../node_modules/lighthouse/cli/index.js', import.meta.url));
const evidence = fileURLToPath(new URL('../evidence/test-results/lighthouse/', import.meta.url));
await mkdir(evidence, { recursive: true });

const server = createPreview();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = `http://127.0.0.1:${server.address().port}/`;
const observations = [];

try {
  for (let run = 1; run <= runs; run++) {
    const file = join(evidence, `mobile-${run}.json`);
    const child = spawn(process.execPath, [
      cli, origin, '--only-categories=performance,accessibility', '--output=json',
      `--output-path=${file}`, '--chrome-flags=--headless', '--quiet',
    ], { stdio: 'inherit' });
    const [status, signal] = await once(child, 'exit');
    if (status !== 0) throw new Error(`Lighthouse exited with ${signal ?? status}`);

    const result = JSON.parse(await readFile(file, 'utf8'));
    if (result.runtimeError) throw new Error(result.runtimeError.message);
    const observation = {
      performance: result.categories.performance.score * 100,
      accessibility: result.categories.accessibility.score * 100,
      lcpMs: Math.round(result.audits['largest-contentful-paint'].numericValue),
      cls: Number(result.audits['cumulative-layout-shift'].numericValue.toFixed(4)),
    };
    observations.push(observation);
    console.log(`Mobile run ${run}`, observation);
  }

  const median = Object.fromEntries(Object.keys(observations[0]).map((key) => {
    const values = observations.map((row) => row[key]).sort((a, b) => a - b);
    const middle = Math.floor(values.length / 2);
    return [key, values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2];
  }));
  const passes = median.performance >= 90 && median.lcpMs <= 2500 && median.cls <= 0.1;
  await writeFile(join(evidence, 'summary.json'), JSON.stringify({ runs: observations, median, passes }, null, 2) + '\n');
  console.log('Mobile medians', median);
  console.log(passes ? 'All performance targets met' : 'One or more performance targets missed');
  if (!passes) process.exitCode = 1;
} finally {
  await new Promise((resolve) => server.close(resolve));
}
