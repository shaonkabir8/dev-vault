---
title: "Read input from a file and report number of lines and characters"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: f97de12d21b78a43e4ebe5dc7583375c2c03753888c85e16544eccd42afc11ba
retrieved: 2026-12-11
---

# Read input from a file and report number of lines and characters

```bash
perl -lne '$i++; $in += length($_); END { print "$i lines, $in characters"; }' filename
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
