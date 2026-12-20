// Use an existing TypeScript compiler. Never fetch one.
const fs = require('node:fs');
const path = require('node:path');
const bundled = '/Applications/Visual Studio Code.app/Contents/Resources/app/extensions/node_modules/typescript/lib/typescript.js';
let ts;
try {
  ts = require('typescript');
} catch {
  ts = require(process.env.TYPESCRIPT_PATH || bundled);
}
const root = path.resolve(__dirname, '..');
const mode = process.argv[2] || 'project';
const log = diagnostics => {
  if (diagnostics.length) {
    process.exitCode = 1;
    console.error(ts.formatDiagnostics(diagnostics, {
      getCurrentDirectory: () => root,
      getCanonicalFileName: file => file,
      getNewLine: () => '\n',
    }));
  }
};
const files = dir => fs.readdirSync(dir, {recursive: true})
  .filter(name => /\.tsx?$/.test(name)).map(name => path.join(dir, name));
console.log('TypeScript', ts.version, '/', mode);
if (mode === 'syntax') {
  const sources = [...files(path.join(root, 'app')), ...files(path.join(root, 'src'))];
  for (const file of sources) {
    const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest);
    log(source.parseDiagnostics);
  }
  console.log('Parsed', sources.length, 'files (syntax only)');
} else if (mode === 'domain') {
  const sources = files(path.join(root, 'src/domain'));
  if (!sources.length) throw new Error('No domain sources');
  const program = ts.createProgram(sources, {
    noEmit: true, strict: true, types: [], allowImportingTsExtensions: true,
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
  });
  log(ts.getPreEmitDiagnostics(program));
  console.log('Checked', sources.length, 'domain files');
} else if (mode === 'project') {
  const config = ts.getParsedCommandLineOfConfigFile(path.join(root, 'tsconfig.json'), {}, {
    ...ts.sys, onUnRecoverableConfigFileDiagnostic: diag => log([diag]),
  });
  if (config) {
    log(config.errors);
    if (!config.errors.length) {
      log(ts.getPreEmitDiagnostics(ts.createProgram(config.fileNames, config.options)));
    }
  }
} else throw new Error('Expected syntax, domain or project');
