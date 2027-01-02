<div align="center">

# dsh-std-diff

**DSH 向けオフライン BYOD 中国規格（GB / GB/T / T/）条項比較エンジン：条項突合、法助動詞の強弱変化、単位正規化、SEP 開示抽出、強制規格下限アラートを提供**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 対応 · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 主な機能

- **オフライン BYOD 条項突合**：利用者が適法に入手した GB / GB/T / T/ テキストを GB/T 1.1 構造で解析し、対照マトリクスを生成します。
- **法助動詞の強弱変化（`modalShift`）**：義務表現と推奨表現の強度変化を自動検出し、見落としを防ぎます。
- **単位正規化と OCR 異常検出**：数値差分を正規化し、`100x` 超の異常跳躍に `SUBSCRIPT_OR_OCR_ANOMALY` を付与し `ocrGapClauses` を報告します。
- **強制規格下限アラートと SEP 抽出**：`MANDATORY_GB` 基線より緩い対象には `hierarchyWarnings` を出力し、`sepDisclosures` も抽出します。

## クイックスタート

DSH プロファイルにプラグインをインストールします：

```bash
dsh plugin --profile <name> add dsh-std-diff
```

DSH セッションで `baseline` と `targets` を `std_diff_compare` に渡すと、ローカルで構造化比較マトリクスが得られます。

## ツール一覧

| ツール名 | 権限境界 | 説明 |
| :--- | :--- | :--- |
| `std_diff_compare` | ローカル読み取り専用 | 基準規格と対象規格を比較し、条項マトリクス・`modalShift`・`numericDiffs`・`sepDisclosures`・`hierarchyWarnings` を出力 |

## 設定

本プラグインはゼロ設定（`cordis.patch.yml` で `config: {}`）で動作し、API キー・認証情報・永続ストレージは一切不要です。入力仕様は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティと分離

- **`network:none` および `credentials:none` 宣言**：完全オフラインで動作し、テキストを外部送信しません。
- **BYOD 著作権遵守**：実在の著作権保護規格テキストを同梱せず、ユーザー入力のみを処理します。
- **非認証の境界**：すべての出力に `disclaimer` を付与し、内部比較補助として提供します（法的助言や公式認証ではありません）。

## ドキュメントとライセンス

- パラメータ・出力リファレンス：[docs/configuration.md](docs/configuration.md)
- マーケット掲載文：[docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- スクリーンショット構成案：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：[LICENSE](LICENSE)
