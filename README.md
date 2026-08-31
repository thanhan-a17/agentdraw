# AgentDraw

A parametric SVG construction library for agent-assisted drawing. It keeps relationships in source code and emits SVG only as the final, editable artifact.

## What it enforces

- named geometry rather than disconnected SVG coordinates;
- exact one-point perspective rays derived from a single vanishing point;
- construction guides separated from final artwork in SVG layers;
- deterministic inspection PNGs via `@resvg/resvg-js`.

## Run

```sh
npm test
npm run demo
```

The demo writes:

- `out/perspective-study.svg` — editable SVG with `guides` and `artwork` groups;
- `out/perspective-study@2x.png` — deterministic render for review.

## Source model

- `src/geometry.js` — points, lines, intersections, and one-point projection.
- `src/drawing.js` — SVG document/layer writer.
- `src/render.js` — resvg inspection renderer.
- `src/studies.js` — a fully parameterized one-point perspective study.
- `src/vortex.js` — a 64-blade radial construction with a three-lobed counterform.

This is deliberately a compact foundation. The next useful additions are named scalar dimensions/ratios, two-point perspective, Bézier continuity constraints, and path booleans.
