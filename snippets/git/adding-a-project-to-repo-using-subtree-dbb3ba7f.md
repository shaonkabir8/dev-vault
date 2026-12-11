---
title: "Adding a project to repo using subtree"
category: git
language: sh
license: MIT
copyright: "Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>"
source: "https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md"
source_repo: "git-tips/tips"
source_commit: 727551c5dab24c7b1d63814222a06f9d01546bc4
sha256: dbb3ba7f0890db4820279eb35bdf913e231b17751ba3dd91a64319b1765b1fe6
retrieved: 2026-12-11
---

# Adding a project to repo using subtree

```sh
git subtree add --prefix=<directory_name>/<project_name> --squash git@github.com:<username>/<project_name>.git master
```

> Source: https://github.com/git-tips/tips/blob/727551c5dab24c7b1d63814222a06f9d01546bc4/README.md
> License: MIT. Copyright (c) 2015 Hemanth.HM <hemanth.hm@gmail.com>. Full text: THIRD_PARTY_LICENSES.md
