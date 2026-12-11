---
title: "Run jobs in parallel with xargs"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["xargs", "parallel"]
sha256: 1caee1ae43d326757b986347b6633127dbf61d5f4c934c871f863e93d944b356
created: 2026-12-11
---

# Run jobs in parallel with xargs

Runs up to 4 commands at a time.

```bash
printf '%s\n' one two three | xargs -P 4 -I{} sh -c 'echo processing {}'
```
