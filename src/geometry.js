export const point = (x, y) => ({ x, y });
export const line = (a, b) => ({ a, b });

export function projectToVanishingPoint(origin, vanishingPoint, depth) {
  return point(
    origin.x + (vanishingPoint.x - origin.x) * depth,
    origin.y + (vanishingPoint.y - origin.y) * depth,
  );
}

export function intersectLines(first, second) {
  const x1 = first.a.x; const y1 = first.a.y;
  const x2 = first.b.x; const y2 = first.b.y;
  const x3 = second.a.x; const y3 = second.a.y;
  const x4 = second.b.x; const y4 = second.b.y;
  const denominator = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(denominator) < 1e-12) return null;
  const determinantA = x1 * y2 - y1 * x2;
  const determinantB = x3 * y4 - y3 * x4;
  return point(
    (determinantA * (x3 - x4) - (x1 - x2) * determinantB) / denominator,
    (determinantA * (y3 - y4) - (y1 - y2) * determinantB) / denominator,
  );
}

export function perspectiveBox({ front, vanishingPoint, depth }) {
  const topLeft = point(front.x, front.y);
  const topRight = point(front.x + front.width, front.y);
  const bottomRight = point(front.x + front.width, front.y + front.height);
  const bottomLeft = point(front.x, front.y + front.height);
  const frontFace = [topLeft, topRight, bottomRight, bottomLeft];
  const backFace = frontFace.map((corner) => projectToVanishingPoint(corner, vanishingPoint, depth));
  return {
    faces: {
      front: frontFace,
      top: [topLeft, topRight, backFace[1], backFace[0]],
      side: [topRight, bottomRight, backFace[2], backFace[1]],
    },
    depthEdges: frontFace.map((corner, index) => line(corner, backFace[index])),
    back: backFace,
  };
}
