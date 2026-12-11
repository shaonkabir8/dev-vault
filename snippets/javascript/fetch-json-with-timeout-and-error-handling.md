---
title: "Fetch JSON with timeout and error handling"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["fetch", "http", "timeout"]
sha256: 94a8fe9d0278aefcd9314779bb07334adc9a93e635996cb74d9e8d3b4c7cabd1
created: 2026-12-11
---

# Fetch JSON with timeout and error handling

Throws on non-2xx responses and aborts slow requests.

```javascript
async function getJson(url, { timeoutMs = 10000 } = {}) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}
```
