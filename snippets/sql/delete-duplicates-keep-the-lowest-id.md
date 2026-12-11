---
title: "Delete duplicates, keep the lowest id"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["duplicates", "delete"]
sha256: fab4b326f5427cf419c706a24150c9ccc012d25f65bdf68760cc5d7f874c68e4
created: 2026-12-11
---

# Delete duplicates, keep the lowest id

Back up or run in a transaction first.

```sql
DELETE FROM users
WHERE id NOT IN (
  SELECT MIN(id) FROM users GROUP BY email
);
```
