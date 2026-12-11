---
title: "Case-insensitive search (PostgreSQL)"
category: sql
language: sql
license: repository
source: original
verification: "unverified"
tags: ["postgres", "ilike"]
sha256: bf6b900aec8dab87db62ad7c7bd9606f9703743b29740af28b95e7b52b55b3d4
created: 2026-12-11
---

# Case-insensitive search (PostgreSQL)

ILIKE is PostgreSQL-specific. Elsewhere use LOWER(col) LIKE LOWER(pattern).

```sql
SELECT * FROM users WHERE email ILIKE '%@example.com';
```
