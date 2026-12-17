import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const path = name => fileURLToPath(new URL('../' + name, import.meta.url));
const { outputFiles: [bundle] } = await build({
  entryPoints: [path('demo/app.js')], bundle: true, write: false, charset: 'utf8',
  platform: 'browser', target: 'es2022', format: 'iife',
});
const template = await readFile(path('demo/index.html'), 'utf8');
const css = await readFile(path('demo/style.css'), 'utf8');
const html = template
  .replace('<link rel="stylesheet" href="./style.css">', () => '<style>' + css + '</style>')
  .replace('<script type="module" src="./app.js"></script>', () => '<script>' + bundle.text + '</script>');
await mkdir(path('dist'), { recursive: true });
await writeFile(path('dist/ui-kotoba.html'), html);
if (process.argv.includes('--docs')) await writeFile(path('docs/ui-kotoba.html'), html);
console.log('Open dist/ui-kotoba.html in a browser.');
