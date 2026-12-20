---
title: "SlimLight"
category: hardware
repo: https://github.com/sperly/light-bar
featured: true
order: 13
image: ../../assets/projects/slim-light-controller.png
imageAlt: "Plot of the SlimLight controller board, revision C"
tags: ["ATtiny84", "ATmega32U4", "WS2812B", "KiCad"]
summary: "A simple, modular light bar built from slim WS2812B LED boards and a tiny AVR controller."
gallery:
  - src: ../../assets/projects/slim-light-board.png
    alt: "A slim LED board with four WS2812B LEDs"
---

SlimLight is a modular lighting frame made of thin LED boards. Each slim board carries four WS2812B
RGB LEDs, and the boards chain together into a bar or a frame of whatever length you need.

## Boards

- **SlimLight controller** (revision C): a small board with an ATtiny84 that drives the LED chain
  and changes the light with simple effects. It is programmed over a 6-pin AVR ISP header and has
  screw terminals for power and the LED data line.
- **Slim LED board**: a long, narrow strip with four WS2812B LEDs.
- **Main board**: a variant with an ATmega32U4, micro-USB and a push button built into the bar
  itself.
- **Quad extension**: a board for building out in four directions.

The firmware is written as an Arduino sketch for the ATtiny core. The boards were designed in KiCad,
and Gerber files are in the repo, ready to order.
