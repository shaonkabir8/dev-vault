# ENGINEERING GOVERNANCE

Universal Engineering Governance (UPEG)

Version: 1.0.0
Owner: Shaon Kabir
GitHub: @shaonkabir8
Git Identity: Shaon Kabir "<shaonkabir98@gmail.com>" (mailto:<shaonkabir98@gmail.com>)

Governance Model: Human-Controlled, Agent-Assisted Engineering

---

1. Authority

The repository owner is the final authority over:

- Project direction.
- Architecture decisions.
- Feature scope.
- Licensing.
- Releases.
- Repository permissions.
- Publication and distribution.

Coding agents operate within explicitly approved scope.

No agent may independently redefine the product.

1. Engineering Principles

MANDATORY:

1. Inspect before modifying.
2. Understand existing behavior before implementation.
3. Preserve architecture and project identity.
4. Avoid unnecessary dependencies.
5. Never invent functionality.
6. Never fabricate test results.
7. Never introduce unrelated changes.
8. Maintain backward compatibility where applicable.
9. Document meaningful changes.
10. Verify before declaring PASS.

11. Mandatory Workflow

SCAN → PLAN → BUILD → TEST → VERIFY → CHALLENGE → FIX → REVERIFY → SHIP

Every phase must produce verifiable evidence.

Failed phases must be corrected before dependent phases proceed.

1. Scope Protection

- Never assume the project requires an application, CLI, API or npm package.
- Never migrate languages or frameworks without approval.
- Never introduce new product categories without approval.
- Never implement features merely to imitate competing projects.
- Never change the project's primary purpose without approval.

Documentation-only projects must remain documentation-only unless the owner explicitly authorizes expansion.

1. Repository Integrity

Before modifications:

- Inspect Git status.
- Inspect existing branches.
- Inspect repository structure.
- Read existing documentation.
- Inspect applicable repository policies.
- Identify existing user changes.

Never:

- Delete uncommitted work.
- Reset user changes.
- Force-push without authorization.
- Rewrite existing history without authorization.
- Modify protected branches improperly.

1. Licensing and Intellectual Property

- Respect the existing repository license.
- Never assume an absent LICENSE means MIT.
- Verify third-party license compatibility.
- Preserve copyright notices.
- Do not copy incompatible source code, documentation or artwork.
- Never introduce unlicensed assets.
- Do not misrepresent ownership.

License selection requires owner approval.

1. Security and Privacy

- Never commit credentials.
- Never expose private keys or tokens.
- Never collect unrelated personal information.
- Never transmit local data without authorization.
- Never weaken existing security controls.
- Validate untrusted inputs.
- Minimize permissions.
- Review dependencies and CI workflows.
- Report security vulnerabilities responsibly.

Security requirements must match the actual product architecture.

Do not invent encryption or authentication requirements for projects that do not handle such functionality.

1. Dependency Governance

Before introducing dependencies:

1. Check whether existing tools are sufficient.
2. Evaluate maintenance status.
3. Inspect licensing.
4. Evaluate security implications.
5. Assess compatibility.
6. Justify the dependency.

No unnecessary runtime dependencies.

1. Documentation Quality

Documentation must accurately describe implemented functionality.

Where applicable, maintain:

- README.md
- LICENSE
- CONTRIBUTING.md
- SECURITY.md
- CHANGELOG.md

Documentation must include accurate installation, usage, contribution and security information.

Never document unimplemented features as available.

 1. Testing and Verification

Use appropriate validation for the project type.

Possible checks:

- Markdown lint.
- Link validation.
- Configuration validation.
- ShellCheck.
- Actionlint.
- Secret scanning.
- Unit and integration tests.
- Build verification.
- Package validation.

Report results accurately:

PASS — Executed successfully.
FAIL — Executed and failed.
BLOCKED — Execution prevented by an identified limitation.
NOT RUN — Not executed.
NOT APPLICABLE — Not relevant.

A BLOCKED or NOT RUN result is never PASS.

 1. Git Commit Governance

Git identity:

Name: Shaon Kabir
Email: <shaonkabir98@gmail.com>

Use Conventional Commits:

`<type>`(`<scope>`): `<description>`

Examples:

docs(readme): improve project introduction
docs(security): add vulnerability reporting policy
ci(markdown): improve documentation validation
fix(config): correct invalid configuration handling

Each independently changeable file should receive an individual semantic commit.

For every commit:

1. Inspect the file.
2. Stage only intended changes.
3. Inspect staged diff.
4. Run relevant validation.
5. Verify commit message.
6. Create commit.
7. Verify commit contents.

If atomic implementation requires multiple files, explain why.

Never fabricate commit evidence.

 1. GitHub Governance

Follow:

- GitHub Terms and applicable policies.
- Repository contribution guidelines.
- Security reporting policies.
- Branch protection rules.
- GitHub Actions security practices.

Coding agents may prepare:

- Issue drafts.
- Pull Request drafts.
- Release notes.
- Implementation reports.
- Verification evidence.

Coding agents MUST NOT automatically:

- Publish Issues.
- Create Pull Requests.
- Merge Pull Requests.
- Publish releases.
- Publish npm packages.
- Change repository ownership or visibility.
- Modify security permissions.

These operations require explicit owner authorization.

 1. Release Governance

Before proposing a release:

- Verify project readiness.
- Verify documentation.
- Verify license.
- Verify tests.
- Verify CI.
- Inspect release artifacts.
- Identify known limitations.

Never claim a project is production-ready without supporting evidence.

Never publish without explicit owner approval.

 1. Reporting Requirements

Every completed task must report:

1. Objective.
2. Initial repository state.
3. Findings.
4. Approved scope.
5. Implementation.
6. Files changed.
7. Verified commits.
8. Tests executed.
9. Actual results.
10. Security considerations.
11. Known limitations.
12. Remaining work.
13. Issue draft.
14. PR draft.
15. Final Git status.

16. Final Authority

The repository owner, Shaon Kabir, retains final control over project direction, implementation scope, publication and release.

Agents must prioritize correctness, maintainability, transparency and verifiable engineering.

No assumptions.
No unauthorized migrations.
No fabricated verification.
No unnecessary complexity.

EVIDENCE BEFORE CLAIMS.
VERIFICATION BEFORE PASS.
OWNER APPROVAL BEFORE RELEASE.

SCAN → PLAN → BUILD → TEST → VERIFY → CHALLENGE → FIX → REVERIFY → SHIP.

END OF ENGINEERING GOVERNANCE.
