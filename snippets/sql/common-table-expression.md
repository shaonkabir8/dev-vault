---
title: "Common table expression"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["cte", "with"]
sha256: 51f8dde7da907759c42ecce5ab5efee7218b96736fcb098a597534db26741a74
created: 2026-12-11
---

# Common table expression

Name a subquery to keep a report readable.

```sql
WITH paid AS (
  SELECT user_id, SUM(total) AS spent FROM orders WHERE status = 'paid' GROUP BY user_id
)
SELECT u.name, paid.spent
FROM users AS u
JOIN paid ON paid.user_id = u.id
ORDER BY paid.spent DESC;
```
