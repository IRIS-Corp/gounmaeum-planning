# Popover

> 분류 **5 떠 있는 층** · 소스 [`iris-ds/components/Popover.js`](../../iris-ds/components/Popover.js) · 계약 [`iris-ds/contracts/Popover.md`](../../iris-ds/contracts/Popover.md) · 쓰인 화면 2장 · 디자인 시스템 v1.0.20j

버튼 아래에 뜨는 **큰 떠 있는 층**(필터 · 기간 · 알림 · 프로필, 목록 후보). 머리(56) · 본문 · 버튼 줄 구조를 클래스(`iris-popover__head/__title/__body/__foot`)로 쓴다.

## 언제 쓰나
- `Menu`와의 차이: Menu는 동작 목록, Popover는 안에 무엇이든 넣는 층.
- `Modal`과의 차이: Modal은 화면을 덮고(Dim) 포커스를 가둠, Popover는 가두지 않고 바깥을 누르면 닫힘.
- `DatePicker`는 Popover(`iris-popover--date`)를 베이스로 한 별도 부품.
- `Tooltip`과의 차이: Tooltip은 짧은 힌트(눌러도 안 열림).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-popover` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `variant` | `filter` → `iris-popover--filter` · `period` → `iris-popover--period` · `notice` → `iris-popover--notice` · `profile` → `iris-popover--profile` · `place` → `iris-popover--place` |

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `padded` | `iris-popover--pad` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Popover.Look` (`<div>`) `look`: `iris-popover--pf` · `iris-popover__period-foot` · `iris-popover__pf-ava` · `iris-popover__pf-item` · `iris-popover__pf-row` · `iris-popover__pf-sep`

소스 머리 설명(변경 기록 포함):

> 가져온 것: Esc = onClose · 바깥 누르면 닫힘(화면의 data-pop · data-pop-trigger 규칙) · role은 쓰는 곳이 정함(dialog · listbox · menu)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-popover, --filter/--period/--notice/--profile) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `Popover` = `div`(`iris-popover`, `position:absolute`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| padded | boolean | true · false | false | 안쪽 여백 16 (v1.0.18q, 시연 설정 창) | Boolean `Padded` |
| `variant` | enum | `filter`(폭 `--layout-popover-filter`) · `period`(`--layout-popover-period`) · `notice`(`--layout-popover-notice`) · `profile`(`--layout-popover-profile`) | 없음(폭 지정 없음, 안 내용 폭을 따름) | 층의 폭과 종류. 값이 없으면 변형 클래스가 안 붙음 | Variant `종류` |
| `onClose` | 함수 | — | 없음 | Esc를 누르면 호출(`u.layer`) | 대응 없음(이벤트) |
| `role` | string | `dialog` · `listbox` · `menu` | 없음 | 소스가 채우지 않음. 쓰는 곳이 정함(주석: "role은 쓰는 곳이 정함") | 대응 없음 |
| `aria-label` | string | — | 없음 | 화면 읽기 이름 | Text |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Popover.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Popover">`

- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.layer`(Esc)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-popover iris-popover--date"><div class="iris-popover__body"><p class="iris-t-heading">2026년 12월</p><div class="iris-cal-grid"><span class="dow">일</span><span class="dow">월</span><span class="dow">화</span><span class="dow">수</span><span class="dow">목</span><span class="dow">금</span><span class="dow">토</span><button class="iris-day is-other is-sun iris-day--grid" type="button">29</button><button class="iris-day is-other iris-day--grid" type="button">30</button><button class="iris-day iris-day--grid" type="button">1</button><button class="iris-day iris-day--grid" type="button">2</button><button class="iris-day iris-day--grid" type="button">3</button><button class="iris-day iris-day--grid" type="button">4</button><button class="iris-day iris-day--grid" type="button">5</button><button class="iris-day is-sun iris-day--grid" type="button">6</button><button class="iris-day is-today iris-day--grid" type="button">7</button><button class="iris-day iris-day--grid" type="button">8</button><button class="iris-day is-edge iris-day--grid" type="button">9</button><button class="iris-day iris-day--grid" type="button">10</button><button class="iris-day iris-day--grid" type="button">11</button><button class="iris-day iris-day--grid" type="button">12</button></div></div></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.Popover" data-pop="emp" role="listbox" aria-label="대상 임직원 후보" box-style="top:calc(100% + var(--space-8));left:0;right:0">
  <div class="iris-popover__body">
    <x-import component-from-global-scope="IRIS.ListRow.List">…</x-import>
  </div>
</x-import>
```

`index.html` 541행 근처. `role` · `aria-label`을 주고, 위치는 `box-style`에서 `--space-8` 토큰으로.

#### 반례 (시스템을 우회하는 예)

- `<div style="position:absolute;background:#fff;box-shadow:0 4px 12px rgba(…)">`로 층을 새로 그림 → `IRIS.Popover`.
- 폭을 `style="width:373px"`처럼 임의로 → `variant`의 네 폭 중 하나, 아니면 `box-style`을 확인 필요로 문의.
- 층 안 여백을 `padding:13px`처럼 임의 값 → `iris-popover__body`(`--space-16`)를 씀.
- 필터 층 안의 값 고르기를 브라우저 기본 `<select>`로.
- `!important`로 `z-index`를 덮어씀 → `--z-popover`(1000).

### 4. 동작 제어

- 값 보관: 해당 없음. 열림 · 닫힘은 화면의 상태(`data-pop`)로 제어한다.
- 이벤트: `onClose`(Esc).
- 바깥 누르면 닫힘: 소스 주석 기준 "화면의 `data-pop` · `data-pop-trigger` 규칙"이 처리. 부품 자체에는 없음.
- 꺼짐 · 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `variant`가 정의된 네 값 중 하나이거나 `box-style` 폭이 근거 있다.
- [ ] `role`(dialog · listbox · menu 중 하나)과 `aria-label`이 있다.
- [ ] Esc → 닫힘 + 포커스가 여는 버튼으로 돌아간다(`data-pop-trigger` 규칙).
- [ ] 층 안 구조는 `__head`(56) · `__body` · `__foot` 클래스를 쓴다. 머리 아래 선 · 버튼 줄 위 선 각 한 줄.
- [ ] `z-index`는 `--z-popover`를 쓴다(Modal `--z-modal` 1300 아래).

### 8. 접근성

- 키보드: `Esc` = `onClose`. 안 요소는 Tab으로 이동(가두지 않음).
- 포커스 표시: 안 요소의 규칙을 따름(이 부품 자체 없음).
- 포커스 돌아가기: 부품은 하지 않음. 주석상 `data-pop-trigger`(예: `period`)로 층을 연 버튼으로 돌아감(화면 규칙).
- 화면 읽기: `role`은 쓰는 곳이 `dialog`/`listbox`/`menu` 중 정함. 이름은 `aria-label`.
- 긴 글: 소스 규칙 없음. 안 내용에서 처리.

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 종류 | Variant | `variant` = `filter` · `period` · `notice` · `profile` | 폭만 다름 |
| 머리/본문/푸터 | Slot | `iris-popover__head/__body/__foot`(클래스, Prop 아님) | Figma에서는 Slot 3개로 분리 |
| 제목 | Text | `iris-popover__title` 안의 글 | — |
| 위치 | 대응 없음 | `box-style` | Figma에서는 Overlay 위치로 문서에 적음 |
- 2026-12-04 v1.0.18q: 화면 인라인 모양 값을 이 부품 변형으로 옮김(위 표 맨 윗줄).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-hover-layer` | `rgba(112, 115, 124, .05)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--iris-ls` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-popover-filter` | `360px` |
| `--layout-popover-notice` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-popover-period` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-popover-profile` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-popover-title` | `-0.0107em` |
| `--letter-spacing-text-btn` | `0.0145em` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-sm` | `6px` |
| `--radius-xl` | `12px` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--size-control-l` | `48px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-heading` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-medium` | `500 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-3-semibold` | `600 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-popover` | `1000` |

## 쓰인 화면

[경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-popover, .iris-menu { z-index: var(--z-popover); background: var(--color-bg-surface); color: var(--color-text-primary); border-radius: var(--radius-lg); box-shadow: var(--shadow-floating), inset 0 0 0 1px var(--color-line-default) }
.iris-popover { position: absolute }
.iris-popover.iris-popover--pad { padding: var(--space-16) }
.iris-popover--filter { width: var(--layout-popover-filter) }
.iris-popover--period { width: var(--layout-popover-period) }
.iris-popover--notice { width: var(--layout-popover-notice) }
.iris-popover--profile { width: var(--layout-popover-profile) }
.iris-popover__head { display: flex; align-items: center; justify-content: space-between; height: 56px; padding: 0 var(--space-16); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-popover__title { font: var(--text-heading); margin: 0 }
.iris-popover__body { padding: var(--space-16) }
.iris-popover__foot { display: flex; justify-content: flex-end; gap: var(--space-8); padding: var(--space-12) var(--space-16); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-popover--date .iris-popover__body { padding: var(--space-16) }
:where(.iris, .iris *, .iris-modal, .iris-modal *, .iris-popover, .iris-popover *, .iris-sheet, .iris-sheet *, .iris-toast, .iris-toast *) { letter-spacing: var(--iris-ls, normal) }
:where(.iris-modal, .iris-popover, .iris-sheet, .iris-toast) { --iris-ls: var(--letter-spacing-label) }
.iris-popover--period { padding: 1px }
.iris-popover__period-foot { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-popover--filter { padding: 1px }
.iris-popover--filter .iris-popover__head { height: var(--size-control-l); padding: 0 var(--space-16) }
.iris-popover--filter .iris-popover__title { font: var(--text-title-3-semibold) }
.iris-popover--filter .iris-popover__head { --btn-text-pad: 0; --btn-text-gap: var(--space-4); --btn-text-r: var(--radius-sm) }
.iris-popover--filter .iris-popover__body { padding: var(--space-20) }
.iris-popover--filter .iris-chips { --chips-gap: var(--space-6) }
.iris-popover--filter .iris-chip { --chip-font: var(--text-label-medium); --chip-fw: 500 }
.iris-popover--filter .iris-popover__title { --iris-ls: var(--letter-spacing-popover-title) }
.iris-popover--filter .iris-field__label { --iris-ls: var(--letter-spacing-body) }
.iris-popover--filter .iris-chip { --iris-ls: var(--letter-spacing-text-btn) }
.iris-popover .iris-num, .iris-modal .iris-num, .iris-sheet .iris-num { font-variant-numeric: tabular-nums }
.iris-popover--place { top: calc(100% + var(--space-4)); left: 0; right: 0; max-height: 320px; overflow-y: auto }
.iris-popover--pf { border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: var(--shadow-floating), inset 0 0 0 1px var(--color-line-default) }
.iris-popover__pf-ava { font: var(--text-body-strong) }
.iris-popover__pf-sep { background: var(--color-line-default) }
.iris-popover__pf-row { font: var(--text-label) }
.iris-popover__pf-row dt { color: var(--color-text-secondary) }
.iris-popover__pf-row dd { color: var(--color-text-primary) }
.iris-popover__pf-item { border: 0; border-radius: var(--radius-md); background: transparent; font: inherit; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--color-text-primary) }
.iris-popover__pf-item:hover { background: var(--color-fill-hover-layer, rgba(112,115,124,.05)) }
.iris-popover__pf-item:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: -2px }
.iris-popover__pf-item > svg { color: var(--color-text-secondary) }
```
