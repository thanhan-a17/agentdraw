const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const n = (value) => Number(value.toFixed(4));
const pointsToString = (points) => points.map(({ x, y }) => `${n(x)},${n(y)}`).join(' ');
const attrsToString = (attrs) => Object.entries(attrs).filter(([, value]) => value !== undefined && value !== null).map(([key, value]) => `${key}="${esc(value)}"`).join(' ');

export class Drawing {
  constructor({ width, height, title = 'AgentDraw construction', description = 'Parametric SVG drawing.' }) {
    this.width = width;
    this.height = height;
    this.title = title;
    this.description = description;
    this.guides = [];
    this.artwork = [];
  }

  guideLine(id, a, b, attrs = {}) {
    this.guides.push({ id, a, b, attrs });
    return this;
  }

  polygon(id, points, attrs = {}) {
    this.artwork.push({ id, points, attrs });
    return this;
  }

  toSVG({ includeGuides = true } = {}) {
    const guides = includeGuides ? this.guides.map(({ id, a, b, attrs }) => `<line id="${esc(id)}" data-agentdraw-role="guide" x1="${n(a.x)}" y1="${n(a.y)}" x2="${n(b.x)}" y2="${n(b.y)}" ${attrsToString({ stroke: '#8a8a8a', 'stroke-width': 1, 'stroke-dasharray': '4 5', ...attrs })}/>`).join('\n    ') : '';
    const artwork = this.artwork.map(({ id, points, attrs }) => `<polygon id="${esc(id)}" points="${pointsToString(points)}" ${attrsToString(attrs)}/>`).join('\n    ');
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(this.width)} ${n(this.height)}" width="${n(this.width)}" height="${n(this.height)}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(this.title)}</title>
  <desc id="desc">${esc(this.description)}</desc>
  <g id="guides" fill="none" aria-label="Construction guides">
    ${guides}
  </g>
  <g id="artwork" aria-label="Final artwork">
    ${artwork}
  </g>
</svg>
`;
  }
}
