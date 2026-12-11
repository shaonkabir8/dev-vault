---
title: "Split an array into chunks"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["array", "chunk"]
sha256: 6f540705da8a33c75a81f2c34ee73d513135a5ffec98bc5053f8a4dfd238be90
created: 2026-12-11
---

# Split an array into chunks

Returns arrays of at most size items.

```javascript
const chunk = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => arr.slice(i * size, i * size + size));
```
