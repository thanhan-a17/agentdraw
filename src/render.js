import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

export async function renderSVG(svg, destination, { scale = 1, background = '#ffffff' } = {}) {
  const renderer = new Resvg(svg, {
    background,
    fitTo: { mode: 'zoom', value: scale },
  });
  const image = renderer.render();
  const outputPath = destination instanceof URL ? fileURLToPath(destination) : destination;
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, image.asPng());
  return { width: image.width, height: image.height, path: outputPath };
}
