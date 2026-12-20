---
title: "Meeting assistant"
category: desktop
repo: https://github.com/sperly/meeting-assistant
featured: true
order: 7
tags: ["Rust", "Linux", "ESP32", "Microsoft Graph", "BLE"]
summary: "A USB or Bluetooth desk lamp that shows your Microsoft Teams status at a glance, with a hardware mute button."
---

The meeting lamp tells everyone around you whether you're in a call, without anyone having to ask.
A small Linux service watches your Microsoft Teams presence and calendar and drives a lamp on the
desk. A hardware button on the lamp mutes you.

## What the colours mean

| Lamp | Meaning |
|------|---------|
| Solid green | Free |
| Solid yellow | A meeting starts soon |
| Flashing yellow | A meeting has started and you haven't joined, or the status is stale |
| Solid red | In a call |
| Flashing red | In a call, muted |

Leave a meeting early and the lamp turns green again. When you're idle, the button mutes the
speakers. In a call, or when a meeting is about to start, it mutes the microphone.

## How it's built

The service is written in Rust and runs as a systemd user unit after the desktop session and
PipeWire start. It signs in to Microsoft Graph with delegated, read-only permissions for presence
and calendar. If a working Graph connection or lamp link drops, you get one desktop notification,
not a stream of them.

The lamp is an ESP32 Feather with WS2812B LEDs and a button, talking a small protocol over USB
serial or Bluetooth LE. The [DeskCompanion](/projects/desk-companion/) dashboard speaks the same
protocol, so it can act as a meeting lamp too.
