// lib/core.mjs — dsh-std-diff 纯离线核心引擎（零外部依赖、零网络调用）。

export const STD_DIFF_DISCLAIMER =
  '仅作自带标准文本（BYOD）结构化条款对照与差异提示，不提供受版权保护的标准正文下载，亦不构成法定符合性认定；涉及强制性国家标准底线合规请以官方正式出版文本为准。'

export const UNPARSEABLE_PAGE_MARKER = '[需OCR/人工核查]'

const MODAL_LEVEL = {
  不应: { rank: 4, polarity: 'prohibit', group: 'mandatory' },
  应: { rank: 4, polarity: 'require', group: 'mandatory' },
  不宜: { rank: 3, polarity: 'discourage', group: 'recommend' },
  宜: { rank: 3, polarity: 'recommend', group: 'recommend' },
  不必: { rank: 2, polarity: 'exempt', group: 'permission' },
  可: { rank: 2, polarity: 'permit', group: 'permission' },
  不能: { rank: 1, polarity: 'incapable', group: 'capability' },
  能: { rank: 1, polarity: 'capable', group: 'capability' },
}

const MODAL_ORDER = ['不应', '不宜', '不必', '不能', '应', '宜', '可', '能']

/**
 * 归一化 GB/T 1.1—2009 与 GB/T 1.1—2020 附录及标题表述差异。
 * @param {string} line
 */
export function normalizeGbtHeading(line) {
  return String(line)
    .replace(/（\s*规范性附录\s*）/gu, '（规范性）')
    .replace(/\(\s*规范性附录\s*\)/gu, '（规范性）')
    .replace(/（\s*资料性附录\s*）/gu, '（资料性）')
    .replace(/\(\s*资料性附录\s*\)/gu, '（资料性）')
    .replace(/\s+/gu, ' ')
    .trim()
}

/**
 * 识别标准代号类别（GB 强制国标 / GB/T 推荐国标 / T/ 团标 / OTHER）。
 * @param {string} stdCode
 */
export function classifyStandardTier(stdCode) {
  const code = String(stdCode ?? '').trim().toUpperCase()
  if (/^GB\s+\d/u.test(code)) return 'MANDATORY_GB'
  if (/^GB\/T\s+\d/u.test(code)) return 'RECOMMENDED_GBT'
  if (/^T\/[A-Z0-9]+/u.test(code)) return 'ASSOCIATION_T'
  return 'OTHER'
}

/**
 * 为标准代号生成官方人工核验指引（绝不联网抓取 .gov.cn 或受版权保护正文）。
 * @param {string} stdCode
 */
export function buildOfficialLookupHint(stdCode) {
  const normalized = String(stdCode ?? '').trim()
  const tier = classifyStandardTier(normalized)
  if (tier === 'MANDATORY_GB' || tier === 'RECOMMENDED_GBT') {
    return {
      stdCode: normalized,
      tier,
      officialPortalName: '国家标准全文公开系统',
      officialDomain: 'openstd.samr.gov.cn',
      manualQueryHint: `请在国家标准全文公开系统（openstd.samr.gov.cn）人工检索标准号 "${normalized}" 核验现行有效性、实施日期及正式发布信息（本工具严格离线，不抓取官网）。`,
    }
  }
  if (tier === 'ASSOCIATION_T') {
    return {
      stdCode: normalized,
      tier,
      officialPortalName: '全国团体标准信息平台',
      officialDomain: 'ttbz.org.cn',
      manualQueryHint: `请在全国团体标准信息平台（ttbz.org.cn）人工检索团标号 "${normalized}" 核验发布团体、现行状态及公开摘要（本工具严格离线，不抓取官网）。`,
    }
  }
  return {
    stdCode: normalized,
    tier,
    officialPortalName: '全国标准信息公共服务平台',
    officialDomain: 'std.samr.gov.cn',
    manualQueryHint: `请在全国标准信息公共服务平台（std.samr.gov.cn）人工核验标准号 "${normalized}" 的归口单位与现行有效性。`,
  }
}

/**
 * 将自带标准纯文本解析为条款树、SEP 披露线索与 OCR 缺口列表。
 * @param {string} text
 * @param {{ stdCode: string, title?: string }} meta
 */
export function parseStandardClauses(text, meta) {
  const lines = String(text ?? '').split(/\r?\n/u)
  const clauses = new Map()
  const sepDisclosures = []
  const ocrGapClauses = []
  let currentId = '0_PREFACE'
  let currentTitle = '前言/引言'
  let buffer = []

  const flush = () => {
    const body = buffer.join('\n').trim()
    if (!body && currentId === '0_PREFACE') return
    const hasOcrGap = body.includes(UNPARSEABLE_PAGE_MARKER)
    if (hasOcrGap) ocrGapClauses.push(currentId)
    if (/标准必要专利|涉及专利|专利声明|专利信息/u.test(body)) {
      sepDisclosures.push({ clauseId: currentId, snippet: body.slice(0, 120) })
    }
    clauses.set(currentId, {
      id: currentId,
      title: normalizeGbtHeading(currentTitle),
      body,
      hasOcrGap,
    })
  }

  for (const rawLine of lines) {
    const line = normalizeGbtHeading(rawLine)
    const clauseMatch = line.match(/^(\d+(?:\.\d+)*)\s+(.+)$/u)
    const appendixMatch = line.match(/^(附录\s*[A-Z])\s*(.*)$/u)
    if (clauseMatch) {
      flush()
      currentId = clauseMatch[1]
      currentTitle = clauseMatch[2]
      buffer = [line]
    } else if (appendixMatch) {
      flush()
      currentId = appendixMatch[1].replace(/\s+/gu, '')
      currentTitle = appendixMatch[2] || currentId
      buffer = [line]
    } else {
      buffer.push(line)
    }
  }
  flush()

  return {
    stdCode: meta.stdCode,
    title: meta.title ?? meta.stdCode,
    tier: classifyStandardTier(meta.stdCode),
    clauses,
    sepDisclosures,
    ocrGapClauses,
  }
}

function extractPrimaryModal(text) {
  for (const m of MODAL_ORDER) {
    if (text.includes(m)) return m
  }
  return null
}

/**
 * 比对同一条款在基准与目标文本中的情态动词效力跃迁。
 * @param {string} baseText
 * @param {string} targetText
 */
export function detectModalShift(baseText, targetText) {
  const baseModal = extractPrimaryModal(baseText)
  const targetModal = extractPrimaryModal(targetText)
  if (!baseModal && !targetModal) return { baseModal: null, targetModal: null, shift: 'UNCHANGED' }
  if (baseModal === targetModal) return { baseModal, targetModal, shift: 'UNCHANGED' }
  const b = baseModal ? MODAL_LEVEL[baseModal] : null
  const t = targetModal ? MODAL_LEVEL[targetModal] : null
  if (!b || !t) return { baseModal, targetModal, shift: 'MODIFIED' }
  if (b.polarity !== t.polarity && ((b.polarity === 'require' && t.polarity === 'prohibit') || (b.polarity === 'prohibit' && t.polarity === 'require'))) {
    return { baseModal, targetModal, shift: 'POLARITY_REVERSAL' }
  }
  if (t.rank > b.rank) return { baseModal, targetModal, shift: 'STRICTER' }
  if (t.rank < b.rank) return { baseModal, targetModal, shift: 'RELAXED' }
  return { baseModal, targetModal, shift: 'MODIFIED' }
}

const UNIT_CONVERSION = {
  'mg/kg': { dim: 'mass_ratio', factor: 1e-6 },
  'μg/kg': { dim: 'mass_ratio', factor: 1e-9 },
  'ug/kg': { dim: 'mass_ratio', factor: 1e-9 },
  'g/kg': { dim: 'mass_ratio', factor: 1e-3 },
  '%': { dim: 'mass_ratio', factor: 1e-2 },
  'mg/l': { dim: 'conc', factor: 1e-3 },
  'g/l': { dim: 'conc', factor: 1 },
  'kpa': { dim: 'pressure', factor: 1000 },
  'mpa': { dim: 'pressure', factor: 1e6 },
  'pa': { dim: 'pressure', factor: 1 },
  'mm': { dim: 'length', factor: 1e-3 },
  'μm': { dim: 'length', factor: 1e-6 },
  'um': { dim: 'length', factor: 1e-6 },
  'cm': { dim: 'length', factor: 1e-2 },
}

const NUM_UNIT_RE = /([≤≥<>]=?|不大于|不超过|不少于)?\s*(\d+(?:\.\d+)?)\s*(mg\/kg|μg\/kg|ug\/kg|g\/kg|mg\/L|g\/L|MPa|kPa|Pa|mm|μm|um|cm|%)/giu

function extractMeasurements(text) {
  const out = []
  for (const m of text.matchAll(NUM_UNIT_RE)) {
    const unitKey = m[3].toLowerCase()
    const conv = UNIT_CONVERSION[unitKey]
    if (!conv) continue
    const val = Number(m[2])
    out.push({
      raw: m[0].trim(),
      operator: m[1] ?? '',
      value: val,
      unit: m[3],
      dim: conv.dim,
      siValue: val * conv.factor,
    })
  }
  return out
}

/**
 * 量纲归一化比对及 >100x 上下标/OCR 数量级异常告警。
 * @param {string} baseText
 * @param {string} targetText
 */
export function compareNumericUnits(baseText, targetText) {
  const baseNums = extractMeasurements(baseText)
  const targetNums = extractMeasurements(targetText)
  const diffs = []

  for (const b of baseNums) {
    const match = targetNums.find((t) => t.dim === b.dim)
    if (!match) continue
    const ratio = b.siValue > 0 ? match.siValue / b.siValue : null
    const equivalent = Math.abs(b.siValue - match.siValue) <= Math.max(b.siValue, match.siValue) * 1e-9
    const anomaly = ratio !== null && (ratio >= 100 || ratio <= 0.01)
    if (!equivalent || anomaly) {
      diffs.push({
        dimension: b.dim,
        baseline: b.raw,
        target: match.raw,
        ratio: ratio === null ? null : Number(ratio.toFixed(6)),
        equivalent,
        anomaly: anomaly ? 'SUBSCRIPT_OR_OCR_ANOMALY (>100x jump — verify superscript/subscript or OCR)' : null,
      })
    }
  }
  return diffs
}

/**
 * 对比一份基准标准与一份或多份目标标准，生成结构化差异矩阵。
 * @param {{ stdCode: string, title?: string, text: string }} baselineDoc
 * @param {Array<{ stdCode: string, title?: string, text: string }>} targetDocs
 */
export function diffStandards(baselineDoc, targetDocs) {
  const base = parseStandardClauses(baselineDoc.text, baselineDoc)
  const targets = targetDocs.map((d) => parseStandardClauses(d.text, d))
  const allClauseIds = new Set([...base.clauses.keys()])
  for (const t of targets) {
    for (const id of t.clauses.keys()) allClauseIds.add(id)
  }

  const hierarchyWarnings = []
  const matrix = []

  for (const clauseId of allClauseIds) {
    const bClause = base.clauses.get(clauseId)
    const comparisons = []

    for (const t of targets) {
      const tClause = t.clauses.get(clauseId)
      if (!bClause && tClause) {
        comparisons.push({
          stdCode: t.stdCode,
          changeType: 'ADDED',
          modalShift: null,
          numericDiffs: [],
          ocrGap: tClause.hasOcrGap,
        })
      } else if (bClause && !tClause) {
        comparisons.push({
          stdCode: t.stdCode,
          changeType: 'REMOVED',
          modalShift: null,
          numericDiffs: [],
          ocrGap: bClause.hasOcrGap,
        })
        if (base.tier === 'MANDATORY_GB' && t.tier !== 'MANDATORY_GB') {
          hierarchyWarnings.push(
            `《标准化法》第21条提示：目标标准 ${t.stdCode} 缺少强制性国家标准 ${base.stdCode} 第 ${clauseId} 条，须确认不得低于强标底线。`,
          )
        }
      } else if (bClause && tClause) {
        const modalShift = detectModalShift(bClause.body, tClause.body)
        const numericDiffs = compareNumericUnits(bClause.body, tClause.body)
        const textChanged = bClause.body !== tClause.body
        comparisons.push({
          stdCode: t.stdCode,
          changeType: textChanged ? 'MODIFIED' : 'UNCHANGED',
          modalShift,
          numericDiffs,
          ocrGap: bClause.hasOcrGap || tClause.hasOcrGap,
        })
        if (
          base.tier === 'MANDATORY_GB' &&
          t.tier !== 'MANDATORY_GB' &&
          (modalShift.shift === 'RELAXED' || modalShift.shift === 'POLARITY_REVERSAL')
        ) {
          hierarchyWarnings.push(
            `《标准化法》第21条强标底线告警：${t.stdCode} 在第 ${clauseId} 条相对强制性国标 ${base.stdCode} 出现情态动词放宽/反转（${modalShift.baseModal} -> ${modalShift.targetModal}）。`,
          )
        }
      }
    }

    matrix.push({
      clauseId,
      baselineTitle: bClause?.title ?? null,
      baselineOcrGap: bClause?.hasOcrGap ?? false,
      comparisons,
    })
  }

  return {
    disclaimer: STD_DIFF_DISCLAIMER,
    baseline: {
      stdCode: base.stdCode,
      tier: base.tier,
      clauseCount: base.clauses.size,
      sepDisclosures: base.sepDisclosures,
      ocrGapClauses: base.ocrGapClauses,
    },
    targets: targets.map((t) => ({
      stdCode: t.stdCode,
      tier: t.tier,
      clauseCount: t.clauses.size,
      sepDisclosures: t.sepDisclosures,
      ocrGapClauses: t.ocrGapClauses,
    })),
    hierarchyWarnings,
    officialLookupHints: [
      buildOfficialLookupHint(base.stdCode),
      ...targets.map((t) => buildOfficialLookupHint(t.stdCode)),
    ],
    matrix,
  }
}
