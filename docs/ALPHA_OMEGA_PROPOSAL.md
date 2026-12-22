# Alpha-Omega proposal draft

This is a working draft, not a submission. It deliberately contains no invented
users, adoption numbers, vulnerabilities, funding amounts, or promises.

## Project

CAPYBER — an open-source web platform for cybersecurity education, endpoint
threat simulation, and defensive workflows.

## Security work proposed

Create and maintain a reusable security baseline for small open-source web
projects, using CAPYBER as the reference implementation:

1. Establish a tested authentication, session, API-validation, and WebSocket
   security baseline.
2. Add automated regression tests for the highest-risk API and authorization
   paths.
3. Add reproducible CI checks for type safety, lint, build, dependency advisories,
   secret detection, and supply-chain metadata.
4. Publish the methodology, threat model, checklists, and reusable test fixtures
   under an OSI-approved license.

## Why this is differentiated

The deliverable is not a promise to “make one app secure.” It is a public,
auditable security baseline: threat model, regression fixtures, CI workflows,
metrics, and guidance that another maintainer can copy and verify. CAPYBER is the
reference implementation; ecosystem reuse is the success condition.

## Required proof before submission

- Confirm project license and copyright ownership.
- Run and archive quality/security results from a clean environment.
- Identify human maintainers and a review process.
- Demonstrate external users, contributors, or downstream projects.
- Define measurable outcomes, milestones, responsible people, and a budget.

## Expected ecosystem benefit

The proposal is only compelling if the resulting tests, fixtures, documentation,
and CI patterns can be adopted by other open-source web projects. CAPYBER itself
is the proving ground, not the entire impact claim.
