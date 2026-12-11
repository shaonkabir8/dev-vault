---
title: "Create a fixup commit and auto-squash"
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: f5472bb7495ec72669b1980b883a1cc241f333fe9439094812965bec790e736a
retrieved: 2026-12-11
---

# Create a fixup commit and auto-squash

```sh
git commit --fixup=<commit> && git rebase -i --autosquash <commit>~1
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
