# TextField 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/TextField.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

한 줄 글 입력칸(높이 48 · 둥글기 12). 앞 아이콘 · 뒤 내용 자리 포함.

- 쓸 때: 이름 · 메모 · 검색어처럼 한 줄 글 입력. 앞에 아이콘(`leadingIcon`) · 뒤에 ✕ 같은 내용(`children`)을 넣을 수 있음.
- 쓰지 않을 때: 여러 줄 → TextArea. 목록 위 검색 40 → SearchField. 장례식장 찾기 → PlaceSearchField. 고르기 → Select.
- 입력칸은 **48 높이 · 둥글기 12**가 기본. (목록 툴바 SearchField 40 / 둥글기 10은 작은 크기.)

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/TextField.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.TextField">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rest` · `cls` · `wrap` · `icon`).

## 3. 속성 표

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

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `value` + `onChange`. `defaultValue`만 쓰면 uncontrolled.
- 꺼짐 `disabled`: 회색 바탕 · 회색 글자. 읽기 전용 `readOnly`: 옅은 회색 바탕(`--color-bg-subtle`; `picker`는 흰 바탕).
- 오류 `invalid`: 안쪽 빨간 테두리. 오류 문구는 화면이 아래에 글자로 보여 줌.
- 포커스: 테두리가 `--border-focus`로 바뀜.

## 5. 쓰는 토큰

- 색: `--color-bg-disabled` · `--color-bg-subtle` · `--color-bg-surface` · `--color-text-danger` · `--color-text-disabled` · `--color-text-placeholder` · `--color-text-primary` · `--color-text-secondary`
- 글자: `--text-body`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--border-focus` · `--radius-xl`
- 크기 · 여백: `--size-control-l` · `--space-16` · `--space-2` · `--space-4`
- 움직임 · 층: `--motion-base`
- Atomic 직접 참조(Semantic 이름 없음): `--iris-gray-100`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.
> `--iris-*`는 Atomic 값을 바로 쓰는 자리입니다. Semantic 이름으로 바꿀지는 `docs/token-decisions.md`에서 확인 필요.

## 6. 바른 예 · 반례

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

## 7. 제대로 썼는지 확인하는 법

- [ ] `<input>` 직접 사용이 아닌 `IRIS.TextField`인지
- [ ] `value` + `onChange`(controlled)를 쌍으로 썼는지
- [ ] 입력 이름이 있는지(`aria-label` 또는 옆 `label`)
- [ ] 오류면 `invalid` + 오류 문구를 글자로
- [ ] 높이 48을 인라인으로 바꾸지 않았는지

## 8. 접근성

- 키보드: Tab 이동, 기본 input 동작.
- 포커스 표시: 테두리 `--border-focus`(바깥선 아님).
- 화면 읽기 이름: `aria-label` 또는 `<label>` 필수(placeholder는 이름이 아님).
- 긴 글: 한 줄, 넘치면 안에서 스크롤. 오류 문구는 줄바꿈.

## 9. Figma 속성 ↔ 코드 Prop 대응표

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

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--field-mt` | `0` |
| `--field-input-gap` | `var(--space-8` |
| `--field-stack` | `var(--space-24` |
| `--help-lh` | `20px` |
| `--error-lh` | `20px` |
| `--field-input-msg-mt` | `0` |
| `--field-input-msg-lh` | `20px` |
| `--field-h` | `var(--size-control-l` |
| `--field-pad` | `0 var(--space-16` |
| `--ctl-flex` | `0 1 auto` |
| `--ctl-min-w` | `auto` |
| `--input-w` | `100%` |
| `--input-pl` | `var(--space-16` |
| `--input-pr` | `var(--space-16` |
| `--input-ro-shadow` | `var(--border-control` |
| `--input-ro-cursor` | `auto` |
| `--input-ro-bg` | `var(--color-bg-subtle` |
| `--input-wrap-pr` | `var(--space-16` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
