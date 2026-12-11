---
title: "Run a container in the background with a port and env var"
category: docker
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["run", "port", "detach"]
sha256: 307ce80d62a992f198ae532bb33dbd5c1d368f349f2f25d1bb9099d48f40ab7e
created: 2026-12-11
---

# Run a container in the background with a port and env var

Maps host port 8080 to container port 80.

```bash
docker run -d --name web -p 8080:80 -e TZ=UTC nginx:alpine
```
