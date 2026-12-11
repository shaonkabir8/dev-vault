---
title: "Sort by multiple fields"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["array", "sort"]
sha256: cf1b458102c03ae7ad80ad4be781135a20141642eade13f7858cf63ddd3bab55
created: 2026-12-11
---

# Sort by multiple fields

Highest score first, ties broken alphabetically by team.

```javascript
const rows = [{ team: "b", score: 2 }, { team: "a", score: 2 }, { team: "c", score: 5 }];
rows.sort((x, y) => y.score - x.score || x.team.localeCompare(y.team));
```
