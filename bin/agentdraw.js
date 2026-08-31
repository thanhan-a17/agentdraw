#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createVortexRedraw, renderSVG } from '../src/index.js';

const [, , command, ...args] = process.argv;
const value = (flag) => {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
};

if (command !== 'draw' || value('--preset') !== 'vortex' || !value('--out')) {
  console.error('Usage: agentdraw draw --preset vortex --out <directory>');
  process.exit(1);
}

const output = resolve(value('--out'));
await mkdir(output, { recursive: true });
const svg = createVortexRedraw().toSVG({ includeGuides: false });
const svgPath = resolve(output, 'vortex.svg');
const pngPath = resolve(output, 'vortex@2x.png');
await writeFile(svgPath, svg);
const inspection = await renderSVG(svg, pngPath, { scale: 2, background: '#000000' });
console.log(`Wrote ${svgPath}`);
console.log(`Rendered ${inspection.width}×${inspection.height} ${pngPath}`);
