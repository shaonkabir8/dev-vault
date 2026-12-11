---
title: "Follow container logs"
category: docker
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["logs"]
sha256: e5baebd3b4101145360080fdbdf262a0d923ef3bba7b12edca4b8975cc7afd76
created: 2026-12-11
---

# Follow container logs

Streams the last 100 lines and new output.

```bash
docker logs -f --tail 100 web
```
