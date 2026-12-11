---
title: "Random array element"
category: shell
language: sh
license: MIT
copyright: "Copyright (c) 2018 Dylan Araps"
source: "https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md"
source_repo: "dylanaraps/pure-bash-bible"
source_commit: 8c19d0b482b04d8d50fb72b4c5148b41ce605c6d
sha256: 015fbc4d8649a3c0880bb125a29d3d03a3bc401bf90140036b8239b935490b52
retrieved: 2026-12-11
---

# Random array element

```sh
random_array_element() {
    # Usage: random_array_element "array"
    local arr=("$@")
    printf '%s\n' "${arr[RANDOM % $#]}"
}
```

> Source: https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md
> License: MIT. Copyright (c) 2018 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
