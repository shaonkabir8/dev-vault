---
title: "Loop over files and directories"
category: shell
language: shell
license: MIT
copyright: "Copyright (c) 2019 Dylan Araps"
source: "https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md"
source_repo: "dylanaraps/pure-sh-bible"
source_commit: 26bc7e8d6cfb8716e9ccb97f31c2da80468c5737
sha256: 189b5c6cea994536f8f10b1a9ccde46b1775517d49a8d1c77dd6604903d9187e
retrieved: 2026-12-11
---

# Loop over files and directories

```shell
# Greedy example.
for file in *; do
    [ -e "$file" ] || [ -L "$file" ] || continue
    printf '%s\n' "$file"
done

# PNG files in dir.
for file in ~/Pictures/*.png; do
    [ -f "$file" ] || continue
    printf '%s\n' "$file"
done

# Iterate over directories.
for dir in ~/Downloads/*/; do
    [ -d "$dir" ] || continue
    printf '%s\n' "$dir"
done
```

> Source: https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md
> License: MIT. Copyright (c) 2019 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
