---
title: "Count lines of Python code excluding the virtualenv"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["wc", "find", "loc"]
sha256: da7481a1b539e63feea14a1ea0d88146b3163e12968b5cee0b8369ae536ea1f0
created: 2026-12-11
---

# Count lines of Python code excluding the virtualenv

Null-safe file list piped to a single line count.

```bash
find . -name '*.py' -not -path './.venv/*' -print0 | xargs -0 cat | wc -l
```
