# Open-source readiness and security baseline

## Summary

This PR prepares CAPYBER for transparent open-source collaboration and future
security-focused funding review.

## Changes

- Added MIT license for original CAPYBER code, preserving third-party notices.
- Added `typecheck` and `check` scripts referenced by CI.
- Made normal `db:push` safe by removing implicit data-loss acceptance.
- Restricted development origins and threat-engine CORS with environment-based
  allowlists.
- Added contribution, conduct, architecture, audit, and Alpha-Omega readiness
  documentation.
- Added a PR template with quality and security checks.

## Validation

- `git diff --check` passes.
- Static review completed for API, authentication, CORS, CI, Prisma, and docs.
- Bun/npm are unavailable in the current environment; typecheck, lint, build,
  tests, and dependency audit remain to be run in CI.

## Follow-up

- Add automated tests and execute the complete CI matrix.
- Build evidence of community and downstream impact.
- Review the Alpha-Omega proposal with the maintainer before submission.
