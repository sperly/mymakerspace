---
title: "HV-Can-ESP-Lab"
category: embedded
repo: https://github.com/sperly/HV-Can-ESP-Lab
featured: true
order: 11
tags: ["ESP32-C6", "ESP-IDF", "CAN bus", "Touch UI"]
summary: "A pocket CAN bus lab on a tiny ESP32-C6 touch board."
---

HV-Can-ESP-Lab turns a Waveshare ESP32-C6 board with a 1.47" touch display into a small tool for
poking at CAN buses. Its touch UI logs, sends and filters CAN 2.0 frames at 500 kbit/s, and prints
the same frames on USB serial so you can capture them on a PC.

## Two projects

- **hv_can_logger**: the full touch UI for logging, sending and filtering frames.
- **simple_example**: a headless sender that transmits a rising counter on ID 1337 once a second.
  Handy as the second node on a test bench.

## Hardware notes

The ESP32-C6 has a CAN controller but no transceiver, so a 3.3 V transceiver such as the
SN65HVD230 goes between the board and the bus. Both projects are built with ESP-IDF 6.0.
