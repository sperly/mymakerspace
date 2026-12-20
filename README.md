# mymakerspace

The website for [mymakerspace.se](https://mymakerspace.se): a single page showcasing my projects.
Built with [Astro](https://astro.build) from Markdown files and deployed over FTP by GitHub Actions.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Add or edit a project

Each project is one Markdown file in `src/content/projects/`. The list is hand-curated: only what's
in that folder shows up.

```md
---
title: "PocketBrain"
category: hardware            # hardware | embedded | desktop | games
repo: https://github.com/sperly/pbrain
featured: true                # true = card in the grid, false = one line in the Archive
order: 2                      # position among featured cards
image: ../../assets/projects/pbrain-front.png   # optional, put images in src/assets/projects/
tags: ["ESP32-S3", "ESP-IDF"]
summary: "One or two sentences shown on the card."
---

Optional extra paragraph shown under the summary on featured cards.
```

Images are resized and converted to WebP at build time. Featured cards without an image get a
styled placeholder.

## Deploy

Every push to `main` builds the site and uploads `dist/` over FTPS. The workflow reads the
repository secrets `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`
(Settings → Secrets and variables → Actions).
