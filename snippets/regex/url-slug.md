---
title: "URL slug"
category: regex
language: regex
license: repository
source: original
verification: "executed (python re)"
tags: ["slug", "url"]
sha256: bba356667e63267aa83cd3839389680a08fc7e72a53655e635a3af308ee27381
created: 2026-12-11
---

# URL slug

Lowercase words joined by single hyphens.

```regex
^[a-z0-9]+(?:-[a-z0-9]+)*$
```
