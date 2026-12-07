# Checkbox

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/Checkbox.js`](../../iris-ds/components/Checkbox.js) · 계약 [`iris-ds/contracts/Checkbox.md`](../../iris-ds/contracts/Checkbox.md) · 쓰인 화면 13장 · 디자인 시스템 v1.0.20j

여러 개 중 해당하는 것을 켜고 끄는 체크 칸(글자까지 누르는 영역).

## 언제 쓰나
- 쓸 때: 약관 동의 · 항목 선택처럼 각각 독립적으로 켜고 끄기, 일부만 선택(`indeterminate`).
- 쓰지 않을 때: 하나만 고르기 → Radio · RadioCard · RadioRow. 즉시 켜고 끄는 설정 → Switch. 필터 칩 → Chip.
- 글자까지 한 칸으로 누르도록 `as="label"`로 쓰는 것이 화면 방식.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `iris-check` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `variant` | `cand` → `iris-check--cand` |

소스 머리 설명(변경 기록 포함):

> 가져온 것: checked · onCheckedChange · indeterminate(aria-checked="mixed") · disabled · locked · 누르는 칸 = 글까지(label)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-check, input.is-locked) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
> v1.0.19m OVR: variant="cand" = 담당자 후보 줄(글 16/400 · 줄 아래 선 line-divider · 꺼지면 회색 + 안쪽 소속 글 회색 = 변형 토큰 --org-who-sub)

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| checked | boolean \| string | `true` \| `false` \| `'true'` \| `'false'` \| `''` | 없음 | 체크 상태(controlled). 글자 `'true'`도 참으로 읽음. | Boolean(Checked) |
| defaultChecked | boolean |  | 없음 | uncontrolled 초기값. | Boolean |
| onChange | function | input 변경 이벤트 | 없음 |  | 코드 전용 |
| onCheckedChange | function | `(checked) => …` | 없음 | 체크 값(boolean)만 받는 편한 콜백. | 코드 전용 |
| indeterminate | boolean | `true` \| `false` | false | `aria-checked="mixed"` + 가운데 줄 모양. | Boolean(Mixed) |
| locked | boolean | `true` \| `false` | false | 체크된 채 잠긴 회색 모양(`is-locked`). 보통 `disabled`와 같이 씀. | Boolean(Locked) |
| disabled | boolean |  | false | 회색 칸. | Variant(State) |
| inputClassName | string |  | 없음 | `<input>`에 붙는 클래스. | 코드 전용 |
| children | node | 라벨 글 | 없음 | 체크 칸 오른쪽 글. | Text(Label) |
| wrap* | — | — | 없음 | 바깥 요소에 붙는 속성(`wrapOnClick` 등). | 코드 전용 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Checkbox.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Checkbox">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`checkInput`).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<label class="iris-check"><input type="checkbox">끔</label>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 645행 -->
<x-import component-from-global-scope="IRIS.Checkbox" as="label" class-name="iris-chief__self" checked="{{ chiefSelf }}" onChange="{{ toggleChiefSelf }}">대상자가 상주</x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Checkbox`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<input type="checkbox">`를 직접 쓰고 스타일 → Checkbox.
- 체크 칸만 누르게 하고 글자는 눌러도 반응 없음 → `as="label"`.
- 한 개만 고르는데 Checkbox → Radio 계열.

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onChange`(또는 `onCheckedChange`). `onChange` 없이 `checked`만 주면 읽기 전용(`readOnly`).
- 꺼짐 `disabled`, 잠김 `locked`, 일부 선택 `indeterminate`. 오류 전용 모양: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 글자(라벨)가 있고 `as="label"`로 글자까지 눌리는지
- [ ] `checked` + `onChange`(또는 `onCheckedChange`) 쌍
- [ ] 일부 선택이면 `indeterminate`
- [ ] 잠긴 항목은 `locked` + `disabled`, 이유를 Tooltip 등으로 확인 필요
- [ ] 체크 칸 20 · 누르는 영역 32(모바일 44)를 바꾸지 않았는지

### 8. 접근성

- 키보드: Tab 이동, Space로 켜고 끔.
- 포커스 표시: 칸에 2px `--color-line-focus` 바깥선.
- 화면 읽기 이름: 라벨 글자. `indeterminate`는 `aria-checked="mixed"`.
- 긴 글: 줄바꿈(라벨).

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| checked | Checked | Boolean |  |
| indeterminate | Indeterminate | Boolean | 피그마에서는 State Variant 하나(Unchecked/Checked/Mixed)로 합쳐도 됨 |
| locked | Locked | Boolean |  |
| disabled | State=Disabled | Variant |  |
| children | Label | Text |  |
| as · className · boxStyle · wrap* · inputClassName · onChange · onCheckedChange | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--check-mh` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--check-mw` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--check-row-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-disabled` | `#F4F4F5` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--motion-base` | `150ms ease` |
| `--radius-xs` | `5px` |
| `--size-check` | `20px` |
| `--size-control-s` | `32px` |
| `--space-12` | `12px` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[로그인](../../prototype/screens/pc-00-login.html) · [로그인 · 새 기기 확인(대표)](../../prototype/screens/pc-00-login-device.html) · [로그인 · 오류(등록 안 된 번호)](../../prototype/screens/pc-00-login-error.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-check { display: inline-flex; align-items: center; gap: var(--space-8); cursor: pointer; font: var(--text-body); --check-mh: var(--check-row-min, var(--size-control-s)) }
.iris-check { min-height: var(--check-mh); min-width: var(--check-mw, auto) }
.iris-check input, .iris-radio input { appearance: none; margin: 0; flex: none; width: var(--size-check); height: var(--size-check); cursor: pointer; background: var(--color-bg-surface) center / 12px 12px no-repeat; box-shadow: var(--border-control); display: grid; place-content: center; transition: background-color var(--motion-base), box-shadow var(--motion-base) }
.iris-check input { border-radius: var(--radius-xs) }
.iris-check input:checked { background-color: var(--color-action-primary); box-shadow: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.3 2.3 4.7-5' stroke='white' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") }
.iris-check input:indeterminate, .iris-check input[aria-checked="mixed"] { background-color: var(--color-action-primary); box-shadow: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Crect x='1' y='5' width='10' height='2' rx='1' fill='white'/%3E%3C/svg%3E") }
.iris-check input:disabled { background-color: var(--color-bg-disabled); cursor: default }
.iris-check input.is-locked:checked { background-color: var(--color-line-default); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.3 2.3 4.7-5' stroke='%2337383C' stroke-opacity='.74' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") }
.iris-check input:focus-visible, .iris-radio input:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-summary__item .iris-check { --check-mh: 0 }
.iris-card__head--send > .iris-check, .iris-card__head--send > :where(.sc-host-x) > .iris-check { --check-mw: 0 }
.iris-check.iris-org__cand { display: flex; align-items: center; gap: var(--space-12); width: 100%; --check-mh: 64px; padding: var(--space-12) 0; text-align: left }
.iris-check--cand { font: var(--text-role-body); color: var(--color-text-primary); box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-check.iris-org__cand > .iris-org__who { flex: 1 1 auto }
.iris-check.iris-org__cand:has(input:disabled:not(.is-locked)) { cursor: default }
.iris-check--cand:has(input:disabled:not(.is-locked)) { color: var(--color-text-disabled); --org-who-sub: var(--color-text-disabled) }
```
