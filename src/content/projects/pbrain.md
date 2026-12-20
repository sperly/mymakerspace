---
title: "PocketBrain"
category: hardware
repo: https://github.com/sperly/pbrain
featured: true
order: 4
image: ../../assets/projects/pbrain-front.png
imageAlt: "Render of the PocketBrain enclosure from the front"
tags: ["ESP32-S3", "ESP-IDF", "OpenAI Realtime", "PHP", "3D printed"]
summary: "A one-handed, battery-powered voice assistant. Hold Talk to ask a question, then read the answer on a small OLED or hear it through the speaker."
gallery:
  - src: ../../assets/projects/pbrain-exploded.png
    alt: "Exploded view of the case, board and display"
---

PocketBrain is a pocket-sized assistant you use with one hand. Hold the Talk button and ask a
question. The answer appears on a 2.7" 256 × 128 OLED as it arrives and is read out through a small
speaker. A scroll wheel on the other side moves through the reply, the menus and earlier
conversations.

## How it works

The device connects over home Wi-Fi or a phone's hotspot and streams audio straight to OpenAI's
Realtime API over a secure WebSocket. A small PHP and MariaDB service handles the parts that
shouldn't live on the device: invite-only accounts, pairing a unit to its owner, short-lived
credentials, and the saved conversation history.

Conversations are kept until you delete them, and you can pick up an old thread from History. The
latest conversation is cached on the device, so pressing the wheel wakes it straight into reading
mode without turning on Wi-Fi or the microphone. A question that fails to upload is kept and can be
retried when the connection is back.

## Hardware

The prototype is built on an ESP32-S3 with an I²S MEMS microphone and a MAX98357A amplifier. It runs
on an 1800 mAh pouch cell inside a two-piece, 3D-printed PETG shell of about 105 × 48 × 20 mm.

## Desktop simulator

Before the hardware was ready, a Python/Tk simulator stood in for the device, with the same
buttons, screen and audio routing. It is also handy for testing the backend.
