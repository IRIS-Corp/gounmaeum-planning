# TopBar 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
화면 위 `header`. 안에 탭 띠 · 단계 띠(`Sub`), 종(`Bell`), 모바일 위 띠(`Mobile`)가 있음.

왼쪽 메뉴는 `SideNav`, 오른쪽 도구 줄은 `Rail`, 탭 자체는 `Tabs`(Sub 안에 넣음), 단계 표시는 `Stepper`.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/TopBar.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.TopBar">` (하위 부품은 `IRIS.TopBar.Xxx`)
- 의존: _core, `Tabs` · `Stepper`(Sub 안), `IconButton`(Mobile 안), 아이콘 `#i-bell`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| TopBar | — | `header` |  | 공통 Prop만 | Slot |
| TopBar.Sub · variant | enum | `tabs` \| `stepper` | 없음 | 탭 띠 / 단계 띠 높이 | Variant |
| TopBar.Mobile | — | `header` |  | 모바일 위 띠. 공통 Prop만 | Slot |
| TopBar.Bell · count | string \| number | 숫자. 비어 있거나 0이면 배지 없음, 99 넘으면 `99+` | 없음 | 종 위 숫자 배지(`aria-hidden`) | Text |
| TopBar.Bell · loading · disabled | boolean | `true` \| `false` | 없음 | `pressable` 공통: 누름 막기 + `aria-busy` / `aria-disabled` | Boolean |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
값을 들고 있지 않음. 이벤트는 안의 요소(`Bell onClick` 등). `Bell`은 `aria-expanded`를 쓰는 쪽이 줌. 오류 상태 없음.

- 종(`Bell`) 올림 `--color-fill-assistive`(.12) · 누름 `--color-line-default`(.16): IconButton과 같은 규칙(v1.0.17z). 모서리 `--radius-sm`.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--layout-topbar`
- `--layout-topbar-search`
- `--layout-subbar-tabs`
- `--layout-subbar-stepper`
- `--layout-m-topbar`
- `--color-bg-surface`
- `--color-line-default`
- `--color-text-primary`
- `--color-text-secondary`
- `--color-action-primary`
- `--color-text-on-primary`
- `--color-fill-hover-layer`
- `--text-title-1` · title-3 · label · label-strong · caption · nav
- `--space-2` ~ 40
- `--size-control-l` · `--size-count` · `--size-touch-mobile`
- `--radius-sm` · `--radius-full`
- `--z-header` · `--z-sticky`

## 6. 바른 예 · 반례
바른 예(index.html 124줄. 같은 파일 130줄에 `TopBar.Sub variant="tabs"`.)
```html
<x-import component-from-global-scope="IRIS.TopBar.Bell" count="{{ bellCount }}" aria-label="{{ bellAria }}" aria-expanded="{{ ntfExp }}" onClick="{{ ntfToggle }}"><svg><use href="#i-bell"></use></svg></x-import>
```
반례
- `<div style="height:64px;background:#fff">` 로 위 띠를 새로 만들기
- 종 숫자 배지를 `<span style="background:#3366FF">` 로 직접 그리기(`count` 사용)
- `TopBar.Sub` 대신 탭 줄을 임의 높이로 만들기
- `.iris-topbar { position:static !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] 위 띠는 `header` 하나만 두었나
- [ ] 종 숫자는 `count`로 넘겼나(0이면 배지 없음 확인)
- [ ] 탭 띠 = `Sub variant="tabs"`, 단계 띠 = `Sub variant="stepper"`인가
- [ ] 종 버튼에 `aria-label`을 줬나

## 8. 접근성
`header`(랜드마크). `Bell`은 `button`(Tab · Enter · Space), 배지는 `aria-hidden`이라 숫자는 `aria-label`로 알려야 함. 포커스 표시는 공통 포커스 링. 탭 키보드는 `Tabs` 규칙을 따름.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| TopBar / Sub | Variant | `TopBar.Sub variant` | tabs · stepper |
| Bell / Count | Text | `TopBar.Bell count` | 0 · 빈 값 = 배지 없음 |
| Mobile | Variant(제안) | `TopBar.Mobile` | 별도 하위 컴포넌트 |

일대일이 아닌 이유: TopBar는 하위 부품(Sub · Bell · Mobile)으로 나뉘어 Figma에서는 별도 컴포넌트 또는 Variant로 나눠야 함.


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--bell-size` | `var(--size-control-l` |

## 변경 기록
- 2026-12-04 v1.0.17z: 종(`TopBar.Bell`) 올림/누름 색을 IconButton과 같게(`--color-fill-assistive` / `--color-line-default`). Prop 변화 없음.
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
