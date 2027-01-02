<div align="center">

# dsh-std-diff

**Motor BYOD sin conexión para comparar cláusulas de normas chinas (GB, GB/T, T/) en DSH: alineación de cláusulas, cambios de fuerza modal, normalización de unidades, extracción SEP y alertas de norma obligatoria**

> Compatible con Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Características principales

- **Alineación BYOD sin conexión**: Analiza tus propios textos GB / GB/T / T/ siguiendo la estructura GB/T 1.1 y genera una matriz comparativa por cláusula.
- **Cambios de fuerza modal (`modalShift`)**: Detecta transiciones entre redacción obligatoria y recomendada.
- **Normalización de unidades y anomalías OCR**: Marca saltos `>100x` como `SUBSCRIPT_OR_OCR_ANOMALY` y lista `ocrGapClauses`.
- **Alertas de norma obligatoria y SEP**: Emite `hierarchyWarnings` cuando un objetivo debilita una base `MANDATORY_GB` y extrae `sepDisclosures`.

## Inicio rápido

Instala el complemento en tu perfil de DSH:

```bash
dsh plugin --profile <name> add dsh-std-diff
```

En una sesión de DSH, pasa `baseline` y `targets` a `std_diff_compare` para obtener la matriz estructurada en local.

## Lista de herramientas

| Herramienta | Límite | Descripción |
| :--- | :--- | :--- |
| `std_diff_compare` | Solo lectura local | Compara una norma base frente a objetivos devolviendo matriz de cláusulas, `modalShift`, `numericDiffs`, `sepDisclosures` y `hierarchyWarnings` |

## Configuración

Este complemento funciona sin configuración (`config: {}` en `cordis.patch.yml`), sin claves API, sin credenciales externas y sin almacenamiento persistente. Consulta los parámetros en [docs/configuration.md](docs/configuration.md).

## Seguridad y aislamiento

- **Declarado `network:none` y `credentials:none`**: Opera completamente sin conexión y nunca sube los textos del usuario.
- **Cumplimiento BYOD de derechos de autor**: No incluye textos reales protegidos; solo procesa entradas aportadas por el usuario.
- **Sin valor de certificación**: Cada salida incluye `disclaimer`; sirve como apoyo interno y no constituye asesoramiento legal ni certificación oficial.

## Documentación y licencia

- Referencia de parámetros y salida: [docs/configuration.md](docs/configuration.md)
- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Guion de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: [LICENSE](LICENSE)
