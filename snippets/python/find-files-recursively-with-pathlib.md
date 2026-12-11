---
title: "Find files recursively with pathlib"
category: python
language: python
license: repository
source: original
verification: "syntax-checked (python ast)"
tags: ["pathlib", "glob"]
sha256: c2f4bafed219b0583b86886f517e035d8b2210b7aac6ab357365c836b55df0ca
created: 2026-12-11
---

# Find files recursively with pathlib

Skips anything inside a virtualenv.

```python
from pathlib import Path

for p in Path(".").rglob("*.py"):
    if ".venv" not in p.parts:
        print(p)
```
