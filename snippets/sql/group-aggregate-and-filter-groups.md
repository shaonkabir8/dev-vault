---
title: "Group, aggregate and filter groups"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["group-by", "having"]
sha256: a38a605b43b98a7cc258f686b6567b8d1e5d49aa42d8a9f9ca0d5dd7702eacdf
created: 2026-12-11
---

# Group, aggregate and filter groups

Customers with more than one order, biggest spenders first.

```sql
SELECT user_id, COUNT(*) AS orders, SUM(total) AS revenue
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 1
ORDER BY revenue DESC;
```
