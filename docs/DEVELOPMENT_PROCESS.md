# RepoPilot | Development process

Use GitHub Flow with a single stable branch, main. Each change has one owner and one peer reviewer. Rotate responsibilities each phase so both developers can explain and maintain the system.

## Quick reference

Claim an issue → branch from current main → implement and test → open a pull request → get teammate approval → squash merge → verify main.

| When | Team action |
|---|---|
| Start of week | Choose two outcomes, assign owners and agree on shared interfaces. |
| During development | Keep one active task each. Review pending changes before starting more work. |
| End of session | Post completed work, next action, blockers and branch or PR link. |
| End of week | Run an integration demo and update the board. |

Eman initially leads backend, model integration and orchestration. The second developer leads frontend, dashboard and API integration. Share security, testing, documentation and releases. Revisit ownership at each milestone.

## Set up once

1. Create a private GitHub repository, invite the teammate with write access and agree on who manages repository settings.
2. Start main with a jointly reviewed documentation commit. Include the five project documents, CONTRIBUTING.md and the GitHub issue and PR templates. If using an existing repository, add the kit through a pull request (PR). Check for existing templates before copying.
3. Enable squash merges and automatic branch deletion. Where supported, protect main with one approving review, dismissal of stale approvals, resolved conversations and no force pushes. Add required checks after they actually run. On GitHub Free with a private repository, enforce this agreement manually.
4. Create one GitHub Projects board grouped by status. Make a milestone for each of the eight roadmap phases. Use issues for tasks and bugs. Keep roadmap checkboxes for phase progress.
5. Agree on the first shared API response and example error before splitting backend and frontend work. Keep a sample response in the repo so the UI can work without a running backend.

## Board and cadence

| Status | Move an issue here when |
|---|---|
| Backlog | Someone records a request or bug. |
| Ready | The outcome, acceptance checks, phase and dependencies are clear. |
| In progress | One person claims the issue and creates a branch. |
| In review | The author provides evidence and requests the teammate's review. |
| Done | The patch is merged, verified on main and the issue is closed. |

Keep one implementation task in progress per person. Mark blocked work with a blocked label and a comment naming the dependency and next action. Review waiting work before picking up another issue. If unavailable, leave a draft and a handoff comment with the branch, last test result and next step.

Spend 15 minutes weekly choosing the next two deliverables. During the week, record decisions on the issue and post a short update when blocked or handing off. Aim to review within one working day. Pair on disputed designs using the smallest example that exposes the trade-off. Record the conclusion in the PR and update ARCHITECTURE.md if a decision changes.

## One issue through delivery

1. Take a Ready issue. Name the owner and reviewer. Agree on who edits shared contracts, migrations and lockfiles. Split unrelated cleanup into another issue.
2. Start from a clean working tree. For example, for issue 12 run the following in the repository root.

```bash
git status --short
git switch main
git pull --ff-only origin main
git switch -c feat/12-api-health
```

3. Implement one observable result and its tests. Use a draft PR early for shared interfaces. If main changes, merge current main into your branch and rerun affected checks. Never force-push shared branches.
4. Inspect your changes, stage only intended paths and verify the staged diff. Example paths below assume the proposed backend layout.

```bash
git add -- backend/app/main.py backend/tests/test_health.py
git diff --cached --check
git diff --cached
git commit -m "feat(api): expose local health endpoint"
git push -u origin feat/12-api-health
```

5. Open a PR into main with a scoped Conventional Commit title. Include “Closes #12”, the behavior change, evidence and limitations. Use feat, fix, test, docs, refactor, chore or ci as the type. Keep the PR small enough to review in one sitting.
6. The other developer reads the diff and verifies the acceptance criteria. Label required fixes as blocking and optional suggestions as optional. After new commits, rerun checks and request another review. Wait for explicit approval of the latest revision.
7. The author squash-merges the approved PR, verifies main and checks issue closure. Both developers sync main. If main breaks, pause feature work and prioritize a reviewed fix or revert PR. Preserve history.

## Definition of done

- The issue's acceptance checks pass and the author can explain every change, including AI-generated code.
- Relevant tests pass. Bugs include a regression test. UI changes include a screenshot or brief recording. Documentation-only changes need a content and link check.
- No unrelated files, local logs, private repositories, secrets or model weights are included. Review configuration and dependency changes explicitly.
- Changes to sandboxing, approvals or host writes include a denied-action test. The reviewer independently reproduces the relevant check using a synthetic fixture.
- Documentation reflects changed behavior. The teammate approved the final revision, the author merged it and the main branch smoke check passed.

## Automation and AI

During Phase 1 establish a single documented check command per component. Automate Ruff, mypy and Pytest for Python, plus TypeScript checks, frontend tests and a production build as those components land. Keep deterministic fixtures in the default suite. Record real Ollama and rootless Podman results separately on a supported local machine. If hosted CI is unavailable, attach local command output and the tested commit. Never mark skipped checks as passed.

Give Astra the issue, current branch, allowed files and acceptance checks. Inspect generated changes and run the tests yourself. Keep credentials and private data out of prompts. A human teammate reviews the PR. These team approvals are separate from RepoPilot's runtime plan and patch approvals.

## Phase 1 kickoff

Suggested ownership is temporary. Create each row as an issue using the task template.

| Order | Owner | Issue | Acceptance |
|---|---|---|---|
| 1 | Both, one driver | Bootstrap repository and board | Both can clone and open a branch. Documentation links resolve. |
| 2 | Both, one driver | Define health endpoint contract | Agree on a sample HTTP 200 response and unavailable state. |
| 3A | Eman | Verify WSL2 and build API health endpoint | Record memory, disk, model and isolated runner results. Endpoint passes a fixture test. Split environment work into a separate issue if needed. |
| 3B | Teammate | Scaffold React dashboard | Mock response renders online and unavailable states. Type check and build pass. |
| 4A | Eman | Add database migration and worker heartbeat | A blank database upgrades and the heartbeat persists. |
| 4B | Teammate | Connect dashboard and check automation | Show the real API status and test the unavailable state. Document local checks. |
| 5 | Both, one driver | Verify local session protection and onboarding | Reject an unauthenticated action and reproduce startup from a fresh clone. |

At phase end, demonstrate the integrated change from main. Record commit, environment, commands, results and limitations in the milestone issue. Close the milestone only after the ROADMAP.md exit gate passes. Rotate the demo lead for the next phase.
