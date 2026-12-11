---
title: "Group items by a key"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["array", "reduce", "group"]
sha256: dd7453d3f5d23fbd772a1340f3c4854e7340f974418a30f507cd14b2e926199f
created: 2026-12-11
---

# Group items by a key

Builds an object of arrays keyed by the function result.

```javascript
const groupBy = (items, keyFn) =>
  items.reduce((acc, item) => {
    (acc[keyFn(item)] ??= []).push(item);
    return acc;
  }, {});

const byLen = groupBy(["a", "bb", "c", "dd"], (s) => s.length);
```
