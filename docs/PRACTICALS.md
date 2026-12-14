# OpenPhysics practical laboratory

The home page opens the [simple pendulum](https://cloudxpressions.github.io/OpenPhysics/?practical=pendulum). The selector also opens the three available Class XII benches. Select **Concepts & graphs** for the [chapter library](https://cloudxpressions.github.io/OpenPhysics/?lab=refraction). A formula plot, camera angle, or parameter preset does not count as a separate practical.

## Class XII build order

Based on the supplied Tamil Nadu Higher Secondary Second Year Physics, Vol I, printed p. 287 and practical examination tasks on p. 318. Vol II units 6, 7 and 10 support the optics and electronics benches. All models and lesson text here are original. The textbook PDFs are not redistributed.

| No. | Practical and printed pages | Student actions and evidence | Status and next work |
|---|---|---|---|
| 1 | [Metre bridge](https://cloudxpressions.github.io/OpenPhysics/?practical=1) · 288–290 | Test opposite ends, find four nulls, reverse the gaps, repeat, correct six diameter readings, calculate resistivity. | Working model. The wire length is given. Upgrade the screw-gauge readings to a separate manipulable instrument. |
| 2 | [Tangent galvanometer](https://cloudxpressions.github.io/OpenPhysics/?practical=2) · 291–293 | Align the coil, choose four currents, reverse polarity, infer the horizontal field. | Working model. Ideal matching pointer ends and known coil radius. Add levelling and thread measurement. |
| 3 | [Potentiometer](https://cloudxpressions.github.io/OpenPhysics/?practical=3) · 294–295 | Select each cell and find both nulls at each of three gradients. Compare EMFs from matched pairs. | Working model. Add a multi-wire board and physical DPDT switch. |
| 4 | Prism spectrometer · 296–299 | Focus the slit, level the prism, measure reflected positions on both faces, turn through minimum deviation. Use verniers A and B and calculate n. | Next. Check angle wrapping, Snell refraction and stationarity at minimum deviation. |
| 5 | Grating spectrometer · 300–302 | Set normal incidence. Centre each spectral line on both sides and record both verniers. Infer four wavelengths. | Planned. Verify order limits and d sin θ = mλ. |
| 6 | PN junction · 303–305 | Select meter ranges, connect both bias directions, adjust the supply, log voltage and current, identify knee and local forward resistance. | Planned. Check polarity, units and slopes over stated intervals. |
| 7 | Zener diode · 306–309 | Reverse the device, sweep through the breakdown region using the series resistor. Record the reverse threshold. | Planned. Test current limiting, forward and reverse regions. |
| 8 | Common-emitter transistor · 310–313 | Set base and collector supplies. Hold VCE, then IB, to take input, output and transfer data. Estimate small-signal resistances and gain. | Planned. Check cutoff, saturation, active regime and bias-point dependence. |
| 9 | Logic ICs · 313–315 | Fit AND, OR, NOT, NAND, NOR and XOR ICs. Connect supply, ground, inputs and output. Predict LEDs before toggling and fill truth tables. | Planned. Check all input states and distinct pinouts. |
| 10 | De Morgan · 316–317 | Assemble both sides of each identity, toggle all four inputs and compare pairs of LEDs. | Planned. Check all eight comparisons and deliberate miswiring. |

## Mechanics and wider chapter queue

[Simple pendulum](https://cloudxpressions.github.io/OpenPhysics/?lab=pendulum) is an additional practical. Pull the bob, move the clamp, rotate the view, compare mass, damping and gravity, time cycles, and export the notebook. Try 0.25 m and 1 m at 10° without drag. Their periods should have ratio 1:2. Compare 60° against the small-angle approximation.

The following are proposed extensions, separate from the ten textbook practicals. Build each as a physical task with adjustable equipment, readings, an error check and a result.

| Module | Planned investigations |
|---|---|
| Mathematical tools | Vernier callipers, screw gauge, spherometer, measurement uncertainty, force-table vector addition, graph slope from trolley data |
| Mechanics | Ticker tape, inclined track, ballistic-free water jet trajectory, friction block, pulley balance, coupled carts, moments, rolling bodies, orbital timing |
| Matter and thermal physics | Young modulus, pressure tube, Archimedes balance, capillary rise, viscosity, calorimetry, expansion, cooling curve, gas piston |
| Oscillations and waves | Pendulum (available), coupled pendulums, spring oscillator, sonometer, resonance column, ripple tank, beats |
| Electricity | Electroscope, field mapping, capacitor charging, meter calibration, series and parallel networks, internal resistance, bridge and potentiometer (available) |
| Magnetism and induction | Tangent galvanometer (available), solenoid, moving magnet and coil, transformer, series RLC resonance, polarisation |
| Optics | Pins and mirror, glass slab, convex lens bench, concave mirror, prism, grating, interference, diffraction, telescope |
| Modern physics | Photoelectric cell, spectra, statistical decay with counters, diode trainer, transistor trainer, IC breadboard |
| Undergraduate extensions | Light clock, optical analogue of a potential well, damped oscillator data fitting, numerical integration error |

## Bench design and validation

- Move controls with a pointer or use labelled native inputs. Record actual readings before showing derived results. A disconnected meter must never count as a null.
- For each new apparatus, test known values, reversed and invalid settings, limiting cases, keyboard operation, a narrow phone layout, Tamil text, and a complete trial. Compare against an independent physical identity.
- Electrical benches model pre-connected circuits. Rendered leads are schematic. Meter deflection is a bounded relative indication, not a calibrated current. There is no wire-placement or fault simulation yet.
- The pendulum uses a point bob, massless string, constant g and optional linear drag. RK4 steps at most 1/480 s. Angles are limited to ±75°. The automatic clock interpolates same-side turning points. The manual stopwatch uses simulation time. Pausing freezes both. The small-angle gravity estimate is intentionally uncorrected.
- Observations stay in local browser storage where available. Use CSV to keep a copy. Changing a setting resets an unrecorded trial. Use `&lang=ta` and `&embed=1` on practical links for Tamil and iframe mode. WebGL and access to the pinned Three.js module on jsDelivr are needed for the 3D models.
