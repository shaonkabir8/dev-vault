---
title: "Prints the first 20 lines from .conf files"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: a50c469f40ece8f9d7cda40543352f07e0d3703c9f4d9886b60257d97f9d463f
retrieved: 2026-12-11
---

# Prints the first 20 lines from .conf files

```bash
perl -pe 'exit if $. > 20' *.conf
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
