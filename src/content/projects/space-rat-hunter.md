---
title: "Space Rat Hunter"
category: games
repo: https://github.com/sperly/space_rat_hunter
featured: true
order: 15
image: ../../assets/projects/space-rat-hunter.jpg
imageAlt: "Space Rat Hunter title art: a space marine fighting armoured rats on a rocky planet"
thumbFit: cover
tags: ["C++", "raylib", "CMake", "Flatpak"]
summary: "A top-down 2D shooter where you clear space stations of rats, with pickups, high scores and rebindable tank-style controls."
---

Space Rat Hunter is a small top-down shooter written in C++ with raylib. You are a hunter dropped
into a space station full of rats, and your job is to clear it out.

## Playing

The controls are tank-style: forward and back move you, and turning rotates the world around you,
so the player always stays in the middle of the screen. Hold fire to shoot in the direction you're
facing. Every key can be rebound in the settings.

Rats spawn at random, never too close to you. Three pickups help along the way: **Multishot**,
**Speed** and a bigger **Radius**. Your best runs are saved to a local high-score table.

## Under the hood

Levels are plain text tilemaps, so new ones are easy to write. A Python script generates the
placeholder graphics atlas and sound effects and packs them into an `rres` resource file, and the
build turns an asset manifest into typed asset IDs in C++. It builds with CMake, installs like a
normal Linux app, and comes with a Flatpak manifest.
