---
title: "Strict mode header for bash scripts"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["script", "safety", "set"]
sha256: f595565a7506ae3c076b20614cfdf037188e4ec07277c836555b8aa515227d2f
created: 2026-12-11
---

# Strict mode header for bash scripts

Exit on errors, unset variables and pipeline failures.

```bash
#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'
```
