---
title: "Filter, sort and limit"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["select", "where", "order"]
sha256: aff4f529ed614a1d96b4ac919b5a179805ca35017797a007d673f600647434c3
created: 2026-12-11
---

# Filter, sort and limit

Newest 20 users created this year.

```sql
SELECT id, name FROM users WHERE created_at >= '2026-01-01' ORDER BY created_at DESC LIMIT 20;
```
