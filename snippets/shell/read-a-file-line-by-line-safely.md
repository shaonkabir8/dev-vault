---
title: "Read a file line by line safely"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["loop", "read", "file"]
sha256: ceb77a36b880948b757290d9a870d3f74f5f2c223b8a69e5e9a860fd86b9583a
created: 2026-12-11
---

# Read a file line by line safely

IFS= and -r keep leading spaces and backslashes intact.

```bash
while IFS= read -r line; do
  printf '%s\n' "$line"
done < input.txt
```
