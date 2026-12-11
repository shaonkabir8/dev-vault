---
title: "Python Dockerfile running as non-root"
category: docker
language: dockerfile
license: repository
source: original
verification: "unverified"
tags: ["dockerfile", "python", "security"]
sha256: aef445b77af22291f769d245b6a5f60ec6a8087efbd92067ab7561b2f035602b
created: 2026-12-11
---

# Python Dockerfile running as non-root

Slim base image, cached dependency layer, unprivileged user.

```dockerfile
FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd --create-home appuser
USER appuser
CMD ["python", "main.py"]
```
