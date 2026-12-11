---
title: "Replace text across many files (GNU sed)"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["sed", "grep", "refactor"]
sha256: 399848b1bcdfa9500af5b37dc07415ec0a0ecf8f77daad8d6da3498b62a7dfe0
created: 2026-12-11
---

# Replace text across many files (GNU sed)

Null-delimited so odd filenames are safe. On macOS use sed -i '' instead of sed -i. Commit first.

```bash
grep -rlZ 'old_text' . | xargs -0 sed -i 's/old_text/new_text/g'
```
