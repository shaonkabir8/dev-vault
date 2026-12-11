---
title: "Capture only HTTP GET and POST packets"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: 111dd6a3bf33950d46a12e0660294b460e0de6005691b8e1ecf49cb3fb020602
retrieved: 2026-12-11
---

# Capture only HTTP GET and POST packets

```bash
tcpdump -ei eth0 -s 0 -A -vv \
'tcp[((tcp[12:1] & 0xf0) >> 2):4] = 0x47455420' or 'tcp[((tcp[12:1] & 0xf0) >> 2):4] = 0x504f5354'
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
