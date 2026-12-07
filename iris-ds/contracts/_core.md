# _core 공통 규칙

소스: `iris-ds/components/_core.js`(v1.0.7 표시, 화면 스냅샷은 v1.0.18f, 12/4 반영). 모든 부품 계약이 이 파일을 가리킵니다.

## 1. 한 줄 설명
모든 부품이 같이 쓰는 뼈대입니다. 부품을 등록하는 `IRIS.define`, 불러오는 순서를 맞추는 `IRIS_QUEUE`, 속성을 정리하는 `u.props`, 요소를 만드는 `u.h`가 여기 있습니다. 화면(index.html)은 이 파일을 건드리지 않고 부품만 가져다 씁니다.

## 2. 가져오는 곳
- `<script src="iris-ds/components/_core.js">` 를 먼저(또는 부품 뒤에 와도 됨) 불러옵니다.
- 부품마다 `<script src="iris-ds/components/{부품}.js">` 를 불러옵니다.
- React가 `window.React`에 있어야 합니다(`u.h`가 `React.createElement`를 씀).
- 불러오는 순서는 상관없음: 부품은 `window.IRIS_QUEUE`에 먼저 줄 서 있다가 `_core.js`가 올라오면 한꺼번에 등록됩니다.

## 3. 속성 표(공통 Prop)
`IRIS.define`으로 만든 모든 부품이 받는 공통 값입니다. 부품별 Prop은 각 계약 파일 3번을 보세요.

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| `as` | string | 태그 이름(`div` · `button` 등) | 부품의 `tag` | 바탕 태그 바꾸기 | 없음 |
| `className` (class-name) | string | class 글 | 없음 | 클래스를 덧붙임(맨 뒤) | 없음 |
| `boxStyle` (box-style) | string \| object | CSS 글(`a:b;c:d`) 또는 객체 | 없음 | `style`로 변환됨. `--변수`는 그대로 | 없음 |
| `children` | slot | 자식 요소 | 없음 | 안 내용 | Slot |
| enum Prop(`variant` · `size` · `tone` 등) | enum | 부품 spec의 `enums`에 있는 값만 | spec의 `defaults` | 값에 맞는 클래스로 바뀜. 모르는 값은 무시 | Variant |
| boolean Prop(`open` · `fixed` 등) | boolean | `true` \| `"true"` | 꺼짐 | spec의 `bools`에 있는 클래스 | Boolean |
| `wrapOnClick` · `wrapRole` · `wrapId` · `wrapTabIndex` · `wrapData*` · `wrapAria*` | 각각 | | 없음 | 입력 부품이 감싼 칸(label · span)에 붙일 속성 | 없음 |
| 그 밖의 속성 | | `aria-*` · `id` · `onClick` 등 | | 그대로 DOM에 전달(`u.rest`) | 없음 |

## 4. 동작 제어
- `IRIS.define(path, spec, render?)`: `spec = { tag, base, enums, bools, defaults }`. `path`가 `'Tabs.Tab'`처럼 점이 있으면 `IRIS.Tabs.Tab`으로 붙고, 이미 있던 하위 부품은 보존됩니다. `render`가 없고 `tag === 'button'`이면 `pressable`을 씁니다. 부품에는 `displayName = 'IRIS.' + path`가 붙습니다.
- `window.IRIS_QUEUE`: 배열처럼 `push(함수)`만 합니다. `_core.js`가 올라오기 전에는 배열, 올라온 뒤에는 `push`가 즉시 실행되는 객체로 바뀝니다. 각 부품은 `(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) { IRIS.define(...) })` 모양입니다.
- `u.props(spec, p, extra)`: 받은 Prop에서 부품 자신의 값(`as · className · boxStyle · children` + `enums` · `bools` · `extra`)을 빼고, 클래스(`u.cls`)와 `style`(`u.style`)을 만들어 DOM 속성 묶음으로 돌려줍니다.
- `u.h(...)`: `React.createElement` 줄임. 그 밖의 도우미: `u.cx`(클래스 이음) · `u.on`(`true`/`"true"` 판별) · `u.omit` · `u.icon` · `u.compose`(이벤트 이음) · `u.useId`(고유 id) · `u.R`(React).
- 공통 동작 도우미: `pressable`(버튼: `type="button"` 자동, `disabled` = `aria-disabled`, `loading` = 누름 막기 + `aria-busy`) · `dialog`(Modal · BottomSheet: `role="dialog"` · `aria-modal` · Esc → `onClose` · 포커스 가둠/되돌리기) · `layer`(Popover · Menu: Esc → `onClose`) · `rove`(방향키 · Home · End 이동) · `checkInput`(`onCheckedChange` · `checked` 정리).
- 화면에서 쓰는 법: `<x-import component-from-global-scope="IRIS.Notice" variant="warning" class-name="..." box-style="...">…</x-import>`. 이름의 점 앞은 `IRIS`, 뒤는 부품(`IRIS.TopBar.Bell`처럼 하위 부품도 가능). 여러 Prop을 한 번에 넘길 때는 `dc-props="{{ ... }}"`.
- 각 부품 파일 머리 주석에 원본(Montage) 출처 · 라이선스(`LICENSE-montage.txt`)가 있음. 가져온 것: 포커스 가둠 · Esc 닫기 · 방향키 이동 · 제어/비제어 값.

### 공통 시각 규칙(v1.0.17 ~ 18, 12/4 반영)
- **선은 줄이 직접 그림**: 표 · 목록의 줄 사이 선은 각 줄(`th`/`td`/`.iris-row`/목록 줄)이 자기 `box-shadow`로 그림. 부모의 inset 그림자로 그리지 않음(줄 올림 배경이 부모 선을 덮어 사라짐). 줄 사이에만 그리고 마지막 줄 아래는 없음. 맨 위 선이 필요하면 첫 줄이 위 선을 직접 그림(`iris-sd__list`). 머리와 모든 줄은 같은 칸 틀을 씀(줄마다 `max-content` 폭 금지).
- **창(Modal)의 가로 기준선은 하나**: `--modal-pad-x`(24). 제목 · 본문 · 버튼 줄 · 닫기 ✕ 아이콘 끝이 모두 24(머리 오른쪽 = 24 − 6, 닫기 32 안 아이콘 20의 안쪽 여백 6). 창별 본문 좌우 padding 덮어쓰기 금지. 세로: 본문 아래 → 버튼 줄 24, 버튼 줄 위 · 아래 16(640 large만 24).
- **투명 바탕 부품의 올림 · 누름 표**(소스 CSS에서 확인한 값):

| 부품 | 올림(hover) | 누름(pressed) |
|---|---|---|
| IconButton(투명) · TopBar.Bell | `--color-fill-assistive`(.12) | `--color-line-default`(.16) |
| IconButton `primary` · `assistive`(채움) | 바탕 유지 + 검정 .06 | 바탕 유지 + 검정 .12 |
| TextButton 기본(파랑) | `--color-selected-bg` | `--color-selected-bg-strong` |
| TextButton `color="assistive"`(회색) | `--color-fill-neutral`(.08) | `--color-fill-assistive`(.12) |
| 줄(ListRow · Table `tr` · 목록 줄) | `--color-bg-row-hover` | 전용 누름 색 없음. 선택 줄은 `--color-bg-row-selected` |

## 5. 쓰는 토큰
`_core.js`는 토큰을 직접 쓰지 않습니다(모양은 `iris-components.css`의 클래스가 담당). 부품이 쓰는 토큰은 각 계약 5번에 있습니다. 토큰 파일: `iris-tokens.css`(현재 이름), 새 Semantic 이름 대응은 `docs/token-decisions.md`.

### 글자 역할 토큰 `--text-role-*`(v1.0.16 ~ 17, `iris-tokens.css`)
값은 기존 `--text-*` 단계를 가리키는 이름표입니다(새 크기를 만들지 않음). 부품 CSS가 "무슨 글자인가"로 고르게 하려는 것.

| 역할 토큰 | 가리키는 값 | 쓰임 | 지금 CSS에서 |
|---|---|---|---|
| `--text-role-page-title` | title-1 24/700/32 | 페이지 제목 · 큰 숫자 | 사용 중 |
| `--text-role-panel-title` | title-2 20/700/28 | 창 · 패널 제목 | 사용 중 |
| `--text-role-card-title` | title-3 18/700/26 | 카드 제목 | 사용 중 |
| `--text-role-section` | heading 16/700/24 | 칸 제목 | 정의만(미사용) |
| `--text-role-row-title` | body-strong 16/600/24 | 줄 · 표 제목, 단계 글 | 사용 중 |
| `--text-role-table-head` | label-strong 14/600/20 | 표 머리 | 사용 중 |
| `--text-role-body` | body 16/400/24 | 본문 · 값 | 사용 중 |
| `--text-role-label` | label 14/400/20 | 이름표 · 보조 글 | 사용 중 |
| `--text-role-badge` | caption 12/600/16 | 배지 | 사용 중 |
| `--text-role-btn-l` / `-btn-m` | body-strong 16/600/24 / label-strong 14/600/20 | 버튼 L / M · S | 정의만(미사용) |
| `--text-role-tab` | body-strong 16/600/24 | 탭(고름은 색 · 밑줄만) | 사용 중(알림 탭) |
| `--text-role-chip` | label-medium 14/500/20 | 칩 | 쓰였으나 뒤쪽 규칙이 덮음(Chip 계약, 확인 필요) |
| `--text-role-empty-title` / `-empty-desc` | body-strong 16/600/24 / label 14/400/20 | 빈 상태 제목 / 설명 | 정의만(미사용) |
| `--text-role-toast` | label 14/400/20 | 토스트 | 정의만(미사용) |

각 계약 5번에는 그 부품이 지금 실제로 쓰는 `--text-role-*`만 적습니다. 확인 필요: 정의만 된 토큰의 적용 시점.

## 6. 바른 예 · 반례
바른 예(index.html 124줄)
```html
<x-import component-from-global-scope="IRIS.TopBar.Bell" count="{{ bellCount }}" aria-label="{{ bellAria }}" onClick="{{ ntfToggle }}"><svg><use href="#i-bell"></use></svg></x-import>
```
반례
- 인라인 색 · 값: `style="color:#3366FF"` → 토큰 `var(--color-...)`만 씁니다(`box-style`에도 토큰만).
- 임의 여백: `box-style="margin:13px"` → `var(--space-*)` 단계만.
- 같은 부품 새로 만들기: `<div class="my-notice">` 로 안내 상자를 직접 그림 → `IRIS.Notice`.
- `!important` 덮어쓰기. 현재 `iris-components.css`에 `!important`는 없습니다(주석에 "!important 없음"). 덮어써야 한다면 부품 또는 토큰을 고칩니다.
- 브라우저 기본 `select` · `input`을 그대로 쓰기 → `Select` · `TextField` 등 부품.

## 7. 제대로 썼는지 확인하는 법
- [ ] 화면은 `IRIS.*` 부품과 토큰 변수만 쓰나(인라인 색 · 크기 값 0).
- [ ] CSS에 `!important`가 늘어나지 않았나(0 유지).
- [ ] 라이트 모드만 만들었나(다크는 범위 밖, Dark 모드는 자리만).
- [ ] 돈과 관련한 기능(계산 · 결제 · 금액 변경)을 부품에 넣지 않았나. 금액은 이미 만든 글을 보여주기만.
- [ ] 새 부품은 `IRIS_QUEUE.push` + `IRIS.define`으로 등록하고 계약 파일(9칸 틀)을 만들었나.
- [ ] 화면 규칙: 두 칸 레이아웃은 윗선이 같게(1600폭에서 y 176). 콘텐츠 폭은 캘린더 열림 264~1164 · 닫힘 264~1492. 일반 계정 화면도 관리자와 같은 폭.

## 8. 접근성
공통 도우미가 넣어 주는 것: 버튼 `type="button"` · `aria-disabled` · `aria-busy`, 창 `role="dialog"` + `aria-modal` + Esc 닫기 + 포커스 가둠/되돌리기, 방향키 이동(`rove`), 구분선 `role="separator"`. 부품마다 다른 키보드 · 읽기 이름은 각 계약 8번에 있습니다. 포커스 링 공통 규칙: 확인 필요(이 파일 범위 밖, CSS 쪽).

## 9. Figma 속성 ↔ 코드 Prop 대응표
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| 변형 이름(예: Variant) | Variant | enum Prop(`variant` · `size` · `tone` · `color`) | spec `enums` |
| 켜짐/꺼짐 | Boolean | boolean Prop(`open` · `fixed` · `disabled` …) | spec `bools` 또는 HTML 속성 |
| 글 | Text | 부품 고유 문자열 Prop 또는 자식 글 | 부품마다 다름 |
| 아이콘 | Instance swap | 자식 `svg` / `Icon` | 코드는 자식 요소 |
| 안 내용 | Slot | `children` | |

일대일이 아닌 이유: 코드에서는 `aria-current` · `aria-pressed` · `disabled` 같은 HTML 속성이 상태 역할을 하기도 해서, Figma Variant와 정확히 맞지 않는 부품이 있음(각 계약 9번에 적음).


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--card-pad` | `var(--space-24` |
| `--card-mt` | `0` |
| `--card-mb` | `0` |

## 변경 기록
- 2026-12-04 v1.0.17j · v1.0.17x · v1.0.17z · v1.0.16v~17a: 4번에 공통 시각 규칙 추가(줄이 선을 직접 그림 · 창 가로 기준선 `--modal-pad-x` 24 · 투명 부품 올림/누름 표), 5번에 글자 역할 토큰 `--text-role-*` 표 추가. `_core.js` 자체 변화 없음.
- 2026-12-04 v1.0.18h: 정의만 있던 역할 글자 토큰(--text-role-section · -btn-l · -btn-m · -empty-title · -empty-desc · -toast)을 칸 제목 · Button · EmptyState · Toast CSS가 쓰게 함(값 같음). 앞의 '안 씀' 표시 해결.
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
