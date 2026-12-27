# RepoPilot | Two-developer work plan

Use this file in `docs/TEAM_WORK_PLAN.md`. It assigns the eight roadmap phases to Eman and a second developer, called **Teammate** here. Each phase contains four proposed GitHub issues, two per person. Pick either of your issues first. Each row includes its own acceptance check.

## Ownership at a glance

| Phase | Eman | Teammate | Demo lead |
|---|---|---|---|
| 1. Foundation | API health and machine readiness | Dashboard shell and worker heartbeat | Eman |
| 2. Intelligence | Ollama and objective planning | Repository registration and code search | Teammate |
| 3. Secure agent | Offline runner and repair loop | Approval policy and evidence reports | Eman |
| 4. Orchestration | Task scheduler and design roles | Execution roles and permission enforcement | Teammate |
| 5. Recovery | Durable operations and crash recovery | Run controls and event replay | Eman |
| 6. Dashboard | Approval API and safe patch application | Live workspace and review screen | Teammate |
| 7. Evaluation | Isolation checks and model benchmarks | Approval checks and reliability measurements | Eman |
| 8. Release | Offline acceptance and operator tooling | Clean installation and release documentation | Teammate |

**Reference feature.** Use a small Python duration parser. Accept “2h 15m” as 135 minutes, preserve “90m” as 90 and reject negative values. Keep independent checks outside agent-writable paths.

**Start here.** Once the documentation branch is merged and both developers can push a feature branch, open P1-E1 and P1-T1. Put the health example below in both issues. Eman can test the API without a browser. Teammate can demonstrate the dashboard with the server stopped.

## How independence works

- **Start from the same baseline.** Use the previous phase's verified main commit. For Phase 1 use the documentation baseline. No issue requires another issue in its own phase to land first.
- **Agree on inputs in the issue.** The examples below are proposed interface contracts. Confirm field names, a success case and a failure case during planning. Each owner keeps a small example in their own tests. No waiting for a shared fixture PR.
- **Test both ways.** A producer proves it returns the agreed shape. A consumer accepts that shape from a fake service. A fixture is a small, repeatable example. An interface is the agreement about what it contains.
- **Merge in either order.** New components must import and pass their tests on the phase baseline. Inject unfinished collaborators as arguments or test doubles. Keep unfinished routes inactive. Never use a fake approval or a permissive security fallback in a live run.
- **Integrate separately.** The demo lead owns shared startup files, router registration, final wiring and the combined demo. The other developer reviews. Integrate as soon as compatible pieces land. If wiring needs code, use a small reviewed integration PR. The phase closes only after the real components pass together.

A phase may rely on earlier phases. Review, integration and release verification necessarily involve both people's results. Keeping these explicit prevents an independently tested component from being mistaken for a working product.

### Shared-file rule

The paths below are proposed ownership boundaries, relative to the repository root. Each owner keeps tests beside their module or under a matching test directory. One person owns each common file per phase.

| Shared asset | Editing rule |
|---|---|
| Python manifest and lockfile | Eman maintains them. For new dependencies, agree on the package list up front. Use an isolated local environment while changes are pending. |
| Frontend manifest and lockfile | Teammate maintains them. Keep generated lockfile changes with the matching manifest. |
| Database migrations | Teammate maintains the migration chain. Each feature provides its table definitions and temporary database tests. Combine migrations at integration. |
| API startup, shared types and routing | Demo lead wires feature modules. Use separate route modules and no cross-branch imports. |
| CI workflows | Separate backend and frontend workflow files. Use local checks when hosted minutes are unavailable. |
| Roadmap and milestone status | Demo lead updates the phase once. Track individual task status in GitHub Issues. |

If a new dependency is required to merge independently, include its declaration in an owner-specific dependency fragment or prepare the shared dependency change before the phase begins. Never merge a branch that breaks a fresh checkout.

## Phase 1 — Project foundation

**Agreement.** A local health request to `GET /health` returns HTTP 200 with `{"status":"ok"}`. A timeout or non-200 response displays “Unavailable”. Worker health is a separate signal. Each developer bootstraps only the files in their ownership area.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P1-E1 | Eman · FastAPI health and session protection | `backend/api/`, Python tooling | Use an in-process client. Health returns the agreed response. A protected test action rejects an unauthenticated request. |
| P1-E2 | Eman · WSL2 readiness check | `scripts/preflight/` | Record memory, disk, CPU, model load time, peak memory and effective rootless Podman limits. Run the reference model alongside an offline test container. Report unsupported controls. |
| P1-T1 | Teammate · React status screen | `frontend/`, frontend checks | Stub the health request. Show loading, online and unavailable states. Type-check and build without FastAPI. |
| P1-T2 | Teammate · SQLite setup and worker heartbeat | `backend/storage/`, `migrations/` | Migrate an empty temporary database. Write two heartbeat timestamps with a fake clock and detect a stale worker. No running API required. |

**Integration · Eman.** From a clean checkout, start the real services, connect the status screen, observe the heartbeat, stop the API and verify the unavailable state. Run deterministic smoke tests without downloading a model. Keep the hardware measurements separate.

**Coverage** — NFR-01, NFR-07.

## Phase 2 — Model and repository intelligence

**Agreement.** A search result carries path, start line, end line, excerpt and revision. A plan carries objective, criteria, version, task IDs, dependencies, allowed paths, test profile and limits. Use a synthetic Python package with a parser, its caller and its tests.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P2-E1 | Eman · Ollama gateway | `backend/models/` | Feed valid JSON, malformed output and a timeout through a fake HTTP transport. Record a separate local-model timing and digest. |
| P2-E2 | Eman · Objective intake and plan validation | `backend/planning/` | Inject fixed excerpts and a scripted model response. Reject empty goals, missing dependencies and cycles. Preserve criteria and limits through reload. |
| P2-T1 | Teammate · Git repository registration | `backend/repositories/` | Create temporary repositories. Accept a clean commit and record its root and revision. Reject dirty, empty and missing repositories. |
| P2-T2 | Teammate · Python symbol and text search | `backend/indexing/` | Pass a file map directly to Tree-sitter and SQLite FTS5. Find the parser, caller and test. Remove a symbol and verify stale hits disappear. |

**Integration · Teammate.** Register a fixture, retrieve real excerpts and produce a versioned plan referencing the right files. Compare scripted and real-model results. Record latency and plan validity. Revisit the original 8–12 week estimate using measured throughput.

**Coverage** — FR-01, FR-02, FR-03, FR-04, NFR-06.

## Phase 3 — Secure autonomous agent

**Agreement.** An approved plan identifies a revision, allowed paths, checks and limits. Each check result carries a status, exit code, duration and sanitized summary. Run repository code only after approval. Use disposable synthetic repositories throughout this phase.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P3-E1 | Eman · Snapshot and offline runner | `backend/sandbox/` | Use a fixed authorized test profile. Copy eligible regular files, block escaping paths and enforce resource limits. Verify an outside sentinel stays unchanged. |
| P3-E2 | Eman · Single Developer repair loop | `backend/agent_loop/` | Inject fake tools and a scripted model. A failed baseline blocks editing. A failed change can be repaired. Repeated failure stops after three repairs. |
| P3-T1 | Teammate · Plan approval and request policy | `backend/policy/plan/` | Submit fixed plans and tool requests. Reject stale scope, missing approval and unauthorized paths. Verify a denied request makes zero executor calls. |
| P3-T2 | Teammate · CLI review report and disposal | `backend/reports/` | Read synthetic baseline, patch and test records. Show skips and failures, preserve the patch digest, and discard only the disposable fixture on rejection. |

**Integration · Eman.** Run the duration parser objective through the CLI. Demonstrate rejection, a scripted failure and repair, then a separate local-model run with its actual result. Protect acceptance tests and verify the original stays unchanged. Pass S1–S6 before using personal repositories.

**Coverage** — FR-05, FR-06, FR-08, FR-09, FR-12, FR-14, NFR-02, NFR-04, NFR-08.

## Phase 4 — Multi-agent orchestration

**Agreement.** Each task carries an ID, role, dependencies and input artifact references. Each role returns task ID, status, output references and findings. The controller owns state changes and permissions. Run one model call and one workspace writer at a time.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P4-E1 | Eman · Dependency scheduler | `backend/scheduler/` | Use fake roles and a four-task graph. Verify stable ordering, blocked descendants, cycle rejection and retries without new graph edges. |
| P4-E2 | Eman · Architect and Planner roles | `backend/roles/design/` | Feed fixed excerpts and scripted responses into the Phase 2 validator. Produce a design and task plan without scheduling or writing files. |
| P4-T1 | Teammate · Tester, Debugger, Reviewer and Documentation roles | `backend/roles/delivery/` | Test each role in isolation with fake tool responses. Preserve findings and artifact references. Reuse the Phase 3 Developer role. |
| P4-T2 | Teammate · Role permissions | `backend/policy/roles/` | Table-test all seven roles with hand-built requests. Deny Reviewer writes, Tester edits to protected tests and Documentation edits to source. |

**Integration · Teammate.** Run a multi-step objective with the actual scheduler. Verify role handoffs, blocked tasks and recorded permission denials. Exercise all seven roles across the suite without forcing every role into every run.

**Coverage** — FR-04, FR-07, FR-16.

## Phase 5 — Persistence and recovery

**Agreement.** Use a run ID, operation ID, lease generation, event sequence, before/after digests and remaining budgets. Control requests carry a unique request ID and expected revision. Use a fake clock and hand-built records for independent tests. Preserve the defaults of 40 model requests per objective, three repairs per task, five minutes per command and 60 minutes of active execution per run. Exclude human review time.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P5-E1 | Eman · Durable operations and worker leases | `backend/operations/` | Use temporary SQLite tables. Record intent before effects, expire a lease and reject results from a previous worker. Verify duplicate IDs cannot cause a second action. |
| P5-E2 | Eman · Crash reconciliation | `backend/recovery/` | Pass saved records and simulated workspace digests directly. Resume a completed edit once, retry a known unstarted edit and block an ambiguous result. |
| P5-T1 | Teammate · Pause, resume and cancellation | `backend/controls/` | Use the Phase 4 scheduler with a fake state store. Pause at a safe boundary, preserve counters across resume and prevent dispatch after cancellation. |
| P5-T2 | Teammate · Audit history and replay | `backend/events/` | Feed simulated events into a temporary store. Reconnect after event 3 and return subsequent events once, in order, without exposing synthetic secrets. |

**Integration · Eman.** Interrupt the real worker immediately before and after an isolated edit. Restart with the same database. Check one resulting patch, unchanged counters, ordered events and a blocked ambiguous case. Include interruption tests in future regression runs.

**Coverage** — FR-10, FR-15, NFR-03, NFR-04.

## Phase 6 — Engineering dashboard

**Agreement.** Use the architecture's objective submission, run status, event stream and action endpoints. Actions carry request ID and expected revision. Review packages include the base commit, patch digest, test report and approval state. Simulate success, rejection, disconnection and stale review.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P6-E1 | Eman · Authenticated workflow API and SSE | `backend/api/runs/` | Use a fake patch service. Test project selection, objective submission, both approvals, controls and reconnect. Reject unauthenticated, cross-origin and stale requests. |
| P6-E2 | Eman · Exact patch application | `backend/application/` | Use temporary Git repositories and synthetic approvals. Apply a verified patch once. Block a changed base, changed evidence, dirty tree and replay. Stop to reconcile interrupted writes. |
| P6-T1 | Teammate · Live project and task workspace | `frontend/src/features/runs/` | Mock HTTP and SSE. Submit an objective, display the graph, role and budget, approve a plan, pause and reconnect without duplicate events. |
| P6-T2 | Teammate · Diff and approval screen | `frontend/src/features/review/` | Render a saved review package in isolation. Compare baseline and final checks, show risks and skips, disable stale approval and verify reject/apply requests with a spy. |

**Integration · Teammate.** Exercise both approvals from the browser on a disposable fixture. Disconnect and reconnect, reject one proposal, apply another and block a third after a user edit. Pass S7–S9 before enabling writes on personal repositories. Record the 100-request latency test.

**Coverage** — FR-05, FR-11, FR-12, FR-13, FR-14, NFR-05.

## Phase 7 — Security and evaluation

**Agreement.** Both developers run against the same verified Phase 6 revision. Each suite owns its synthetic data and emits a separate result file with case ID, commit, environment, expected result, observed result, status and evidence path. Keep scripted and model-driven trials separate.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P7-E1 | Eman · Isolation and evidence suite | `tests/security/isolation/` | Exercise S1–S6 covering untrusted instructions, paths, secret exclusion, isolation, resource limits and protected tests. Retain sanitized evidence for each ID. |
| P7-E2 | Eman · Coding benchmark | `eval/coding/` | Freeze one bug fix, feature and refactor with protected checks. Run scripted and real-model trials. Record model and image digests, prompt version, limits, calls, repairs and outcomes. |
| P7-T1 | Teammate · Approval and recovery suite | `tests/security/approval/` | Exercise S7–S9 on synthetic repositories. Verify stale approvals, interrupted host writes and invalid browser actions cannot silently change source. |
| P7-T2 | Teammate · Reliability and performance report | `eval/reliability/` | Use a separate sample workload. Measure 100 local status requests during inference, excluding generation time. Verify the report counts timeouts, failures and skips and flags p95 at or above one second. |

**Integration · Eman.** Combine results without discarding failures. Review all nine security checks and require one successful real-model duration parser run under the configured limits. Report success as completed objectives over attempts. Record regressions, policy denials, intervention rate and latency. A skipped required check cannot pass the gate.

**Coverage** — FR-09, FR-15, NFR-01, NFR-02, NFR-03, NFR-04, NFR-05, NFR-06, NFR-07, NFR-08.

## Phase 8 — Integration and release

**Agreement.** Both developers start from the same Phase 7 candidate in separate clean checkouts. Use existing working commands from the earlier phases. Every result names the tested revision. Recheck changed behavior against the final release candidate.

| Issue | Owner and feature | Owned area | Independent proof |
|---|---|---|---|
| P8-E1 | Eman · Offline acceptance rehearsal | `tests/release/` | After provisioning, disable outbound access. Reject a plan, approve a new run, interrupt and recover, reject a patch, apply an approved patch and block application after a user edit. |
| P8-E2 | Eman · Startup and cleanup tools | `scripts/release/` | Exercise start, status, stop and cleanup against the Phase 7 system. Repeat shutdown. Ensure cleanup preserves original repositories and retained review evidence. |
| P8-T1 | Teammate · Fresh installation guide | `docs/SETUP.md` | On a clean checkout install locked dependencies, migrate a blank database and run deterministic tests without a model download. Record separate provisioning and verified manual startup, shutdown and cleanup steps. |
| P8-T2 | Teammate · Release notes and demo | `README.md`, `docs/releases/` | Use the Phase 7 demo and results to document actual capabilities, limitations, costs and a reproducible walkthrough. Link each claim to evidence. Flag any missing results. |

**Integration · Teammate.** Rehearse the published instructions and tools on the combined candidate. Refresh the demo and affected results. Require passing evidence for 16 functional, eight non-functional and nine security checks. Both developers sign off on the same commit before the release lead tags it. Record failures and postpone tagging if the evidence is incomplete.

**Coverage** — All FR, NFR and S identifiers in the release checklist below.

## Release checklist

Use one evidence table in the release issue. Each row needs a check ID, tested commit, command or manual steps, expected and actual outcomes, evidence link and reviewer. The owner collects evidence and the other developer verifies it. This is a checklist for future execution. No checks are marked passed.

| Evidence owner | IDs to verify |
|---|---|
| Eman | FR-03, FR-04, FR-06, FR-08, FR-09, FR-10, FR-13, FR-16 |
| Teammate | FR-01, FR-02, FR-05, FR-07, FR-11, FR-12, FR-14, FR-15 |
| Eman | NFR-01, NFR-03, NFR-04, NFR-06 |
| Teammate | NFR-02, NFR-05, NFR-07, NFR-08 |
| Eman | S1, S2, S3, S4, S5, S6 |
| Teammate | S7, S8, S9 |

## Working agreement and feedback

**Keep** one active implementation issue per developer, teammate review of the latest revision, squash merges and a smoke check on main. A teammate approving a PR is separate from a user approving a RepoPilot operation.

**Change** the original permanent backend/frontend split. Teammate owns real Python storage, search, policy and control work before the dashboard phase. Eman owns the model, sandbox and main execution path. Rotate the demo lead so both can explain the full application. Equal issue counts do not guarantee equal hours.

**Add** one independence check before moving a card to Ready. Ask whether a clean checkout of the phase baseline can run that issue's tests if the other developer is away. If it cannot, write down the input and expected failure, supply a local test double or split the issue at the interface. Confirm each implementation also works with the real counterpart at integration.

**Remove** duplicate tracking. The roadmap defines phase outcomes. GitHub Issues owns live status. This document assigns responsibility. Avoid maintaining three separate progress checklists.

**Rebalance** after the first pair of PRs in each phase. If one issue needs several days, split by separately testable behavior. The first developer to finish should review waiting work, then take an unstarted independent issue by agreement. Never edit the other person's active branch without coordination.

### Issue and PR routine

1. Copy one row into a task issue. Include its phase, requirement IDs, owned paths, sample input, failure case and acceptance check. Use the actual GitHub issue number in the branch name. The P1–P8 IDs are planning references.
2. Start from current main. For issue 12, an example branch is `feat/12-api-health`. Record the common baseline commit. Keep branch-specific changes inside the assigned area.
3. Open a PR with a scoped title such as `feat(api): expose local health endpoint`. Link the issue with `Closes #12`. Include test commands, actual results, skipped checks, risk and rollback. Name all mocked services.
4. The other developer reproduces the key check. For a security change, reproduce a denied action. Resolve blocking comments, obtain approval, squash merge and verify main.
5. The demo lead records integration results on the milestone issue. Leave a short handoff if blocked with the branch, last passing test and next action.

### References and assumptions

Based on the saved RepoPilot roadmap, architecture, requirements, security policy, overview, contribution guide and development process. The eight phase gates remain authoritative. Proposed issue IDs, module locations and sample interfaces are planning decisions. They assume both developers can work in Python and Teammate is comfortable with React. Adjust ownership to skills and weekly availability before starting a phase. The initial setup, repository access and laptop capabilities still need team verification.
