---
title: "Ovve"
category: embedded
repo: https://github.com/sperly/ovve
featured: true
order: 14
tags: ["Teensy 3", "WS2812", "nRF24", "Arduino", "Wearable"]
summary: "Wearable lights for student overalls: five LED strips with colour and sparkle effects, controlled from a wireless handheld remote."
---

Ovve is a lighting rig for a pair of Swedish student overalls (the *ovve*). Five strips of WS2812
LEDs, about a hundred in total, are sewn into the overalls and driven by a Teensy 3 with the
OctoWS2811 library.

## Effects

The working modes are a single colour, a slowly turning colour wheel, and sparkles in one colour,
the colour wheel or random colours. The code also has the start of more ambitious modes: a pulse
sensor so the lights beat with your heart, and an MSGEQ7 seven-band equalizer chip so they can react
to the music.

## The remote

A second Teensy 3 makes a handheld remote with a small DOG LCD, a rotary encoder and a menu system.
It talks to the overalls over an nRF24 radio at 2 Mbit/s with a small set/get message protocol, so
every mode, colour and speed can be changed on the go. Settings are saved in EEPROM, so the
overalls start up the way you left them.

The remote also has a TCS34725 colour sensor: hold it against something and the overalls pick up
that colour.
