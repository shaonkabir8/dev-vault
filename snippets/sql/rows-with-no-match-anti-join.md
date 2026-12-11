---
title: "Rows with no match (anti-join)"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["left-join", "null"]
sha256: 85d65f4ed0212c4552ed0fc1ccf73670a62e5e625da6aa10700cac348dba1ac1
created: 2026-12-11
---

# Rows with no match (anti-join)

Users who have never placed an order.

```sql
SELECT u.id, u.name
FROM users AS u
LEFT JOIN orders AS o ON o.user_id = u.id
WHERE o.id IS NULL;
```
