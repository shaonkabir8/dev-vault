---
title: "Lists all listening ports together with the PID of the associated process"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: 0c49ae592bd3ed15c768f43a2e694cd81ef230fff069a9e0f798d4da91fcd2c4
retrieved: 2026-12-11
---

# Lists all listening ports together with the PID of the associated process

```bash
lsof -Pan -i tcp -i udp
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
