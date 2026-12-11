---
title: "Top 3 rows per group with a window function"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["window", "row-number"]
sha256: 779e65ab8f4085c83b6807e984d3bacd4dfbc9c04cfefe9f28ca5a078ebf17f7
created: 2026-12-11
---

# Top 3 rows per group with a window function

The three largest orders for each customer.

```sql
SELECT * FROM (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY total DESC) AS rn
  FROM orders AS o
) AS ranked
WHERE rn <= 3;
```
