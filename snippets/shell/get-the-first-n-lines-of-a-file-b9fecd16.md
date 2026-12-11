---
title: "Get the first N lines of a file"
category: shell
language: sh
license: MIT
copyright: "Copyright (c) 2019 Dylan Araps"
source: "https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md"
source_repo: "dylanaraps/pure-sh-bible"
source_commit: 26bc7e8d6cfb8716e9ccb97f31c2da80468c5737
sha256: b9fecd166f9634448b5184d14cebee4b4d1e92fe712bc0416fc581d6d85aa9e6
retrieved: 2026-12-11
---

# Get the first N lines of a file

```sh
head() {
    # Usage: head "n" "file"
    while IFS= read -r line; do
        printf '%s\n' "$line"
        i=$((i+1))
        [ "$i" = "$1" ] && return
    done < "$2"

    # 'read' used in a loop will skip over
    # the last line of a file if it does not contain
    # a newline and instead contains EOF.
    #
    # The final line iteration is skipped as 'read'
    # exits with '1' when it hits EOF. 'read' however,
    # still populates the variable.
    #
    # This ensures that the final line is always printed
    # if applicable.
    [ -n "$line" ] && printf %s "$line"
}
```

> Source: https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md
> License: MIT. Copyright (c) 2019 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
