---
title: "Retry a command with exponential backoff"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["retry", "backoff"]
sha256: 506648bc905c16456ea959272c666297010bf36f734e9ed0ed59b15a0dd25be6
created: 2026-12-11
---

# Retry a command with exponential backoff

Retries up to 5 times, doubling the delay each time.

```bash
retry() {
  local n=0 max=5 delay=1
  until "$@"; do
    n=$((n + 1))
    [ "$n" -ge "$max" ] && return 1
    sleep "$delay"; delay=$((delay * 2))
  done
}
retry curl -fsS https://example.com/health
```
