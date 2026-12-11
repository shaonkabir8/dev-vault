---
title: "Require root"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["root", "permissions"]
sha256: 7e846161df75ab562726fb0a58a854828ca7db52c80b878f77c0a575ff792f30
created: 2026-12-11
---

# Require root

Stops the script unless it runs as root.

```bash
if [[ $EUID -ne 0 ]]; then
  echo "run as root" >&2
  exit 1
fi
```
