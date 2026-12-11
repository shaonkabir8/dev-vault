---
title: "Show all local branches ordered by recent commits"
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: 50d1b44718de0a5f6420a496d8a6e516b8e1482f0607eb726862ab18df6835ba
retrieved: 2026-12-11
---

# Show all local branches ordered by recent commits

```sh
git for-each-ref --sort=-committerdate --format='%(refname:short)' refs/heads/
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
