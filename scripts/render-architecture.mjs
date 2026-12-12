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

const rootMatch = svg.match(/^<svg\b[^>]*>/);
if (!rootMatch) {
  throw new Error('Pele did not return an SVG root element.');
}

const originalRoot = rootMatch[0];
let root = originalRoot;

// Normalize root attributes instead of adding duplicate XML attributes.
// Duplicate attributes make the SVG invalid and GitHub refuses to preview it.
root = root.replace(/\sclass="[^"]*"/, '');
root = root.replace(/\srole="[^"]*"/, '');
root = root.replace(/\saria-label="[^"]*"/, '');
root = root.replace(
  /\sstyle="([^"]*)"/,
  (_, existingStyle) => ' style="' + existingStyle + ';' + theme + '"'
);

root = root.replace(
  /^<svg\b/,
  '<svg class="ssc-architecture" role="img" aria-label="Smart Storage Cleaner application architecture"'
);

const attributeNames = [...root.matchAll(/\s([:\w-]+)=/g)].map((match) => match[1]);
if (new Set(attributeNames).size !== attributeNames.length) {
  throw new Error('Generated SVG contains duplicate root attributes.');
}

const themedSvg = root + svg.slice(originalRoot.length);
if (!themedSvg.endsWith('</svg>')) {
  throw new Error('Pele returned an incomplete SVG document.');
}

await writeFile(new URL('../assets/architecture.svg', import.meta.url), themedSvg, 'utf8');
console.log('Rendered valid, themed assets/architecture.svg with Pele.');
