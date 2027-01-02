<div align="center">

# dsh-std-diff

**Offline-BYOD-Vergleichs-Engine für chinesische Normen (GB, GB/T, T/) in DSH: Klauselabgleich, Modalverb-Verschiebungen, Einheiten-Normalisierung, SEP-Extraktion und Pflichtnorm-Warnungen**

> Entwickelt für Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

</div>

## Hauptfunktionen

- **Offline-BYOD-Klauselabgleich**: Analysiert eigene GB-/GB/T-/T/-Normtexte nach GB/T-1.1-Struktur und erstellt eine klauselweise Vergleichsmatrix.
- **Modalverb-Verschiebungen (`modalShift`)**: Erkennt Übergänge zwischen verbindlichen Anforderungen und bloßen Empfehlungen.
- **Einheiten-Normalisierung & OCR-Prüfung**: Markiert `>100x`-Sprünge als `SUBSCRIPT_OR_OCR_ANOMALY` und meldet `ocrGapClauses`.
- **Pflichtnorm-Untergrenze & SEP-Extraktion**: Gibt `hierarchyWarnings` aus, wenn Ziele hinter einer `MANDATORY_GB`-Basis zurückbleiben, und extrahiert `sepDisclosures`.

## Schnellstart

Installiere das Plugin in deinem DSH-Profil:

```bash
dsh plugin --profile <name> add dsh-std-diff
```

Übergib in einer DSH-Sitzung `baseline` und `targets` an `std_diff_compare`, um die strukturierte Vergleichsmatrix lokal zu erzeugen.

## Tool-Übersicht

| Tool | Grenze | Beschreibung |
| :--- | :--- | :--- |
| `std_diff_compare` | Lokales Nur-Lesen | Vergleicht Basis- und Zielnormen und liefert Klauselmatrix, `modalShift`, `numericDiffs`, `sepDisclosures` und `hierarchyWarnings` |

## Konfiguration

Dieses Plugin arbeitet vollständig konfigurationsfrei (`config: {}` in `cordis.patch.yml`) ohne API-Schlüssel, externe Zugangsdaten oder persistente Speicherung. Alle Aufrufparameter stehen in [docs/configuration.md](docs/configuration.md).

## Sicherheit & Isolation

- **Deklariert als `network:none` & `credentials:none`**: Läuft komplett offline und überträgt keine Normtexte nach außen.
- **BYOD-Urheberrechtshygiene**: Enthält keine urheberrechtlich geschützten Originalnormen, sondern verarbeitet ausschließlich Nutzereingaben.
- **Keine Zertifizierung**: Jede Ausgabe enthält ein `disclaimer`; sie dient der internen Prüfung und ersetzt keine Rechtsberatung oder Zertifizierung.

## Dokumentation & Lizenz

- Parameter- & Ausgabereferenz: [docs/configuration.md](docs/configuration.md)
- Markttexte: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: [LICENSE](LICENSE)
