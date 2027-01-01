# CAPYBER Security Agent Architecture

This document defines the first implementation boundary for the optional CAPYBER
endpoint agent on Windows and Linux.

## Safety boundary

The agent is an opt-in defensive component. It may collect device inventory,
security configuration, process metadata, firewall state, and integrity results
for files explicitly selected by policy. It must not capture keystrokes, screen,
microphone, camera, radio content, message content, browser history, credentials,
or arbitrary network payloads.

The agent starts in read-only mode. Remediation requires a separate, explicit
policy grant and an auditable operator action.

## Deployment shape

1. The CAPYBER web application manages users, device enrollment, policies, and
   reports.
2. A separate Security Gateway accepts signed event batches from enrolled
   agents and applies rate limits, schema validation, and replay protection.
3. Windows and Linux agents share the event contract but use native read-only
   collectors for each operating system.
4. Security telemetry is stored separately from application data with a short,
   configurable retention period.

## Enrollment and transport

- Enrollment is initiated by an authenticated user and requires explicit device
  consent.
- Each device receives a revocable identifier and scoped credential.
- Events are sent only over HTTPS with certificate validation.
- The gateway rejects unknown devices, stale timestamps, duplicate event IDs,
  oversized batches, and unsupported schema versions.
- Secrets are never included in events.

## Initial collectors

- OS and agent version.
- Hostname only when the administrator enables it.
- Running process names and executable paths, without command-line arguments.
- Firewall enabled/disabled state.
- Package/update posture where the operating system exposes it safely.
- SHA-256 integrity results for administrator-selected files.

The first release has no automatic process termination, firewall changes, file
deletion, or command execution.
