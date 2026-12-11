---
title: "Retrieve the commit hash of the initial revision."
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: c6d99ac941a1b35658468833ad2e3a3c1d41fd638a9cec750a5e093f496c0619
retrieved: 2026-12-11
---

# Retrieve the commit hash of the initial revision.

```sh
git log --pretty=oneline --reverse | head -1 | cut -c 1-40
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
