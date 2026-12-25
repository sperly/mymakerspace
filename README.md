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
featured: true                # true = row with thumbnail + its own page, false = one line in the Archive
order: 3                      # position in the list
image: ../../assets/projects/pbrain-front.png   # optional; put images in src/assets/projects/
imageAlt: "Render of the PocketBrain enclosure"
thumbFit: contain             # contain (renders on white) or cover (screenshots)
tags: ["ESP32-S3", "ESP-IDF"]
summary: "One or two sentences shown in the list and at the top of the page."
links:                        # optional extra buttons on the project page
  - label: "Simulator"
    url: https://github.com/...
parts:                        # optional "Parts used" box on the project page
  - role: "Display"
    name: "Waveshare 8.8\" DSI Touch-A"
    url: https://www.waveshare.com/8.8-dsi-touch-a.htm
    note: "Optional extra line"
gallery:                      # optional extra images under the write-up
  - src: ../../assets/projects/pbrain-exploded.png
    alt: "Exploded view"
---

The longer write-up, in Markdown. It becomes the page at /projects/<file name>/.
```

Images are resized and converted to WebP at build time. Projects without an image get a category
icon in the list.

The About page is `src/pages/about.md`. The site title and tagline are in `src/site.ts`, and
colours and fonts in `src/styles/global.css`.

## Deploy

Every push to `main` builds the site and uploads `dist/` into the `public/` folder on the server
over FTPS. The workflow reads the repository secrets `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`
(Settings → Secrets and variables → Actions). If the host only supports plain FTP, add a repository
variable `FTP_PROTOCOL` with the value `ftp`.

The upload only sends changed files, and it does not delete anything on the server that the site
doesn't contain, apart from files it uploaded itself earlier.
