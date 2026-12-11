---
title: "Event delegation"
category: javascript
language: javascript
license: repository
source: original
verification: "syntax-checked (node --check)"
tags: ["dom", "events"]
sha256: f7d165934840a1c2f728b6584f943ed32b2597c56043a061734ba5ae3f1f9186
created: 2026-12-11
---

# Event delegation

One listener on the parent handles clicks on current and future child buttons.

```javascript
document.querySelector("#list").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  console.log("clicked", button.dataset.id);
});
```
