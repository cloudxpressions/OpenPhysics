# OpenPhysics

**See the laws of nature in motion.**

An open-source, browser-based physics laboratory and embeddable JavaScript simulation library for teachers, students and developers.

## First experiments

| Experiment | Concepts |
| --- | --- |
| Refraction & wavefronts | Snell's law, refractive index, wavelength, total internal reflection |
| Projectile motion | Independent motion components, flight time, range and height |
| Simple pendulum | Small-angle oscillation, period, gravity and length |

## Curriculum and public demo

Nine learning modules span mathematical tools through advanced physics. The chapter catalog distinguishes available experiments from planned chapters. See [GitHub Pages publishing instructions](docs/PUBLISHING.md).

## Run locally

Requires Node.js 20+ (no npm dependencies).

```sh
git clone https://github.com/cloudxpressions/OpenPhysics.git
cd OpenPhysics
npm test
npm start
```

Open http://localhost:4173. The site can also be hosted on any static web server.

## Embed a lab

Host this project, then use an iframe pointing to its URL:

```html
<iframe src="https://YOUR-HOST/?lab=refraction&embed=1"
  title="Refraction laboratory" width="100%" height="720"
  style="border:0" loading="lazy"></iframe>
```

Available IDs: refraction, projectile, pendulum. No accounts, tracking, backend or API keys.

## Architecture

- `src/physics.mjs`: independent, SI-unit physics models
- `src/curriculum.mjs`: ordered modules and chapter mapping
- `src/labs.mjs`: experiment metadata, controls, readings and canvas rendering
- `src/app.mjs`: experiment selection, lifecycle, controls and animation
- `tests/`: numerical regression tests using Node's built-in test runner

The initial version uses dependency-free ES modules and Canvas 2D. Three.js-based 3D views, TypeScript declarations and a packaged SDK are roadmap items, not current features.

## Scientific scope

Ideal homogeneous media; monochromatic plane waves; no absorption. Projectile motion neglects air resistance and assumes level ground. The pendulum uses the small-angle approximation and limits its initial amplitude to 15 degrees. Drawings are schematic unless noted.

See [roadmap](ROADMAP.md) and [contributing](CONTRIBUTING.md).

Created by Cloud Xpressions.
