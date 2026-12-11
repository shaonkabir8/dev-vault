---
title: "Stash including untracked files"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["stash", "wip"]
sha256: bbf17e0fc6420c7599a1494600bff87eafee90eeefc2f4e42ddaeaa8aa5ca95d
created: 2026-12-11
---

# Stash including untracked files

Save work in progress with a label, list stashes, then restore the newest.

```bash
git stash push -u -m "wip: describe it"
git stash list
git stash pop
```
