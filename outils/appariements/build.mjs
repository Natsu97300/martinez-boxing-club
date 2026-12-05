// Builds the standalone pairing tool: one HTML file that works offline.
// Usage (from the project root): npm run build:appariements
// Outputs: outils/Appariements FFBoxe.html (offline file) and public/outils/appariements/index.html
// (published at /outils/appariements/, unlisted and noindex). Runs automatically before `npm run build`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const here = new URL('./', import.meta.url);
const root = new URL('../../', import.meta.url);
const read = (path, base = here) => readFileSync(new URL(path, base));

// French typography: non-breaking space before : ; ? ! » and after «.
// Applied outside <style> blocks only (U+00A0 is valid whitespace in JavaScript, not in CSS).
const frenchSpacing = (html) =>
  html
    .split(/(<style>[\s\S]*?<\/style>)/)
    .map((part) =>
      part.startsWith('<style>')
        ? part
        : part.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« '),
    )
    .join('');

const font = (pkg, file) => read(`node_modules/@fontsource-variable/${pkg}/files/${file}`, root).toString('base64');
const excel = read('vendor/exceljs.min.js').toString('utf8');
if (/<\/script/i.test(excel)) throw new Error('ExcelJS bundle contains </script>: cannot inline it safely.');
const sample = JSON.stringify(JSON.parse(read('exemple.json').toString('utf8')));

let html = frenchSpacing(read('source.html').toString('utf8'));
// Function replacements: the inlined code may contain "$&"-like sequences.
html = html
  .replace('__FONT_DISPLAY__', () => font('big-shoulders-display', 'big-shoulders-display-latin-wght-normal.woff2'))
  .replace('__FONT_SANS__', () => font('instrument-sans', 'instrument-sans-latin-wght-normal.woff2'))
  .replace('__LOGO__', () => read('logo.png').toString('base64'))
  .replace('/*__SAMPLE__*/[]', () => sample)
  .replace('/*__EXCELJS__*/', () => excel);

for (const token of ['__FONT_DISPLAY__', '__FONT_SANS__', '__LOGO__', '__SAMPLE__', '__EXCELJS__']) {
  if (html.includes(token)) throw new Error(`Placeholder left in output: ${token}`);
}

// 1) Offline file for the organisers' computers. 2) Copy published with the website (iPhone, iPad).
const outputs = [new URL('../Appariements FFBoxe.html', here), new URL('public/outils/appariements/index.html', root)];
for (const out of outputs) {
  mkdirSync(new URL('./', out), { recursive: true });
  writeFileSync(out, html);
  console.log(`Written ${decodeURIComponent(out.pathname)} (${Math.round(html.length / 1024)} KB)`);
}
