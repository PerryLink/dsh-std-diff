<div align="center">

# dsh-std-diff

**Motor BYOD offline para comparação de cláusulas de normas chinesas (GB, GB/T, T/) no DSH: alinhamento de cláusulas, mudança de força modal, normalização de unidades, extração de SEP e alertas de norma obrigatória**

> Compatível com Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Principais recursos

- **Alinhamento BYOD offline**: Analisa textos GB / GB/T / T/ fornecidos pelo usuário seguindo a estrutura GB/T 1.1 e gera uma matriz comparativa por cláusula.
- **Mudanças de força modal (`modalShift`)**: Destaca transições entre obrigações mandatórias e recomendações opcionais.
- **Normalização de unidades e anomalias OCR**: Identifica saltos `>100x` (`SUBSCRIPT_OR_OCR_ANOMALY`) e aponta `ocrGapClauses`.
- **Alertas de piso obrigatório e SEP**: Emite `hierarchyWarnings` quando um alvo enfraquece uma base `MANDATORY_GB` e extrai `sepDisclosures`.

## Início rápido

Instale o plugin no seu perfil DSH:

```bash
dsh plugin --profile <name> add dsh-std-diff
```

Em uma sessão do DSH, envie `baseline` e `targets` para `std_diff_compare` e receba a matriz de diferenças localmente.

## Lista de ferramentas

| Ferramenta | Limite | Descrição |
| :--- | :--- | :--- |
| `std_diff_compare` | Somente leitura local | Compara norma base e alvos retornando matriz de cláusulas, `modalShift`, `numericDiffs`, `sepDisclosures` e `hierarchyWarnings` |

## Configuração

Este plugin é zero-configuração (`config: {}` em `cordis.patch.yml`), não exige chaves de API, credenciais externas nem armazenamento persistente. Veja todos os parâmetros em [docs/configuration.md](docs/configuration.md).

## Segurança e isolamento

- **Declarado `network:none` e `credentials:none`**: Opera totalmente offline e nunca envia textos para servidores externos.
- **Higiene de direitos autorais BYOD**: Não inclui textos reais protegidos por direitos autorais; processa apenas entradas do usuário.
- **Sem caráter de certificação**: Cada resultado inclui `disclaimer` e serve apenas como apoio interno, não como parecer jurídico ou certificação formal.

## Documentação e licença

- Referência de parâmetros e saída: [docs/configuration.md](docs/configuration.md)
- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: [LICENSE](LICENSE)
