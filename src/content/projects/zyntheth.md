---
title: "Zyntheth"
category: hardware
repo: https://github.com/sperly/Zyntheth
featured: true
order: 8
image: ../../assets/projects/zyntheth.png
imageAlt: "Block diagram of the Zyntheth's boards and buses"
tags: ["Teensy 4.1", "FM synthesis", "MIDI", "KiCad"]
summary: "A 16-voice FM synthesizer with 4 to 6 operators, in the spirit of the DX7."
---

Zyntheth is a design for an FM synthesizer in the tradition of the Yamaha DX9 and DX7: 4 to 6
operators per voice in several algorithm configurations, and 16 voices of polyphony.

## Sound

- Its own envelope, detune, volume and pan for each operator, plus a general envelope
- A filter and a 5-band parametric equalizer
- Effects: chorus, reverb, echo and delay, bitcrusher, granular and more
- Two configurable LFOs for frequency, detune or volume
- An arpeggiator

## Hardware

The synth is split over five boards. A power board turns a micro-USB phone charger into 3.3 V. A UI
board has a 3.5" touch LCD and a Teensy 4.1 with extra flash for graphics, and an encoder board adds
five rotary encoders. An audio board has a second Teensy 4.1 with 16 MB of PSRAM for effects and a
PCM5102A DAC for stereo out. An interface board has a third Teensy 4.1 with Ethernet and handles
DIN MIDI in, thru and out, USB MIDI and RTP-MIDI over the network.

The boards talk over a shared CAN bus, with SPI and QSPI for the fast local links.
