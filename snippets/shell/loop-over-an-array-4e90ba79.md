---
title: "Loop over an array"
category: shell
language: shell
license: MIT
copyright: "Copyright (c) 2018 Dylan Araps"
source: "https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md"
source_repo: "dylanaraps/pure-bash-bible"
source_commit: 8c19d0b482b04d8d50fb72b4c5148b41ce605c6d
sha256: 4e90ba798beb6055c90f8cfab6b1705b8bc9bac251e3662072e166e55e362787
retrieved: 2026-12-11
---

# Loop over an array

```shell
arr=(apples oranges tomatoes)

# Just elements.
for element in "${arr[@]}"; do
    printf '%s\n' "$element"
done
```

> Source: https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md
> License: MIT. Copyright (c) 2018 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
