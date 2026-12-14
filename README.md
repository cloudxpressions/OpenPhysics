# OpenPhysics

**Run a physics experiment in your browser.**

[3D pendulum](https://cloudxpressions.github.io/OpenPhysics/) · [Metre bridge](https://cloudxpressions.github.io/OpenPhysics/?practical=1) · [Tangent galvanometer](https://cloudxpressions.github.io/OpenPhysics/?practical=2) · [Potentiometer](https://cloudxpressions.github.io/OpenPhysics/?practical=3)

See the [practical plan and limitations](docs/PRACTICALS.md). These four benches use Three.js on demand from jsDelivr and browser-local observation books. The numerical models and regression tests run without network access.

An open-source, browser-based physics laboratory and embeddable JavaScript simulation library for teachers, students and developers.

## 34 chapters · 204 graph experiments and 13 illustrated labs

[Chapter tracker](docs/PROGRESS.md) · [English](https://cloudxpressions.github.io/OpenPhysics/?lab=orbit) · [தமிழ்](https://cloudxpressions.github.io/OpenPhysics/?lab=orbit&lang=ta)

Every chapter includes an original reasoning challenge with a worked solution. Use Graph values for a numerical table including the current point. Each graph uses x as the horizontal variable and b as a second control. Units appear at each input. The dashed curve keeps the starting b for comparison. Integer domains use dots. The y axis rescales, so compare numerical readings when changing parameters. Graphs represent mathematical models, not additional animations.

### Illustrated labs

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

Nine learning modules span mathematical tools through advanced physics. The chapter catalog covers school physics through undergraduate introductions. See [GitHub Pages publishing instructions](docs/PUBLISHING.md).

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

- `src/models.mjs` and `src/graphs.mjs`: bilingual chapter notes, analytic models, units and graph rendering
- `src/helix.mjs`: optional Three.js helix view loaded on demand from jsDelivr (requires network and WebGL). Try `?lab=helix&lang=ta&embed=1`.
- `docs/preview.html`: phone-width frames for visual checks

Run `npm test` before adding a model. Include a numeric reference, limits and units. Keep discrete inputs integral and add an independent identity when possible.

## Scientific scope

Ideal homogeneous media; monochromatic plane waves; no absorption. Projectile motion neglects air resistance and assumes level ground. The pendulum uses the small-angle approximation and limits its initial amplitude to 15 degrees. Drawings are schematic unless noted.

See [roadmap](ROADMAP.md) and [contributing](CONTRIBUTING.md).

Created by Cloud Xpressions.
