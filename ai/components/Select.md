# Select

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/Select.js`](../../iris-ds/components/Select.js) · 계약 [`iris-ds/contracts/Select.md`](../../iris-ds/contracts/Select.md) · 쓰인 화면 12장 · 디자인 시스템 v1.0.20j

IRIS 목록으로 하나 고르는 선택칸(높이 48 · 둥글기 12). **브라우저 기본 `<select>`는 쓰지 않음.**

## 언제 쓰나
- 쓸 때: 시각 · 구분처럼 정해진 보기 중 하나 고르기. 보기는 `<option>` 자식으로 줌(숨긴 기본 select에 두고 값 · onChange 원본으로 씀).
- 쓰지 않을 때: 보기가 2~3개로 눈에 다 보여야 하면 Radio · RadioCard. 날짜 → DatePicker. 직접 입력이 되는 곳 → TextField.
- 펼침 목록은 직접 그린 목록(`role="listbox"`, 공통 `.iris-menu`). 아래 자리가 모자라면 위로 열림.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<select>` · 기본 클래스 `iris-select` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 가져온 것: 고른 값 · onChange · disabled · 왼쪽 아이콘
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-select, .iris-input-wrap, .iris-menu) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
> v1.0.15g(개선 P03c): 줄 = v3.9 시간 목록(48 · 안쪽 12 · r10 · 목록 안쪽 8 · 고른 줄 = 회색 .08 + 500 + 체크 24 · 빈 값 안내 줄 없음).
> v1.0.15f(개선 P03b): 펼침 목록 = 직접 그린 목록(떠 있는 층 공통 .iris-menu). 칸 = button role=combobox, 목록 = role=listbox/option.
>   <option> 자식은 숨긴 기본 select에 그대로 두고(값 · onChange 원본), 고르면 그 select에 change를 보내 onChange가 지금과 같은 e.target.value로 불림.
>   키보드: Enter · Space · ↓ · ↑ 열기 / ↑↓ · Home · End 이동 / Enter · Space 고르기 / Esc 닫고 칸에 포커스 / Tab 닫힘 / 바깥 누르면 닫힘.
>   아래 자리가 모자라면 위로 열림(가장 가까운 잘리는 부모 · 화면 기준 — 폰 틀 · 창 안에서도 밖으로 안 나감).
> v1.0.19y TIME1: 값이 비어 안내 글(value='' 첫 줄)이 보일 때 = .iris-sel__val--ph(자리표시 색 · TextField 자리표시와 같음) · 고르면 검정
> v1.0.19n: 왼쪽 아이콘 감싼 칸 = .iris-sel--icon · plain(화살표 없음) = .iris-select--plain

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| children | `<option>` 목록 | `<option value="…" disabled>`  | 없음 | `value=""` 옵션은 목록 줄이 아니라 안내 글(placeholder)로만 쓰임(목록에 안 나옴). | Slot(Options) |
| value · defaultValue · onChange · name · required · form | select 기본 속성 | — | — | 숨긴 `<select>`로 가고, 고르면 `change` 이벤트로 `onChange`가 `e.target.value`로 불림. | Text(Value) |
| disabled | boolean | `true` \| `false` | false | 열리지 않음. 회색 모양. | Variant(State) |
| invalid | boolean | `true` \| `false` | false | 칸 버튼에 `aria-invalid="true"`. 칸 오류 모양 CSS(.iris-select 오류)는 확인 필요. | Boolean(Error) |
| leadingIcon | string | 스프라이트 주소 | 없음 | 있으면 앞 아이콘 + `iris-input-wrap`로 감쌈. | Instance swap |
| wrapClassName · inputClassName · inputStyle · boxStyle | string \| object |  | 없음 | 자리 잡기용(`leadingIcon` 없는 경우 `boxStyle`은 칸 버튼에). | 코드 전용 |
| aria-label | string |  | 없음 | 칸(`role="combobox"`)과 목록 이름. | Text |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Select.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Select">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rest` · `compose` · `useId` · `wrap`).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span class="iris-sel"><select hidden="" tabindex="-1" aria-hidden="true" class="iris-sel__native"><option value="">관계 선택</option><option>본인 부모</option><option>배우자 부모</option></select><button aria-label="관계" class="iris-select iris-sel__btn" type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="iris-sel-1-list"><span class="iris-sel__val iris-sel__val--ph">관계 선택</span></button></span>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 571행 -->
<x-import component-from-global-scope="IRIS.Select" aria-label="시각" value="{{ regTime }}" onChange="{{ setTime }}"><option value="">시각 선택</option><sc-for list="{{ regTimeOpts }}" as="t"><option value="{{ t.v }}" disabled="{{ t.off }}">{{ t.v }}</option></sc-for></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Select`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<select class="…">` 브라우저 기본 select 직접 사용 → 금지. `IRIS.Select`.
- 목록을 `div` + `ul`로 새로 그려 드롭다운 → Select(또는 Menu).
- 기본 안내 줄을 빈 `<option>`으로 목록에 넣기 → 안내는 `value=""` 첫 option 하나만.

### 4. 동작 제어

- 값은 숨긴 `<select>`가 들고 있음. 보통 부모가 `value` + `onChange`로 controlled로 씀(`defaultValue`만 쓰면 uncontrolled).
- 이벤트: `onChange`(e.target.value). 열기 · 닫기 상태는 부품 안에서 관리.
- 꺼짐 `disabled`, 오류 `invalid`. 읽기 전용: 소스에 없음(확인 필요).
- 비활성 `<option disabled>`은 건너뛰고 고르지 못함.

### 7. 제대로 썼는지 확인하는 법

- [ ] `IRIS.Select`이고 `<select>` 직접 사용이 없는지
- [ ] 첫 `<option value="">`이 안내 글인지
- [ ] `value` + `onChange` 쌍
- [ ] `aria-label` 또는 옆 label이 있는지
- [ ] 목록이 잘 열리는지(아래 자리가 모자라면 위로)

### 8. 접근성

- 키보드: Enter · Space · ↓ · ↑ = 열기 / ↑↓ · Home · End = 이동 / Enter · Space = 고르기 / Esc = 닫고 칸으로 / Tab = 닫음.
- 포커스 표시: 칸 `--border-focus`, 고른 줄 `.is-active` 표시.
- 화면 읽기: 칸 `role="combobox"` + `aria-expanded` · `aria-controls` · `aria-activedescendant`, 목록 `role="listbox"` · 줄 `role="option"` + `aria-selected`.
- 긴 글: 칸에서 한 줄(말줄임 규칙은 확인 필요).

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| children(option) | Option | Slot(반복) | 코드는 `<option>` 자식, 피그마는 Menu 줄 인스턴스 |
| value | Value | Text |  |
| placeholder(첫 빈 option) | Placeholder | Text | 코드는 첫 `<option value="">`가 맡음(일대일 아님) |
| disabled | State=Disabled | Variant |  |
| invalid | State=Error | Variant |  |
| leadingIcon | Leading icon | Instance swap |  |
| open | State=Open | Variant | 코드 Prop이 아니라 내부 상태(일대일 아님) |
| onChange · aria-label · wrap* · className · boxStyle | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--border-focus` | `inset 0 0 0 1px #005EEB, 0 0 0 4px rgba(0, 94, 235, .12)` |
| `--color-bg-disabled` | `#F4F4F5` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--field-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--field-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-body` | `-0.012em` |
| `--motion-base` | `150ms ease` |
| `--radius-xl` | `12px` |
| `--select-pl` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--select-pr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--size-control-l` | `48px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-select, .iris-textarea { width: 100%; height: var(--field-h, var(--size-control-l)); padding: var(--field-pad, 0 var(--space-16)); border: 0; border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: var(--border-control); font: var(--text-body); color: var(--color-text-primary); transition: box-shadow var(--motion-base); appearance: none }
.iris-input:focus, .iris-select:focus, .iris-textarea:focus { outline: none; box-shadow: var(--border-focus) }
.iris-input:disabled, .iris-select:disabled, .iris-textarea:disabled { background: var(--color-bg-disabled); color: var(--color-text-disabled) }
.iris-select { --select-pr: 44px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M5 7.5l5 5 5-5' stroke='%2337383C' stroke-opacity='.74' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 16px center }
.iris-select { padding-left: var(--select-pl, var(--space-16)); padding-right: var(--select-pr) }
.iris-input-wrap > .iris-select { --select-pl: 44px }
.iris-modal .iris-t-body-strong, .iris-modal .iris-field:has(.iris-select) > .iris-field__label { --iris-ls: var(--letter-spacing-body) }
.iris-select--plain { background-image: none }
```
