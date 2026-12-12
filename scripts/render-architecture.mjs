import { readFile, writeFile } from 'node:fs/promises';
import { render } from 'pele';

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

function normalizeRoot(svg, className, label) {
  const match = svg.match(/^<svg\b[^>]*>/);
  if (!match) throw new Error('Pele did not return an SVG root element.');

  const originalRoot = match[0];
  let root = originalRoot
    .replace(/\sclass="[^"]*"/, '')
    .replace(/\srole="[^"]*"/, '')
    .replace(/\saria-label="[^"]*"/, '');

  root = root.replace(
    /\sstyle="([^"]*)"/,
    (_, style) => ' style="' + style + ';' + theme + '"'
  );
  root = root.replace(
    /^<svg\b/,
    '<svg class="' + className + '" role="img" aria-label="' + label + '"'
  );

  const names = [...root.matchAll(/\s([:\w-]+)=/g)].map((item) => item[1]);
  if (new Set(names).size !== names.length) {
    throw new Error('Generated SVG contains duplicate root attributes.');
  }

  return { originalRoot, root };
}

async function renderStandard() {
  const source = await readFile(new URL('../assets/architecture.mmd', import.meta.url), 'utf8');
  const { svg } = render(source);
  const { originalRoot, root } = normalizeRoot(
    svg,
    'ssc-architecture',
    'Smart Storage Cleaner application architecture'
  );
  const output = root + svg.slice(originalRoot.length);
  if (!output.endsWith('</svg>')) throw new Error('Pele returned an incomplete SVG.');
  await writeFile(new URL('../assets/architecture.svg', import.meta.url), output, 'utf8');
}

function wildOverlay() {
  return String.raw\`<defs>
  <linearGradient id="a2-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#080C0A"/>
    <stop offset="48%" stop-color="#151C16"/>
    <stop offset="100%" stop-color="#100D17"/>
  </linearGradient>
  <linearGradient id="a2-panel" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#273527" stop-opacity=".93"/>
    <stop offset="55%" stop-color="#161F1B" stop-opacity=".96"/>
    <stop offset="100%" stop-color="#251629" stop-opacity=".94"/>
  </linearGradient>
  <linearGradient id="a2-node" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#293D2A"/>
    <stop offset="50%" stop-color="#17241F"/>
    <stop offset="100%" stop-color="#302039"/>
  </linearGradient>
  <linearGradient id="a2-flow" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#B9FF68"/>
    <stop offset="48%" stop-color="#65E6C2"/>
    <stop offset="100%" stop-color="#FF72C7"/>
  </linearGradient>
  <linearGradient id="a2-type" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#E6FFAF"/>
    <stop offset="55%" stop-color="#8DF2D2"/>
    <stop offset="100%" stop-color="#FF8AD1"/>
  </linearGradient>
  <radialGradient id="a2-aura">
    <stop offset="0%" stop-color="#B7FF70" stop-opacity=".23"/>
    <stop offset="60%" stop-color="#68E4C0" stop-opacity=".07"/>
    <stop offset="100%" stop-color="#68E4C0" stop-opacity="0"/>
  </radialGradient>
  <pattern id="a2-grid" width="26" height="26" patternUnits="userSpaceOnUse">
    <path d="M26 0H0V26" fill="none" stroke="#9BCC8B" stroke-opacity=".10" stroke-width=".65"/>
    <circle cx="0" cy="0" r="1.15" fill="#D6FF9B" fill-opacity=".22"/>
  </pattern>
  <filter id="a2-glow" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="3.5" result="blur"/>
    <feColorMatrix in="blur" type="matrix" values="0 0 0 0 .48  0 0 0 0 .95  0 0 0 0 .55  0 0 0 .8 0" result="tint"/>
    <feMerge><feMergeNode in="tint"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="a2-pink-glow" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="2.8" result="blur"/>
    <feFlood flood-color="#FF65C8" flood-opacity=".8"/>
    <feComposite in2="blur" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <style>
    .ssc-architecture2 .pele-cluster rect{fill:url(#a2-panel)!important;stroke:#83B77B!important;stroke-width:1.5;stroke-dasharray:7 4;filter:url(#a2-glow)}
    .ssc-architecture2 .pele-cluster-label{fill:#DFFFAB!important;font-weight:800;letter-spacing:2px}
    .ssc-architecture2 .pele-node rect,.ssc-architecture2 .pele-node polygon,.ssc-architecture2 .pele-node path{fill:url(#a2-node)!important;stroke:#B4F77A!important;stroke-width:1.8;filter:url(#a2-glow)}
    .ssc-architecture2 .pele-node text{fill:#F1FFD9!important;font-weight:650;letter-spacing:.25px}
    .ssc-architecture2 .pele-edge path:not(.pele-marker){stroke:url(#a2-flow)!important;stroke-width:2.35;filter:url(#a2-glow)}
    .ssc-architecture2 .pele-marker{fill:#FF7ACB!important;stroke:#FF7ACB!important;filter:url(#a2-pink-glow)}
    .ssc-architecture2 .pele-edge-label rect{fill:#101711!important;stroke:#E77BCB!important;stroke-width:1.25;filter:url(#a2-pink-glow)}
    .ssc-architecture2 .pele-edge-label text{fill:#F5FFD9!important;font-weight:800;letter-spacing:.7px}
    .ssc-architecture2 .pele-label{paint-order:stroke;stroke:#101711;stroke-width:.35px}
    .a2-hud{font-family:ui-monospace,monospace;letter-spacing:2.4px;fill:#B8E98B}
    .a2-hud-pink{fill:#FF83CF}
  </style>
</defs>
<rect x="0" y="0" width="100%" height="100%" fill="url(#a2-bg)"/>
<rect x="0" y="0" width="100%" height="100%" fill="url(#a2-grid)"/>
<ellipse cx="15%" cy="14%" rx="28%" ry="34%" fill="url(#a2-aura)"/>
<ellipse cx="88%" cy="87%" rx="32%" ry="35%" fill="url(#a2-aura)"/>
<g fill="none" stroke="#A5E77A" stroke-opacity=".24" stroke-width="1.2">
  <path d="M0 62H34L49 47H108M0 74H24L40 58H82"/>
  <path d="M100% 42H94%L91% 57H84%"/>
  <path d="M0 88H23L39 104H62"/>
  <path d="M100% 79H96%L91% 94H86%"/>
  <circle cx="7%" cy="17%" r="3.5"/><circle cx="7%" cy="17%" r="11"/>
  <circle cx="93%" cy="82%" r="3.5"/><circle cx="93%" cy="82%" r="12"/>
</g>
<g fill="none" stroke="#FF78CE" stroke-opacity=".22" stroke-width="1.5">
  <path d="M6% 100% A28% 28% 0 0 1 34% 72%"/>
  <path d="M94% 0 A28% 28% 0 0 1 66% 28%"/>
  <circle cx="88%" cy="13%" r="5%"/>
  <circle cx="88%" cy="13%" r="7.5%" stroke-dasharray="2 8"/>
</g>
<g class="a2-hud" font-size="9" opacity=".74">
  <text x="3%" y="5%">SSC / SYSTEM CONSTELLATION</text>
  <text x="3%" y="97%">ARCHITECTURE² · SIGNAL MAP</text>
  <text x="97%" y="5%" text-anchor="end" class="a2-hud-pink">PELE / SVG ENGINE</text>
  <text x="97%" y="97%" text-anchor="end">OBSIDIAN LABS / 02</text>
</g>
<g fill="#D7FF9A" opacity=".7">
  <circle cx="17%" cy="7%" r="1.5"/><circle cx="43%" cy="3%" r="1"/><circle cx="78%" cy="6%" r="1.3"/>
  <circle cx="95%" cy="31%" r="1.5"/><circle cx="4%" cy="61%" r="1.2"/><circle cx="96%" cy="62%" r="1"/>
  <circle cx="23%" cy="94%" r="1.3"/><circle cx="69%" cy="96%" r="1.2"/>
</g>\`;
}

async function renderWild() {
  const source = await readFile(new URL('../assets/architecture2.mmd', import.meta.url), 'utf8');
  const { svg } = render(source);
  const { originalRoot, root } = normalizeRoot(
    svg,
    'ssc-architecture2',
    'Smart Storage Cleaner architecture two, a neon circuit constellation diagram'
  );
  const output = root + wildOverlay() + svg.slice(originalRoot.length);

  if (!output.endsWith('</svg>')) throw new Error('Pele returned an incomplete architecture2 SVG.');
  const names = [...output.match(/^<svg\b[^>]*>/)[0].matchAll(/\s([:\w-]+)=/g)].map((item) => item[1]);
  if (new Set(names).size !== names.length) throw new Error('architecture2 SVG contains duplicate root attributes.');

  await writeFile(new URL('../assets/architecture2.svg', import.meta.url), output, 'utf8');
}

await renderStandard();
await renderWild();
console.log('Rendered architecture.svg and wild architecture2.svg with Pele.');
