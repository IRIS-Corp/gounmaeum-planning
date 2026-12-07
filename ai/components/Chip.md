# Chip

> 분류 **2 고르기** · 소스 [`iris-ds/components/Chip.js`](../../iris-ds/components/Chip.js) · 계약 [`iris-ds/contracts/Chip.md`](../../iris-ds/contracts/Chip.md) · 쓰인 화면 24장 · 디자인 시스템 v1.0.20j

누르면 값이 고르거나 풀리는 작은 알약 버튼(필터 · 적용된 조건 · 건수 필터).

## 언제 쓰나
- 쓸 때: 필터 켜고 끄기(`aria-pressed`), 적용된 조건 표시 + ✕로 빼기(`variant="applied"`), 상태별 건수 필터(`variant="count"`).
- 쓰지 않을 때: 하나만 고르는 설정 → Radio · RadioCard · SegmentedControl. 눌리지 않는 상태 표시 → Badge.
- 여러 개는 `Chip.Group`(줄바꿈 · 간격 8)으로 묶음.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<button>` · 기본 클래스 `iris-chip` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `variant` | `applied` → `iris-chip--applied` · `count` → `iris-chip--count` |
| `size` | `large` → `iris-chip--l` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Chip.Group` (`<div>`) 기본 `iris-chips`

소스 머리 설명(변경 기록 포함):

> 가져온 것: active → aria-pressed · disabled · type="button" · 적용 칩(variant="applied")
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-chip, --applied, .iris-chips) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| variant | enum | `applied` \| `count` | 없음(기본 칩) | `applied` = 파란 연한 바탕(적용됨). `count` = 윤곽 + 안에 건수. | Variant |
| size | enum | `large` | 없음(32) | `large` = 높이 40. 글자: 12/4 설계는 14/500(고름 600, `--text-role-chip`, v1.0.17a)이나, 현재 소스는 뒤쪽 규칙(`.iris-chip.iris-chip--l`, 약 2116행)이 `--text-nav`(16/500, 고름도 500)로 덮어씀 → 확인 필요. | Variant |
| active | boolean | `true` \| `false` | 없음 | `aria-pressed`로 바뀜(`"true"`/`"false"`). 직접 `aria-pressed`를 주면 그것이 우선. | Boolean(Selected) |
| disabled · loading · type · onClick | Button과 같음 | — | — | `pressable` 공통 동작. | Boolean / 코드 전용 |
| children | node | 글자 · `<svg>` · 건수 `<span class="iris-chip__count…">` | 없음 | 건수 색 클래스: `--danger` · `--warning` · `--plain` · `--accent`(화면에서 붙임). | Text + Slot |
| Chip.Group | 하위 부품 | — | — | `div.iris-chips`. `role="group"` + `aria-label`은 화면에서 넣음. | Slot(칩 목록) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Chip.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Chip">` · `IRIS.Chip.Group`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`). 같은 파일에 `Chip.Group`.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<button aria-pressed="true" class="iris-chip" type="button">전체</button>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 551행 · 한 줄 고르기 칩(큰 크기) -->
<x-import component-from-global-scope="IRIS.Chip.Group" role="group" aria-label="{{ relLabel }}"><sc-for list="{{ relChips }}" as="c"><x-import component-from-global-scope="IRIS.Chip" size="large" id="{{ c.id }}" aria-pressed="{{ c.on }}" onClick="{{ c.pick }}">{{ c.label }}</x-import></sc-for></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Chip`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- 선택 상태를 `class="on"`으로 직접 → `aria-pressed` / `active`.
- 하나만 골라야 하는데 Chip 여러 개 → Radio 계열.

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `active`(또는 `aria-pressed`) + `onClick`. Chip은 스스로 켜짐을 바꾸지 않음.
- 꺼짐 `disabled`, 로딩 `loading`은 Button과 같음.
- 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 켜짐 상태가 `aria-pressed`(또는 `active`)로 표현되는지
- [ ] 여러 개는 `Chip.Group` + `aria-label`
- [ ] 적용 칩은 ✕ 아이콘이 있고 `aria-label`에 "○○ 조건 빼기" 같은 설명이 있는지
- [ ] 한 줄 알약 크기(32 / 40)를 지켰는지

### 8. 접근성

- 키보드: Tab 이동, Enter · Space로 누름. 방향키 이동은 없음(각 칩이 Tab 정지점).
- 포커스 표시: `:focus-visible` 바깥선.
- 화면 읽기 이름: 글자 + `aria-pressed`(눌림 상태). 적용 칩은 `aria-label` 권장.
- 긴 글: 한 줄. 잘리면 Tooltip.Host.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| variant | Type | Variant | Default/Applied/Count |
| size | Size | Variant | Default(32)/Large(40) |
| active | Selected | Boolean | 코드는 `aria-pressed` |
| disabled · loading | State=Disabled · Loading | Variant / Boolean |  |
| children(글자) | Label | Text |  |
| children(건수 · ✕) | Count · Remove icon | Text / Instance swap | 건수 색은 클래스라 피그마에서는 Variant로 표현(일대일 아님) |
| Chip.Group | Chip group | Slot | 별도 하위 부품 |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--chip-bg` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--chip-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--chip-count-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--chip-count-fw` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--chip-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--chip-fw` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--chip-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--chips-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-selected-bg` | `rgba(0, 94, 235, .08)` |
| `--color-selected-bg-strong` | `rgba(0, 94, 235, .10)` |
| `--color-selected-line` | `#005EEB` |
| `--color-text-accent` | `#005EEB` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--color-text-warning` | `#A85000` |
| `--font-weight-bold` | `700` |
| `--font-weight-medium` | `500` |
| `--font-weight-semibold` | `600` |
| `--letter-spacing-chip` | `0.0096em` |
| `--letter-spacing-text-btn` | `0.0145em` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--size-control-m` | `40px` |
| `--size-control-s` | `32px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label-medium` | `500 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-chip` | `500 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-chips { display: flex; flex-wrap: wrap; --chips-gap: var(--space-8); align-items: center }
.iris-chips { gap: var(--chips-gap) }
.iris-chip { display: inline-flex; align-items: center; gap: var(--space-4); height: var(--size-control-s); padding: 0 var(--space-12); border: 0; border-radius: var(--radius-md); --chip-bg: var(--color-bg-surface); --chip-line: var(--border-control); --chip-font: var(--text-label-strong); --chip-fw: 600; --chip-color: var(--color-text-primary); cursor: pointer; white-space: nowrap }
.iris-chip { background: var(--chip-bg); box-shadow: var(--chip-line); color: var(--chip-color); font: var(--chip-font); font-weight: var(--chip-fw) }
.iris-chip[aria-pressed="true"] { --chip-bg: var(--color-selected-bg); --chip-line: inset 0 0 0 1px var(--color-selected-line); --chip-color: var(--color-text-accent) }
.iris-chip--applied { background: var(--color-selected-bg); box-shadow: inset 0 0 0 1px var(--color-selected-line); color: var(--color-text-accent) }
.iris-chip:hover:not([aria-pressed="true"]) { --chip-bg: var(--color-bg-row-hover) }
.iris-chip svg { width: 16px; height: 16px }
.iris-chips.iris-chips--status { margin-top: var(--space-16) }
.iris-chip.iris-chip--count { gap: var(--space-4); --chip-bg: var(--color-bg-surface); --chip-line: inset 0 0 0 1px var(--color-line-default); --chip-fw: var(--font-weight-medium); --chip-color: var(--color-text-secondary) }
.iris-chip.iris-chip--count[aria-pressed="true"] { --chip-bg: var(--color-selected-bg-strong); --chip-line: none; --chip-fw: var(--font-weight-semibold); --chip-color: var(--color-action-primary) }
.iris-chip__count { --chip-count-fw: var(--font-weight-bold) }
.iris-chip__count { font-weight: var(--chip-count-fw); color: var(--chip-count-color) }
.iris-chip__count--danger { color: var(--color-text-danger) }
.iris-chip__count--warning { color: var(--color-text-warning) }
.iris-chip__count--plain { color: var(--color-text-secondary) }
.iris-chip__count--accent { color: var(--color-action-primary) }
.iris-chip.iris-chip--l { height: var(--size-control-m); padding: 0 calc(var(--space-12) + var(--space-2) + 1px); --chip-font: var(--text-role-chip); --chip-fw: 500 }
.iris-order .iris-chip:not(.iris-chip--l) { --chip-fw: var(--font-weight-medium) }
.iris-order .iris-chips + .iris-field__help, .iris-order :where(.sc-host-x) + .iris-field__help { --help-mt: 0 }
.iris-period .iris-chip:not([aria-pressed="true"]) { --chip-bg: var(--color-fill-assistive); --chip-line: none; --chip-color: var(--color-text-secondary) }
.iris-popover--filter .iris-chips { --chips-gap: var(--space-6) }
.iris-popover--filter .iris-chip { --chip-font: var(--text-label-medium); --chip-fw: 500 }
.iris .iris-num, .iris-count, .iris-chip__count, .iris-table-footer, .iris-timeline__time, .iris-cf__logat, .iris-cf__amt, .iris-calpanel__head .iris-t-heading, .iris-table .iris-t-label, .iris-table .iris-t-label-emphasis, .iris-table .iris-t-label-strong, .iris-row__title .iris-t-label-strong { font-variant-numeric: tabular-nums }
.iris-popover--filter .iris-chip { --iris-ls: var(--letter-spacing-text-btn) }
.iris-period .iris-chip { --chip-font: var(--text-label-strong); --chip-fw: 600; --iris-ls: normal }
.iris-order .iris-chip { --iris-ls: var(--letter-spacing-chip) }
.iris-org__sec > .iris-chips { flex-wrap: wrap }
.iris-chip.iris-rcp__bad { --chip-color: var(--color-text-warning); --chip-fw: var(--font-weight-semibold) }
.iris-rcp__bad .iris-chip__count { --chip-count-color: var(--color-text-warning); --chip-count-fw: var(--font-weight-semibold) }
.iris-order--m .iris-chips, .iris-order--m [role="radiogroup"] { flex-wrap: wrap }
.iris-chip.iris-chip--l { border-radius: var(--radius-lg); --chip-bg: var(--color-bg-surface); --chip-line: var(--border-control); --chip-color: var(--color-text-primary) }
.iris-chip.iris-chip--l .iris-chip__count { --chip-count-color: inherit; --chip-count-fw: inherit }
.iris-chip.iris-chip--l[aria-pressed="true"] { --chip-bg: var(--color-selected-bg); --chip-line: inset 0 0 0 1px var(--color-selected-line); --chip-color: var(--color-action-primary); --chip-fw: var(--font-weight-semibold) }
```
