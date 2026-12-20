---
title: "Glance"
category: desktop
repo: https://github.com/sperly/glance
featured: true
order: 10
image: ../../assets/projects/glance-screenshot.png
imageAlt: "Glance with a folder tree, a Markdown file in the editor and its rendered preview"
thumbFit: cover
tags: ["C++", "wxWidgets", "CMake"]
summary: "A portable desktop Markdown editor with a folder tree, tabbed editing and a live preview."
---

Glance is a lightweight Markdown editor for people who keep their notes as plain files. Open a
folder and every Markdown file in it shows up in a tree on the left. Each file opens in its own tab,
with a rendered preview beside it.

## Features

- Folder tree that scans recursively and skips hidden files
- Tabbed editing with syntax highlighting, search and replace, and unsaved-change markers
- Live preview in GitHub-flavoured or vanilla Markdown, chosen per document
- Markdown validation, printing and HTML export of the preview
- Opens a folder or file straight from the command line

## Built with

Glance is written in C++ with wxWidgets, so it looks native on Windows, macOS and Linux. It builds
with CMake, has a small core test suite, and uses clang-format with a Google-based style. CI builds
it on all three platforms.
