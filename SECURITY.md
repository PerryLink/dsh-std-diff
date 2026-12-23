# Security Policy

## Scope & Guarantees

- **Strict Offline (`network:none`)**: `dsh-std-diff` never imports network modules or calls `fetch`/`WebSocket`. This is enforced by `scripts/verify-offline.mjs` (static scan + runtime `net-blackhole.mjs`).
- **No Credential Access (`credentials:none`)**: Requires zero API keys or tokens.
- **Copyright Guard**: `scripts/check-no-real-gb.mjs` blocks real copyrighted standard numbers in repository fixtures.

## Reporting a Vulnerability

Please do not open public issues for security vulnerabilities. Redact any private standard texts before sharing minimal reproduction steps privately with the maintainer.
