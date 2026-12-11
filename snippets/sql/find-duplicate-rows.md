---
title: "Find duplicate rows"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["duplicates"]
sha256: fb6af94d8ecb727dcd6715e1c4ab6f10dfa0498ed6b8d48fc2f97b8a28d7d66e
created: 2026-12-11
---

# Find duplicate rows

Lists values that appear more than once.

```sql
SELECT email, COUNT(*) AS n FROM users GROUP BY email HAVING COUNT(*) > 1;
```
