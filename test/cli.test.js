import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

test('CLI writes editable SVG and inspection PNG for the vortex preset', () => {
  const output = mkdtempSync(join(tmpdir(), 'agentdraw-'));
  try {
    const stdout = execFileSync('node', ['bin/agentdraw.js', 'draw', '--preset', 'vortex', '--out', output], { encoding: 'utf8' });
    assert.match(stdout, /vortex\.svg/);
    assert.ok(existsSync(join(output, 'vortex.svg')));
    assert.ok(existsSync(join(output, 'vortex@2x.png')));
    assert.match(readFileSync(join(output, 'vortex.svg'), 'utf8'), /id="blade-63"/);
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
