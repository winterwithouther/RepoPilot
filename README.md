# RepoPilot

**Local, supervised software engineering for Git repositories.**

RepoPilot takes a development objective, proposes a plan, works in a disposable copy of your code, and returns a patch with test evidence. You decide whether to start implementation and whether to apply the result.

**Status — Design baseline 0.1 · 24 December 2026.** This package contains the project specification. Implementation, installation commands and benchmark results are pending.

## Who it serves

A solo developer working on a local repository should be able to delegate a bounded change and inspect every effect before accepting it. The first release targets small Python projects with reproducible offline tests. C++ and TypeScript support follow once the Python workflow is reliable.

## Example objective

> Update the duration parser to accept “2h 15m” as 135 minutes. Preserve the existing “90m” behavior and reject negative durations. Include regression tests.

1. Select a clean local Git repository and enter the objective.
2. Inspect the suggested files, checks, task order and resource budget. Approve or reject the plan.
3. Follow progress while RepoPilot tests the original revision, edits a copy, and attempts bounded repairs.
4. Review the exact diff, test results, unresolved issues and files touched.
5. Apply the reviewed patch to the unchanged base or discard it. Committing and pushing remain manual in the MVP.

A blocked run should explain what prevented completion and preserve the evidence. For example, a missing dependency should produce a setup request instead of a claim that the feature failed.

## Delivery scope

| Stage | Intended outcome |
|---|---|
| First working loop | One Developer role produces a tested patch in an isolated Python fixture. |
| MVP | A resumable workflow with two approval gates, local dashboard, bounded execution and verified patch application. |
| Later releases | Additional language profiles, parallel scheduling and optional provider adapters, each evaluated separately. |

Public hosting, autonomous remote publishing and model training are outside this release.

## Development target

The planned stack combines Python 3.12, FastAPI, SQLite, React, TypeScript, Git, rootless Podman and Ollama under WSL2 Ubuntu. The initial model is Qwen2.5-Coder 7B Instruct Q4_K_M. GPT-6.3 Astra assists development and testing. Running RepoPilot requires no Astra API connection.

The design requires no additional hardware purchase, cloud subscription or API credits. Model downloads, container images, local storage, electricity and existing assistant usage limits still matter. Phase 1 checks whether the laptop can run the model alongside a test container.

## Documentation

| Document | Read it to understand |
|---|---|
| [Requirements](REQUIREMENTS.md) | Expected behavior and acceptance checks |
| [Architecture](ARCHITECTURE.md) | The 13 decisions and how components work together |
| [Roadmap](ROADMAP.md) | Implementation order, deliverables and release gates |
| [Security](SECURITY.md) | Trust boundaries, permissions and incident handling |

Start with the roadmap's environment checks. Use synthetic fixtures until the isolation and approval tests pass.
