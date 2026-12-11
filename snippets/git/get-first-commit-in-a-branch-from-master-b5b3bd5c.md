---
title: "Get first commit in a branch (from master)"
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: b5b3bd5c7a46f74dc44421df9caaf973278922d6e85000a583c78bd406d965d8
retrieved: 2026-12-11
---

# Get first commit in a branch (from master)

```sh
git log --reverse master..<branch-name> | head -6
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
