# AgentDraw

A small, parametric SVG construction library for agent-assisted drawing.

AgentDraw preserves the relationships behind a drawing—named points, lines, projections, layers, and reusable studies—then emits standard editable SVG. It is for work where raw SVG coordinates stop being enough: perspective, proportion, repeated radial systems, and related parts that must move together.

## What it provides

- Named geometry instead of disconnected coordinates.
- Exact one-point perspective rays derived from a shared vanishing point.
- Separate `guides` and `artwork` groups in exported SVG.
- Deterministic PNG inspection renders through `@resvg/resvg-js`.
- A command-line renderer for the included perspective and vortex studies.

## Requirements

Node.js 22 or later.

## Run the examples

```sh
git clone https://github.com/thanhan-a17/agentdraw.git
cd agentdraw
npm ci
npm test
npm run demo
npm run redraw
```

The two example scripts produce editable SVG and inspection PNG files in `out/`:

- `perspective-study.svg` — a one-point perspective construction with visible guides.
- `vortex-redraw.svg` — a 64-blade radial construction with a three-lobed counterform.

## Command line

The local CLI writes both an editable SVG and a deterministic review render:

```sh
node bin/agentdraw.js draw --preset perspective --out ./out/review --scale 2
node bin/agentdraw.js draw --preset vortex --out ./out/review --scale 2
```

Each command prints the exact output paths and rendered dimensions as JSON. Valid presets are `perspective` and `vortex`; `--scale` must be a positive number.

## Use as a library

```js
import { createPerspectiveStudy, renderSVG } from './src/index.js';

const drawing = createPerspectiveStudy();
const svg = drawing.toSVG({ includeGuides: true });
await renderSVG(svg, './out/study@2x.png', { scale: 2, background: '#ffffff' });
```

`Drawing` produces editable SVG layers. Geometry helpers such as `point`, `line`, `intersectLines`, `projectToVanishingPoint`, and `perspectiveBox` let a drawing express its construction logic rather than hard-coding the final coordinates.

## Source map

- `src/geometry.js` — points, lines, intersections, and one-point projection.
- `src/drawing.js` — SVG document and layer writer.
- `src/render.js` — deterministic inspection renderer.
- `src/studies.js` — parameterized one-point perspective study.
- `src/vortex.js` — 64-blade radial construction.
- `examples/` — runnable studies.
- `test/` — geometry, SVG, rendering, demo, vortex, and CLI coverage.

## Scope

This is a foundation, not a general vector editor. The next meaningful constraints are named scalar dimensions and ratios, two-point perspective, Bézier continuity, and path booleans.

## License

[MIT](LICENSE)
