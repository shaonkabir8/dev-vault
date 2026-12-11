---
title: "Format a number as currency"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["intl", "format", "currency"]
sha256: 886d7aa985b417d38da31b3bbf960af2fac705ea779b9164781e03d56ca5492e
created: 2026-12-11
---

# Format a number as currency

Locale-aware formatting without a library.

```javascript
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const label = usd.format(1234.5);
```
