---
title: "Print a row of characters across the terminal"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: b4b4ca4af001e4f1d6b15960ec9862a9fd1e5ef09e9eb62552d1c204b9b14030
retrieved: 2026-12-11
---

# Print a row of characters across the terminal

```bash
printf "%`tput cols`s" | tr ' ' '#'
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
