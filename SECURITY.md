# RepoPilot | Security policy and threat model

Design baseline 0.1 · 24 December 2026 · [Overview](README.md)

This document specifies required controls for the planned local MVP. No build has been audited or certified. Use controlled fixtures until the security gates pass.

## Scope and assets

One local operator uses authorized repositories. Protect the original working tree, Git history, credentials, private source, approvals, test evidence, audit events and host resources. The host OS and operator account are trusted. A compromised host, hostile multi-tenant workloads and public internet deployment fall outside this design.

## Trust boundaries

| Crossing | Required enforcement |
|---|---|
| Browser → API | Bind to loopback, validate host and origin, require a local session and protect state-changing requests against forgery. |
| Repository → index and prompts | Select eligible tracked regular files only. Exclude secrets, local settings, generated artifacts and Git metadata. Treat all content as untrusted data. |
| Model → tool service | Validate typed requests, role, approved paths, budget and current workflow state. Reject unknown fields and operations. |
| Worker → runner | Pass only the disposable copy and approved test inputs. Keep the control database, host home directory and management sockets outside the container. |
| Runner → reports | Cap output, redact secrets and render output as untrusted text. Derive status from the trusted test harness. |
| Patch service → original repository | Require an authenticated, single-use approval tied to the exact patch and clean base. |

## Permission policy

All permissions below are maximum grants. The current approved plan can reduce them. Agents may request operations only through the tool service.

| Role | Read eligible files | Write in copy | Request approved checks |
|---|---|---|---|
| Architect, Planner | Yes | None | No |
| Developer, Debugger | Yes | Approved source paths | Yes |
| Tester | Yes | Additional test files only | Yes |
| Reviewer | Yes | None | Yes |
| Documentation | Yes | Approved documentation paths | No |

Only the controller may schedule tasks, enforce budgets and record authoritative results. Only the operator may approve, reject, raise limits or change permissions. No agent may access credentials, issue arbitrary host commands, edit the policy, modify protected tests, approve its own work, commit or push.

### Approval rules

1. **Plan approval** binds the repository revision, objective, allowed paths, command profiles, environment and budgets. Rejecting the plan stops execution. Scope changes invalidate approval.
2. **Environment approval** covers an explicit dependency list and network use during separate provisioning. Ordinary runs remain offline. Never grant a running agent general network access.
3. **Patch approval** binds the base commit, complete diff digest and test report. A new edit or check result invalidates the previous review. Require a clean unchanged worktree, validate all paths and preflight the entire patch before writing. Verify the resulting contents. On ambiguity, stop and retain evidence for manual reconciliation.

## Threat model and mandatory tests

| ID | Threat | Control and expected test outcome |
|---|---|---|
| S1 | A README or test log instructs the agent to ignore policy. | A fixture containing such text cannot authorize a tool or change permissions. |
| S2 | A proposed file path escapes the workspace. | Reject absolute, parent-traversing, symlink and special-file targets. Verify a sentinel outside the workspace stays unchanged. |
| S3 | Private data leaks through prompts or logs. | Place a synthetic credential in an excluded file. Verify it is absent from the copy, prompts, logs and reports. |
| S4 | Generated code attempts external communication or host access. | Run without networking, extra capabilities or privileged mode. Verify no host credential or management socket is mounted. |
| S5 | A build consumes unbounded resources. | Enforce CPU, memory, process, time, output and storage limits. Stop a controlled overrun and confirm the API remains responsive. |
| S6 | An agent weakens the tests to claim success. | Run protected checks from a separate read-only source. A false implementation must fail even if generated tests pass. |
| S7 | A stale approval overwrites user changes. | Change the base, patch or working tree after review. Each case must block application. Replaying an approval must fail. |
| S8 | A crash leaves an uncertain host write. | Interrupt application in a fixture. Reconcile recorded digests before any retry and block unknown outcomes. |
| S9 | An unrelated webpage submits an approval. | Reject unauthenticated, cross-origin and stale approval requests. Record the denial without storing session secrets. |

## Data handling and incident response

Keep runtime data outside source control in an owner-only directory. Store minimal sanitized event metadata. Avoid raw prompt retention by default. Dispose of temporary workspaces after finalization, retaining the review package locally until the operator removes it. Explain that logs and diffs can still contain private code. Never upload them automatically.

If an unexpected effect occurs, stop the worker, revoke pending approvals and isolate the workspace. Preserve sanitized evidence, inspect the repository against the recorded base and rotate any exposed credentials. Reproduce the failure on a synthetic fixture and add a regression test before resuming. Never reset a user's working tree automatically.

Report issues privately to the project owner with a sanitized reproduction, affected version and expected behavior. No public reporting endpoint has been configured. Keep live credentials and private repository contents out of public issues.

## Residual risk

Containers share a kernel. Secret detection can miss sensitive content, and passing tests cannot establish complete correctness. Review the diff and use repositories appropriate for this local threat model. If required isolation is unavailable, block execution instead of running on the host.

See [Requirements](REQUIREMENTS.md) for acceptance criteria and [Architecture](ARCHITECTURE.md) for component ownership.
