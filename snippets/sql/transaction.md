---
title: "Transaction"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["transaction", "acid"]
sha256: 54247caafd080e7c7359734e16aae2338c07293825fda4a521046f28f42f79a4
created: 2026-12-11
---

# Transaction

All statements apply together or not at all.

```sql
BEGIN;
UPDATE orders SET status = 'shipped' WHERE id = 42;
COMMIT;
```
