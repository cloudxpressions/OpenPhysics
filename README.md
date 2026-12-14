# OpenPhysics

**See the laws of nature in motion.**

An open-source, browser-based physics laboratory and embeddable JavaScript simulation library for teachers, students and developers.

## Experiments (13 interactive labs)

| Experiment | Concepts |
| --- | --- |
| Refraction & wavefronts | Snell's law, refractive index, wavelength, total internal reflection |
| Projectile motion | Independent motion components, flight time, range and height |
| Simple pendulum | Small-angle oscillation, period, gravity and length |
| Vector addition | Components, resultant and direction |
| Uniform acceleration | Displacement and velocity graphs |
| Newton's second law and friction | Net force and acceleration |
| Mechanical energy | Free fall and energy conservation |
| Collisions | Momentum, restitution and kinetic energy |
| Circular motion | Tangential velocity, centripetal force |
| Travelling wave | Amplitude, wavelength and frequency |
| Ohm's law | Current, resistance and power |
| Plane mirror | Law of reflection |
| Convex lens | Real and virtual images |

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

Available IDs are listed in `src/curriculum.mjs`; see the [live lab](https://cloudxpressions.github.io/OpenPhysics/). No accounts, tracking, backend or API keys.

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
