import test from 'node:test';
import assert from 'node:assert/strict';
import { createVortexRedraw } from '../src/index.js';

test('creates a 64-blade radial vortex on a black field', () => {
  const drawing = createVortexRedraw();
  const svg = drawing.toSVG({ includeGuides: false });
  assert.match(svg, /id="background"/);
  assert.equal((svg.match(/id="blade-\d+"/g) ?? []).length, 64);
  assert.match(svg, /id="blade-0"/);
  assert.match(svg, /id="blade-63"/);
  assert.match(svg, /fill="#000000"/);
  assert.doesNotMatch(svg, /blade-light/);
  assert.match(svg, /fill="#[0-9a-f]{6}"/);
});
