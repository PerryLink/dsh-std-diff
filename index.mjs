// index.mjs — dsh-std-diff Cordis 插件入口（network:none，纯离线 BYOD）。

import { defineTool } from '@deepseek-ai/dsh-tools'
import {
  STD_DIFF_DISCLAIMER,
  buildOfficialLookupHint,
  compareNumericUnits,
  detectModalShift,
  diffStandards,
  normalizeGbtHeading,
  parseStandardClauses,
} from './lib/core.mjs'

export const name = 'std-diff'
export const inject = ['tools']

function mergeSignals(fiberSignal, execSignal) {
  const signals = [fiberSignal, execSignal].filter(Boolean)
  if (signals.length === 0) return undefined
  if (signals.length === 1) return signals[0]
  return typeof AbortSignal.any === 'function' ? AbortSignal.any(signals) : signals[0]
}

export function makeStdDiffCompareTool(fiberSignal) {
  return defineTool({
    name: 'std_diff_compare',
    description:
      'Compare a baseline standard text (BYOD GB / GB/T / T/) against one or more target standard texts offline, reporting GB/T 1.1 heading normalization, modal-verb force shifts, unit-normalized numeric diffs with >100x anomaly alerts, SEP patent disclosures, OCR gaps, and Standardization Law Art. 21 hierarchy warnings.',
    isConcurrencySafe: () => true,
    parameters: {
      baseline: {
        type: 'json',
        required: true,
        description: '{ stdCode, title?, text } for the baseline standard.',
      },
      targets: {
        type: 'json',
        required: true,
        description: 'Array of { stdCode, title?, text } for one or more target standards.',
      },
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value ?? null) }],
    },
    async execute(args, exec) {
      const signal = mergeSignals(fiberSignal, exec?.signal)
      if (signal?.aborted) return { ok: false, error: 'std_diff_compare aborted' }
      const req = args ?? {}
      if (!req.baseline || !Array.isArray(req.targets) || req.targets.length === 0) {
        return { ok: false, error: 'baseline and non-empty targets[] are required' }
      }
      return { ok: true, result: diffStandards(req.baseline, req.targets) }
    },
  })
}

export function apply(ctx) {
  const fiberSignal = ctx?.fiber?.signal
  if (fiberSignal?.aborted) return
  ctx.effect(() => ctx.tools.register(makeStdDiffCompareTool(fiberSignal)), 'std-diff: std_diff_compare')
}

export {
  STD_DIFF_DISCLAIMER,
  buildOfficialLookupHint,
  normalizeGbtHeading,
  parseStandardClauses,
  detectModalShift,
  compareNumericUnits,
  diffStandards,
}
