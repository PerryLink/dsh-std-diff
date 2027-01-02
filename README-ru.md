<div align="center">

# dsh-std-diff

**Офлайн-движок BYOD для сравнения пунктов китайских стандартов (GB, GB/T, T/) в DSH: сопоставление пунктов, сдвиги модальности, нормализация единиц, извлечение SEP и предупреждения по обязательным стандартам**

> Совместим с Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · **Русский**

</div>

## Основные возможности

- **Офлайн-сопоставление пунктов BYOD**: Разбирает переданные пользователем тексты GB / GB/T / T/ по структуре GB/T 1.1 и строит матрицу различий.
- **Отслеживание сдвигов модальности (`modalShift`)**: Фиксирует переходы между обязательными требованиями и рекомендациями.
- **Нормализация единиц и проверка OCR**: Отмечает скачки `>100x` как `SUBSCRIPT_OR_OCR_ANOMALY` и выявляет `ocrGapClauses`.
- **Порог обязательных стандартов и SEP**: Формирует `hierarchyWarnings` при ослаблении относительно `MANDATORY_GB` и извлекает `sepDisclosures`.

## Быстрый старт

Установите плагин в ваш профиль DSH:

```bash
dsh plugin --profile <name> add dsh-std-diff
```

В сессии DSH передайте `baseline` и `targets` в `std_diff_compare`, чтобы локально получить структурированную матрицу сравнения.

## Список инструментов

| Инструмент | Граница | Описание |
| :--- | :--- | :--- |
| `std_diff_compare` | Локальное только чтение | Сравнивает базовый и целевые стандарты, возвращая матрицу пунктов, `modalShift`, `numericDiffs`, `sepDisclosures` и `hierarchyWarnings` |

## Конфигурация

Плагин работает без настройки (`config: {}` в `cordis.patch.yml`), не требует API-ключей, внешних учётных данных и постоянного хранилища. Параметры вызова описаны в [docs/configuration.md](docs/configuration.md).

## Безопасность и изоляция

- **Заявлено `network:none` и `credentials:none`**: Полностью офлайн-работа без отправки пользовательских текстов в сеть.
- **Соблюдение авторских прав BYOD**: Пакет не содержит защищённых оригинальных текстов стандартов и обрабатывает только входные данные пользователя.
- **Не является сертификацией**: Каждый ответ содержит `disclaimer` и предназначен только для внутреннего анализа, а не юридической оценки.

## Документация и лицензия

- Справочник параметров и вывода: [docs/configuration.md](docs/configuration.md)
- Описания для каталога: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Сценарий скриншотов: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Лицензия: [LICENSE](LICENSE)
