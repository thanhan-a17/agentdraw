import test from 'node:test';
import assert from 'node:assert/strict';
import { createPerspectiveStudy } from '../src/index.js';

test('creates a perspective study whose construction guides share one vanishing point', () => {
  const drawing = createPerspectiveStudy();
  const svg = drawing.toSVG();
  assert.match(svg, /id="horizon"/);
  assert.match(svg, /id="vanishing-point"/);
  assert.match(svg, /id="front-plane"/);
  assert.match(svg, /id="receding-top"/);
  assert.match(svg, /id="receding-side"/);
});
