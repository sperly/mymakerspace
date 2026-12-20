---
title: "µLind Simulator"
category: desktop
repo: https://github.com/Microlind-Developers/microlind-sim
featured: true
order: 3
image: ../../assets/projects/microlind-sim.png
imageAlt: "The µLind simulator's debugger, with registers, disassembly, memory and serial panels"
thumbFit: cover
tags: ["C++", "Dear ImGui", "SDL2", "6309", "Emulation"]
summary: "An HD6309/MC6809 simulator and debugger for the µLind computer, with the real board's memory map, devices and decode logic."
links:
  - label: "µLind computer"
    url: https://github.com/Microlind-Developers/microlind
gallery:
  - src: ../../assets/projects/microlind-vdc.png
    alt: "Output from the simulated 80-column video chip"
---

The µLind Simulator lets the [µLind](/projects/microlind/) software be written and debugged on a PC,
long before a new board revision is soldered. It models the HD6309 and MC6809 CPUs on a pluggable bus,
together with the same devices the real machine has.

## What it simulates

- The CPU, including the 6309's extra E, F, W, V and Q registers and native mode
- Banked RAM and ROM behind the µLind memory mapper
- The XR88C92 serial controller and the board's interrupt controller
- A CompactFlash card, backed by a raw disk image you can create with `dd`
- The board's PLD address decoding, parsed straight from the WinCUPL source files

The hardware layout lives in a plain config file. When it points at the PLD sources, the simulator
checks that the configured ROM, RAM, mapper, CompactFlash and serial ranges match what the logic
actually decodes, and can even route bus accesses through the decoded logic.

## The debugger

The GUI is built with Dear ImGui and SDL2. It can run, pause and reset, step by instruction or by
micro-step, step over calls, and run until an address or a return. A True Run mode runs at a real
1, 2 or 3 MHz on a worker thread while serial and other peripherals stay live.

Panels show registers and flags, disassembly with instruction bytes, editable memory and mapper
registers, the stack, serial RX and TX, breakpoints and watchpoints, an instruction trace, the
CompactFlash state, live PLD and bus decode, and an event log.

There is also a command-line version that loads ROM images as raw binary, Intel HEX or S-records.
