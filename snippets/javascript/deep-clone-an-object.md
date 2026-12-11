---
title: "Deep clone an object"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["clone", "structuredclone"]
sha256: ba69a8c23218b79ae6e089e99fe4f8dab3e3a7f0f4a780eedf8cbbe677df4695
created: 2026-12-11
---

# Deep clone an object

structuredClone copies nested objects, dates, maps and sets. It cannot clone functions.

```javascript
const original = { a: { b: 1 }, when: new Date() };
const copy = structuredClone(original);
copy.a.b = 2;
```
