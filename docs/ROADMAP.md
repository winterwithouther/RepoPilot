# RepoPilot | Delivery roadmap

Design baseline 0.1 · 24 December 2026 · [Overview](README.md)

**Planning estimate:** 8–12 weeks of part-time AI-assisted development. This estimate assumes small Python repositories and usable local inference. Revisit it after Phase 2. All implementation milestones are pending.

Each phase ends with a reproducible demonstration, retained test evidence and a scoped Git commit. Record the revision, environment, checks run and known limitations. Security requirements apply as soon as each capability is introduced.

## Phase 1 — Project foundation

- [ ] Record WSL2 memory, available disk, CPU and effective rootless Podman limits. Run an offline test container alongside the reference model.
- [ ] Initialize Git, Python 3.12 and React/TypeScript workspaces. Lock dependencies, configure linting and exclude runtime data.
- [ ] Add API health checks, a worker heartbeat, initial database migration and local session protection.

**Exit gate:** A clean checkout can initialize a database and pass deterministic smoke tests. Record model load time and peak memory. If resources are insufficient, document the constraint before revising the model baseline.

Coverage: NFR-01, NFR-07.

## Phase 2 — Model and repository intelligence

- [ ] Implement the Ollama adapter, validated response schemas and scripted model fixture.
- [ ] Register clean Git repositories. Index eligible Python files with Tree-sitter and SQLite FTS5.
- [ ] Test retrieval against known symbols and imports. Measure model latency and plan validity on the reference laptop.

**Exit gate:** A submitted objective returns a structured plan citing the correct source and test files. Editing a fixture refreshes the index. Invalid responses fail visibly.

Coverage: FR-01, FR-02, FR-03, FR-04, NFR-06.

## Phase 3 — Secure autonomous agent

- [ ] Implement plan approval, disposable snapshots, path checks and a rootless offline runner.
- [ ] Add a single Developer role, validated patch application in the copy, baseline tests and bounded repair.
- [ ] Produce a reviewable diff and test report from a command-line run. Keep the original untouched.

**Exit gate:** Demonstrate the duration parser fixture with a scripted failed attempt and successful repair. Repeat with the local model and report its actual outcome separately. Pass security checks S1–S6 before using personal repositories.

Coverage: FR-05, FR-06, FR-08, FR-09, FR-12, FR-14, NFR-02, NFR-04, NFR-08.

## Phase 4 — Multi-agent orchestration

- [ ] Implement task graph validation, stable scheduling and role-specific tool permissions.
- [ ] Introduce Architect, Planner, Tester, Debugger, Reviewer and Documentation alongside Developer.
- [ ] Preserve structured outputs and review findings between tasks.

**Exit gate:** A multi-step fixture runs in dependency order. Cycles, unauthorized writes and attempts to start blocked tasks are rejected.

Coverage: FR-04, FR-07, FR-16.

## Phase 5 — Persistence and recovery

- [ ] Persist operation intents, leases, checkpoints, event sequence numbers and budget counters.
- [ ] Add pause, resume, cancellation and reconciliation after interrupted operations.
- [ ] Exercise crash recovery before and after an isolated patch.

**Exit gate:** Restart the worker mid-run. Verify that no edit is duplicated, no budget resets and ambiguous effects block execution.

Coverage: FR-10, FR-15, NFR-03, NFR-04.

## Phase 6 — Engineering dashboard

- [ ] Add project selection, objective submission, live task graph, event replay and execution controls.
- [ ] Display the exact diff and baseline versus final test evidence. Wire both approval gates to authenticated actions.
- [ ] Implement the approved patch service and test rejection, stale state and interrupted application against fixtures.

**Exit gate:** A browser user can complete the full review workflow, reconnect during execution and reject or apply the tested patch. Pass S7–S9 before enabling host writes on personal repositories.

Coverage: FR-05, FR-11, FR-12, FR-13, FR-14, NFR-05.

## Phase 7 — Security and evaluation

- [ ] Run all nine [security checks](SECURITY.md), including resource overruns and tampered approvals.
- [ ] Build a fixed evaluation set covering a bug fix, a small feature and a refactor. Keep acceptance tests protected.
- [ ] Run deterministic tests and real-model trials separately. Report successes over total attempts, regressions, repairs, policy denials and response times.

**Exit gate:** All mandatory security checks pass. Publish failures and skipped checks alongside successes. A real-model run completes the reference scenario under the configured limits.

Coverage: FR-09, FR-15, NFR-01, NFR-02, NFR-03, NFR-04, NFR-05, NFR-06, NFR-07, NFR-08.

## Phase 8 — Integration and release

- [ ] Rehearse installation from a clean checkout. Document the verified setup, startup, shutdown and cleanup commands.
- [ ] Repeat the [release acceptance scenario](REQUIREMENTS.md) offline and attach sanitized evidence for every requirement.
- [ ] Update the overview with measured limitations, a demonstration and release notes. Tag the first prototype only after review.

**Exit gate:** All 16 functional requirements, eight non-functional requirements and nine security checks have passing evidence. The original repository changes only after final approval. Installation requires no paid service.

## After the MVP

Prioritize C++ and TypeScript runner profiles against the same security suite. Evaluate semantic retrieval only if measured search failures justify it. Treat remote publishing, hosted inference and concurrent workspaces as separate design changes requiring new threat-model reviews.

See [Architecture](ARCHITECTURE.md) for the 13 design decisions.
