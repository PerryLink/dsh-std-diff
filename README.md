# dsh-std-diff

[![npm version](https://img.shields.io/npm/v/dsh-std-diff?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-std-diff)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-std-diff?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-std-diff?ref=badge)

**自带标准文本纯离线结构化对照——把国标与团标的条款差异、情态动词跃迁和量纲变化一次拉平。**
*Offline-first BYOD Chinese standards (GB, GB/T, T/) clause parser, modal-verb & unit diff engine, and multi-standard comparison matrix for DeepSeek Harness.*

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 社区插件，与 DeepSeek 官方无关 · 简体中文 | [English](README-en.md)
<!-- /automd:compat -->

> **合规与版权边界声明**：本插件默认 `network:none`，**不抓取国家标准全文公开系统或任何 `.gov.cn` 网站**，仓库与测试夹具中**绝不包含任何受版权保护的真实 GB/T 或 T/ 标准正文**（仅使用合成编号 `GB/T 99999.1` 与 `T/PLDEMO`）。输出仅作条款对照与工程核查辅助，不构成法定符合性认定。

```sh
dsh plugin --profile web add dsh-std-diff
```


### 装完后第一句试试

> 用 `std_diff_compare` 对照我提供的两份标准文本，列出条款差异、情态动词收紧/放宽跃迁与量纲变化矩阵。

## 简介

`dsh-std-diff` 是面向 DeepSeek Harness 的纯离线 BYOD（自带文本）标准对照插件（严格独立于 DSH 插件规范检查器 `dsh-standards`）。用户将自有合法获取的国家标准（`GB` / `GB/T`）或团体标准（`T/`）纯文本/解析文本交由插件处理，即可在零联网条件下完成 GB/T 1.1—2009/2020 附录归一化、条款树对齐、情态动词效力跃迁识别、SI 量纲归一化比对与多标准差异矩阵输出。

## 快速上手

### 1. 安装插件

```sh
dsh plugin --profile web add dsh-std-diff
```

### 2. 配置 profile（可选）

```yaml
- insert:
    - id: std-diff
      name: dsh-std-diff
```

### 3. 运行 60 秒本地自检

```sh
node scripts/check-no-real-gb.mjs
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

安装后在对话中直接试一句：`对照我提供的两份标准文本，列出条款差异、情态动词收紧/放宽跃迁与量纲变化矩阵`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **GB/T 1.1—2009 / 2020 标题与附录归一化**：自动对齐 `（规范性附录）` ↔ `（规范性）`、`（资料性附录）` ↔ `（资料性）`，减少跨年代版本修订的误报噪音。
- **情态动词效力跃迁检测**：识别 `应/不应`（强制）、`宜/不宜`（推荐）、`可/不必`（允许）、`能/不能`（能力）之间的收紧（`STRICTER`）、放宽（`RELAXED`）与极性反转（`POLARITY_REVERSAL`）。
- **量纲归一化与 `>100x` 异常告警**：自动换算 `mg/kg` ↔ `μg/kg`、`MPa`/`kPa`/`Pa`、`mm`/`μm`、`%`，并对超过 100 倍的数量级突变触发 `SUBSCRIPT_OR_OCR_ANOMALY` 上下标/OCR 核查提醒。
- **《标准化法》第 21 条强标底线提醒**：当以强制性国家标准（`GB`）为基准对比 `GB/T` 或 `T/` 团标时，若目标标准缺失条款或放宽情态动词，自动输出强标底线告警。
- **SEP 披露提取与 OCR 缺口传播**：自动提取前言/正文中的标准必要专利声明线索，并透传 `dsh-doc-anchor` 的 `[需OCR/人工核查]` 标记，避免将扫描缺页误读为“条款删除”。

## 工作原理

1. `parseStandardClauses` 按条款编号（`4.1`、`4.2.1`、`附录A`）解析基准与目标标准，归一化标题并提取 SEP 与 OCR 缺口。
2. `diffStandards` 对齐全部条款编号，对共有条款运行 `detectModalShift` 与 `compareNumericUnits`，对新增/缺失条款结合标准层级生成《标准化法》第 21 条提示。
3. 最终返回结构化多标准差异矩阵 JSON，同时可通过子路径 `dsh-std-diff/core` 脱离 Cordis 宿主单独复用。

## 命令、工具与界面

| 入口 | 类型 | 网络权限 | 用途 |
|---|---|---|---|
| `std_diff_compare` | 模型工具 | `network:none` | 将 1 份基准标准与 1 份或多份目标标准离线比对，输出条款矩阵、情态跃迁、量纲差异、SEP 与强标底线提醒 |
| `dsh-std-diff/core` | ESM 子路径导出 | `network:none` | 零宿主依赖纯函数库（`diffStandards`、`parseStandardClauses`、`detectModalShift`、`compareNumericUnits`） |

## 配置

当前版本为无状态纯离线工具，无需 API Key 或外部配置项；完整参数、返回结构与错误码说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地零外网**：声明 `network:none`、`credentials:none`、`filesystem:read`，通过 `scripts/verify-offline.mjs`（静态导入扫描 + 运行时网络黑洞）双门禁验证。详情见 [SECURITY.md](SECURITY.md) 与 [PRIVACY.md](PRIVACY.md)。
- **零第三方版权文本入库**：`scripts/check-no-real-gb.mjs` 在 CI 中拦截任何非合成真实国标/团标编号。
- **扫描件限制**：本插件不直接做图片 OCR；扫描版 PDF 请先经 `dsh-doc-anchor` 提取文本并保留 `[需OCR/人工核查]` 缺口标记。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）。
- **Node.js**：`^24.22.3 || >=26.13.1`。
- **Cordis**：`@deepseek-ai/cordis ^4.0.5 || ~4.2.0-alpha.3`。
- **纯 ESM**：零运行时外部依赖、无构建步骤，支持 Linux、macOS 与 Windows。

## 扩展与进阶

- **多标准横向矩阵**：向 `std_diff_compare` 的 `targets` 传入多份团标或企标，可一次性生成 `1 vs N` 条款对照矩阵。
- **配合 `dsh-doc-anchor`**：上游 PDF 文本抽取保留页码锚点与 `[需OCR/人工核查]` 标记后直接输入 `dsh-std-diff`，自动透传缺口状态。

## FAQ

**为什么 v1 不内置在线抓取国标全文？**
推荐性国家标准与团体标准受著作权与平台访问条款约束，在线抓取存在版权与稳定性风险；v1 坚持纯离线 BYOD，仅处理用户自有合法获取的文本。

**它和 `dsh-standards` 有什么区别？**
`dsh-standards` 是面向 DSH 插件自身工程规范的一致性检查器；`dsh-std-diff` 专门用于中国国家标准（`GB`/`GB/T`）与团体标准（`T/`）业务文本的条款差异比对，两者完全独立。

## 生态与协作

可与 `dsh-doc-anchor`、`dsh-research-core`、`dsh-rulepacks` 组合使用，用于研发标准合规核查与跨版本修订审计。

## 开发与许可证

```sh
node scripts/check-no-real-gb.mjs
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

基于 [Apache-2.0](LICENSE) 许可证发布；变更记录见 [CHANGELOG.md](CHANGELOG.md)。
