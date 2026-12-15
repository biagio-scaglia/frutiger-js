// Pre-renders the playground into dist/index.html after `vite build`, so search engines,
// social previews and AI crawlers read real content instead of an empty <div id="root">.
// The browser still mounts the app with createRoot, which replaces this markup.
import { build } from 'vite';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ssrOut = resolve(root, 'dist-ssr');
const indexPath = resolve(root, 'dist', 'index.html');

await build({
  root,
  logLevel: 'warn',
  build: { ssr: resolve(root, 'src/entry-server.tsx'), outDir: ssrOut, emptyOutDir: true },
});

const { render } = await import(pathToFileURL(resolve(ssrOut, 'entry-server.js')).href);
const appHtml = render();

const html = await readFile(indexPath, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
await writeFile(indexPath, html.replace(marker, `<div id="root">${appHtml}</div>`));
await rm(ssrOut, { recursive: true, force: true });

globalThis.console.log(
  `prerender: wrote ${(appHtml.length / 1024).toFixed(1)} kB of HTML into dist/index.html`
);
