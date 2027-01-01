# Alpha-Omega readiness

## Status

**Not ready for submission yet.** The repository now has a dedicated work branch,
quality scripts, a safer database command, an audit report, security-focused
documentation, and configurable CORS. It still lacks evidence required for a
competitive Alpha-Omega request.

## Completed in this branch

- CI-referenced `typecheck` and `check` scripts exist.
- `bun run test` now runs deterministic password-policy regression tests in CI.
- A public `security.txt` now points researchers to the disclosure policy.
- `db:push` no longer enables data loss by default.
- Development and threat-engine origins use explicit environment allowlists.
- Contribution, conduct, architecture, PR, and audit documents exist.
- The threat-engine remains separated from `examples/websocket/`.

## Blocking evidence

- `LICENSE` now contains MIT for the original CAPYBER code, based on the local
  commit authorship history. Third-party notices and bundled assets still need a
  maintainer review before submission.
- There is no measured external adoption, downstream dependency, or active
  contributor community documented in the repository.
- Automated tests are not present; `tests/` contains runtime/build scripts.
- Typecheck, lint, build, and dependency audit still need to run in an environment
  with Bun/npm and the required dependencies installed.
- No shovel-ready work package with owner, budget, milestones, and success
  metrics has been approved by the maintainer.

## Submission gate

Submit only after the blocking evidence is resolved and the maintainer reviews
the proposal. Alpha-Omega's official process requires the initial form during a
submission month, followed by collaborative co-design of the formal proposal and
Statement of Work.
