# ai/ — AI가 읽는 파일

사람이 읽어도 되지만, AI 도구(Claude · ChatGPT · Cursor 등)가 IRIS 디자인 시스템과 화면을 정확히 쓰도록 정리한 파일이에요. **`rules.md`만 손으로 쓰고, 나머지는 `tools/ai-gen/gen_ai.py`가 원본에서 만들어요.** 직접 고치지 말고 원본을 고친 뒤 다시 만들어요.

| 파일 | 무엇 |
|---|---|
| [`rules.md`](rules.md) | 규칙 한 장(손으로 씀) |
| [`components/index.md`](components/index.md) | 부품 62개 목록(6분류) |
| `components/{부품}.md` | 부품 하나의 전부: 언제 쓰나 · 코드 기준(속성 → 클래스) · 속성 표 · 가져오는 법 · 그려진 HTML · 바른 예 · 반례 · 접근성 · 피그마 대응 · 쓰는 토큰과 값 · 쓰인 화면 · 이 부품 CSS |
| [`tokens.md`](tokens.md) · [`tokens.json`](tokens.json) | 토큰 183개(값 · 최종 값 · 용도 · 피그마 Variables 이름) |
| [`screens.md`](screens.md) · [`screens.json`](screens.json) | 화면 79장(파일 · 그림 · 쓰는 부품 · 12/7 손본 것) |
| [`design-system.json`](design-system.json) | 위 전부를 한 JSON으로(기계용) |
| [`llms-full.txt`](llms-full.txt) | 규칙 · DESIGN · 부품 62개(CSS 빼고) · 기능 정의서를 한 파일로(대화창에 통째로 넣을 때) |
| `_data/` | 만들 때 쓰는 재료(부품 정의 · 부품 시트에서 뽑은 HTML · 화면별 부품 수) |

입구는 저장소 맨 위 [`llms.txt`](../llms.txt) · [`AGENTS.md`](../AGENTS.md)예요.

다시 만들기(저장소 맨 위에서):

```bash
node tools/ai-gen/defs.js iris-ds/components ai/_data/component-defs.json
python3 tools/ai-gen/gen_ai.py
```

알아 둘 것: `_data/rendered-html.json`(그려진 HTML)과 `_data/screen-usage.json`(화면별 부품 수)은 브라우저에서 뽑은 값이라 스크립트가 새로 뽑지 않아요. 부품 모양이 크게 바뀌면 다시 뽑아야 해요. 화면별 부품 수는 클래스로 센 대략값이에요.
