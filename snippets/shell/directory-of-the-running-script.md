---
title: "Directory of the running script"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["script", "path"]
sha256: 7f6a4e45900d2c22c4f35e718c9948aabe32853f825407448de57bb927211bd1
created: 2026-12-11
---

# Directory of the running script

Resolves the script's own folder regardless of the caller's working directory.

```bash
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
```
