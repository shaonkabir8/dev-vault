---
title: "Check if a number is an integer"
category: shell
language: sh
license: MIT
copyright: "Copyright (c) 2019 Dylan Araps"
source: "https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md"
source_repo: "dylanaraps/pure-sh-bible"
source_commit: 26bc7e8d6cfb8716e9ccb97f31c2da80468c5737
sha256: b095e114cf174d0fdcb41f0371ea351a05bafbe2613cdf1be1b44c838de11fcf
retrieved: 2026-12-11
---

# Check if a number is an integer

```sh
is_int() {
    # usage: is_int "number"
    printf %d "$1" >/dev/null 2>&1
}
```

> Source: https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md
> License: MIT. Copyright (c) 2019 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
