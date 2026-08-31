import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { renderSVG } from '../src/index.js';

const outputDir = new URL('./fixtures/render/', import.meta.url);

test('renders SVG deterministically to an inspection PNG', async () => {
  rmSync(outputDir, { recursive: true, force: true });
  mkdirSync(outputDir, { recursive: true });
  const png = new URL('./fixture.png', outputDir);
  const result = await renderSVG('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="black"/></svg>', png, { scale: 4 });
  assert.equal(result.width, 160);
  assert.equal(result.height, 80);
  assert.ok(existsSync(png));
});
