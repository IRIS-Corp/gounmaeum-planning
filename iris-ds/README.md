# iris-ds — IRIS 디자인 시스템 v1.0.20j

콘솔 v0.4.0이 쓰는 토큰 · 부품이에요. v0.3.x의 `iris-ds/`(iris-bundle.js · tokens/)는 `archive/iris-ds-v0.3.14/`로 옮겼어요.

| 파일 | 무엇 |
|---|---|
| `iris-tokens.css` | **토큰 값의 유일한 출처**(CSS 변수 183개) |
| `iris-tokens.semantic.css` | 피그마 Variables 이름(Atomic · Semantic)으로 부르는 새 이름. 지금은 옛 이름을 가리키기만 해요 |
| `iris-tokens.json` | 피그마 Variables로 들여오는 구조(Atomic 39 · Semantic 45 Light/Dark · Number 192) |
| `iris-tokens.simple.json` | 같은 토큰 짧은 판(W3C 토큰 형식) |
| `iris-components.css` | 부품 모양(토큰만 씀) |
| `components/*.js` | 부품 62개 + `_core.js`. 속성 → 클래스 규칙 |
| `contracts/*.md` | 부품 계약 57장(언제 · 속성 · 예 · 반례 · 접근성 · 피그마 대응) |
| `index.md` | 목차 |
| `IRIS_디자인시스템_v1.0.md` | 디자인 시스템 문서(변경 기록 포함 · 큼) |
| `LICENSE-montage.txt` | 일부 부품 동작의 출처(Wanted Montage, MIT) |

- **부품 시트(모양 한눈에)**: [`../prototype-dev/iris-ds-v1/iris-ds-sheet.html`](../prototype-dev/iris-ds-v1/iris-ds-sheet.html) — 실행 파일이 있는 `prototype-dev/`에서 열어요.
- **AI용 정리**: [`../ai/components/index.md`](../ai/components/index.md) · [`../ai/tokens.md`](../ai/tokens.md)
- 판단 기준: [`../DESIGN.md`](../DESIGN.md)
- `prototype-dev/iris-ds-v1/`은 시안을 돌리는 사본(토큰 · 부품 CSS · 부품 js · 시트)이에요. 고칠 때는 두 곳을 같이 고쳐요.
