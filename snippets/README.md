# Snippets

156 short, copy-ready snippets for people and coding agents.

## Find and use

```sh
dev-vault search git rebase --root .      # human: ranked search with line numbers
dev-vault show snippets/git/force-push-safely.md --root .
```

Agents: read `snippets/index.json` (id, title, category, language, tags, verification, sha256, path), then open the file at `path`.

## Format

Each file has front matter, one description sentence and one code block. `source: original` means written for this repository. `license: repository` means the repository's `LICENSE` applies (owner decision pending). Snippets collected from third parties by `cli/scripts/collect.js` also carry their MIT copyright and are listed in `THIRD_PARTY_LICENSES.md`.

## Categories

- `ci`: 2
- `css`: 4
- `docker`: 11
- `git`: 19
- `http`: 7
- `javascript`: 18
- `json`: 5
- `linux`: 10
- `nginx`: 2
- `npm`: 8
- `python`: 19
- `regex`: 7
- `shell`: 18
- `sql`: 15
- `ssh`: 5
- `typescript`: 6

## Verification

The `verification` field states exactly what was checked when the snippet was generated:

- executed: 45
- syntax-checked: 93
- type-checked: 5
- unverified: 13

"syntax-checked" means it parses. "executed" means it ran with assertions. "unverified" means no tool was available (for example Dockerfile, nginx, CSS, cron, ssh config). Some snippets are destructive when run as written (force push, clean, delete, prune): read the description first.
