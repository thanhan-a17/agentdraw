import test from 'node:test';
import assert from 'node:assert/strict';
import { Drawing, point, perspectiveBox } from '../src/index.js';

test('exports an editable SVG with separated guide and artwork layers', () => {
  const drawing = new Drawing({ width: 640, height: 420, title: 'Perspective study' });
  const box = perspectiveBox({
    front: { x: 110, y: 145, width: 180, height: 150 },
    vanishingPoint: point(535, 170),
    depth: 0.32,
  });
  drawing.guideLine('horizon', point(30, 170), point(610, 170));
  drawing.polygon('front-plane', box.faces.front, { fill: '#111111' });
  drawing.polygon('top-plane', box.faces.top, { fill: '#555555' });
  const svg = drawing.toSVG();
  assert.match(svg, /<g id="guides"/);
  assert.match(svg, /<g id="artwork"/);
  assert.match(svg, /id="front-plane"/);
  assert.match(svg, /id="top-plane"/);
  assert.match(svg, /data-agentdraw-role="guide"/);
});
