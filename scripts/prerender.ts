/** Renders the page to static HTML so search engines and slow devices get real content, then precompresses assets. */
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { brotliCompressSync } from 'node:zlib';

const { render } = (await import(pathToFileURL(join(process.cwd(), '.ssr/entry-server.js')).href)) as { render: () => string };
const page = 'dist/index.html';
const template = readFileSync(page, 'utf8');
if (!template.includes('<!--app-->')) throw new Error('index.html is missing the <!--app--> marker');
const base = process.env.BASE_PATH || '/';
// Preload the two Latin fonts used above the fold, so text does not reflow when they arrive.
const preloads = readdirSync('dist/assets')
  .filter((f) => /^(young-serif-latin-400|montserrat-latin-wght)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="${base}assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('');
writeFileSync(page, template.replace('</title>', () => `</title>${preloads}`).replace('<!--app-->', () => render()));
rmSync('.ssr', { recursive: true });

for (const name of readdirSync('dist', { recursive: true, encoding: 'utf8' })) {
  if (/\.(html|js|css|svg|txt|xml)$/.test(name)) {
    writeFileSync(join('dist', `${name}.br`), brotliCompressSync(readFileSync(join('dist', name))));
  }
}
console.log('Prerendered dist/index.html');
