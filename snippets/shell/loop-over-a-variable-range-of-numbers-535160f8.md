---
title: "Loop over a variable range of numbers"
category: shell
language: shell
license: MIT
copyright: "Copyright (c) 2019 Dylan Araps"
source: "https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md"
source_repo: "dylanaraps/pure-sh-bible"
source_commit: 26bc7e8d6cfb8716e9ccb97f31c2da80468c5737
sha256: 535160f865c514346051fd7abd2a4bcce1877078b43491f00d3bab050ff191fe
retrieved: 2026-12-11
---

# Loop over a variable range of numbers

```shell
# Loop from var-var.
start=0
end=50

while [ "$start" -le "$end" ]; do
    printf '%s\n' "$start"
    start=$((start+1))
done
```

> Source: https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md
> License: MIT. Copyright (c) 2019 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
