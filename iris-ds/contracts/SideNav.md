# SideNav 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
왼쪽 메뉴 `nav`. 메뉴 항목 · 섹션 이름 · 구분선 · 프로필 버튼 · 접힘 상태, 모바일 아래 탭 포함.

위 가로 띠는 `TopBar`, 오른쪽 도구는 `Rail`, 화면 안 탭은 `Tabs`.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/SideNav.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.SideNav">` (하위 부품은 `IRIS.SideNav.Xxx`)
- 의존: _core, `Icon`, `CountBadge`(항목 오른쪽 숫자, 화면에서 사용)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| SideNav · collapsed | boolean | `true` \| `false` | `false` | 접힘(`iris-snb--collapsed`) | Boolean |
| SideNav.Item | — | `button`. `aria-current`(쓰는 쪽이 줌) |  | 메뉴 한 줄. 공통 Prop만 | Variant(selected 상태) |
| SideNav.Section | — |  |  | 섹션 이름 글 | Text |
| SideNav.Sep | — |  | role=`separator` 자동 | 구분선 | 없음 |
| SideNav.Profile | — | `button` |  | 계정 · 프로필 버튼 | Slot |
| SideNav.Mobile · MobileItem | — | `nav` · `button` |  | 모바일 아래 탭 | Variant(제안) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
값은 쓰는 쪽이 들고 있음: 지금 메뉴 = `aria-current`, 접힘 = `collapsed`. 이벤트: 각 `Item onClick`. 꺼짐 · 오류 없음(항목 `disabled`는 `Button` 계열 button 기본 속성으로 전달됨 — 확인 필요).

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--layout-snb`
- `--layout-snb-collapsed`
- `--layout-m-tabbar`
- `--color-bg-surface`
- `--color-line-default`
- `--color-bg-row-hover`
- `--color-fill-nav-selected`
- `--color-fill-assistive`
- `--color-text-primary`
- `--color-text-secondary`
- `--color-text-placeholder`
- `--text-nav` · label · label-strong · body-strong · caption
- `--font-weight-semibold`
- `--size-control-m`
- `--space-2` ~ 24
- `--radius-sm` · `--radius-lg`
- `--motion-slow`
- `--z-header`

## 6. 바른 예 · 반례
바른 예(index.html 96줄. 바깥은 79줄 `IRIS.SideNav aria-label="메뉴"`.)
```html
<x-import component-from-global-scope="IRIS.SideNav.Item" aria-current="{{ setNav.current }}" onClick="{{ setNav.go }}"><svg><use href="#i-gear"></use></svg><span>설정</span></x-import>
```
반례
- `<a style="color:#3366FF">` 로 메뉴 항목을 직접 만들기
- 지금 메뉴를 `class="active"` 로 직접 칠하기(`aria-current` 사용)
- 메뉴 폭을 `width:240px` 인라인으로 주기(`--layout-snb`)
- `.iris-nav-item[aria-current] { background:… !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `nav`에 `aria-label`이 있나
- [ ] 지금 메뉴 하나에만 `aria-current`가 있나
- [ ] 구분선은 `SideNav.Sep`, 섹션 이름은 `SideNav.Section`인가
- [ ] 접힘은 `collapsed`로만 처리했나

## 8. 접근성
`nav` + `aria-label`, 지금 메뉴 `aria-current`. 항목은 `button`(Tab · Enter · Space). 방향키 이동은 소스에 없음 → 확인 필요. 접힘일 때 글자가 숨겨지므로 항목에 `aria-label` 필요(86줄 예). 긴 이름 말줄임 확인 필요.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| SideNav / Collapsed | Boolean | `collapsed` |  |
| NavItem / State | Variant | `aria-current` | Default · Selected(Prop 아님, 속성) |
| NavItem / Icon | Instance swap | 안의 `Icon` |  |
| NavItem / Label | Text | 안의 글 |  |

일대일이 아닌 이유: 선택 상태는 Prop이 아니라 `aria-current` 속성이라 Figma Variant와 일대일이 아님.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--nav-w` | `auto` |
| `--nav-dir` | `row` |
| `--nav-justify` | `normal` |
| `--nav-pos` | `static` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
