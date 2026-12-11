---
title: "Run a throwaway interactive container"
category: docker
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["run", "rm", "interactive"]
sha256: 329ab8dbbe8c6aa998eacc5569c398ab1cda2451efd0dba2abd6b45a0e8ed6e2
created: 2026-12-11
---

# Run a throwaway interactive container

--rm deletes the container when you exit.

```bash
docker run --rm -it ubuntu:24.04 bash
```
