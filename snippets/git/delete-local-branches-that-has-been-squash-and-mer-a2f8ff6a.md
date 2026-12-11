---
title: "Delete local branches that has been squash and merged in the remote."
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: a2f8ff6a5c491d782c8ae52a8774904263446787f2318fc1d4b7feadb1c19117
retrieved: 2026-12-11
---

# Delete local branches that has been squash and merged in the remote.

```sh
git branch -vv | grep ': gone]' | awk '{print $1}' | xargs git branch -D
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
