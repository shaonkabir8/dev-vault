---
title: "Audit production dependencies"
category: npm
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["npm", "audit", "security"]
sha256: b5a7d0c1f9de6cbd2b0cc5ef6efd2447913c74ec3d4262e6b7cddc5a8988a0c8
created: 2026-12-11
---

# Audit production dependencies

Checks only packages that ship to production.

```bash
npm audit --omit=dev
```
