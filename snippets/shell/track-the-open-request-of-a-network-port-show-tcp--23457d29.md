---
title: "Track the open request of a network port (show TCP/UDP)"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: 23457d295ba382422ba538b05cb7dc3eea7b147f2df66530026c545df3b9edce
retrieved: 2026-12-11
---

# Track the open request of a network port (show TCP/UDP)

```bash
strace -f -e trace=network nc -lu 80
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
