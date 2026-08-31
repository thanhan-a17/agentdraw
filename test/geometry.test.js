import test from 'node:test';
import assert from 'node:assert/strict';
import {
  point,
  line,
  projectToVanishingPoint,
  intersectLines,
  perspectiveBox,
} from '../src/index.js';

test('projects a point along the exact ray to its vanishing point', () => {
  const p = projectToVanishingPoint(point(100, 200), point(500, 100), 0.25);
  assert.deepEqual(p, point(200, 175));
});

test('intersects two non-parallel construction lines', () => {
  const hit = intersectLines(line(point(0, 0), point(100, 100)), line(point(0, 100), point(100, 0)));
  assert.deepEqual(hit, point(50, 50));
});

test('builds a one-point perspective box with all depth edges converging', () => {
  const box = perspectiveBox({
    front: { x: 100, y: 140, width: 180, height: 140 },
    vanishingPoint: point(520, 170),
    depth: 0.34,
  });
  assert.equal(box.faces.front.length, 4);
  assert.equal(box.faces.top.length, 4);
  assert.equal(box.faces.side.length, 4);
  for (const edge of box.depthEdges) {
    const cross = (edge.b.x - edge.a.x) * (170 - edge.a.y) - (edge.b.y - edge.a.y) * (520 - edge.a.x);
    assert.ok(Math.abs(cross) < 1e-9);
  }
});
