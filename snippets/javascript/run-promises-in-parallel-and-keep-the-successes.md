---
title: "Run promises in parallel and keep the successes"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["promise", "allsettled"]
sha256: be9284c6221bd380341c23716bee8262ac0ffca4e03a78a4956f03ae167f232d
created: 2026-12-11
---

# Run promises in parallel and keep the successes

allSettled never rejects, so one failure does not hide the other results.

```javascript
const tasks = [Promise.resolve(1), Promise.reject(new Error("x")), Promise.resolve(3)];
const results = await Promise.allSettled(tasks);
const values = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
```
