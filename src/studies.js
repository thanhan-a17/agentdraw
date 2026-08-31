import { Drawing } from './drawing.js';
import { point, perspectiveBox } from './geometry.js';

export function createPerspectiveStudy() {
  const width = 720;
  const height = 460;
  const vanishingPoint = point(590, 185);
  const box = perspectiveBox({
    front: { x: 132, y: 155, width: 230, height: 185 },
    vanishingPoint,
    depth: 0.44,
  });
  const drawing = new Drawing({
    width,
    height,
    title: 'AgentDraw — one-point perspective study',
    description: 'A parametric construction showing a front plane and its receding top and side planes.'
  });
  drawing
    .guideLine('horizon', point(38, vanishingPoint.y), point(width - 38, vanishingPoint.y), { stroke: '#9c9c9c' })
    .guideLine('vanishing-point', point(vanishingPoint.x - 8, vanishingPoint.y), point(vanishingPoint.x + 8, vanishingPoint.y), { stroke: '#e74c3c', 'stroke-width': 2, 'stroke-dasharray': 'none' })
    .guideLine('top-left-ray', box.depthEdges[0].a, vanishingPoint)
    .guideLine('top-right-ray', box.depthEdges[1].a, vanishingPoint)
    .guideLine('bottom-right-ray', box.depthEdges[2].a, vanishingPoint)
    .guideLine('bottom-left-ray', box.depthEdges[3].a, vanishingPoint)
    .polygon('front-plane', box.faces.front, { fill: '#111111' })
    .polygon('receding-top', box.faces.top, { fill: '#595959' })
    .polygon('receding-side', box.faces.side, { fill: '#2e2e2e' });
  return drawing;
}
