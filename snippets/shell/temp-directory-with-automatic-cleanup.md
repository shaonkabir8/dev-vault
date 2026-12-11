---
title: "Temp directory with automatic cleanup"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["mktemp", "trap"]
sha256: 7d01acfa493af58fc6d19f0229213b3a43cc662d050c138f051f62005e6e1d49
created: 2026-12-11
---

# Temp directory with automatic cleanup

The trap removes the directory on exit, even after errors.

```bash
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
```
