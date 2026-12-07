# DetailPanel 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
목록 옆에 펼쳐지는 상세 패널(`section`). 붙박이 · 상자형 변형 가능.

작은 팝업은 `Modal`, 오른쪽 요약은 `SummaryPanel`, 말풍선은 `Popover`.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/DetailPanel.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.DetailPanel">` (하위 부품은 `IRIS.DetailPanel.Xxx`)
- 의존: _core, 안에 `Notice` · `ProgressSteps` · `TodoBox` 등
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| fixed | boolean | `true` \| `false` | `false` | 붙박이(`iris-panel--fixed`) | Boolean |
| boxes | boolean | `true` \| `false` | `false` | 상자형(`iris-panel--boxes`) | Boolean |
| children | slot | 상세 내용 | 없음 |  | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
보여주기만. 값 · 이벤트 없음. 열고 닫기는 쓰는 화면이 정함. 꺼짐 · 오류 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--layout-detail-panel`(440)
- `--color-bg-surface`
- `--color-bg-page`
- `--color-line-default`
- `--color-text-secondary`
- `--text-title-2` · label
- `--letter-spacing-label` · strong · body
- `--space-2` ~ 24
- `--radius-xl`

## 6. 바른 예 · 반례
바른 예(index.html 314줄. 줄임: 안 내용.)
```html
<x-import component-from-global-scope="IRIS.DetailPanel" aria-label="경조사 상세" box-style="min-width:0">…</x-import>
```
반례
- `<div style="border:1px solid #ddd;border-radius:12px">` 로 상세 패널을 새로 만들기
- 목록과 상세 윗선을 `margin-top:7px` 로 맞추기(프로젝트 규칙: 두 칸 윗선 y 176 · 1600폭)
- `aria-label` 없이 `section` 쓰기
- `.iris-panel { width:… !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `aria-label`을 줬나
- [ ] 목록과 윗선이 같은가(y 176 at 1600)
- [ ] `fixed` · `boxes`는 필요할 때만 켰나
- [ ] 일반 계정 화면도 관리자와 같은 폭인가

## 8. 접근성
`section` + `aria-label`(이름 없으면 랜드마크 아님). 키보드는 안의 요소가 받음. 닫기 · 포커스 이동은 쓰는 화면 몫 → 확인 필요(소스에 없음). 긴 글은 `min-width:0`으로 줄바꿈.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| DetailPanel / Fixed | Boolean | `fixed` |  |
| DetailPanel / Boxes | Boolean | `boxes` |  |
| Content | Slot | `children` |  |

일대일이 아닌 이유: 없음(일대일).

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--panel-pl` | `var(--space-24` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
