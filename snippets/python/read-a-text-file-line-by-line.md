---
title: "Read a text file line by line"
category: python
language: python
license: repository
source: original
verification: "syntax-checked (python ast)"
tags: ["file", "pathlib"]
sha256: ec48c1fad15c8c4e8778ab402ddc9da5090c608c133c645d9b80e3cdad3df19a
created: 2026-12-11
---

# Read a text file line by line

Reads the whole file as UTF-8 and iterates lines.

```python
from pathlib import Path

for line in Path("data.txt").read_text(encoding="utf-8").splitlines():
    print(line)
```
