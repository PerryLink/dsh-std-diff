<div align="center">

# dsh-std-diff

**面向 DSH 的純離線 BYOD 國標（GB / GB/T）與團標（T/）條款對照引擎：支援條款對齊、情態動詞強度躍遷、量綱正規化、SEP 揭露擷取與強標底線提醒**

> 適配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **純離線 BYOD 條款對齊**：使用者自備合法取得之 GB / GB/T / T/ 文本，按 GB/T 1.1 結構解析條款並產出逐條對照矩陣。
- **情態動詞強度躍遷（`modalShift`）**：自動辨識措辭強度變化，避免強制性要求與建議性條款混淆。
- **量綱正規化與 OCR 異常標記**：比對數值與量綱差異，對超過 `100x` 的跳變標註 `SUBSCRIPT_OR_OCR_ANOMALY` 並回報 `ocrGapClauses`。
- **強標底線與 SEP 揭露擷取**：目標弱於強制性國標（`MANDATORY_GB`）基線時輸出 `hierarchyWarnings`，同時擷取 `sepDisclosures`。

## 快速開始

將外掛安裝到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-std-diff
```

在 DSH 對話中傳入 `baseline` 與 `targets`，呼叫 `std_diff_compare` 即可於本機取得結構化對照矩陣。

## 工具清單

| 工具名稱 | 權限邊界 | 說明 |
| :--- | :--- | :--- |
| `std_diff_compare` | 本機唯讀 | 對照基線標準與多個目標標準，輸出條款矩陣、`modalShift`、`numericDiffs`、`sepDisclosures` 與 `hierarchyWarnings` |

## 配置說明

本外掛採零配置開箱即用設計（`cordis.patch.yml` 為 `config: {}`），無需 API Key 或外部憑證，亦無持久化儲存。所有輸入參數均於呼叫 `std_diff_compare` 時傳入，詳見 [docs/configuration.md](docs/configuration.md)。

## 安全與隔離邊界

- **宣告 `network:none` 與 `credentials:none`**：完全離線運作，不對外連線亦不上傳標準文本。
- **BYOD 版權合規**：套件不含任何真實受版權保護之標準全文，僅處理使用者自行輸入的文本。
- **非認證免責邊界**：結果附帶 `disclaimer`，僅作內部比對參考，不構成法定認證或法律意見。

## 更多文檔與許可

- 參數與輸出欄位參考：[docs/configuration.md](docs/configuration.md)
- 市場展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截圖分鏡與驗收規範：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 授權條款：[LICENSE](LICENSE)
