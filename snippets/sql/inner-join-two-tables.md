---
title: "Inner join two tables"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["join"]
sha256: 137c2aba519880a12231e1401af3ccd421c2fcd408f517c640f52e782d3c4768
created: 2026-12-11
---

# Inner join two tables

Paid orders with the customer name.

```sql
SELECT u.name, o.id AS order_id, o.total
FROM users AS u
JOIN orders AS o ON o.user_id = u.id
WHERE o.status = 'paid';
```
