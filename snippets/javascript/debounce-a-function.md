---
title: "Debounce a function"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["debounce", "performance"]
sha256: 390a34b9331e83064f4f6c39f4e30d6d10f0d8fc3f91877ebf2df41c9c85b504
created: 2026-12-11
---

# Debounce a function

Delays a call until input has been quiet for the given milliseconds.

```javascript
function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
```
