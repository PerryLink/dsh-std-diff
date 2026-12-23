# Architecture (`dsh-std-diff`)

`dsh-std-diff` uses a single-package, dual-export layout:

- **`lib/core.mjs` (`dsh-std-diff/core`)**: Pure ESM, zero runtime dependencies, zero network imports. Implements GB/T 1.1—2009/2020 heading normalization, clause-tree extraction, modal-verb force shift tracking, SI unit normalization with `>100x` anomaly detection, Standardization Law Art. 21 hierarchy warnings, SEP disclosure extraction, and `[需OCR/人工核查]` gap propagation.
- **`index.mjs` (`dsh-std-diff`)**: Thin Cordis host adapter that registers `std_diff_compare` via `@deepseek-ai/dsh-tools`.
- **Verification Gates**:
  - `scripts/check-no-real-gb.mjs`: Rejects non-synthetic standard codes in `fixtures/`.
  - `scripts/verify-offline.mjs` + `scripts/net-blackhole.mjs`: Static import check + runtime network-API blackhole proving `network:none`.
