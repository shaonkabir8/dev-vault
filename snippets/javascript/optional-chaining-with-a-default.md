---
title: "Optional chaining with a default"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["optional-chaining", "nullish"]
sha256: 7b56fa522a90ee934a16f2b28ae6b1dda99549b3cf13cbaedf9232bdc5c70d8a
created: 2026-12-11
---

# Optional chaining with a default

Safe deep access, falling back only on null or undefined.

```javascript
const user = { profile: null };
const city = user.profile?.address?.city ?? "unknown";
```
