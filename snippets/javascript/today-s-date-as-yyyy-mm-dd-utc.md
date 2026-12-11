---
title: "Today's date as YYYY-MM-DD (UTC)"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["date", "iso"]
sha256: a36bfa52ec88d9a857393071cdba5f857723b5a438d41396ec9c10de5e339137
created: 2026-12-11
---

# Today's date as YYYY-MM-DD (UTC)

Cuts the ISO string to the date part. This is the UTC date, not local.

```javascript
const today = new Date().toISOString().slice(0, 10);
```
