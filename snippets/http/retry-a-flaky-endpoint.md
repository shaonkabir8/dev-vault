---
title: "Retry a flaky endpoint"
category: http
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["curl", "retry"]
sha256: ef7956ec6351b94e2093b5ddea0775e691beb2a7ef7dbabcafb059f793f22fcb
created: 2026-12-11
---

# Retry a flaky endpoint

Retries on transient errors, including refused connections.

```bash
curl --retry 5 --retry-delay 2 --retry-connrefused -fsS https://example.com/health
```
