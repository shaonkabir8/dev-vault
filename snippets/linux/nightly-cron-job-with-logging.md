---
title: "Nightly cron job with logging"
category: linux
language: cron
license: repository
source: original
verification: "unverified"
tags: ["cron", "schedule"]
sha256: a4387cd37f908bb5c8d7e8eed44b4f1c2d188572ea441558c9b573fcb10b5b68
created: 2026-12-11
---

# Nightly cron job with logging

Runs a backup at 03:00 every day and appends output to a log. Fields: minute hour day month weekday.

```cron
0 3 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1
```
