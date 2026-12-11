---
title: "Measure request timing"
category: http
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["curl", "performance", "debug"]
sha256: 9dd5f1224a29411fdb2aa260d768f24090cb63b735b2d02ebfa0389a70841fc1
created: 2026-12-11
---

# Measure request timing

Prints DNS, connect, first byte and total time.

```bash
curl -o /dev/null -sS -w 'dns=%{time_namelookup} connect=%{time_connect} ttfb=%{time_starttransfer} total=%{time_total}\n' https://example.com
```
