---
title: "Largest directories in the current folder"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["du", "disk"]
sha256: a80b770e2fab3140c77e6686bf76a498ceb7ec1971e60154907ff45205ec2897
created: 2026-12-11
---

# Largest directories in the current folder

GNU du. On macOS use du -h -d 1.

```bash
du -h --max-depth=1 . | sort -rh | head -10
```
