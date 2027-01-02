<div align="center">

# dsh-std-diff

**DSH용 오프라인 BYOD 중국 표준(GB / GB/T / T/) 조항 비교 엔진: 조항 정렬, 조동사 강도 변화, 단위 정규화, SEP 공시 추출 및 강제 표준 하한 경고 제공**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 호환 · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 주요 기능

- **오프라인 BYOD 조항 정렬**: 사용자가 적법하게 보유한 GB / GB/T / T/ 문서를 GB/T 1.1 구조로 파싱해 조항별 비교 매트릭스를 생성합니다.
- **조동사 강도 변화(`modalShift`)**: 의무·권고·허용 표현 간 강도 변화를 자동 추적합니다.
- **단위 정규화 및 OCR 이상 탐지**: 수치 차이를 정규화하고 `100x` 초과 급변에 `SUBSCRIPT_OR_OCR_ANOMALY`를 표시하며 `ocrGapClauses`를 보고합니다.
- **강제 표준 하한 경고 및 SEP 추출**: `MANDATORY_GB` 기준보다 약한 대상에 `hierarchyWarnings`를 출력하고 `sepDisclosures`를 추출합니다.

## 빠른 시작

DSH 프로필에 플러그인을 설치합니다:

```bash
dsh plugin --profile <name> add dsh-std-diff
```

DSH 세션에서 `baseline`과 `targets`를 `std_diff_compare`에 전달하면 로컬에서 구조화된 비교 매트릭스를 얻을 수 있습니다.

## 도구 목록

| 도구 이름 | 권한 경계 | 설명 |
| :--- | :--- | :--- |
| `std_diff_compare` | 로컬 읽기 전용 | 기준 표준과 대상 표준을 비교해 조항 매트릭스, `modalShift`, `numericDiffs`, `sepDisclosures`, `hierarchyWarnings` 반환 |

## 설정

이 플러그인은 별도 설정 없이 바로 동작하며(`cordis.patch.yml`의 `config: {}`), API 키·자격 증명·영구 저장소가 필요하지 않습니다. 호출 파라미터는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 및 격리

- **`network:none` 및 `credentials:none` 선언**: 완전 오프라인으로 동작하며 사용자 문서를 외부로 전송하지 않습니다.
- **BYOD 저작권 준수**: 실제 저작권 보호 표준 원문을 포함하지 않고 사용자가 제공한 텍스트만 처리합니다.
- **비인증 경계**: 모든 응답에 `disclaimer`가 포함되며 내부 검토 보조용으로 법률 자문이나 공식 인증을 대체하지 않습니다.

## 문서 및 라이선스

- 파라미터·출력 참고: [docs/configuration.md](docs/configuration.md)
- 마켓 소개 문서: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 스크린샷 스토리보드: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: [LICENSE](LICENSE)
