# AGENTS.md

Instructions, workflow procedures, and guardrails for AI coding agents and assistants working on **RepoPilot**.

## 1. Repository Overview & Source of Truth

```text
RepoPilot/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug.md
│   │   └── task.md
│   └── pull_request_template.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── REQUIREMENTS.md
│   ├── ROADMAP.md
│   └── DEVELOPMENT_PROCESS.md
├── AGENTS.md
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
└── .gitignore
```

- Treat `docs/ARCHITECTURE.md`, `docs/REQUIREMENTS.md`, `docs/ROADMAP.md`, and `docs/DEVELOPMENT_PROCESS.md` as the source of truth before planning or implementing changes.
- Keep documentation in sync whenever a change affects architecture, requirements, workflows, or user-facing behavior.

## 2. Branching Workflow (Mandatory)

**Never make edits directly on `main`.** Every feature, bug fix, refactor, or documentation update must have its own dedicated branch before any changes are made.

- **Branch naming conventions:**
  - `feat/<short-description>` — new features
  - `fix/<short-description>` — bug fixes
  - `docs/<short-description>` — documentation updates
  - `chore/<short-description>` — maintenance, tooling, or templates
  - `refactor/<short-description>` — code restructuring without behavior change
- **Verify active branch before editing:**
  ```bash
  git branch
  ```
- **Create a new branch from an up-to-date `main`:**
  ```bash
  git checkout main
  git pull --ff-only origin main
  git checkout -b <type>/<short-description>
  ```

## 3. Commit Message Format

Follow **Conventional Commits** for every commit:

```text
<type>(<optional-scope>): <short imperative summary>
```

- **Allowed types:** `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `style`, `perf`, `ci`
- **Rules:**
  - Use a lowercase type and imperative mood (e.g., `docs: add AGENTS.md workflow rules`, not `Added AGENTS.md`).
  - Keep the subject line concise (≤ 72 characters) with no trailing period.
  - Group logically related changes into clean commits rather than mixing unrelated edits.

## 4. Pre-Commit, Review & Merge Gate

**All changes must be reviewed before merging into local `main` and pushing to `origin`.**

1. **Inspect staged changes before committing:**
   ```bash
   git status
   git diff --cached --stat
   ```
   Confirm only intended files are staged—no temporary drafts, stray files, or secrets.
2. **Commit on the feature branch** using the Conventional Commits format.
3. **Review before merging:**
   - Do **not** merge into local `main` or push directly to `origin/main` without explicit review and approval of the diff.
   - Verify formatting, links, edge cases, and alignment with `docs/`.
4. **Push the branch and open a Pull Request:**
   ```bash
   git push -u origin <branch-name>
   ```
   Use `.github/pull_request_template.md` when opening the PR.
5. **Post-merge sync & cleanup:**
   Once the PR is merged and the remote branch is deleted on GitHub:
   ```bash
   git checkout main
   git pull --ff-only origin main
   git fetch --prune origin
   git branch -d <branch-name>
   ```

## 5. Testing, Verification & Safety

- Run relevant tests, linters, or checks before requesting review (once code and CI are in place) and report what passed or could not be run.
- **Secrets & security:** Never commit `.env` files, API keys, tokens, credentials, certificates (`*.pem`, `*.key`, `*.crt`), or sensitive data. Follow `SECURITY.md` for security-related changes.
- **Destructive commands:** Never run `git push --force`, `git reset --hard`, or delete branches/files without explicit confirmation.

## 6. Agent Scope & Output Preferences

- **Strict scope:** Only modify files required for the current task. Do not rewrite, reformat, or regenerate unrelated completed files (e.g., `docs/`, `README.md`, `SECURITY.md`, `.gitignore`).
- **Complete, self-contained steps:** Deliver the entire step in one response (required file contents, exact Git commands, commit message, and next actions) rather than splitting it piecemeal.
- **Clear file labeling:** Output each file in its own code block using the exact relative file path as the heading.
- **No silent assumptions:** If a requirement is ambiguous or conflicts with `docs/`, stop and ask before making broad changes.