# RepoPilot | Architecture

Design baseline 0.1 · 24 December 2026 · [Overview](README.md)

The following 13 decisions define the intended architecture. A change to a decision should record the reason, affected requirements and migration or test impact.

## System boundaries

```text
Local browser (React)
    | REST commands and queries / SSE progress
FastAPI service
    | short transactions
SQLite + local artifact store
    | durable tasks, events and checkpoints
Execution worker
    +-- repository index and context selection
    +-- scheduler and role permissions
    +-- model gateway --> local Ollama
    +-- tool service --> rootless Podman --> disposable source copy
    +-- approved patch service --> original Git working tree
```

The API accepts user commands. The worker owns execution. Only the approved patch service may write to the original working tree. Generated code runs inside the sandbox.

## 01. Product scope and autonomy level

**Supervised autonomy.** The user approves the plan and later approves the exact tested diff. Routine edits and checks proceed between those gates. A change in scope invalidates plan approval. The MVP leaves commits and pushes to the user.

## 02. AI model selection and provider abstraction

**Local Ollama behind a model gateway.** Start with `qwen2.5-coder:7b-instruct-q4_K_M`. The gateway accepts role, context, response schema and budget, then returns validated data or a typed failure. HTTPX handles transport and Pydantic validates responses. Record the actual model digest. No automatic hosted fallback is permitted.

## 03. Agent architecture and specialization

**Seven roles share one model.** The Architect proposes a design, the Planner creates tasks, the Developer edits source, the Tester writes additional checks, the Debugger repairs failures, the Reviewer records findings and Documentation updates project guides. Each receives a separate context and the permissions in [Security](SECURITY.md). A deterministic controller authorizes every effect.

## 04. Workflow orchestration and task scheduling

**Custom Python state machine and directed acyclic task graph.** Reject missing dependencies and cycles. Select ready tasks in stable plan order, with one writer at a time. A retry increments an attempt counter on the same task. It never adds a backward dependency.

| State | Allowed next states |
|---|---|
| PENDING | READY, BLOCKED, CANCELLED |
| READY | RUNNING, AWAITING_APPROVAL, PAUSED, CANCELLED |
| AWAITING_APPROVAL | READY, CANCELLED, BLOCKED |
| RUNNING | COMPLETED, RETRYING, FAILED, BLOCKED, PAUSED, CANCELLED |
| RETRYING | READY, FAILED, CANCELLED |
| PAUSED | READY, CANCELLED, BLOCKED |
| BLOCKED | PENDING after reconciliation, CANCELLED |
| COMPLETED, FAILED, CANCELLED | Terminal for that task instance |

Approval status belongs to a specific plan or patch version. A completed implementation task does not authorize application. The final apply task must independently pass its gate.

## 05. Repository intelligence and context retrieval

**Tree-sitter and SQLite FTS5.** Index allowed tracked files by revision and content digest. Search symbols and text, expand direct imports and callers, then rank relevant excerpts within the context budget. Preserve file and line references. Refresh modified entries after every patch. Treat uncertain references as hints. Start with Python.

## 06. Tool execution and sandboxing

**Rootless Podman with disposable copies.** A trusted service materializes eligible source files from the recorded base without credentials or Git administration data. Only the copy and bounded temporary storage are writable in the runner. Prebuild approved dependency images separately. Disable networking during tests. Fail closed if isolation cannot be established.

## 07. Persistent execution and failure recovery

**Durable checkpoints and execution leases.** Record intent, operation ID and input digest before acting. Persist the resulting artifact and its digest before committing task progress. On restart, reconcile expired leases against recorded effects. Reuse a matching result, retry a known unstarted operation or block an ambiguous one. Never blindly repeat a host write.

## 08. State management and database architecture

**Local SQLite in WAL mode, SQLAlchemy and Alembic.** Use short transactions for state changes and their corresponding append-only events. Keep the database on the Linux filesystem. Store large artifacts in a private directory and reference them by digest.

| Relationship | Purpose |
|---|---|
| Project → repository → objective → workflow | Identify the authorized source and requested outcome |
| Workflow → tasks → attempts | Track dependencies, state and retry budgets |
| Attempt → agent runs and tool calls | Attribute proposals and executed effects |
| Workflow → approvals, checkpoints, events and artifacts | Preserve review evidence and recovery state |

Use unique operation IDs, per-workflow event sequence numbers and foreign keys. Prevent expired workers from committing results after a new lease is issued.

## 09. Backend architecture and communication

**Modular FastAPI application with a separate worker.** Uvicorn serves REST commands and queries. Server-Sent Events (SSE) stream sanitized progress. The browser reconnects using the last event ID. The worker claims queued work in SQLite and never holds a database transaction open during inference or tests.

Proposed API contracts use `POST /objectives` to submit work, `GET /runs/{id}` for state, `GET /runs/{id}/events` for SSE, and `POST /runs/{id}/actions` for approval or control. Mutations carry a unique request ID and expected revision. Reject stale actions.

## 10. Frontend architecture and user experience

**React, TypeScript and Vite.** Use TanStack Query for server state, React Flow for task dependencies, Monaco for diff inspection, Tailwind CSS for layout and Recharts for evaluation summaries. The review view must show failed and skipped checks alongside the patch. Reloading the page must reconstruct the same state from the backend.

## 11. Security, permissions, and human approval

**Deny by default.** Authorize requests against the role, workflow state, approved scope and target resource. Keep model responses and repository text outside the policy layer. Recheck the clean base, approved digest and affected paths immediately before application. See [Security](SECURITY.md) for denial and incident handling.

## 12. Testing, evaluation, and observability

**Deterministic tests plus measured local-model runs.** Use Pytest, Hypothesis and Playwright for contracts, state invariants and user journeys. Run Ruff, mypy and Bandit as supporting checks. Record sanitized local OpenTelemetry spans by workflow and attempt. Report task success, repair rate, regressions, policy denials, latency, model calls and human interventions. Separate scripted fixtures from actual model results.

## 13. Deployment and resource management

**One local WSL2 Ubuntu installation.** Run Python 3.12 services, Ollama, the database and rootless Podman within Ubuntu. Bind services to loopback. Use Vite during development and serve built assets from the same origin for release. Start one objective and one model call at a time. Enforce [execution budgets](REQUIREMENTS.md) and validate CPU, memory, process and storage limits on the target laptop.

## Design validation

[Roadmap](ROADMAP.md) gates require a real offline demonstration before release. The model's speed, available memory and effective rootless resource limits on the target computer remain unverified.
