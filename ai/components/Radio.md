# Radio

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/Radio.js`](../../iris-ds/components/Radio.js) · 계약 [`iris-ds/contracts/Radio.md`](../../iris-ds/contracts/Radio.md) · 쓰인 화면 11장 · 디자인 시스템 v1.0.20j

같은 `name`끼리 묶여 하나만 고르는 동그란 선택칸(글자까지 누르는 영역).

## 언제 쓰나
- 쓸 때: 짧은 보기 중 하나(예: 적용 시점). 보기가 몇 개 안 되고 한눈에 보여야 할 때.
- 쓰지 않을 때: 설명이 붙은 큰 카드 → RadioCard. 목록 줄형(가격 · 보조 글) → RadioRow. 보기 많음 → Select. 켜고 끄기 → Switch · Checkbox.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `iris-radio` · 공통 동작 `custom`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Radio.Look` (`<div>`) `look`: `iris-radio__rgroup-label` · `iris-radio__sp-bubble` · `iris-radio__sp-list` · `iris-radio__sp-name` · `iris-radio__sp-pv` · `iris-radio__sp-row`

소스 머리 설명(변경 기록 포함):

> 가져온 것: checked · onCheckedChange · name으로 묶음 · 방향키는 기본 radio · disabled
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-radio) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| checked | boolean \| string |  | 없음 | 선택됨(controlled). | Boolean(Selected) |
| defaultChecked | boolean |  | 없음 | uncontrolled 초기값. | Boolean |
| name | string |  | 없음 | 같은 이름끼리 한 묶음(방향키 이동은 기본 radio 동작). | 코드 전용 |
| onChange | function |  | 없음 |  | 코드 전용 |
| onCheckedChange | function | `(checked) => …` | 없음 |  | 코드 전용 |
| disabled | boolean |  | false | 회색 칸. | Variant(State) |
| inputClassName | string |  | 없음 | `<input>` 클래스. | 코드 전용 |
| children | node | 라벨 글 | 없음 |  | Text(Label) |
| wrap* | — | — | 없음 | 바깥 요소 속성. | 코드 전용 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Radio.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Radio">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`checkInput`).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<label class="iris-radio"><input name="sr1" type="radio">안 고름</label>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 1770행 -->
<div role="radiogroup" aria-label="적용 시점" class="iris-pol__when"><sc-for list="{{ pol.when }}" as="o"><x-import component-from-global-scope="IRIS.Radio" as="label" name="pol-when" checked="{{ o.on }}" onChange="{{ o.pick }}">{{ o.label }}</x-import></sc-for></div>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Radio`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<input type="radio">` 직접 사용 → Radio.
- `name` 없이 여러 개 → 묶음이 안 됨.
- 한 묶음에 Radio와 Chip을 섞음.

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onChange`. 묶음은 `name`으로.
- 꺼짐 `disabled`. 오류 · 읽기 전용 모양: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 같은 묶음에 같은 `name`
- [ ] 묶음에 `role="radiogroup"` + `aria-label`
- [ ] `as="label"`로 글자까지 눌리는지
- [ ] `checked` + `onChange` 쌍

### 8. 접근성

- 키보드: Tab으로 묶음에 들어가고 방향키로 이동(기본 radio 동작), Space로 선택.
- 포커스 표시: 2px `--color-line-focus` 바깥선.
- 화면 읽기 이름: 라벨 글자 + 묶음 `aria-label`.
- 긴 글: 줄바꿈.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| checked | Selected | Boolean |  |
| disabled | State=Disabled | Variant |  |
| children | Label | Text |  |
| name · as · className · boxStyle · wrap* · onChange | — | — | 코드 전용(name은 피그마에 없음) |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--border-selected` | `inset 0 0 0 1.5px #005EEB` |
| `--check-row-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-disabled` | `#F4F4F5` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-primary` | `#171719` |
| `--motion-base` | `150ms ease` |
| `--motion-fast` | `120ms ease` |
| `--radio-mh` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radio-pos` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radio-right` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radio-top` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--size-check` | `20px` |
| `--size-control-s` | `32px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [로그인 · 회사 고르기](../../prototype/screens/pc-00-login-company.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-radio { display: inline-flex; align-items: center; gap: var(--space-8); cursor: pointer; font: var(--text-body); --radio-mh: var(--check-row-min, var(--size-control-s)) }
.iris-radio { min-height: var(--radio-mh); position: var(--radio-pos, static); top: var(--radio-top, auto); right: var(--radio-right, auto) }
.iris-check input, .iris-radio input { appearance: none; margin: 0; flex: none; width: var(--size-check); height: var(--size-check); cursor: pointer; background: var(--color-bg-surface) center / 12px 12px no-repeat; box-shadow: var(--border-control); display: grid; place-content: center; transition: background-color var(--motion-base), box-shadow var(--motion-base) }
.iris-radio input { border-radius: var(--radius-full) }
.iris-radio input::after { content: ""; width: 8px; height: 8px; border-radius: var(--radius-full); background: var(--color-action-primary); transform: scale(0); transition: transform var(--motion-fast) }
.iris-radio input:checked { box-shadow: var(--border-selected) }
.iris-radio input:checked::after { transform: scale(1) }
.iris-radio input:disabled { background-color: var(--color-bg-disabled); cursor: default }
.iris-check input:focus-visible, .iris-radio input:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-rcard .iris-radio { --radio-mh: 0 }
.iris-rcard--media .iris-radio { --radio-pos: absolute; --radio-top: var(--space-16); --radio-right: var(--space-16); --radio-mh: 0 }
.iris-radio__rgroup-label { font: var(--text-body-strong) }
.iris-radio__sp-list { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-radio.iris-sp__row { display: flex; align-items: flex-start; gap: var(--space-12); width: 100%; --radio-mh: 64px; padding: var(--space-12) 0; text-align: left; cursor: pointer }
.iris-radio.iris-radio__sp-row { border: 0; background: transparent; box-shadow: inset 0 -1px 0 var(--color-line-default); font-family: inherit }
.iris-radio__sp-name { font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-radio__sp-pv { border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
.iris-radio__sp-bubble { border-radius: var(--space-16) var(--space-16) var(--space-16) var(--space-4); background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-line-default); font: var(--text-label); color: var(--color-text-primary) }
```
