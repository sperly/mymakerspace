---
title: "Ultima Orrery"
category: desktop
repo: https://github.com/sperly/ultima-orrery
featured: true
order: 5
image: ../../assets/projects/orrery-moon.jpg
imageAlt: "The solar system seen from the Moon: the planets trace loops on loops around it"
thumbFit: cover
tags: ["C++20", "OpenGL 4.5", "Dear ImGui", "GLFW"]
summary: "A 3D orrery that shows how the solar system moves as seen from any body you choose."
gallery:
  - src: ../../assets/projects/orrery-earth.jpg
    alt: "Centered on Earth: the planets' retrograde loops"
---

Ultima Orrery answers a simple question: what does the solar system's motion look like if you stand
somewhere else? Pick the Moon as the center and the planets trace loops on loops around it. Pick
Earth and you get the retrograde loops of the old Ptolemaic models. Pick Io and Jupiter's other
moons draw spirographs.

The physics is real. Only the reference frame changes, and sizes and distances are exaggerated or
compressed (adjustably) so it all fits on screen.

## Things to try

- Center on any of 24 bodies, with a smooth animated switch between frames
- Speed time up, slow it down or run it backwards, and jump to any date
- Turn on polar axes to see Earth's tilt, Uranus lying on its side and Venus spinning backwards
- Stand on a body's surface in first-person view and watch Earth hang in the Moon's sky
- Record smooth videos or render single frames from the command line

## Under the hood

Positions come from analytic ephemerides in double precision: JPL's approximate planet positions,
a truncated Meeus series for the Moon, and mean elements for 13 other moons, fitted to 30 years of
JPL Horizons data. Tests compare the results with Horizons, within 0.1° for planets and 0.5° for
moons.

Trails are sampled on a fixed time grid with spacing that adapts to the fastest motion in view.
When you change frame, every point morphs smoothly from the old frame to the new one.

It is written in C++20 with OpenGL 4.5, GLFW and Dear ImGui, and builds on Linux and Windows. The
images here were rendered with its built-in screenshot mode.
