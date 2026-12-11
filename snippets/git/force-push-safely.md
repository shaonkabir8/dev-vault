---
title: "Force push safely"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["push", "force"]
sha256: 2991a76f9bc88148035dfc39643ae699a391000e60ba6901a8a4f77dec558f60
created: 2026-12-11
---

# Force push safely

Refuses to overwrite remote commits you have not fetched. Prefer this over --force.

```bash
git push --force-with-lease origin my-branch
```
