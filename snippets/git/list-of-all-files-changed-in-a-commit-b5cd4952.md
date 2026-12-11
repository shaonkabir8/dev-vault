---
title: "List of all files changed in a commit"
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: b5cd4952e75b7f44583a15f10c15877d3d5a6f69ee855374f0ed72d073308f3e
retrieved: 2026-12-11
---

# List of all files changed in a commit

```sh
git diff-tree --no-commit-id --name-only -r <commit-ish>
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
