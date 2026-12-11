---
title: "Download a file following redirects"
category: http
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["curl", "download"]
sha256: ef97011e6b9177ed764aa704d80b328fb09b9daa63fca185a8d1f8f3415a3f93
created: 2026-12-11
---

# Download a file following redirects

-f fails on HTTP errors, -L follows redirects, -o names the output file.

```bash
curl -fL -o file.zip https://example.com/file.zip
```
