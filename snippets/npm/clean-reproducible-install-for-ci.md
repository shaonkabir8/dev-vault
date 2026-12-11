---
title: "Clean reproducible install for CI"
category: npm
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["npm", "ci", "lockfile"]
sha256: 9db3f780def6105eee3cc930de4d0982607760820fddaa3facdd3813ccb40628
created: 2026-12-11
---

# Clean reproducible install for CI

Installs exactly what package-lock.json says and fails if they disagree.

```bash
npm ci
```
