# dev-vault CLI

Three tools in one zero-dependency CLI (Node.js 18+):

1. **Library search** - search and browse a local checkout of [dev-vault](https://github.com/shaonkabir8/dev-vault). Read-only Markdown.
2. **Vault** - local encrypted store for secrets and snippets.
3. **Snippet collector** - dev script that gathers MIT-licensed snippets into the library (not shipped in the npm package).

> Status: `0.2.0`, unpublished. `package.json` is `"private": true` until the owner approves release and picks a license.

## Library search

Run from a checkout, or use `--root <dir>` / `DEV_VAULT_ROOT`.

```sh
dev-vault list
dev-vault search git rebase
dev-vault search docker --limit 5 --json
dev-vault show docs/some-file.md
```

- All search terms must match (case-insensitive). Title and path matches rank higher.
- `show` opens only `.md` files inside the root. Symlinks leaving the root are refused.
- Skips `.git`, `node_modules`, `.github`, `cli`, and files over 1 MB.
- Control characters in library content are stripped on output.

Exit codes: `0` ok, `1` no match, `2` error.

## Vault

```sh
dev-vault vault init                                   # create vault, choose passphrase (12+ chars)
dev-vault vault set github/token                       # hidden prompt for the value
cat deploy.sh | DEV_VAULT_PASSPHRASE=... dev-vault vault set ops/deploy --type snippet
dev-vault vault get github/token                       # prints the value
dev-vault vault list                                   # names and types only
dev-vault vault rm github/token
```

- Location: `$DEV_VAULT_HOME/vault.json`, else `~/.dev-vault/vault.json`.
- Names: letters, digits, `. _ / -`, start with letter or digit, max 128.
- Types: `secret` (default) and `snippet`. Max value 1 MiB.
- Passphrase: hidden prompt, or `DEV_VAULT_PASSPHRASE`. The env var is required when the value is piped via stdin.
- Values and passphrases are never accepted as command-line arguments.
- Exit codes: `0` ok, `1` name not found, `2` error.

### Security model

- Key derivation: scrypt (N=131072, r=8, p=1), random 32-byte salt, passphrase NFKC-normalized.
- Encryption: AES-256-GCM, fresh random 12-byte IV on every save. Header (version, KDF parameters, salt, IV) is authenticated.
- Entry names and values are both inside the ciphertext.
- File mode `0600`, directory `0700`. A vault file that is group/other-accessible, or a symlink, is refused (POSIX).
- Writes are atomic (temp file, fsync, rename). The previous version is kept as `vault.json.bak`.
- Key material is zeroed after use on a best-effort basis (JavaScript cannot guarantee this).

### Limitations

- No passphrase recovery. Lose it, lose the vault.
- No passphrase change command yet.
- `vault.json.bak` holds the previous version, encrypted with the same passphrase. Deleted entries remain in it until the next save overwrites it.
- `DEV_VAULT_PASSPHRASE` is visible to same-user processes and shell history if typed inline. Prefer the prompt.
- `get` prints plaintext to stdout. Anything that captures your terminal or pipes sees it.
- Concurrent writers: last write wins.
- A compromised machine or a weak passphrase defeats the vault. Not independently audited.
- Windows: file-permission checks are skipped.

## Bundled snippets

`../snippets/` holds 156 original snippets in 16 categories (git, shell, docker, python, javascript, typescript, sql, regex, http, npm, linux, ssh, ci, nginx, css, json). See `snippets/README.md` for the format, per-category counts and what each `verification` value means. Agents should read `snippets/index.json`.

```sh
dev-vault search docker prune --root ..
dev-vault show snippets/docker/reclaim-disk-space-from-unused-docker-data.md --root ..
```

`npm test` validates every snippet file (front matter, sha256, index match, no secret patterns). It does not re-run the snippets.

## Snippet collector (development tool, not shipped in the npm package)

Collects code snippets from an allowlist of GitHub repos into `snippets/<category>/` at the repo root, so `dev-vault search` and agents can use them.

```sh
cd cli
GITHUB_TOKEN=<optional token> npm run collect          # writes ../snippets
node scripts/collect.js --dry-run                      # report only, writes nothing
```

- Sources are listed in `scripts/sources.json` (`category`, `repo`, `path`, optional `ref`). Candidates there are **not pre-verified**.
- Fails closed. A source is skipped unless the GitHub API reports license `MIT`, the license has a copyright line, and the path/category are safe.
- Uses the GitHub REST API only (no HTML scraping). The token is optional, read from the environment, never stored.
- Each snippet is pinned to a commit SHA and carries front matter: title, category, language, license, copyright, source URL, commit, sha256, retrieval date. Full license texts go to `snippets/THIRD_PARTY_LICENSES.md`.
- `snippets/index.json` is the machine-readable index for agents.
- Rejected: blocks with secret-like strings, control characters, under 20 characters, over 80 lines or 8 KB, and duplicates.
- Never deletes files. Re-runs merge into the index. Stale snippets must be removed by hand.
- Exit code `1` if any source failed or nothing was collected.

Limitations: license is checked per repository, not per file or per quoted passage. Review `git diff snippets/` before committing. Only categories present in `sources.json` get snippets.

## Develop

```sh
npm test
```
