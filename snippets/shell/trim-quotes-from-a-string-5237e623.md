---
title: "Trim quotes from a string"
category: shell
language: sh
license: MIT
copyright: "Copyright (c) 2018 Dylan Araps"
source: "https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md"
source_repo: "dylanaraps/pure-bash-bible"
source_commit: 8c19d0b482b04d8d50fb72b4c5148b41ce605c6d
sha256: 5237e623d3bb6b6201d0b8e174f66d5f3b8a2c3c64a858420b5a1410edb161fd
retrieved: 2026-12-11
---

# Trim quotes from a string

```sh
trim_quotes() {
    # Usage: trim_quotes "string"
    : "${1//\'}"
    printf '%s\n' "${_//\"}"
}
```

> Source: https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md
> License: MIT. Copyright (c) 2018 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
