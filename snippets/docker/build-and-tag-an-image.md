---
title: "Build and tag an image"
category: docker
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["build", "tag"]
sha256: d45def21a0ee7833a5b337f2d52e422f2e65762380070153095e7edde6043e18
created: 2026-12-11
---

# Build and tag an image

The second form ignores the layer cache.

```bash
docker build -t myapp:1.0.0 .
docker build --no-cache -t myapp:1.0.0 .
```
