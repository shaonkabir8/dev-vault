---
title: "Track with child processes"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: 8c57cb8a2177ae9380f1a12ed50651cf862ea69dc00d83ab86cc340ad2c0231f
retrieved: 2026-12-11
---

# Track with child processes

```bash
# 1)
strace -f -p $(pidof glusterfsd)

# 2)
strace -f $(pidof php-fpm | sed 's/\([0-9]*\)/\-p \1/g')
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
