# RepoPilot | Requirements

Design baseline 0.1 · 24 December 2026 · [Overview](README.md)

These requirements define the single-user Python MVP. Each row is mandatory for release. The final column describes evidence needed to accept it. No test results are claimed here.

## Functional requirements

| ID | Required behavior | Acceptance check |
|---|---|---|
| FR-01 | Register an authorized, clean local Git repository and record its root and commit. | Accept a clean fixture. Reject a missing, dirty or uncommitted base with an explanation. |
| FR-02 | Index eligible Python symbols, imports and searchable text by revision. | Retrieve a named function, its caller and a relevant test. Refresh edited files and remove deleted symbols. |
| FR-03 | Capture the objective, acceptance criteria and execution limits. | Reject an empty objective. Reload a valid submission with its original criteria intact. |
| FR-04 | Produce a versioned plan with tasks, dependencies, permitted paths and test profiles. | Reject missing dependencies and cycles. Show the validated plan before edits. |
| FR-05 | Require explicit plan approval before executing repository code or editing the copy. | Reject a plan and verify zero builds, tests and writes to source. A changed plan requires new approval. |
| FR-06 | Prepare an isolated snapshot and run baseline checks before implementation. | Confirm the snapshot matches eligible tracked files. Record and block on missing prerequisites or failing required baseline tests. |
| FR-07 | Schedule eligible tasks and enforce role-specific permissions. | A dependent task waits for its predecessor. A Reviewer write request is denied and logged. |
| FR-08 | Validate structured model requests and apply authorized patches only to the isolated copy. | Reject malformed responses and out-of-scope paths without changing any file. |
| FR-09 | Run approved checks, capture results and attempt bounded repairs. | Demonstrate a failed attempt followed by a passing repair. Stop a repeated failure at the configured limit. |
| FR-10 | Pause, resume, cancel and recover work from durable state. | Restart after an edit and verify the patch appears once. Cancellation prevents further dispatch. |
| FR-11 | Display task state, role, budget use and sanitized events live. | Reconnect after a missed event and recover the ordered history without duplicate entries. |
| FR-12 | Produce a review package tied to the tested patch and baseline. | Display changed files, exact diff, baseline and final checks, skips, failed attempts and unresolved risks. |
| FR-13 | Require final approval to apply the exact reviewed patch. | Reject a changed patch, expired approval or changed working tree. Verify a valid apply matches the reviewed file contents. |
| FR-14 | Allow rejection and disposal without modifying the original project. | Reject a completed proposal. Confirm the original files, index and branch are unchanged. |
| FR-15 | Retain a local audit trail of decisions, tool calls and results. | Reconstruct a run from ordered events, including denials and interrupted operations. |
| FR-16 | Support all seven defined roles through a shared local model interface. | Exercise each role against its output schema and permission tests. A simple objective can skip unnecessary roles. |

## Non-functional requirements

| ID | Quality requirement | Acceptance check |
|---|---|---|
| NFR-01 | Local operation | Complete the fixture after provisioning with outbound access disabled and no hosted API key. |
| NFR-02 | Isolation and privacy | Pass all deny cases in [Security](SECURITY.md). A synthetic excluded secret must never appear in prompts, logs or exported reports. |
| NFR-03 | Durability | Interrupt before and after each checkpoint in a fixture. Resume consistently or stop for reconciliation with no duplicate effects. |
| NFR-04 | Resource bounds | Enforce the defaults below. Inject an overrun for each limit and verify the worker stops dispatching new work. |
| NFR-05 | Responsiveness | On the recorded reference laptop, target p95 below one second for 100 local status requests during inference. Exclude model completion time. |
| NFR-06 | Reproducibility | Record the source revision, model digest, prompt version, runner image digest, limits and check results for each evaluation. |
| NFR-07 | Maintainability | A fresh environment can install locked dependencies, migrate a blank database and run deterministic tests without a model download. |
| NFR-08 | Evidence integrity | Missing, failed, skipped or timed-out required checks prevent verified status. Changing test expectations cannot bypass protected checks. |

## Initial operating limits

| Setting | Default | On exhaustion |
|---|---:|---|
| Active objectives, inference calls and workspace writers | One each | Queue additional work |
| Repair attempts per task | 3 after the initial attempt | Mark the task failed and block dependents |
| Model requests per objective | 40 including retries | Stop and report budget exhaustion |
| Build or test command | 5 minutes | Terminate the command and record a timeout |
| Active execution per run | 60 minutes | Stop execution and preserve the checkpoint |

Waiting for human review does not consume active execution time. Restarting a workflow preserves counters. Any budget increase requires a recorded plan revision and approval.

## Release acceptance scenario

Use the [duration parser objective](README.md) on a clean fixture. Keep independent checks for mixed units, existing minute input and invalid negative input. First reject a plan, then approve a new run. Interrupt after a patch, recover, run checks and inspect the report. Verify rejection leaves the original unchanged. Repeat with approval and verify only reviewed files changed. A third run with a user edit before final application must stop without overwriting the edit.

The [roadmap](ROADMAP.md) assigns these checks to milestones. The [architecture](ARCHITECTURE.md) defines the implementation boundaries.
