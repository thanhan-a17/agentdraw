const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const n = (value) => Number(value.toFixed(4));
const pointsToString = (points) => points.map(({ x, y }) => `${n(x)},${n(y)}`).join(' ');
const attrsToString = (attrs) => Object.entries(attrs).filter(([, value]) => value !== undefined && value !== null).map(([key, value]) => `${key}="${esc(value)}"`).join(' ');

export class Drawing {
  constructor({ width, height, title = 'AgentDraw construction', description = 'Parametric SVG drawing.' }) {
    this.width = width; this.height = height; this.title = title; this.description = description;
    this.guides = []; this.artwork = []; this.background = []; this.defs = [];
  }
  define(svg) { this.defs.push(svg); return this; }
  rect(id, x, y, width, height, attrs = {}, layer = 'artwork') {
    this[layer].push({ type: 'rect', id, x, y, width, height, attrs }); return this;
  }
  guideLine(id, a, b, attrs = {}) { this.guides.push({ type: 'line', id, a, b, attrs }); return this; }
  polygon(id, points, attrs = {}) { this.artwork.push({ type: 'polygon', id, points, attrs }); return this; }
  path(id, d, attrs = {}, layer = 'artwork') { this[layer].push({ type: 'path', id, d, attrs }); return this; }
  renderElement(element) {
    const { type, id, attrs } = element;
    if (type === 'line') return `<line id="${esc(id)}" data-agentdraw-role="guide" x1="${n(element.a.x)}" y1="${n(element.a.y)}" x2="${n(element.b.x)}" y2="${n(element.b.y)}" ${attrsToString({ stroke: '#8a8a8a', 'stroke-width': 1, 'stroke-dasharray': '4 5', ...attrs })}/>`;
    if (type === 'polygon') return `<polygon id="${esc(id)}" points="${pointsToString(element.points)}" ${attrsToString(attrs)}/>`;
    if (type === 'rect') return `<rect id="${esc(id)}" x="${n(element.x)}" y="${n(element.y)}" width="${n(element.width)}" height="${n(element.height)}" ${attrsToString(attrs)}/>`;
    return `<path id="${esc(id)}" d="${esc(element.d)}" ${attrsToString(attrs)}/>`;
  }
  toSVG({ includeGuides = true } = {}) {
    const defs = this.defs.length ? `<defs>\n    ${this.defs.join('\n    ')}\n  </defs>` : '';
    const background = this.background.map((item) => this.renderElement(item)).join('\n    ');
    const guides = includeGuides ? this.guides.map((item) => this.renderElement(item)).join('\n    ') : '';
    const artwork = this.artwork.map((item) => this.renderElement(item)).join('\n    ');
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(this.width)} ${n(this.height)}" width="${n(this.width)}" height="${n(this.height)}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(this.title)}</title>
  <desc id="desc">${esc(this.description)}</desc>
${defs ? `  ${defs}\n` : ''}  <g id="background">${background}</g>
  <g id="guides" fill="none" aria-label="Construction guides">${guides}</g>
  <g id="artwork" aria-label="Final artwork">${artwork}</g>
</svg>
`;
  }
}
