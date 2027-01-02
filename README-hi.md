<div align="center">

# dsh-std-diff

**DSH के लिए ऑफ़लाइन-फ़र्स्ट BYOD चीनी मानक (GB / GB/T / T/) क्लॉज़ तुलना इंजन: क्लॉज़ संरेखण, मोडल-वर्ब परिवर्तन, यूनिट सामान्यीकरण, SEP निष्कर्षण और अनिवार्य-मानक चेतावनी**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` के लिए · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-std-diff`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **हिन्दी** · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## मुख्य विशेषताएँ

- **ऑफ़लाइन BYOD क्लॉज़ संरेखण**: अपने वैध रूप से प्राप्त GB / GB/T / T/ पाठ को स्थानीय रूप से पार्स कर बहु-मानक तुलना मैट्रिक्स तैयार करें।
- **मोडल-वर्ब तीव्रता परिवर्तन (`modalShift`)**: अनिवार्य और वैकल्पिक शब्दावली के बीच अंतर को स्वतः चिह्नित करता है।
- **यूनिट सामान्यीकरण और OCR विसंगति जांच**: संख्यात्मक अंतरों को सामान्यीकृत करता है, `>100x` उछाल पर `SUBSCRIPT_OR_OCR_ANOMALY` तथा `ocrGapClauses` दिखाता है।
- **अनिवार्य मानक चेतावनी व SEP निष्कर्षण**: `MANDATORY_GB` आधार से कमजोर लक्ष्यों पर `hierarchyWarnings` और `sepDisclosures` निकालता है।

## त्वरित शुरुआत

अपने DSH प्रोफ़ाइल में प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-std-diff
```

DSH सत्र में `baseline` और `targets` के साथ `std_diff_compare` चलाएँ और स्थानीय रूप से क्लॉज़ तुलना मैट्रिक्स प्राप्त करें।

## टूल सूची

| टूल | सीमा | विवरण |
| :--- | :--- | :--- |
| `std_diff_compare` | स्थानीय रीड-ओनली | आधार और लक्ष्य मानकों की तुलना कर क्लॉज़ मैट्रिक्स, `modalShift`, `numericDiffs`, `sepDisclosures` और `hierarchyWarnings` लौटाता है |

## कॉन्फ़िगरेशन

यह प्लगइन ज़ीरो-कॉन्फ़िगरेशन (`cordis.patch.yml` में `config: {}`) है। इसमें किसी API कुंजी, बाहरी क्रेडेंशियल या स्थायी स्टोरेज की आवश्यकता नहीं है। पूर्ण विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा और आइसोलेशन

- **घोषित `network:none` और `credentials:none`**: पूरी तरह ऑफ़लाइन चलता है और कोई पाठ अपलोड नहीं करता।
- **BYOD कॉपीराइट अनुपालन**: पैकेज में कोई वास्तविक कॉपीराइट मानक पाठ शामिल नहीं है।
- **गैर-प्रमाणन सीमा**: प्रत्येक आउटपुट में `disclaimer` शामिल है; यह केवल आंतरिक समीक्षा सहायक है, कानूनी सलाह या प्रमाणन नहीं।

## दस्तावेज़ और लाइसेंस

- पैरामीटर और आउटपुट संदर्भ: [docs/configuration.md](docs/configuration.md)
- मार्केट विवरण: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- स्क्रीनशॉट स्टोरीबोर्ड: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- लाइसेंस: [LICENSE](LICENSE)
