import { readFile, writeFile } from 'node:fs/promises';
import { render } from 'pele';

const source = await readFile(new URL('../assets/architecture.mmd', import.meta.url), 'utf8');
const { svg } = render(source);

const theme = [
  '--pele-bg:#0F110E',
  '--pele-fg:#D6E6B0',
  '--pele-muted:#B2D183',
  '--pele-line:#B2D183',
  '--pele-surface:#1E211D',
  '--pele-surface-alt:#252922',
  '--pele-border:#46513A',
  '--pele-accent:#FF60BA',
  '--pele-font:sans-serif',
  '--pele-radius:8px',
].join(';');

const themedSvg = svg.replace(/^<svg\\b([^>]*)>/, (opening) => {
  let root = opening;

  // Keep Pele's generated class and add an identifying class without duplicating attributes.
  if (/\\bclass="([^"]*)"/.test(root)) {
    root = root.replace(/\\bclass="([^"]*)"/, (_, classes) => `class="${classes} ssc-architecture"`);
  } else {
    root = root.replace(/^<svg/, '<svg class="ssc-architecture"');
  }

  // CSS variables must live on the SVG itself because GitHub embeds it as an external image.
  if (/\\bstyle="([^"]*)"/.test(root)) {
    root = root.replace(/\\bstyle="([^"]*)"/, (_, style) => `style="${style};${theme}"`);
  } else {
    root = root.replace(/^<svg/, `<svg style="${theme}"`);
  }

  if (!/\\baria-label=/.test(root)) {
    root = root.replace(/^<svg/, '<svg aria-label="Smart Storage Cleaner application architecture"');
  }

  return root;
});

if (!themedSvg.startsWith('<svg') || themedSvg === svg) {
  throw new Error('Pele returned an unexpected SVG document; refusing to write an unthemed diagram.');
}

await writeFile(new URL('../assets/architecture.svg', import.meta.url), themedSvg, 'utf8');
console.log('Rendered themed assets/architecture.svg with Pele.');
