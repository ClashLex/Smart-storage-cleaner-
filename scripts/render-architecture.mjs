import { readFile, writeFile } from 'node:fs/promises';
import { render } from 'pele';

const source = await readFile(new URL('../assets/architecture.mmd', import.meta.url), 'utf8');
const { svg } = render(source);
const themedSvg = svg.replace(
  /<svg\b/,
  '<svg class="pele" role="img" aria-label="Smart Storage Cleaner architecture"'
);
await writeFile(new URL('../assets/architecture.svg', import.meta.url), themedSvg, 'utf8');
console.log('Rendered assets/architecture.svg with Pele.');
