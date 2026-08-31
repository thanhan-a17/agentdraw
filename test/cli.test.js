import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

for (const preset of ['vortex', 'perspective']) {
  test(`CLI writes editable SVG and inspection PNG for the ${preset} preset`, () => {
    const output = mkdtempSync(join(tmpdir(), 'agentdraw-'));
    try {
      const stdout = execFileSync('node', ['bin/agentdraw.js', 'draw', '--preset', preset, '--out', output, '--scale', '2'], { encoding: 'utf8' });
      assert.match(stdout, new RegExp(`${preset}\\.svg`));
      assert.ok(existsSync(join(output, `${preset}.svg`)));
      assert.ok(existsSync(join(output, `${preset}@2x.png`)));
      assert.match(readFileSync(join(output, `${preset}.svg`), 'utf8'), preset === 'vortex' ? /id="blade-63"/ : /id="front-plane"/);
    } finally {
      rmSync(output, { recursive: true, force: true });
    }
  });
}
