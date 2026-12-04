import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const project = fileURLToPath(new URL('../tsconfig.json', import.meta.url));
let ts;
try {
  ts = require(process.env.TYPESCRIPT_MODULE ?? 'typescript');
} catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND') throw error;
  console.error('TypeScript is required for this check. Set TYPESCRIPT_MODULE to an installed compiler module or install TypeScript locally. npm test runs independently.');
  process.exit(1);
}

const parsed = ts.getParsedCommandLineOfConfigFile(project, {}, {
  ...ts.sys,
  onUnRecoverableConfigFileDiagnostic: report,
});
if (!parsed) process.exit(1);

const program = ts.createProgram(parsed.fileNames, parsed.options);
const diagnostics = [...parsed.errors, ...ts.getPreEmitDiagnostics(program)];
if (diagnostics.length) {
  diagnostics.forEach(report);
  process.exitCode = 1;
} else {
  console.log(`TypeScript ${ts.version}: checked ${parsed.fileNames.length} source files`);
}

function report(diagnostic) {
  console.error(ts.formatDiagnostic(diagnostic, {
    getCurrentDirectory: ts.sys.getCurrentDirectory,
    getCanonicalFileName: (name) => name,
    getNewLine: () => '\n',
  }).trimEnd());
}
