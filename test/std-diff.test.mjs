import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  compareNumericUnits,
  detectModalShift,
  diffStandards,
  normalizeGbtHeading,
} from '../lib/core.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('GB/T 1.1—2009 and 2020 appendix headings normalize cleanly', () => {
  assert.equal(normalizeGbtHeading('附录A （规范性附录） 检验方法'), '附录A （规范性） 检验方法')
  assert.equal(normalizeGbtHeading('附录B (资料性附录) 说明'), '附录B （资料性） 说明')
})

test('unit normalization equates 1 mg/kg vs 1000 μg/kg and flags >100x anomaly', () => {
  const eq = compareNumericUnits('不超过 1 mg/kg', '不超过 1000 μg/kg')
  assert.equal(eq.length, 0)

  const stricter = compareNumericUnits('不超过 1 mg/kg', '不超过 500 μg/kg')
  assert.equal(stricter.length, 1)
  assert.equal(stricter[0].ratio, 0.5)
  assert.equal(stricter[0].anomaly, null)

  const anomaly = compareNumericUnits('不超过 1 mg/kg', '不超过 500 mg/kg')
  assert.equal(anomaly.length, 1)
  assert.ok(anomaly[0].anomaly)
})

test('modal shift detects stricter/relaxed/polarity reversal', () => {
  assert.equal(detectModalShift('应标注', '宜标注').shift, 'RELAXED')
  assert.equal(detectModalShift('宜标注', '应标注').shift, 'STRICTER')
  assert.equal(detectModalShift('应使用', '不应使用').shift, 'POLARITY_REVERSAL')
})

test('diffStandards handles synthetic GB 99999 vs T/PLDEMO, SEP extraction, OCR gaps, and Art. 21 warning', () => {
  const baseText = fs.readFileSync(path.join(ROOT, 'fixtures', 'gb-t-99999-1-2020.txt'), 'utf8')
  const targetText = fs.readFileSync(path.join(ROOT, 'fixtures', 't-pldemo-001-2026.txt'), 'utf8')

  const report = diffStandards(
    { stdCode: 'GB 99999—2020', text: baseText },
    [{ stdCode: 'T/PLDEMO 001—2026', text: targetText }],
  )

  assert.equal(report.baseline.sepDisclosures.length, 1)
  assert.deepEqual(report.baseline.ocrGapClauses, ['4.3'])
  // Mandatory GB 99999 vs T/PLDEMO relaxed 4.2 (应 -> 宜) and removed 4.3 must trigger Art. 21 warnings
  assert.ok(report.hierarchyWarnings.length >= 2)
  const c41 = report.matrix.find((m) => m.clauseId === '4.1')
  assert.equal(c41.comparisons[0].numericDiffs[0].ratio, 0.5)

  assert.equal(report.officialLookupHints.length, 2)
  assert.equal(report.officialLookupHints[0].officialDomain, 'openstd.samr.gov.cn')
  assert.equal(report.officialLookupHints[1].officialDomain, 'ttbz.org.cn')
})
