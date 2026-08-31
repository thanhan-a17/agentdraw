import { Drawing } from './drawing.js';

const polar = (cx, cy, radius, angle) => ({ x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) });
const fmt = (p) => `${p.x.toFixed(3)} ${p.y.toFixed(3)}`;
const grey = (value) => `#${Math.round(Math.max(10, Math.min(255, value))).toString(16).padStart(2, '0').repeat(3)}`;

export function createVortexRedraw({ width = 1200, height = 900, blades = 64 } = {}) {
  const cx = width / 2;
  const cy = height * 0.525;
  const outerBase = 194;
  const rootBase = 103;
  const drawing = new Drawing({
    width, height,
    title: 'AgentDraw — radial vortex reconstruction',
    description: 'A 64-blade directional radial construction with tapered blades and a three-lobed central counterform.'
  });
  drawing.rect('background', 0, 0, width, height, { fill: '#000000' }, 'background');
  const step = Math.PI * 2 / blades;
  for (let i = 0; i < blades; i += 1) {
    const a = -Math.PI / 2 + i * step;
    const outerA = a - 0.42;
    const rootRadius = rootBase + 25 * Math.sin(3 * a);
    const outerRadius = outerBase + 4 * Math.sin(3 * (a - 0.16));
    const outerLeft = polar(cx, cy, outerRadius, outerA - 0.014);
    const outerRight = polar(cx, cy, outerRadius, outerA + 0.014);
    const rootLeft = polar(cx, cy, rootRadius, a - 0.012);
    const rootRight = polar(cx, cy, rootRadius, a + 0.012);
    const c1 = polar(cx, cy, (outerRadius + rootRadius) * 0.5, a - 0.27);
    const c2 = polar(cx, cy, (outerRadius + rootRadius) * 0.5, a - 0.13);
    const d = `M ${fmt(rootLeft)} Q ${fmt(c1)} ${fmt(outerLeft)} Q ${fmt(polar(cx, cy, outerRadius + 1, outerA))} ${fmt(outerRight)} Q ${fmt(c2)} ${fmt(rootRight)} Q ${fmt(polar(cx, cy, rootRadius * 0.99, a + 0.045))} ${fmt(rootLeft)} Z`;
    const light = 32 + 210 * Math.pow((1 + Math.sin(a - 0.45)) / 2, 1.5);
    drawing.path(`blade-${i}`, d, { fill: grey(light) });
  }
  return drawing;
}
