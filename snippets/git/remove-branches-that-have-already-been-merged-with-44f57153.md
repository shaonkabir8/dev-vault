---
title: "Remove branches that have already been merged with master"
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: 44f57153786b60f9b6f62a3a41cdeff171c07f8db75a7d58d3a450d893d3250e
retrieved: 2026-12-11
---

# Remove branches that have already been merged with master

```sh
git branch --merged master | grep -v '^\*' | xargs -n 1 git branch -d
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
