# Contributing to dsh-std-diff

1. Keep `lib/core.mjs` and `index.mjs` strictly offline (`network:none`) with zero external runtime dependencies.
2. Never add real copyrighted GB/T or T/ standard full texts or real standard numbers to `fixtures/` (use synthetic `GB/T 99999.*` or `T/PLDEMO` only).
3. Before opening a PR, run:

```sh
node scripts/check-no-real-gb.mjs
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```
