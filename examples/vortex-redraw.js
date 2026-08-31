import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createVortexRedraw, renderSVG } from '../src/index.js';

const svgPath = new URL('../out/vortex-redraw.svg', import.meta.url);
const pngPath = new URL('../out/vortex-redraw@2x.png', import.meta.url);
const svg = createVortexRedraw().toSVG({ includeGuides: false });
await writeFile(svgPath, svg);
const inspection = await renderSVG(svg, pngPath, { scale: 2, background: '#000000' });
console.log(`Wrote ${fileURLToPath(svgPath)}`);
console.log(`Rendered ${inspection.width}×${inspection.height} ${inspection.path}`);
