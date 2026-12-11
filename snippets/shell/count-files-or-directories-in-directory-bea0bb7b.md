---
title: "Count files or directories in directory"
category: shell
language: sh
license: MIT
copyright: "Copyright (c) 2018 Dylan Araps"
source: "https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md"
source_repo: "dylanaraps/pure-bash-bible"
source_commit: 8c19d0b482b04d8d50fb72b4c5148b41ce605c6d
sha256: bea0bb7b8448ad0cee13dd412bd85498e7dddedb61c95bde22b15b0f613140ce
retrieved: 2026-12-11
---

# Count files or directories in directory

```sh
count() {
    # Usage: count /path/to/dir/*
    #        count /path/to/dir/*/
    printf '%s\n' "$#"
}
```

> Source: https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md
> License: MIT. Copyright (c) 2018 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
