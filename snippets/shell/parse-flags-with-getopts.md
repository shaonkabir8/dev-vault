---
title: "Parse flags with getopts"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["getopts", "args", "cli"]
sha256: beee30fd155be8c2ab9bbcac0b1307aabd713286eb8ca94a25bafc46bc4b55fd
created: 2026-12-11
---

# Parse flags with getopts

Handles -v and -o file, then leaves remaining arguments in $@.

```bash
verbose=0; out=""
while getopts "vo:" opt; do
  case "$opt" in
    v) verbose=1 ;;
    o) out="$OPTARG" ;;
    *) echo "usage: $0 [-v] [-o file]" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
```
