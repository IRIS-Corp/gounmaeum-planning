# CalendarPanel 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
오른쪽에 펼쳐지는 캘린더 패널(`aside`). 날짜 칸 아래 점(부고 · 경사)과 범례를 제공.

날짜 고르는 입력은 `DatePicker`(패널 안 날짜 칸은 `DatePicker.Day`를 씀), 도구 줄은 `Rail`.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/CalendarPanel.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.CalendarPanel">` (하위 부품은 `IRIS.CalendarPanel.Xxx`)
- 의존: _core, `DatePicker`(Grid · Day), `Rail`(열기 · 닫기), `Badge`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| CalendarPanel | — | `aside` |  | 공통 Prop만(폭은 box-style로 받음, 화면 예: `calStyle`) | Slot |
| CalendarPanel.Dots | — | `span` |  | 날짜 아래 점 묶음 | Slot |
| CalendarPanel.Dot · kind | enum | `obit` | 없음(경사 색) | `obit` = 부고 점 | Variant |
| CalendarPanel.Dot · size | enum | `large` | 없음(작은 점) | 범례용 큰 점 | Variant |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
날짜 선택 값은 안의 `DatePicker.Day`와 쓰는 화면이 들고 있음. 이 부품은 점만 보여줌. 이벤트 없음. 꺼짐 · 오류 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--layout-calendar`(412)
- `--layout-rail`
- `--color-calendar-event-dot`
- `--color-calendar-obit-dot`
- `--color-bg-surface`
- `--color-line-default`
- `--color-text-secondary`
- `--text-label`
- `--letter-spacing-body` · caption
- `--size-control-s`
- `--space-4` · 8 · 12 · 16 · 20 · 24 · 40
- `--radius-full`

## 6. 바른 예 · 반례
바른 예(index.html 1432줄(범례). 패널 열기는 1408줄.)
```html
<span><x-import component-from-global-scope="IRIS.CalendarPanel.Dot" kind="obit" size="large"></x-import>부고</span><span><x-import component-from-global-scope="IRIS.CalendarPanel.Dot" size="large"></x-import>경사</span>
```
반례
- 점을 `<i style="background:#E5484D">` 로 직접 그리기(토큰 `--color-calendar-obit-dot`)
- 패널 폭을 임의 `width:400px` 로 덮기(`--layout-calendar`)
- 날짜 칸을 `<td>`로 새로 만들기(`DatePicker.Day` 사용)
- `.iris-calpanel { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `aside`에 `aria-label`이 있나
- [ ] 부고 점은 `kind="obit"`, 경사는 값 없음인가
- [ ] 날짜 칸은 `DatePicker.Day`인가
- [ ] 프로젝트 규칙: 날짜 카드 280×108 · 열렸을 때 콘텐츠 폭 264~1164(닫히면 264~1492)를 지켰나

## 8. 접근성
`aside` + `aria-label`. 날짜 칸 키보드는 `DatePicker` 규칙. 점은 장식이라 날짜 `aria-label`에 부고 · 경사 건수를 넣어야 읽힘(index.html 1435줄: `c.aria`). 날짜 카드 280×108은 CSS에서 값을 직접 찾지 못함 → 확인 필요(소스에는 주석 "카드 108(v3.9)"만 있음).

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| CalendarPanel / Dot | Variant | `kind` · `size` | kind: 경사(기본) · obit, size: 기본 · large |
| Date Grid | Instance swap | `DatePicker.Grid · Day` | 별도 부품 |
| Panel | Slot | `children` |  |

일대일이 아닌 이유: 날짜 칸은 다른 부품(`DatePicker`)이라 Instance swap.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--cal-dots-mt` | `var(--space-2` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
