---
title: "µLind"
category: hardware
repo: https://github.com/Microlind-Developers/microlind
featured: true
order: 2
image: ../../assets/projects/microlind.png
imageAlt: "3D render of the µLind motherboard"
tags: ["6309", "6809", "Retro", "KiCad", "Assembly", "C++"]
summary: "An 8-bit retro computer built around the Hitachi 6309, with banked memory, advanced interrupt handling and room for SID-style audio and 80-column video."
links:
  - label: "Hardware"
    url: https://github.com/Microlind-Developers/microlind-hw
  - label: "Software"
    url: https://github.com/Microlind-Developers/microlind-sw
  - label: "Simulator"
    url: https://github.com/Microlind-Developers/microlind-sim
gallery:
  - src: ../../assets/projects/microlind-sim.png
    alt: "The µLind simulator's debugger GUI"
  - src: ../../assets/projects/microlind-audio.png
    alt: "The audio expansion card"
---

µLind started in 2023, when a bag of old chips turned out to contain a Motorola 6809. Coming from
the 6502 and the Commodore 64, its "advanced" features were too interesting to leave alone, and the
idea of building a whole microcomputer around it took over.

## The wish list

- A 6x09 processor (the Hitachi 6309 won in the end)
- At least 1 MB of RAM, which means a banking system
- EEPROM for the BIOS and drivers
- A USB console port for debugging and a serial port for peripherals
- C64-compatible joystick ports and a PS/2 keyboard
- CompactFlash storage for the OS and programs
- Audio with that wonderful SID sound, and video in the spirit of the C128's 80-column chip
- All of it in a Mini-ITX form factor, just for fun

## Built in stages

To make faults easier to track down, the board grew in three stages. Stage 1 is the processor,
some unbanked RAM, the EEPROM, glue logic and a serial controller. Stage 2 adds the banking system,
more RAM, power and reset circuits, add-on ports for video and audio cards, an expansion port and a
parallel port for joysticks. Stage 3 adds the PS/2 interfaces and a CompactFlash add-on.

Video and audio didn't fit on the motherboard, so they live on add-on cards. That also makes it
easy to try different solutions.

## Software and simulator

The [software repo](https://github.com/Microlind-Developers/microlind-sw) holds the BIOS, a port
of Wozmon, the MLFS file system and MLOS, a small operating system that gives C programs stable
system calls. The [simulator](https://github.com/Microlind-Developers/microlind-sim) is a C++
6309/6809 emulator with the real memory mapper, serial, interrupt controller and CompactFlash
devices, and a Dear ImGui debugger. It even parses the PLD decode logic from the hardware design.

µLind is developed together with the Microlind-Developers group on GitHub.
