---
title: "Retrieve the commit hash of the initial revision."
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: 9a19fe6a074146a11ba5eae2fb6df40e422e5bd8aef0cbf29be73c57cacf33a9
retrieved: 2026-12-11
---

# Retrieve the commit hash of the initial revision.

```sh
git log --pretty=oneline | tail -1 | cut -c 1-40
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
