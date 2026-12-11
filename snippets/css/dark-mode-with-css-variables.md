---
title: "Dark mode with CSS variables"
category: css
language: css
license: repository
source: original
verification: "unverified"
tags: ["css", "dark-mode", "theme"]
sha256: 2d78d8e94b3a0813edf770ee601cad2c1af524f82a90b1fcfc60a28603572200
created: 2026-12-11
---

# Dark mode with CSS variables

Follows the user's system setting.

```css
:root { --bg: #fff; --fg: #111; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #111; --fg: #eee; }
}
body { background: var(--bg); color: var(--fg); }
```
