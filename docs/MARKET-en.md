# Standards Diff (`dsh-std-diff`)

> **Offline-first BYOD · Zero API keys · Chinese standards (GB, GB/T, T/) clause diff matrix**

`dsh-std-diff` provides a deterministic, offline-only clause comparison engine for Chinese standards (`GB`, `GB/T`, `T/`) inside DeepSeek Harness (DSH). Bring your own legitimately acquired standard texts (BYOD) to align clauses, track modal-verb force shifts, normalize numeric units, and surface mandatory-standard baseline warnings with zero network traffic and zero persistent storage.

## What It Solves

- **Subtle wording force shifts**: Automatically flags modal-verb transitions (`modalShift`) so mandatory obligations are never confused with optional recommendations.
- **Unit & OCR anomalies**: Normalizes units across numeric diffs, highlights `>100x` jumps (`SUBSCRIPT_OR_OCR_ANOMALY`), and flags `ocrGapClauses`.
- **Mandatory-standard floor checks**: Emits Standardization Law Art. 21 `hierarchyWarnings` when a target appears weaker than a `MANDATORY_GB` baseline, while extracting `sepDisclosures`.

## Key Capability (1 Tool)

- `std_diff_compare` (local read-only): Compares a `baseline` standard document against one or more `targets`, returning a mandatory copyright/non-certification `disclaimer`, standard tiers, `sepDisclosures`, `hierarchyWarnings`, and a clause-by-clause comparison `matrix`.

## Security, Copyright & Non-Certification Boundaries

- **Declared `network:none` & `credentials:none`**: Requires no API keys, makes zero external network calls, and never uploads user texts.
- **BYOD copyright hygiene**: Ships zero copyrighted real GB or association standard texts; processes only user-supplied inputs.
- **Advisory only**: Results assist internal compliance, procurement, and engineering reviews and do not constitute formal certification or legal advice.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-std-diff
```

See [configuration.md](configuration.md) for parameter and output schemas.
