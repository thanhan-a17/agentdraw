#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createPerspectiveStudy, createVortexRedraw, renderSVG } from '../src/index.js';

const usage = 'Usage: agentdraw draw --preset <perspective|vortex> --out <directory> [--scale <number>]';
const args = process.argv.slice(2);
const getOption = (name, fallback) => {
  const index = args.indexOf(name);
  return index === -1 ? fallback : args[index + 1];
};

if (args[0] !== 'draw') throw new Error(usage);
const preset = getOption('--preset');
const destination = getOption('--out');
const scale = Number(getOption('--scale', '2'));
const factories = { perspective: createPerspectiveStudy, vortex: createVortexRedraw };
if (!factories[preset] || !destination || !Number.isFinite(scale) || scale <= 0) throw new Error(usage);

const out = resolve(destination);
await mkdir(out, { recursive: true });
const svg = factories[preset]().toSVG({ includeGuides: preset === 'perspective' });
const svgPath = resolve(out, `${preset}.svg`);
const pngPath = resolve(out, `${preset}@${scale}x.png`);
await writeFile(svgPath, svg);
const inspection = await renderSVG(svg, pngPath, { scale, background: '#000000' });
console.log(JSON.stringify({ preset, svg: svgPath, png: pngPath, width: inspection.width, height: inspection.height }));
