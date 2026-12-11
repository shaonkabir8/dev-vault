---
title: "Do something on script exit"
category: shell
language: shell
license: MIT
copyright: "Copyright (c) 2018 Dylan Araps"
source: "https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md"
source_repo: "dylanaraps/pure-bash-bible"
source_commit: 8c19d0b482b04d8d50fb72b4c5148b41ce605c6d
sha256: 670d2ec59711ace81b89fb4fe1764ea07e8881a4672e1eb10f00b35a97ef90b6
retrieved: 2026-12-11
---

# Do something on script exit

```shell
# Clear screen on script exit.
trap 'printf \\e[2J\\e[H\\e[m' EXIT
```

> Source: https://github.com/dylanaraps/pure-bash-bible/blob/8c19d0b482b04d8d50fb72b4c5148b41ce605c6d/README.md
> License: MIT. Copyright (c) 2018 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
