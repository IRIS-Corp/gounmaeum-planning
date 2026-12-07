# TextArea

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/TextArea.js`](../../iris-ds/components/TextArea.js) · 계약 [`iris-ds/contracts/TextArea.md`](../../iris-ds/contracts/TextArea.md) · 쓰인 화면 3장 · 디자인 시스템 v1.0.20j

여러 줄 글 입력칸(최소 높이 112 · 둥글기 12).

## 언제 쓰나
- 쓸 때: 메모 · 요청 내용 · 추가 메시지처럼 여러 줄.
- 쓰지 않을 때: 한 줄 → TextField. 검색 → SearchField.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<textarea>` · 기본 클래스 `iris-textarea` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 가져온 것: 값 · onChange · invalid(aria-invalid) · disabled
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-textarea) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| invalid | boolean | `true` \| `false` | false | `aria-invalid="true"` → 빨간 안쪽 테두리. | Boolean(Error) |
| value · defaultValue · onChange · rows · placeholder · disabled · readOnly · … | textarea 기본 속성 | — | — | 나머지는 `<textarea>`에 그대로 전달됨. 예: `rows="{{ 2 }}"`. | Text · Variant(State) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/TextArea.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.TextArea">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`props`).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<textarea placeholder="이유를 적어 주세요" class="iris-textarea"></textarea>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 662행 -->
<x-import component-from-global-scope="IRIS.TextArea" aria-label="메모" placeholder="{{ memoPh }}" value="{{ regMemo }}" onChange="{{ setMemo }}"></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.TextArea`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<textarea style="height:200px">` → `rows` 또는 최소 높이 규칙을 따름.
- 글자 수 세기 · 자동 높이를 직접 → 부품에 없으므로 필요하면 요청(확인 필요).

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `value` + `onChange`.
- 꺼짐 `disabled`(회색), 오류 `invalid`(빨간 안쪽 테두리). 읽기 전용 전용 모양은 확인 필요.
- 세로 늘리기: `resize: vertical`, 최소 높이 112.

### 7. 제대로 썼는지 확인하는 법

- [ ] `value` + `onChange` 쌍
- [ ] `aria-label` 또는 `<label>`
- [ ] 오류면 `invalid` + 문구
- [ ] `<textarea>` 직접 사용 아님

### 8. 접근성

- 키보드: 기본 textarea(Enter = 줄바꿈).
- 포커스 표시: 테두리 `--border-focus`.
- 화면 읽기 이름: `aria-label` 또는 `<label>`.
- 긴 글: 줄바꿈, 넘치면 안에서 스크롤.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| invalid | State=Error | Variant |  |
| disabled | State=Disabled | Variant |  |
| value / placeholder | Value · Placeholder | Text |  |
| rows | Rows | Variant(Rows 2/기본) | 코드는 숫자 값 아무거나 가능 → 일대일 아님 |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--border-focus` | `inset 0 0 0 1px #005EEB, 0 0 0 4px rgba(0, 94, 235, .12)` |
| `--color-bg-disabled` | `#F4F4F5` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` |
| `--color-text-primary` | `#171719` |
| `--field-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--field-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--motion-base` | `150ms ease` |
| `--radius-xl` | `12px` |
| `--size-control-l` | `48px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--textarea-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--textarea-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |

## 쓰인 화면

[서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-select, .iris-textarea { width: 100%; height: var(--field-h, var(--size-control-l)); padding: var(--field-pad, 0 var(--space-16)); border: 0; border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: var(--border-control); font: var(--text-body); color: var(--color-text-primary); transition: box-shadow var(--motion-base); appearance: none }
.iris-input::placeholder, .iris-textarea::placeholder { color: var(--color-text-placeholder) }
.iris-input:focus, .iris-select:focus, .iris-textarea:focus { outline: none; box-shadow: var(--border-focus) }
.iris-input[aria-invalid="true"], .iris-textarea[aria-invalid="true"] { box-shadow: inset 0 0 0 1px var(--color-text-danger) }
.iris-input:disabled, .iris-select:disabled, .iris-textarea:disabled { background: var(--color-bg-disabled); color: var(--color-text-disabled) }
.iris-textarea { --field-h: var(--textarea-h, auto); --field-pad: var(--space-12) var(--space-16); min-height: var(--textarea-min, 112px); resize: vertical }
```
