---
title: "EnviroLind"
category: hardware
repo: https://github.com/sperly/EnviroLind
featured: true
order: 8
image: ../../assets/projects/envirolind.png
imageAlt: "Render of the round EnviroLind board from the front"
tags: ["ESP32-C6", "KiCad", "Sensors", "Battery"]
summary: "A small, round, battery-powered environment sensor for the home."
gallery:
  - src: ../../assets/projects/envirolind-back.png
    alt: "The back of the board"
---

EnviroLind is a compact sensor board for keeping an eye on the air at home. It is built around an
ESP32-C6, so it can talk Wi-Fi, Bluetooth and 802.15.4 (Thread and Zigbee).

## Sensors

There is room for an air temperature, humidity and pressure sensor, a light and UV sensor, and an
optional ENS160 air-quality (VOC) sensor. The VOC sensor draws more power, so it is only meant to run
while USB is connected.

## Power and interface

To fit as much energy as possible in the small round case, it uses an LPR653929 665 mAh LiPo cell,
which can deliver the ESP32's peak current. USB-C charges it and provides a serial link. There is an
RGB LED for status, a green power LED, a reset button and a user button, and an optional 3.3 V I²C
port for expansion.
