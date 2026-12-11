---
title: "Compose service with health check and volume"
category: docker
language: yaml
license: repository
source: original
verification: "syntax-checked (PyYAML)"
tags: ["compose", "postgres", "healthcheck"]
sha256: c5d3e5004ca5dfc1b135b0a2726e91c07c0b162957f317a95eedbd2c43248177
created: 2026-12-11
---

# Compose service with health check and volume

Postgres with a named volume. The password must come from your environment, not the file.

```yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD}
    volumes:
      - dbdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 3s
      retries: 10
volumes:
  dbdata:
```
