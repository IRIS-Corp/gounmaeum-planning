# RadioCard

> 분류 **2 고르기** · 소스 [`iris-ds/components/RadioCard.js`](../../iris-ds/components/RadioCard.js) · 계약 [`iris-ds/contracts/RadioCard.md`](../../iris-ds/contracts/RadioCard.md) · 쓰인 화면 11장 · 디자인 시스템 v1.0.20j

카드 전체를 눌러 하나 고르는 큰 선택 카드(제목 + 설명 · 그림형 가능).

## 언제 쓰나
- 쓸 때: 종류 고르기처럼 설명이 붙은 2~4개 선택(예: 등록 종류, 테마).
- 쓰지 않을 때: 짧은 글만 → Radio. 목록 줄형(가격) → RadioRow. 켜고 끄기 → Switch.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<label>` · 기본 클래스 `iris-rcard` · 공통 동작 `custom`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `twoLine` | `iris-rcard--two-line` |
| `media` | `iris-rcard--media` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `RadioCard.Look` (`<div>`) `look`: `iris-rcard--gpick` · `iris-rcard--auth-co` · `iris-rcard__sfp-card` · `iris-rcard__sfp-grid` · `iris-rcard__sfp-img` · `iris-rcard__sfp-tag` · `iris-rcard__sfp-zoom`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 안에 Radio(checked · onChange · name) · 줄형(twoLine) · 그림형(media) · 누르는 칸 = 카드 전체(label)
> 모양: iris-components.css 클래스(.iris-rcard, --two-line, --media, .iris-radio) + IRIS 토큰만.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| twoLine | boolean | `true` \| `false` | false | 제목 + 설명 두 줄 카드(최소 높이 72, 기본은 56). | Boolean |
| media | boolean | `true` \| `false` | false | 그림형: 세로 배치, 라디오가 오른쪽 위로. | Boolean |
| checked · defaultChecked · onChange · onCheckedChange · name · disabled | Radio와 같음 | — | — | 안의 `<input type="radio">`로 전달. 선택되면 카드 바탕 · 테두리가 파랑 계열로. | Boolean(Selected) |
| inputClassName | string |  | 없음 | `<input>`에 붙는 클래스. | 코드 전용 |
| children | node | 제목 · 설명 · 썸네일 | 없음 | 화면에서 `iris-rcard__title` · `__desc` 클래스를 붙인 `span`으로 넣음. | Slot(Title · Description) + Text |
| wrap* | — | — | 없음 | 바깥 label 속성. | 코드 전용 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/RadioCard.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.RadioCard">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`checkInput`). 안에 `.iris-radio`(Radio 모양)를 그림.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<label class="iris-rcard"><span class="iris-radio"><input name="sr2" type="radio" checked=""></span><span class="iris-rcard__title">부고</span><span class="iris-rcard__desc">장례 · 조의</span></label>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 533행 -->
<x-import component-from-global-scope="IRIS.RadioCard" name="reg-kind" checked="{{ k.on }}" onChange="{{ k.pick }}"><span class="iris-rcard__title">{{ k.title }}</span><span class="iris-rcard__desc">{{ k.desc }}</span></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.RadioCard`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `div` 카드에 `onclick`으로 선택 표시 직접 → RadioCard.
- 카드 안에 Radio를 또 넣기 → 부품이 이미 안에 포함.

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onChange`, 같은 `name`으로 묶음.
- 꺼짐 `disabled`: 글자 회색, 썸네일 흐리게, 커서 기본.
- 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 같은 묶음에 같은 `name`
- [ ] 제목 · 설명 클래스(`iris-rcard__title` · `__desc`)를 썼는지
- [ ] 카드 전체가 눌리는지
- [ ] `checked` + `onChange` 쌍
- [ ] 설명이 있으면 `twoLine`

### 8. 접근성

- 키보드: Radio와 같음(Tab, 방향키, Space).
- 포커스 표시: 안 라디오 칸에 2px 바깥선(카드 바깥선은 확인 필요).
- 화면 읽기: 카드 안 글(제목 + 설명)이 이름. 묶음에 `role="radiogroup"` + `aria-label`.
- 긴 글: 줄바꿈.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| twoLine | Two line | Boolean |  |
| media | Media | Boolean |  |
| checked | Selected | Boolean |  |
| disabled | State=Disabled | Variant |  |
| children(제목) | Title | Text |  |
| children(설명) | Description | Text + Boolean |  |
| children(썸네일) | Media | Slot |  |
| name · as · className · boxStyle · wrap* · onChange | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--border-selected` | `inset 0 0 0 1.5px #005EEB` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-fill-neutral` | `rgba(112, 115, 124, .08)` |
| `--color-fill-selected` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-line-control` | `rgba(112, 115, 124, .28)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-selected-bg` | `rgba(0, 94, 235, .08)` |
| `--color-status-warning-text` | `#A85000` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--iris-ink-900` | `#171719` |
| `--letter-spacing-body` | `-0.012em` |
| `--motion-base` | `150ms ease` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-sm` | `6px` |
| `--radius-xl` | `12px` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-heading` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [로그인 · 회사 고르기](../../prototype/screens/pc-00-login-company.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-rcard { position: relative; display: flex; align-items: center; gap: var(--space-12); min-height: 56px; padding: var(--space-16); border-radius: var(--radius-lg); background: var(--color-bg-surface); box-shadow: var(--border-control); cursor: pointer; transition: background-color var(--motion-base), box-shadow var(--motion-base) }
.iris-rcard--two-line { min-height: 72px }
.iris-rcard .iris-radio { --radio-mh: 0 }
.iris-rcard:not(.iris-rcard--media) { padding-top: 0; padding-bottom: 0 }
.iris-rcard__title { font: var(--text-body-strong) }
.iris-rcard__desc { font: var(--text-label); color: var(--color-text-secondary) }
.iris-rcard:has(input:checked), .iris-rcard[aria-checked="true"] { background: var(--color-selected-bg); box-shadow: var(--border-selected) }
.iris-rcard--media { flex-direction: column; align-items: stretch; gap: var(--space-12) }
.iris-rcard--media .iris-radio { --radio-pos: absolute; --radio-top: var(--space-16); --radio-right: var(--space-16); --radio-mh: 0 }
.iris-rcard__badge { align-self: flex-start }
.iris-rcard:has(input:disabled) { cursor: default }
.iris-rcard:has(input:disabled) .iris-rcard__title, .iris-rcard:has(input:disabled) .iris-rcard__desc { color: var(--color-text-disabled) }
.iris-rcard:has(input:disabled) .iris-thumb { opacity: .4 }
.iris-order .iris-field__label, .iris-order .iris-rcard__title { --iris-ls: var(--letter-spacing-body) }
.iris-rcard.iris-rcard--auth-co { gap: var(--space-16); padding: var(--space-16); border-radius: var(--radius-xl) }
.iris-rcard--ink:has(input:checked) { background: var(--color-bg-surface); box-shadow: inset 0 0 0 1.5px var(--color-text-primary) }
.iris-rcard--gpick { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-rcard__sfp-grid { outline: none }
.iris-rcard__sfp-card { border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-line-control); outline: none }
.iris-rcard__sfp-card:hover { background: var(--color-bg-row-hover, #FAFAFB) }
.iris-rcard__sfp-card[aria-checked="true"] { box-shadow: inset 0 0 0 1.5px var(--color-action-primary); background: var(--color-fill-selected) }
.iris-rcard__sfp-card:focus-visible { box-shadow: inset 0 0 0 1.5px var(--color-action-primary), 0 0 0 2px var(--color-action-primary) }
.iris-rcard__sfp-img { border-radius: var(--radius-md); background-color: var(--color-fill-neutral) }
.iris-rcard__sfp-zoom { border-radius: var(--radius-md); background: var(--color-bg-surface); box-shadow: var(--shadow-floating) }
.iris-rcard__sfp-tag { font: var(--text-label); color: var(--color-text-secondary) }
.iris-rcard__sfp-tag.is-off { color: var(--color-status-warning-text) }
.iris-rcard.iris-rcard--swatch { min-height: 76px; padding-top: 0; padding-bottom: 0; background: var(--color-fill-assistive); box-shadow: none }
.iris-rcard--swatch .iris-rcard__title { font: var(--text-heading); color: var(--color-text-secondary) }
.iris-rcard--swatch:has(input:checked) { background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-text-primary) }
.iris-rcard--swatch:has(input:checked) .iris-rcard__title { color: var(--color-text-primary) }
.iris-rcard__text { display: flex; flex-direction: column; min-width: 0 }
.iris-rcard__swatch { flex: none; width: 24px; height: 24px; border-radius: var(--radius-sm); background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-rcard__swatch--dark { background: var(--iris-ink-900); box-shadow: none }
```
