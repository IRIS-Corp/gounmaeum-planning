# RadioRow

> 분류 **2 고르기** · 소스 [`iris-ds/components/RadioRow.js`](../../iris-ds/components/RadioRow.js) · 계약 [`iris-ds/contracts/RadioRow.md`](../../iris-ds/contracts/RadioRow.md) · 쓰인 화면 1장 · 디자인 시스템 v1.0.20j

목록 줄 하나가 곧 선택지(점 + 이름 + 배지 + 오른쪽 값). 창 안 "하나 고르기" 목록용.

## 언제 쓰나
- 쓸 때: 화환 상품 · 결제 수단 · 주소 결과처럼 줄로 이어진 선택지. 오른쪽에 가격 · 보조 글(`side`), 아래 줄 설명(`sub`).
- 쓰지 않을 때: 카드형 → RadioCard. 짧은 글 → Radio. 목록 줄이 아니라 이동만 하는 줄 → ListRow.
- 반드시 `RadioRow.List`(`role="radiogroup"`) 안에 넣음.

- **부고장 테마 줄(v1.0.18c)은 `IRIS.RadioRow`가 아니라 화면 전용 조합**입니다: `index.html` 1343줄의 `<div class="iris-sd__row iris-sd__trow" role="radio" aria-checked>`(+ 안의 `IRIS.Radio`). `RadioRow.js`에는 썸네일 · 보조 버튼 Prop이 없음 → 아래 규칙은 이 화면 조합의 모양이며 확인 필요: RadioRow 부품으로 올릴지.
  - 라디오 = 왼쪽, 줄 가운데 높이 · 썸네일 72×96(`iris-sd__tthumb`, `aria-hidden`) · 이름 16/600(`--text-role-row-title`) + 설명 14 회색 · 설명 아래 4 간격에 TextButton `크게 보기 ›`(클릭 시 `stopPropagation`이라 선택은 안 바뀜).
  - 고른 줄 = `--color-selected-bg` 바탕 + 썸네일 테두리 파랑 1.5. 오른쪽 ✓는 없음(`iris-sd__tcheck` 클래스는 CSS에 남았으나 쓰이지 않음).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<button>` · 기본 클래스 `iris-rrow` · 공통 동작 `custom`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `off` | `is-off` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `RadioRow.List` (`<div>`) 기본 `iris-rlist`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 창 안 '하나 고르기' 목록 줄(v3.9 화환 바꾸기 · 결제 수단 바꾸기). role="radio" · aria-checked · 꺼짐 aria-disabled(누르면 무시) · 묶음은 role="radiogroup" + 위아래 방향키.
> 썸네일 변형(v1.0.18h DSFIX1 · thumb): 라디오 → 썸네일(children, aria-hidden) → 이름(label) · 설명(sub) → 설명 아래 보조 동작(actionLabel + onAction, 누르면 고름은 안 바뀜).
>   보조 동작 버튼을 안에 두므로 줄은 div(role="radio") · Enter/Space = 고름. 쓰는 곳: 발송 설정 부고장 테마.
> 모양: iris-components.css 클래스(.iris-rrow, .iris-rrow__dot, __name, __side, .is-off, .iris-rlist, .iris-rrow--thumb, __thumb, __act) + IRIS 토큰만.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| checked | boolean | `true` \| `false` | false | 선택됨. `aria-checked` + 점 채움. 선택된 줄만 `tabIndex=0`(나머지 -1). | Boolean(Selected) |
| off | boolean | `true` \| `false` | false | 선택 불가(투명도 .4 + `aria-disabled="true"`, 누르면 무시). `disabled`가 아니라 `off`를 씀. | Boolean(Off) |
| side | node | 가격 · 보조 글 | 없음 | 오른쪽 값(숫자 모양 고정 폭). | Text |
| badge | node | `IRIS.Badge` 등 | 없음 | 이름 옆(또는 `sub` 있으면 이름 줄 안) 배지 자리. | Slot(Badge) |
| sub | node \| string | 아래 줄 설명 | 없음 | 있으면 두 줄 줄(`iris-rrow--sub`, 최소 높이 64). 한 줄 말줄임. | Text + Boolean |
| onClick | function | 줄 누름 | 없음 | 선택 바꾸기는 부모가 함(`checked`를 바꿈). | 코드 전용 |
| children | node | 이름 | 없음 |  | Text(Name) |
| (List) children | node | `RadioRow`들 | 없음 | `RadioRow.List`: `div.iris-rlist`, `role="radiogroup"`(`aria-label`은 화면에서 넣음), ↑↓ · Home · End로 이동하면서 선택(`activate`). | Slot(Rows) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.


#### 썸네일 변형 (v1.0.18h)
| Prop | 타입 | 값 | 기본값 | 설명 | Figma 속성(제안) |
|---|---|---|---|---|---|
| thumb | boolean | true · false | false | 썸네일 모양(라디오 → 썸네일 → 이름 · 설명 → 보조 동작). 줄은 div(role=radio), Enter · Space로 고름 | Variant `Type=Thumb` |
| children | node | 썸네일 내용 | 없음 | thumb일 때 썸네일 자리(aria-hidden) | Slot `Thumbnail` |
| actionLabel · actionAria · onAction | string · string · function | 예 '크게 보기 ›' | 없음 | 설명 아래 4 보조 동작(TextButton). 눌러도 고름은 안 바뀜 | Text `Action` + Boolean `Has action` |
바른 예: 설정 › 발송 설정 › 부고장 테마(라이트 · 한지 / 다크 · 먹). 고른 줄 = --color-selected-bg + 썸네일 테두리 1.5 파랑, 오른쪽 ✓ 없음.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/RadioRow.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.RadioRow">` · `IRIS.RadioRow.List`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rove` · `compose`). 같은 파일에 `RadioRow.List`.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<button class="iris-rrow" role="radio" aria-checked="true" tabindex="0" type="button"><span class="iris-rrow__dot is-on" aria-hidden="true"></span><span class="iris-rrow__name">근조 바구니</span><span class="iris-rrow__side">₩110,000</span></button>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 1532행 -->
<x-import component-from-global-scope="IRIS.RadioRow.List" aria-label="화환 상품"><sc-for list="{{ prodCards }}" as="pc"><x-import component-from-global-scope="IRIS.RadioRow" checked="{{ pc.on }}" off="{{ pc.off }}" side="{{ pc.price }}" badge="{{ pc.badge }}" onClick="{{ pc.pick }}">{{ pc.name }}</x-import></sc-for></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.RadioRow`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `List` 없이 RadioRow만 나열 → 방향키 · `radiogroup`이 빠짐.
- 줄마다 `<button>`과 동그라미를 직접 그림 → RadioRow.
- 선택 불가를 `disabled`로 → `off`.

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onClick`. 안에 상태 없음.
- 꺼짐: `off`(`aria-disabled`). 건너뛰고 방향키 이동도 안 함.
- 읽기 전용 · 오류: 없음. 기본 태그는 `button`이지만 `role="radio"`.

### 7. 제대로 썼는지 확인하는 법

- [ ] `RadioRow.List` + `aria-label`
- [ ] 한 번에 한 줄만 `checked`
- [ ] 선택 불가는 `off`
- [ ] 가격은 `side`, 배지는 `badge`, 설명은 `sub`
- [ ] 방향키 ↑↓로 이동되는지

### 8. 접근성

- 키보드: Tab으로 선택된 줄에 들어감, ↑↓ · Home · End로 이동하며 선택(`aria-disabled` 줄은 건너뜀). 선택은 Enter · Space로도(button).
- 포커스 표시: 줄 안쪽 2px `--color-line-focus` 바깥선(오프셋 -2).
- 화면 읽기: `role="radio"` + `aria-checked`, 묶음 `role="radiogroup"`.
- 긴 글: 이름 `min-width:0`로 줄어듦, `sub`는 한 줄 말줄임.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| checked | Selected | Boolean |  |
| off | Off | Boolean |  |
| children | Name | Text |  |
| side | Side value | Text + Boolean |  |
| badge | Badge | Slot(Badge 인스턴스) + Boolean |  |
| sub | Sub text | Text + Boolean |  |
| RadioRow.List | Radio row list | Slot | 별도 하위 부품 |
| onClick · as · className · boxStyle | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

> 부고장 테마 줄을 부품으로 올릴 때의 Figma 제안(코드 Prop은 아직 없음): `Thumbnail`(Slot, 72×96, 읽기 숨김) · `Description`(Text) · `Action`(Slot, TextButton `크게 보기 ›`) · `Selected`(Boolean, 바탕 `--color-selected-bg` + 썸네일 테두리 1.5).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--border-selected` | `inset 0 0 0 1.5px #005EEB` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-focus` | `#005EEB` |
| `--color-selected-bg` | `rgba(0, 94, 235, .08)` |
| `--color-status-warning-text` | `#A85000` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--radius-sm` | `6px` |
| `--rrow-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--rrow-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--rrow-name-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--rrow-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--size-check` | `20px` |
| `--size-rail-item` | `56px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-nav` | `500 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-row-title` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[설정 · 발송 설정](../../prototype/screens/pc-07-send.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-summary__item.is-off .iris-summary__item-title, .iris-summary__item.is-off .iris-summary__item-amt { color: var(--color-text-disabled) }
.iris-rlist { display: flex; flex-direction: column; box-shadow: inset 0 1px 0 var(--color-line-divider) }
.iris-rrow { display: flex; align-items: center; gap: var(--space-12); width: 100%; --rrow-min: var(--size-rail-item); --rrow-pad: var(--space-12) 0; border: 0; background: transparent; --rrow-line: inset 0 -1px 0 var(--color-line-divider); text-align: left; cursor: pointer; font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-rrow { min-height: var(--rrow-min); padding: var(--rrow-pad); box-shadow: var(--rrow-line) }
.iris-rrow.is-off { opacity: .4; cursor: default }
.iris-rrow:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: -2px }
.iris-rrow__dot { width: var(--size-check); height: var(--size-check); flex: none; border-radius: var(--radius-full); background: var(--color-bg-surface); box-shadow: var(--border-control); display: grid; place-items: center }
.iris-rrow__dot.is-on { box-shadow: var(--border-selected) }
.iris-rrow__dot.is-on::after { content: ""; width: 8px; height: 8px; border-radius: var(--radius-full); background: var(--color-action-primary) }
.iris-rrow__name { flex: 1 1 auto; min-width: 0 }
.iris-rrow__name { font: var(--rrow-name-font) }
.iris-rrow__side { flex: none; font-variant-numeric: tabular-nums }
.iris-rrow.iris-rrow--sub { align-items: flex-start; --rrow-min: 64px }
.iris-rrow--sub .iris-rrow__dot { margin-top: var(--space-2) }
.iris-rrow__main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2) }
.iris-rrow__head { display: flex; align-items: center; gap: var(--space-6) }
.iris-rrow__sub { font: var(--text-label); color: var(--color-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris-rlist.iris-rlist--thumb { box-shadow: none }
.iris-rrow.iris-rrow--thumb { align-items: center; gap: var(--space-16); --rrow-min: 0; --rrow-pad: var(--space-16); --rrow-line: inset 0 1px 0 var(--color-line-default); cursor: pointer; text-align: left }
.iris-rrow--thumb:hover { background: var(--color-bg-row-hover) }
.iris-rrow--thumb[aria-checked="true"], .iris-rrow--thumb[aria-checked="true"]:hover { background: var(--color-selected-bg) }
.iris-rrow--thumb:focus { outline: none }
.iris-rrow--thumb:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-rrow__thumb { position: relative; flex: none; width: 72px; height: 96px; border-radius: var(--radius-sm); overflow: hidden; pointer-events: none }
.iris-rrow__thumb::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-rrow--thumb[aria-checked="true"] .iris-rrow__thumb::after { box-shadow: inset 0 0 0 1.5px var(--color-action-primary) }
.iris-rrow__thumb .iris-sd__pvin { transform: scale(.2) }
.iris-rrow--thumb .iris-rrow__name { --rrow-name-font: var(--text-role-row-title); color: var(--color-text-primary) }
.iris-rrow--thumb .iris-rrow__sub { white-space: normal }
.iris-rrow__act { display: flex; margin-top: var(--space-4) }
.iris-rlist.iris-rlist--boxed { margin-top: var(--space-8); border-radius: var(--radius-lg); box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-rlist--boxed .iris-rrow { --rrow-min: 0; --rrow-pad: var(--space-16) var(--space-20) }
.iris-rlist--boxed .iris-rrow__name { --rrow-name-font: var(--text-nav) }
.iris-rlist--boxed > .iris-rrow:last-child, .iris-rlist--boxed > :where(.sc-host-x):last-child > .iris-rrow { --rrow-line: none }
.iris-table__pol-name.is-off { color: var(--color-text-secondary) }
.iris-rcard__sfp-tag.is-off { color: var(--color-status-warning-text) }
.iris-row__sd-pvv.is-off { color: var(--color-text-disabled) }
```
