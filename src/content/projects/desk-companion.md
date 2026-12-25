---
title: "DeskCompanion"
category: embedded
repo: https://github.com/sperly/desk-companion
featured: true
order: 1
image: ../../assets/projects/dc-midnight.png
imageAlt: "DeskCompanion's first page in the Midnight theme: flip clock, analogue clock and weather"
thumbFit: cover
tags: ["ESP32-P4", "ESP-IDF", "LVGL", "C"]
summary: "An always-on desk dashboard on a wide 8.8\" touch screen, with glanceable widgets for mail, Spotify, weather, news, clocks and a calendar."
parts:
  - role: "Display"
    name: "Waveshare 8.8\" DSI Touch-A, 480 × 1920"
    url: https://www.waveshare.com/8.8-dsi-touch-a.htm
  - role: "Board"
    name: "Guition JC-ESP32P4-M3-DEV (ESP32-P4 with ESP32-C6)"
    url: https://www.aliexpress.com/item/1005009494900916.html
  - role: "Alternative"
    name: "Waveshare ESP32-P4-Module-DEV-KIT"
    url: https://docs.waveshare.com/ESP32-P4-Module-DEV-KIT
    note: "Might work instead of the Guition board. Not tested."
gallery:
  - src: ../../assets/projects/dc-aurora.png
    alt: "The Aurora theme"
  - src: ../../assets/projects/dc-paper.png
    alt: "The Paper theme"
  - src: ../../assets/projects/dc-clocks.png
    alt: "World clock, calendar and stopwatch"
  - src: ../../assets/projects/dc-sun-moon.png
    alt: "Sun times, moon phase and a calculator"
---

DeskCompanion is a dashboard that lives on the desk next to the keyboard. It uses a Waveshare 8.8"
DSI touch display mounted sideways, giving a long 1920 × 480 strip that fits under a monitor. Pages
of widgets slide sideways: a flip clock, an analogue dial, the weather for the next few days,
unread Gmail, Spotify's now playing with album art and the queue, news headlines, world clocks, a
calendar with week numbers, sun and moon times, a stopwatch and a calculator.

## Hardware

The brain is a Guition JC-ESP32P4-M3-DEV board: an ESP32-P4 with 32 MB of PSRAM and 16 MB of flash,
plus an ESP32-C6 co-processor for Wi-Fi and Bluetooth LE. A microSD card holds the album-art cache
and a `DESK.CFG` settings file, and an ES8311 codec plays a sound when new mail arrives.

## Software

The firmware is written for ESP-IDF 6.1 with LVGL 9.6, using a fork of LVGL with rendering
speedups for the wide screen. Every widget is its own folder with its own on/off switch, so a
widget that is turned off isn't even compiled. There are nine colour themes, from Midnight and
Aurora to Amber, Matrix and Paper.

Every setting can be changed in three ways: on the touch screen, over the serial console, or by
editing `DESK.CFG` on the SD card.

## PC simulator

The same UI and widgets also build as an SDL app on a PC, with the mouse as touch. That made it
possible to design the whole interface before the display arrived, and it can render screenshots
of every page in every theme. The images on this page come from it.

The Meeting widget pairs with the [meeting lamp](/projects/meeting-assistant/) over Bluetooth, so
the dashboard can show when you're in a Teams call.
