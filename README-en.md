# dsh-std-diff

**Offline-first BYOD Chinese standards diffing — align GB, GB/T, and T/ clauses, modal-verb force shifts, and unit changes without network access.**
*Offline-first BYOD Chinese standards (GB, GB/T, T/) clause parser, modal-verb & unit diff engine, and multi-standard comparison matrix for DeepSeek Harness.*

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Community plugin, unaffiliated with DeepSeek · [简体中文](README.md) | English
<!-- /automd:compat -->

> **Copyright & Compliance Boundary**: Runs strictly offline (`network:none`), **never scrapes `.gov.cn` or standards portals**, and **never bundles copyrighted GB/T or T/ full texts** (fixtures use synthetic `GB/T 99999.1` and `T/PLDEMO` codes only). Outputs are engineering comparison aids and do not constitute formal conformity certification.

```sh
dsh plugin --profile web add dsh-std-diff
```

## Overview

`dsh-std-diff` is an offline BYOD (Bring Your Own Document) clause-comparison plugin for DeepSeek Harness (strictly separate from `dsh-standards`, which checks DSH plugin conventions). Feed lawfully obtained plain or extracted text of Chinese national (`GB`, `GB/T`) and association (`T/`) standards to get GB/T 1.1—2009/2020 heading normalization, clause alignment, normative modal-verb shift tracking, SI unit-normalized numeric diffs, and a multi-standard comparison matrix.

## Quick Start

### 1. Install the plugin

```sh
dsh plugin --profile web add dsh-std-diff
```

### 2. Run the 60-second local verification

```sh
node scripts/check-no-real-gb.mjs
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

Try a first prompt in chat: `Compare these two standard texts and output the clause diff, modal-verb force shifts, and normalized unit comparison matrix`.

## Core Capabilities

- **GB/T 1.1—2009/2020 Normalization**: Aligns `（规范性附录）` ↔ `（规范性）` and `（资料性附录）` ↔ `（资料性）` automatically.
- **Modal-Verb Force Shifts**: Tracks `应/不应` (mandatory), `宜/不宜` (recommendation), `可/不必` (permission), and `能/不能` (capability), classifying changes as `STRICTER`, `RELAXED`, or `POLARITY_REVERSAL`.
- **Unit Normalization & `>100x` Anomaly Alerts**: Normalizes `mg/kg` ↔ `μg/kg`, `MPa`/`kPa`/`Pa`, `mm`/`μm`, and `%`, flagging `>100x` jumps as `SUBSCRIPT_OR_OCR_ANOMALY`.
- **Standardization Law Art. 21 Warnings**: Flags when a `GB/T` or `T/` target drops or relaxes clauses relative to a mandatory `GB` baseline.
- **SEP Extraction & OCR-Gap Propagation**: Surfaces Standard Essential Patent disclosure notices and preserves `dsh-doc-anchor`'s `[需OCR/人工核查]` markers.

## How It Works

1. `parseStandardClauses` builds a clause map (`4.1`, `4.2.1`, `附录A`), normalizes headings, and records SEP snippets and OCR gaps.
2. `diffStandards` aligns baseline and target clauses, runs `detectModalShift` and `compareNumericUnits`, and emits Standardization Law Art. 21 hierarchy warnings.
3. The pure core is also exported at `dsh-std-diff/core` with zero Cordis host dependency.

## Commands, Tools & UI

| Surface | Kind | Network | Purpose |
|---|---|---|---|
| `std_diff_compare` | Model tool | `network:none` | Compare one baseline standard against one or more target standards offline |
| `dsh-std-diff/core` | ESM subpath export | `network:none` | Host-free library (`diffStandards`, `parseStandardClauses`, `detectModalShift`, `compareNumericUnits`) |

## Configuration

Stateless and zero-config by default; see [docs/configuration.md](docs/configuration.md) for input schemas and output fields.

## Security Boundaries, Permissions & Known Limitations

- **Proven Offline**: Declares `network:none`, `credentials:none`, `filesystem:read`; verified by static import checks plus a runtime `net-blackhole.mjs` hook. See [SECURITY.md](SECURITY.md) and [PRIVACY.md](PRIVACY.md).
- **Zero Copyrighted Fixtures**: `scripts/check-no-real-gb.mjs` rejects real GB/GB-T/T/ codes in CI.
- **No Built-In OCR**: Scanned PDFs should be pre-extracted via `dsh-doc-anchor` with `[需OCR/人工核查]` markers preserved.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`.
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`.
- **Pure ESM**: Zero runtime dependencies; Linux, macOS, and Windows.

## Extensions & Advanced Usage

- Pass multiple target documents into `std_diff_compare` to build a `1 vs N` standards comparison matrix in one call.

## FAQ

**Why is there no built-in scraper for national standards portals?**
Recommended GB/T and association T/ standards are copyrighted; v1 is strictly offline BYOD so users only process texts they lawfully hold.

## Ecosystem & Interoperability

Pairs with `dsh-doc-anchor`, `dsh-research-core`, and `dsh-rulepacks`.

## Development & License

```sh
node scripts/check-no-real-gb.mjs
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

Licensed under [Apache-2.0](LICENSE). See [CHANGELOG.md](CHANGELOG.md).
