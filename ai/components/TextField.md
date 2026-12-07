# TextField

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/TextField.js`](../../iris-ds/components/TextField.js) · 계약 [`iris-ds/contracts/TextField.md`](../../iris-ds/contracts/TextField.md) · 쓰인 화면 12장 · 디자인 시스템 v1.0.20j

한 줄 글 입력칸(높이 48 · 둥글기 12). 앞 아이콘 · 뒤 내용 자리 포함.

## 언제 쓰나
- 쓸 때: 이름 · 메모 · 검색어처럼 한 줄 글 입력. 앞에 아이콘(`leadingIcon`) · 뒤에 ✕ 같은 내용(`children`)을 넣을 수 있음.
- 쓰지 않을 때: 여러 줄 → TextArea. 목록 위 검색 40 → SearchField. 장례식장 찾기 → PlaceSearchField. 고르기 → Select.
- 입력칸은 **48 높이 · 둥글기 12**가 기본. (목록 툴바 SearchField 40 / 둥글기 10은 작은 크기.)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<input>` · 기본 클래스 `iris-input` · 공통 동작 `custom`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `picker` | `iris-input--picker` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `TextField.Required` (`<span>`) 기본 `iris-required`

소스 머리 설명(변경 기록 포함):

> 가져온 것: leadingContent(왼쪽 아이콘) · trailing(뒤 내용 = children) · invalid(aria-invalid) · 제어/비제어 값
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-input, --picker, .iris-input-wrap) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
> v1.0.20d 규칙: 주소를 받는 칸 = read-only + leadingIcon #i-search + 옆 Button [검색](L 48 · primary · .iris-place__btn, 늘 켜짐) → 주소 검색 창(손으로 주소를 치지 않음) · 장소(장례식장 · 예식장) = PlaceSearchField + [검색] — v1.0.20e 버튼 이름 · 모양 하나로

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| picker | boolean | `true` \| `false` | false | 읽기 전용인데 눌러서 여는 칸(날짜 · 선택기) 모양(`iris-input--picker`: 흰 바탕 · 손가락 커서). | Boolean |
| leadingIcon | string | `#i-search` 같은 스프라이트 주소 | 없음 | 있으면 `span.iris-input-wrap`로 감싸고 앞 아이콘 20 · 왼쪽 여백 44. | Instance swap |
| invalid | boolean | `true` \| `false` | false | `aria-invalid="true"` → 빨간 안쪽 테두리. | Boolean(Error) |
| wrapClassName | string | 클래스 이름 | 없음 | 감싸개에 붙는 클래스(감쌀 때만). | 코드 전용 |
| inputClassName | string | 클래스 이름 | 없음 | `<input>` 자체에 붙는 클래스(예: `iris-input--static`). | 코드 전용 |
| inputStyle | string \| object | 인라인 style | 없음 | `leadingIcon`이 있을 때 `<input>`의 style. | 코드 전용 |
| value · defaultValue · onChange · placeholder · type · readOnly · disabled · id · name · … | input 기본 속성 | — | — | 나머지는 모두 `<input>`에 그대로 전달됨. | Text(Value · Placeholder) · Variant(State) |
| children | node | 뒤 내용(예: ✕ IconButton) | 없음 | 있으면 감싸고(`iris-input-wrap--plain`) 오른쪽 여백 44. | Slot(Trailing) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/TextField.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.TextField">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rest` · `cls` · `wrap` · `icon`).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span class="iris-input-wrap"><svg data-icon="i-search"></svg><input placeholder="이름 · 본부로 찾기" class="iris-input"></span>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 539행 · 앞 아이콘 + 값/onChange -->
<x-import component-from-global-scope="IRIS.TextField" leading-icon="#i-search" id="reg-emp" placeholder="이름 · 본부로 찾기" auto-complete="off" value="{{ empInput }}" onChange="{{ setEmpQ }}" onFocus="{{ openEmpPop }}"></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.TextField`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<input type="text" style="height:44px;border:1px solid #ccc">` → TextField(48 · 둥글기 12).
- 입력칸 안 ✕를 `position:absolute` 직접 → `children`에 IconButton.
- 날짜 · 선택기를 TextField로 흉내 → 해당 부품 사용(DatePicker · Select).

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `value` + `onChange`. `defaultValue`만 쓰면 uncontrolled.
- 꺼짐 `disabled`: 회색 바탕 · 회색 글자. 읽기 전용 `readOnly`: 옅은 회색 바탕(`--color-bg-subtle`; `picker`는 흰 바탕).
- 오류 `invalid`: 안쪽 빨간 테두리. 오류 문구는 화면이 아래에 글자로 보여 줌.
- 포커스: 테두리가 `--border-focus`로 바뀜.

### 7. 제대로 썼는지 확인하는 법

- [ ] `<input>` 직접 사용이 아닌 `IRIS.TextField`인지
- [ ] `value` + `onChange`(controlled)를 쌍으로 썼는지
- [ ] 입력 이름이 있는지(`aria-label` 또는 옆 `label`)
- [ ] 오류면 `invalid` + 오류 문구를 글자로
- [ ] 높이 48을 인라인으로 바꾸지 않았는지

### 8. 접근성

- 키보드: Tab 이동, 기본 input 동작.
- 포커스 표시: 테두리 `--border-focus`(바깥선 아님).
- 화면 읽기 이름: `aria-label` 또는 `<label>` 필수(placeholder는 이름이 아님).
- 긴 글: 한 줄, 넘치면 안에서 스크롤. 오류 문구는 줄바꿈.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| picker | Picker | Boolean |  |
| leadingIcon | Leading icon | Instance swap + Boolean |  |
| invalid | State=Error | Variant |  |
| disabled · readOnly | State=Disabled/Read-only | Variant | Default/Focus/Error/Disabled/Read-only |
| value / placeholder | Value · Placeholder | Text |  |
| children | Trailing | Slot |  |
| wrapClassName · inputClassName · inputStyle · as · className · boxStyle | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--border-focus` | `inset 0 0 0 1px #005EEB, 0 0 0 4px rgba(0, 94, 235, .12)` |
| `--color-bg-disabled` | `#F4F4F5` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` |
| `--color-text-primary` | `#171719` |
| `--ctl-flex` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--ctl-min-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--field-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--field-input-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--field-input-msg-lh` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--field-input-msg-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--field-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--input-pl` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--input-pr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--input-ro-bg` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--input-ro-cursor` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--input-ro-shadow` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--input-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--input-wrap-pr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--motion-base` | `150ms ease` |
| `--radius-full` | `9999px` |
| `--radius-xl` | `12px` |
| `--size-control-l` | `48px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-field:where(:has(.iris-input)) { --field-gap: var(--field-input-gap, var(--space-8)) }
.iris-field__label .iris-required, .iris-doc__label .iris-required { width: 4px; height: 4px }
.iris-required { flex: none; border-radius: var(--radius-full); background: var(--color-text-danger) }
:where(.iris-field:has(.iris-input)) > .iris-field__help { --help-mt: var(--field-input-msg-mt, 0); --help-lh: var(--field-input-msg-lh, 20px) }
:where(.iris-field:has(.iris-input)) > .iris-field__error { --error-mt: var(--field-input-msg-mt, 0); --error-lh: var(--field-input-msg-lh, 20px) }
.iris-input { height: var(--field-h, var(--size-control-l)); padding: var(--field-pad, 0 var(--space-16)); border: 0; border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: var(--border-control); font: var(--text-body); color: var(--color-text-primary); transition: box-shadow var(--motion-base); appearance: none }
.iris-input { flex: var(--ctl-flex, 0 1 auto); min-width: var(--ctl-min-w, auto); width: var(--input-w, 100%) }
.iris-input { padding-left: var(--input-pl, var(--space-16)); padding-right: var(--input-pr, var(--space-16)) }
.iris-input[readonly] { box-shadow: var(--input-ro-shadow, var(--border-control)); cursor: var(--input-ro-cursor, auto) }
.iris-input::placeholder, .iris-textarea::placeholder { color: var(--color-text-placeholder) }
.iris-input:focus, .iris-select:focus, .iris-textarea:focus { outline: none; box-shadow: var(--border-focus) }
.iris-input[aria-invalid="true"], .iris-textarea[aria-invalid="true"] { box-shadow: inset 0 0 0 1px var(--color-text-danger) }
.iris-input:disabled, .iris-select:disabled, .iris-textarea:disabled { background: var(--color-bg-disabled); color: var(--color-text-disabled) }
.iris-input[readonly] { background: var(--input-ro-bg, var(--color-bg-subtle)) }
.iris-input-wrap > .iris-input { --input-pl: 44px; --input-pr: var(--input-wrap-pr, var(--space-16)) }
.iris-input-wrap--plain > .iris-input { --input-pl: var(--space-16); --input-pr: 44px }
.iris-input--picker[readonly] { background: var(--color-bg-surface); cursor: pointer }
.iris-sfd__time--date .iris-input { --input-pr: 44px }
.iris-input--static[readonly] { background: var(--color-bg-surface); cursor: default; font-weight: 600 }
```
