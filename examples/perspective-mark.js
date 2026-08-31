import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createPerspectiveStudy, renderSVG } from '../src/index.js';

const svgPath = new URL('../out/perspective-study.svg', import.meta.url);
const pngPath = new URL('../out/perspective-study@2x.png', import.meta.url);
const drawing = createPerspectiveStudy();
const svg = drawing.toSVG();
await writeFile(svgPath, svg);
const inspection = await renderSVG(svg, pngPath, { scale: 2, background: '#ffffff' });
console.log(`Wrote ${fileURLToPath(svgPath)}`);
console.log(`Rendered ${inspection.width}×${inspection.height} ${inspection.path}`);
