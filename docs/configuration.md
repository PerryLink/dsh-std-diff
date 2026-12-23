# Configuration & Tool Reference (`dsh-std-diff`)

`dsh-std-diff` requires no API keys, no network access, and no persistent storage.

## Tool: `std_diff_compare`

### Parameters

| Field | Type | Required | Description |
|---|---|---|---|
| `baseline` | `{ stdCode: string, title?: string, text: string }` | Yes | Baseline standard document (e.g. `GB 99999—2020`). |
| `targets` | `Array<{ stdCode: string, title?: string, text: string }>` | Yes | One or more target standards to compare against `baseline`. |

### Output Fields

- `disclaimer`: Mandatory copyright & non-certification boundary statement.
- `baseline` / `targets`: Standard tier (`MANDATORY_GB` | `RECOMMENDED_GBT` | `ASSOCIATION_T` | `OTHER`), clause count, extracted `sepDisclosures`, and `ocrGapClauses`.
- `hierarchyWarnings`: Standardization Law Art. 21 alerts when a target appears weaker than a mandatory `GB` baseline.
- `matrix`: Clause-by-clause alignment with `changeType`, `modalShift`, `numericDiffs` (with `SUBSCRIPT_OR_OCR_ANOMALY` on `>100x` jumps), and `ocrGap`.
