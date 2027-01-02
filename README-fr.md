<div align="center">

# dsh-std-diff

**Moteur BYOD hors ligne de comparaison de clauses de normes chinoises (GB, GB/T, T/) pour DSH : alignement des clauses, glissements modaux, normalisation d'unités, extraction SEP et alertes de norme obligatoire**

> Conçu pour Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Fonctionnalités principales

- **Alignement BYOD hors ligne** : Analyse vos propres textes GB / GB/T / T/ selon la structure GB/T 1.1 pour produire une matrice de comparaison clause par clause.
- **Glissements de force modale (`modalShift`)** : Signale les passages entre obligations impératives et recommandations.
- **Normalisation d'unités et anomalies OCR** : Repère les écarts `>100x` (`SUBSCRIPT_OR_OCR_ANOMALY`) et les `ocrGapClauses`.
- **Plancher de norme obligatoire et SEP** : Émet des `hierarchyWarnings` lorsqu'une cible affaiblit une base `MANDATORY_GB` et extrait `sepDisclosures`.

## Démarrage rapide

Installez le plugin dans votre profil DSH :

```bash
dsh plugin --profile <name> add dsh-std-diff
```

Dans une session DSH, transmettez `baseline` et `targets` à `std_diff_compare` pour obtenir la matrice structurée en local.

## Liste des outils

| Outil | Périmètre | Description |
| :--- | :--- | :--- |
| `std_diff_compare` | Lecture seule locale | Compare une norme de référence aux cibles et renvoie la matrice, `modalShift`, `numericDiffs`, `sepDisclosures` et `hierarchyWarnings` |

## Configuration

Ce plugin fonctionne sans configuration (`config: {}` dans `cordis.patch.yml`), sans clé API, sans identifiants externes et sans stockage persistant. Consultez [docs/configuration.md](docs/configuration.md) pour les paramètres d'appel.

## Sécurité et isolation

- **Déclaré `network:none` et `credentials:none`** : Fonctionne entièrement hors ligne sans jamais téléverser vos textes.
- **Conformité BYOD** : Aucun texte normatif protégé n'est inclus ; seules vos entrées sont traitées.
- **Hors certification** : Chaque résultat comporte un `disclaimer` ; outil d'aide interne ne constituant ni un avis juridique ni une certification.

## Documentation et licence

- Référence des paramètres : [docs/configuration.md](docs/configuration.md)
- Textes de marché : [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Scénario de captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : [LICENSE](LICENSE)
