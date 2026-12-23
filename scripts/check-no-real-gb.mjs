#!/usr/bin/env node
// CI guard: reject real GB / GB/T / T/ codes in fixtures (only synthetic 99999 / PLDEMO allowed).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const FIXTURES_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'fixtures')
const REAL_STD_RE = /\b(?:GB(?:\/T)?\s+(?!99999)\d{3,5}|T\/(?!PLDEMO)[A-Z]{2,10}\s+\d+)/gu

for (const name of fs.readdirSync(FIXTURES_DIR)) {
  const text = fs.readFileSync(path.join(FIXTURES_DIR, name), 'utf8')
  const hits = [...text.matchAll(REAL_STD_RE)]
  if (hits.length > 0) {
    console.error(`COPYRIGHT_GUARD_FAIL: real standard code detected in fixtures/${name}: ${hits.map((h) => h[0]).join(', ')}`)
    process.exit(1)
  }
}
console.log('OK check:no-real-gb passed (synthetic fixtures only)')
