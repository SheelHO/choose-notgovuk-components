// Bundle app.tsx and compile the NotGovUK styles into dist/. Run: node build.mjs
import { build } from 'esbuild';
import * as sass from 'sass';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const nm = resolve('node_modules');
mkdirSync('dist', { recursive: true });

await build({
  entryPoints: ['app.tsx'],
  bundle: true,
  outfile: 'dist/app.js',
  format: 'iife',
  jsx: 'automatic',
  platform: 'browser',
  target: 'es2022',
  minify: true,
  nodePaths: [nm], // templates live outside this folder but resolve packages from here
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.ico': 'dataurl', '.svg': 'dataurl', '.png': 'dataurl', '.woff': 'dataurl', '.woff2': 'dataurl', '.scss': 'empty', '.css': 'empty' },
  logLevel: 'warning',
});

// NotGovUK ships Sass that imports other packages by name, so resolve them from node_modules.
const importer = {
  findFileUrl(url) {
    if (url.startsWith('.') || url.startsWith('/') || url.startsWith('sass:')) return null;
    const parts = url.split('/');
    const n = url.startsWith('@') ? 2 : 1;
    const dir = join(nm, parts.slice(0, n).join('/'));
    const rest = parts.slice(n).join('/');
    if (!existsSync(join(dir, 'package.json'))) return null;
    if (!rest) {
      const j = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
      const e = j.exports && j.exports['.'];
      return pathToFileURL(join(dir, (e && (e.sass || e.style)) || j.sass || j.style || 'index.scss'));
    }
    return pathToFileURL(join(dir, rest));
  },
};
const css = sass.compile(join(nm, '@not-govuk/components/assets/index.scss'), {
  importers: [importer], loadPaths: [nm], quietDeps: true, logger: sass.Logger.silent,
  silenceDeprecations: ['import', 'global-builtin', 'mixed-decls', 'color-functions', 'slash-div'],
}).css;
// Styles NotGovUK v0.19.5 does not ship, taken from the govuk-frontend package it depends on.
const extra = sass.compileString(
  "@import 'govuk-frontend/dist/govuk/base'; @import 'govuk-frontend/dist/govuk/components/exit-this-page/index';",
  { importers: [importer], loadPaths: [nm], quietDeps: true, logger: sass.Logger.silent,
    silenceDeprecations: ['import', 'global-builtin', 'mixed-decls', 'color-functions', 'slash-div'] }).css;
writeFileSync('dist/styles.css', css + '\n' + extra + '\n.govuk-exit-this-page { overflow-x: clip; }\n');
writeFileSync('dist/index.html',
  '<!doctype html><html lang="en" class="govuk-template"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width, initial-scale=1"><title>Example service</title>' +
  '<link rel="stylesheet" href="/styles.css"></head>' +
  '<body class="govuk-template__body"><script>document.body.className += " js-enabled govuk-frontend-supported"</script>' +
  '<div id="root"></div><script src="/app.js"></script></body></html>');
console.log('built dist/ (js + css)');
