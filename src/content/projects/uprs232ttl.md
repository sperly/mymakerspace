---
title: "uprs232ttl"
category: hardware
repo: https://github.com/sperly/uprs232ttl
featured: true
order: 12
image: ../../assets/projects/uprs232ttl.png
imageAlt: "Render of the uprs232ttl board in its case"
tags: ["Commodore 64", "Retro", "PCB"]
summary: "A TTL serial adapter for the Commodore 64 and 128 user port."
gallery:
  - src: ../../assets/projects/uprs232ttl-top.png
    alt: "The board from the top"
---

uprs232ttl plugs into the user port of a Commodore 64 or 128 and gives it a TTL serial port that is
pin compatible with common USB-serial adapters. That makes it easy to connect a C64 to a modern
computer, a Wi-Fi modem or another 8-bit machine.

## Design

The adapter is built around a CD4050 non-inverting CMOS buffer. It uses the user port's PB0 and
FLAG for receive, PA2 for transmit, and PB1 and PB6 for RTS and CTS.

Jumpers switch between null-modem and straight (controller to peripheral) wiring for both RX/TX and
CTS/RTS, enable the receive interrupt on FLAG, and choose whether the C64 powers the serial side.
The default settings are printed on the board.
