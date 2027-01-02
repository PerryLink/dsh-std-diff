# 标准文本对照（`dsh-std-diff`）

> **纯离线 BYOD · 零 API Key · 国标（GB / GB/T）与团标（T/）条款差异矩阵**

`dsh-std-diff` 为 DeepSeek Harness（DSH）提供纯本地离线的中英文技术标准条款结构化对照引擎。用户自带合规获取的标准文本（BYOD），插件即可按 GB/T 1.1 结构切分条款、识别情态动词强度跃迁（如“应 / 宜 / 可”）、归一化量纲并输出多标准对照矩阵，全程零外网、零持久化存储。

## 解决什么问题

- **措辞强度变化易被忽略**：自动追踪条款中的情态动词跃迁（`modalShift`），避免将强制性要求误读为推荐性条款。
- **量纲与 OCR 异常难发现**：对数值差异进行量纲归一化与 `>100x` 异常跳变标注（`SUBSCRIPT_OR_OCR_ANOMALY`），并标记 OCR 缺口条款（`ocrGapClauses`）。
- **强标底线核查**：当对照目标条款弱于强制性国标（`MANDATORY_GB`）基线时，自动触发《标准化法》第 21 条层级提醒（`hierarchyWarnings`），同时提取标准必要专利（SEP）披露线索。

## 核心能力（1 个工具）

- `std_diff_compare`（纯本地只读）：输入基线标准 `baseline` 与一个或多个目标标准 `targets`，返回包含版权与非认证免责声明、标准层级、SEP 披露、强标底线告警及逐条款对照矩阵的结构化结果。

## 安全、版权与非认证边界

- **声明 `network:none` 与 `credentials:none`**：无需 API Key，不联网，不上传用户提供的标准文本。
- **BYOD 版权合规**：插件自身不包含任何受版权保护的真实国标或团标正文，仅处理用户自行传入的文本。
- **非认证提示**：输出结果仅用于合规、采购与研发内部比对辅助，不构成法定合规认证或法律意见。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-std-diff
```

详细参数与输出字段见 [configuration.md](configuration.md)。
