<div align="center">

# dsh-std-diff

**面向 DSH 的纯离线 BYOD 国标（GB / GB/T）与团标（T/）条款对照引擎：支持条款对齐、情态动词强度跃迁、量纲归一化、SEP 披露提取与强标底线提醒**

> 适配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **纯离线 BYOD 条款对齐**：支持用户自带合规获取的 GB / GB/T / T/ 文本，按 GB/T 1.1 规范结构解析条款并输出逐条对照矩阵。
- **情态动词强度跃迁（`modalShift`）**：自动识别“应 / 宜 / 可”等措辞强度变化，避免强制性要求与推荐性条款混淆。
- **量纲归一化与 OCR 异常标记**：自动比对数值与量纲差异，对超过 `100x` 的跳变标注 `SUBSCRIPT_OR_OCR_ANOMALY` 并定位 `ocrGapClauses`。
- **强标底线与 SEP 披露提取**：对照目标弱于强制性国标（`MANDATORY_GB`）基线时输出《标准化法》第 21 条 `hierarchyWarnings`，同时提取 `sepDisclosures`。

## 快速开始

将插件安装到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-std-diff
```

在 DSH 对话中传入你的基线标准 `baseline` 与目标标准数组 `targets`，调用 `std_diff_compare` 即可在本地获得结构化对照矩阵与风险提示。

## 工具清单

| 工具名称 | 权限边界 | 说明 |
| :--- | :--- | :--- |
| `std_diff_compare` | 本地只读 | 对照基线标准与一个或多个目标标准，输出条款矩阵、`modalShift`、`numericDiffs`、`sepDisclosures` 与 `hierarchyWarnings` |

## 配置说明

本插件为零配置开箱即用设计（`cordis.patch.yml` 中 `config: {}`），无需 API Key、无需外部服务凭据，也不依赖持久化数据库。全部输入参数均在调用 `std_diff_compare` 时按次传入，详见 [docs/configuration.md](docs/configuration.md)。

## 安全与隔离边界

- **声明 `network:none` 与 `credentials:none`**：完全离线运行，不发起任何外部网络请求，不上传标准文本。
- **BYOD 版权合规**：仓库与发布包不包含任何真实受版权保护的标准正文，仅处理用户自行传入的文本。
- **非认证免责边界**：输出附带 `disclaimer`，仅作合规、采购与研发内部比对辅助，不构成法定合规认证或法律意见。

## 更多文档与许可

- 参数与输出字段参考：[docs/configuration.md](docs/configuration.md)
- 市场展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截图分镜与验收规范：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 许可协议：[LICENSE](LICENSE)
