# 🔐 Dev Vault

[![CI](https://github.com/shaonkabir8/dev-vault/actions/workflows/validate.yml/badge.svg)](https://github.com/shaonkabir8/dev-vault/actions/workflows/validate.yml)


<div align="center">

**A Personal Reusable Engineering Resource Repository**

*Write once. Reuse wisely. Keep it simple.*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](http://makeapullrequest.com)
[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/shaonkabir8/dev-vault/graphs/commit-activity)
[![Security](https://img.shields.io/badge/security-verified-blue.svg)](./SECURITY.md)
[![All Contributors](https://img.shields.io/badge/all_contributors-1-orange.svg?style=flat-square)](#contributors-)

A meticulously organized vault for **reusable code snippets, automation scripts, configuration templates, engineering patterns, AI prompts, and CLI commands** — designed to eliminate redundant work and accelerate development.

[Report Bug](https://github.com/shaonkabir8/dev-vault/issues) · [Request Feature](https://github.com/shaonkabir8/dev-vault/issues) · [Read the Docs](./docs/README.md)

</div>

---

## 📖 Table of Contents

- [Why Dev Vault?](#-why-dev-vault)
- [Features](#-features)
- [Quick Start](#-quick-start)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [Contributors](#contributors-)
- [License](#-license)

---

## 🧭 Why Dev Vault?

Engineers solve the same problems repeatedly — parsing JSON safely, cleaning up Git branches, writing Docker compose files, auditing repositories, drafting AI prompts. These solutions often get lost in chat history, old projects, or scattered notes.

**Dev Vault fixes that.** It is a curated, verified, and reusable collection of engineering resources that:

- **Eliminates redundant work** by making past solutions discoverable
- **Preserves engineering knowledge** across projects and time
- **Enforces quality** through verification and documentation
- **Reduces risk** by centralizing security-conscious patterns

> **Engineering principle:** *Before you build, search. Before you store, verify. Before you share, document.*

---

## ✨ Features

| Category | Capability |
|---|---|
| 🧩 **Snippets** | Reusable, single-purpose code utilities |
| ⚙️ **Scripts** | Automation for backup, cleanup, setup, and more |
| 🛠️ **Configs** | Safe configuration templates with placeholder secrets |
| 📚 **Docs** | Setup guides, troubleshooting notes, and references |
| 🏗️ **Patterns** | Architecture and engineering design references |
| 🤖 **Prompts** | AI prompts and agent instruction templates |
| 💻 **Commands** | Reusable CLI recipes and terminal workflows |
| 📋 **Templates** | Issue, PR, and resource documentation scaffolds |

**Design guarantees:**
- ✅ Every resource has a clearly documented purpose
- ✅ Security-sensitive content is redacted or templated
- ✅ Reuse is prioritized over reinvention
- ✅ Verification claims are backed by actual testing

---

## 🚀 Quick Start

### Prerequisites
- Git `>= 2.30`
- A text editor or IDE of your choice

### Clone and explore

```bash
git clone https://github.com/shaonkabir8/dev-vault.git
cd dev-vault
```

### Find a resource

```bash
# Browse the machine-readable catalog (start here — agents and humans alike)
cat catalog/index.json

# Or use the catalog helper
python3 scripts/catalog.py list
python3 scripts/catalog.py list --type snippets --status stable
```

### Use a resource

```bash
# 1. Open the resource directory listed in the catalog entry
# 2. Read its RESOURCE.md (or SKILL.md for skills) fully
# 3. Review the source, then adapt it into your project
```

> **⚠️ Important:** Always review a resource's requirements, limitations, and security notes before using it. Never execute a resource merely because it exists in this vault. See [AGENTS.md](./AGENTS.md) for agent instructions and the complete [Working Standards](./docs/README.md).

---

## 📚 Documentation

Complete documentation is available in the `docs/` directory:

| Language | File | Purpose |
|---|---|---|
| 🇬🇧 English | [docs/README.md](./docs/README.md) | Complete English documentation |
| 🇧🇩 Bengali | [docs/README.bn.md](./docs/README.bn.md) | Complete Bengali documentation |
| 🏗️ Architecture | [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Repository purpose, structure, and design decisions |
| 📏 Resource Standard | [docs/RESOURCE_STANDARD.md](./docs/RESOURCE_STANDARD.md) | The contract every resource must meet |
| 🗺️ Roadmap | [docs/ROADMAP.md](./docs/ROADMAP.md) | Deliberate, minimal evolution plan |
| 🤖 Agent instructions | [AGENTS.md](./AGENTS.md) | How AI agents discover and reuse resources |

The complete documentation covers:
- Repository architecture and resource lifecycle
- Engineering standards and working principles
- Commit conventions, branch policy, and PR workflow
- Security standards and reuse/maintenance policy
- Documentation templates and quality standards
- Automation policy, governance, and privacy
- Future direction and engineering philosophy

---

## 🤝 Contributing

Contributions are welcome and appreciated! Whether you are reporting a bug, suggesting a feature, improving documentation, or adding a reusable resource, please read **[CONTRIBUTING.md](./CONTRIBUTING.md)** for detailed guidelines.

### Quick Contribution Steps

1. **Fork** the repository
2. **Create** a branch (`feat/`, `fix/`, `docs/`, etc.)
3. **Implement** your change following the [Resource Standard](./docs/RESOURCE_STANDARD.md)
4. **Test** your change thoroughly
5. **Commit** using [Conventional Commits](https://www.conventionalcommits.org/)
6. **Open** a Pull Request

### Good First Issues
New contributors can start with issues labeled [`good first issue`](https://github.com/shaonkabir8/dev-vault/labels/good%20first%20issue).

---

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/shaonkabir8"><img src="https://avatars.githubusercontent.com/u/00000000?v=4?s=100" width="100px;" alt="Shaon Kabir"/><br /><sub><b>Shaon Kabir</b></sub></a><br /><a href="#code" title="Code">💻</a> <a href="#doc" title="Documentation">📖</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!

---

## 📄 License

This project is licensed under the **MIT License** — see the **[LICENSE](./LICENSE)** file for details.

```text
MIT License

Copyright (c) 2025 Shaon Kabir

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
...
```

---

<div align="center">

### 🧠 Engineering Philosophy

**Store less. Reuse more. Verify everything.**

*Small resources, clear purpose, verified outcomes.*

---

**If this project helps you, consider giving it a ⭐**

Made with ❤️ by [Shaon Kabir](https://github.com/shaonkabir8)

</div>
