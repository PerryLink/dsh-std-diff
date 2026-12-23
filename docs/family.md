# PerryLink DeepSeek Harness 插件家族（合规与研发核心协作图）

`dsh-std-diff` 属于 PerryLink DeepSeek Harness 插件家族的离线合规与研发工具链（Apache-2.0，默认 `network:none`）：

| 插件 | 角色 | 网络策略 |
|---|---|---|
| `dsh-std-diff` | 国标（GB/GB-T）与团标（T/）离线 BYOD 条款对照与多标准差异矩阵 | `network:none` |
| `dsh-patent-fto` | 离线优先 BYOD 专利与 FTO 初步技术特征比对助手 | `network:none`（可选 `epo-ops` opt-in） |
| `dsh-mask` | 模型边界 PII 脱敏与本地涉敏/OOXML 旁路自检 | `network:none` |
| `dsh-legal-clause` | 合同条款树、12 键 Playbook 与成果转化合同 4 类 28 条规则审阅 | `network:none` |
| `dsh-dataset-card` | 数据集画像、脱敏 PII 扫描与训练数据版权合规 Data-BOM 清单 | `network:none` |
| `dsh-rulepacks` | 纯声明式、可 Git PR 审阅的合规规则包集合（5 个规则包） | `network:none` |
| `dsh-doc-anchor` | 文档页码/段落锚点提取与 `[需OCR/人工核查]` 缺口标记 | `network:none` |
| `dsh-research-core` | 研究证据信封（REP v1）与本地摘要存储原语 | `network:none` |
