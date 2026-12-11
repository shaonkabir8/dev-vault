---
title: "Require a command or exit"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["dependency", "check"]
sha256: 5bfd5af172a7967be785c5c36ebbb270de8eb460566d4aeea2e27130fa2b9df8
created: 2026-12-11
---

# Require a command or exit

Fails early with a clear message when a tool is missing.

```bash
require() { command -v "$1" >/dev/null 2>&1 || { echo "missing: $1" >&2; exit 1; }; }
require jq
```
