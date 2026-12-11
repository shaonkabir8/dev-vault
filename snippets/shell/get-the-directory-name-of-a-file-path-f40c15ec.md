---
title: "Get the directory name of a file path"
category: shell
language: sh
license: MIT
copyright: "Copyright (c) 2019 Dylan Araps"
source: "https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md"
source_repo: "dylanaraps/pure-sh-bible"
source_commit: 26bc7e8d6cfb8716e9ccb97f31c2da80468c5737
sha256: f40c15ec58bb400495c3ba1a5cc5d5dcaaeb1d9e5b506d272d58f8919dbcf191
retrieved: 2026-12-11
---

# Get the directory name of a file path

```sh
dirname() {
    # Usage: dirname "path"

    # If '$1' is empty set 'dir' to '.', else '$1'.
    dir=${1:-.}

    # Strip all trailing forward-slashes '/' from
    # the end of the string.
    #
    # "${dir##*[!/]}": Remove all non-forward-slashes
    # from the start of the string, leaving us with only
    # the trailing slashes.
    # "${dir%%"${}"}": Remove the result of the above
    # substitution (a string of forward slashes) from the
    # end of the original string.
    dir=${dir%%"${dir##*[!/]}"}

    # If the variable *does not* contain any forward slashes
    # set its value to '.'.
    [ "${dir##*/*}" ] && dir=.

    # Remove everything *after* the last forward-slash '/'.
    dir=${dir%/*}

    # Again, strip all trailing forward-slashes '/' from
    # the end of the string (see above).
    dir=${dir%%"${dir##*[!/]}"}

    # Print the resulting string and if it is empty,
    # print '/'.
    printf '%s\n' "${dir:-/}"
}
```

> Source: https://github.com/dylanaraps/pure-sh-bible/blob/26bc7e8d6cfb8716e9ccb97f31c2da80468c5737/README.md
> License: MIT. Copyright (c) 2019 Dylan Araps. Full text: THIRD_PARTY_LICENSES.md
