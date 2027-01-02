<div align="center">

# dsh-std-diff

**Offline-first BYOD Chinese standards (GB, GB/T, T/) clause comparison engine for DSH: clause alignment, modal-verb force shifts, unit normalization, SEP extraction, and mandatory-standard floor warnings**

> Built for Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Key Features

- **Offline BYOD clause alignment**: Bring your own legitimately acquired GB / GB/T / T/ texts to parse clauses following GB/T 1.1 structure and produce a side-by-side matrix.
- **Modal-verb force shift tracking (`modalShift`)**: Flags wording transitions between mandatory and optional obligations so strictness regressions stand out immediately.
- **Unit normalization & OCR anomaly flags**: Normalizes numeric diffs, tags `>100x` jumps as `SUBSCRIPT_OR_OCR_ANOMALY`, and reports `ocrGapClauses`.
- **Mandatory-standard floor & SEP extraction**: Emits Standardization Law Art. 21 `hierarchyWarnings` when targets weaken a `MANDATORY_GB` baseline and extracts `sepDisclosures`.

## Quick Start

Install the plugin into your DSH profile:

```bash
dsh plugin --profile <name> add dsh-std-diff
```

In a DSH session, pass your `baseline` standard and one or more `targets` to `std_diff_compare` to receive the structured diff matrix and warnings locally.

## Tool Reference

| Tool | Boundary | Description |
| :--- | :--- | :--- |
| `std_diff_compare` | Local read-only | Compares a baseline standard against target standards, returning a clause matrix, `modalShift`, `numericDiffs`, `sepDisclosures`, and `hierarchyWarnings` |

## Configuration

This plugin is zero-configuration out of the box (`config: {}` in `cordis.patch.yml`), requiring no API keys, no external credentials, and no persistent storage. All inputs are passed per call to `std_diff_compare`; see [docs/configuration.md](docs/configuration.md).

## Security & Isolation

- **Declared `network:none` & `credentials:none`**: Runs completely offline with zero external requests and never uploads user texts.
- **BYOD copyright hygiene**: Ships zero copyrighted real standard texts; processes only user-supplied inputs.
- **Non-certification boundary**: Every response includes a mandatory `disclaimer`; results are internal review aids, not legal advice or formal certification.

## Documentation & License

- Parameter & output reference: [docs/configuration.md](docs/configuration.md)
- Market copy: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: [LICENSE](LICENSE)
