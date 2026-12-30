// index.mjs — dsh-std-diff Cordis 插件入口（network:none，纯离线 BYOD）。

import { defineTool } from '@deepseek-ai/dsh-tools'
import {
import { isFiberLive } from '@perrylink/dsh-core/runtime/lifecycle'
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

function isAborted(fiberSignal, execSignal) {
  return Boolean(fiberSignal?.aborted || execSignal?.aborted)
}

export function makeStdDiffCompareTool(fiberSignal) {
  return defineTool({
    name: 'std_diff_compare',
    description:
      'Compare a baseline standard text (BYOD GB / GB/T / T/) against one or more target standard texts offline, reporting GB/T 1.1 heading normalization, modal-verb force shifts, unit-normalized…',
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
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          ok: { type: 'boolean' },
          error: { type: 'string' },
          result: {
            type: 'object',
            additionalProperties: false,
            properties: {
              disclaimer: { type: 'string' },
              baseline: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  stdCode: { type: 'string' },
                  tier: { type: 'string' },
                  clauseCount: { type: 'number' },
                  sepDisclosures: { type: 'array', items: { type: 'string' } },
                  ocrGapClauses: { type: 'array', items: { type: 'string' } },
                },
              },
              targets: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    stdCode: { type: 'string' },
                    tier: { type: 'string' },
                    clauseCount: { type: 'number' },
                    sepDisclosures: { type: 'array', items: { type: 'string' } },
                    ocrGapClauses: { type: 'array', items: { type: 'string' } },
                  },
                },
              },
              hierarchyWarnings: { type: 'array', items: { type: 'string' } },
              officialLookupHints: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    stdCode: { type: 'string' },
                    tier: { type: 'string' },
                    officialPortalName: { type: 'string' },
                    officialDomain: { type: 'string' },
                    manualQueryHint: { type: 'string' },
                  },
                },
              },
              matrix: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    clauseId: { type: 'string' },
                    baselineTitle: { oneOf: [{ type: 'string' }, { type: 'null' }] },
                    baselineOcrGap: { type: 'boolean' },
                    comparisons: {
                      type: 'array',
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        properties: {
                          stdCode: { type: 'string' },
                          changeType: { type: 'string' },
                          modalShift: {
                            oneOf: [
                              { type: 'null' },
                              {
                                type: 'object',
                                additionalProperties: false,
                                properties: {
                                  baseModal: { oneOf: [{ type: 'string' }, { type: 'null' }] },
                                  targetModal: { oneOf: [{ type: 'string' }, { type: 'null' }] },
                                  shift: { type: 'string' },
                                },
                              },
                            ],
                          },
                          numericDiffs: {
                            type: 'array',
                            items: {
                              type: 'object',
                              additionalProperties: false,
                              properties: {
                                dimension: { type: 'string' },
                                baseline: { type: 'string' },
                                target: { type: 'string' },
                                ratio: { oneOf: [{ type: 'number' }, { type: 'null' }] },
                                equivalent: { type: 'boolean' },
                                anomaly: { oneOf: [{ type: 'string' }, { type: 'null' }] },
                              },
                            },
                          },
                          ocrGap: { type: 'boolean' },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      render: (_args, value) => [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value ?? null) }],
    },
    async execute(args, exec) {
      if (isAborted(fiberSignal, exec?.signal)) return { ok: false, error: 'std_diff_compare aborted' }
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
  if (!isFiberLive(ctx)) return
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
