# Rail 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
화면 오른쪽 끝의 도구 줄(`aside`). 캘린더 · 가이드 같은 도구 버튼을 세로로 놓음.

왼쪽 메뉴는 `SideNav`, 펼쳐지는 내용 자체는 `CalendarPanel` · 가이드 패널. Rail은 버튼 줄만.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Rail.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Rail">` (하위 부품은 `IRIS.Rail.Xxx`)
- 의존: _core, `IconButton`(접기 화살표), 아이콘
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| Rail | — | `aside` |  | 공통 Prop만 | Slot |
| Rail.Item | — | `button`. `aria-pressed`(쓰는 쪽이 줌) |  | 도구 버튼. 폭 56(`--size-rail-item`) | Variant(pressed) |
| Rail.Sep | — |  | role=`separator` 자동 | 구분선 | 없음 |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
켜진 도구 = `aria-pressed`를 쓰는 쪽이 들고 있음(controlled). 이벤트: `Rail.Item onClick`. 꺼짐 · 오류 상태 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--layout-rail`(84)
- `--size-rail-item`(56)
- `--color-bg-surface`
- `--color-line-default`
- `--color-fill-nav-selected`
- `--color-action-primary`
- `--color-text-primary`
- `--color-text-secondary`
- `--text-label-strong`
- `--letter-spacing-caption`
- `--size-control-m`
- `--space-2` · 8 · 12 · 16
- `--radius-full` · `--radius-lg`

## 6. 바른 예 · 반례
바른 예(index.html 1454줄. 바깥 1452줄 `IRIS.Rail aria-label="오른쪽 도구"`.)
```html
<x-import component-from-global-scope="IRIS.Rail.Item" aria-pressed="{{ rpCalPressed }}" onClick="{{ rpPickCal }}"><svg><use href="#i-cal"></use></svg>캘린더</x-import>
```
반례
- 도구 버튼을 `width:60px` 로 덮기(프로젝트 규칙: 버튼 폭 56 · 캘린더 · 가이드 둘 다)
- 켜진 상태를 클래스로 직접 칠하기(`aria-pressed` 사용)
- `<div style="position:fixed;right:0">` 로 도구 줄을 새로 만들기
- `.iris-rail button { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `aside`에 `aria-label`이 있나
- [ ] 캘린더 · 가이드 버튼 폭이 둘 다 56인가
- [ ] 켜진 도구에만 `aria-pressed="true"`인가
- [ ] 구분선은 `Rail.Sep`인가

## 8. 접근성
`aside` + `aria-label`. 항목 = `button`(Tab · Enter · Space), 켜짐은 `aria-pressed`. 방향키 이동은 소스에 없음 → 확인 필요. 글자(캘린더 · 가이드)가 같이 보여 읽는 이름이 있음. 긴 글 줄바꿈 없음(`white-space:nowrap`).

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Rail / Item | Variant | `Rail.Item aria-pressed` | Default · Pressed |
| Item / Icon | Instance swap | 안의 `svg` |  |
| Item / Label | Text | 안의 글 |  |

일대일이 아닌 이유: Pressed는 Prop이 아니라 `aria-pressed` 속성.
