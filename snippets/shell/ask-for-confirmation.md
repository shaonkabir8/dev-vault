---
title: "Ask for confirmation"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["prompt", "confirm"]
sha256: 25b564b1f56658a923b661516346e8dcfe022d1ce1ba2c176dd8cb692d45dcfc
created: 2026-12-11
---

# Ask for confirmation

Aborts unless the user types y or Y.

```bash
read -r -p "Continue? [y/N] " answer
[[ "$answer" =~ ^[Yy]$ ]] || exit 1
```
