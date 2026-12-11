---
title: "Get the last hour of Apache logs"
category: shell
language: bash
license: MIT
copyright: "Copyright (c) 2017 trimstray"
source: "https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md"
source_repo: "trimstray/the-book-of-secret-knowledge"
source_commit: 7d37069a361d3fd9f214480755f7969744e866fa
sha256: ce15b70cd12505456b5ce02b4007d0653e80de4b79e127e748a912d24a3dbbf7
retrieved: 2026-12-11
---

# Get the last hour of Apache logs

```bash
awk '/'$(date -d "1 hours ago" "+%d\\/%b\\/%Y:%H:%M")'/,/'$(date "+%d\\/%b\\/%Y:%H:%M")'/ { print $0 }' \
/var/log/httpd/access_log
```

> Source: https://github.com/trimstray/the-book-of-secret-knowledge/blob/7d37069a361d3fd9f214480755f7969744e866fa/README.md
> License: MIT. Copyright (c) 2017 trimstray. Full text: THIRD_PARTY_LICENSES.md
