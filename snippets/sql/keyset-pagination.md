---
title: "Keyset pagination"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["pagination", "performance"]
sha256: 23b80c60a77694c2e43b11e2bf5ae1ee05435088ed560af9948513d49ce97a98
created: 2026-12-11
---

# Keyset pagination

Faster than OFFSET on large tables. Pass the last id you saw.

```sql
SELECT id, name FROM users WHERE id > 100 ORDER BY id LIMIT 50;
```
