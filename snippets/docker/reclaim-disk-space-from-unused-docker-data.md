---
title: "Reclaim disk space from unused Docker data"
category: docker
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["prune", "disk"]
sha256: 172c5cc5491ca5075fdf0f39984cbb95f33f3e6be80457e029f476b0531a9673
created: 2026-12-11
---

# Reclaim disk space from unused Docker data

Each command asks for confirmation. Prune removes stopped containers and dangling images.

```bash
docker system df          # what uses space
docker container prune    # stopped containers
docker image prune        # dangling images
```
