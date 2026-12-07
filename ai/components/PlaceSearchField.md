# PlaceSearchField

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/PlaceSearchField.js`](../../iris-ds/components/PlaceSearchField.js) · 계약 [`iris-ds/contracts/PlaceSearchField.md`](../../iris-ds/contracts/PlaceSearchField.md) · 쓰인 화면 8장 · 디자인 시스템 v1.0.20j

장례식장 찾기 전용 칸: 입력 + 오른쪽 [검색] 버튼 + 결과 펼침 목록 + 고른 뒤 보기 + 호실(선택).

## 언제 쓰나
- 쓸 때: 경조사 등록 · 부고 작성에서 장례식장 이름 · 지역으로 찾아 하나 고르기(IRIS 전용).
- 글자만 칠 때는 찾지 않고 **[검색] 또는 Enter**에서만 `onSearch`. 직접 입력(목록 밖 값)은 없음.
- [검색] 버튼: 비었을 때 꺼짐(윤곽 · 회색) / 글자가 있으면 파랑 채움(허용된 `primary` 예외 중 하나) / 찾는 중 = 파랑 + 도는 표시.
- 쓰지 않을 때: 일반 검색 → SearchField. 일반 입력 → TextField.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-place` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> v1.0.20d FIX8: 예식장도 이 칸(aria-label · placeholder로 이름) — 빈 결과 · 오류 글도 aria-label 이름으로
> 장례식장 칸 = v3.9 칸 그대로(왼쪽 돋보기 · 글이 있으면 안쪽 오른쪽 ⊗) + 칸 밖 오른쪽 [검색] 버튼(48).
> 글자만 칠 때는 찾지 않고, [검색] · Enter에서만 onSearch. 결과는 창 없이 칸 바로 아래 펼침 목록(Popover):
>   '"서울" 검색 결과 n건' + 줄(이름 16/600 · 주소 12 회색) / 찾는 중 · 결과 없음 · 연결 오류는 같은 자리 한 줄. 직접 입력 없음.
> [검색] 상태: 비었을 때 꺼짐(회색) · 글자가 있으면 primary 채움(파랑 바탕 · 흰 글씨) · 찾는 중 = primary 채움 + 흰 도는 표시(누름 막힘). (개선 12/1 10:35)
> 고른 뒤(picked) = 흰 칸에 이름(굵게) + 안쪽 오른쪽 ✕ · (onRoomChange가 있으면) 바로 아래 '호실 (선택)' 칸. 주소는 화면에 안 보이고 aria-label에만(개선 12/1).
> props: value · onChange · onSearch · onClear(⊗) · loading · status(idle|loading|done|empty|error) · count · hits[{name, addr, pick, key}]
>        onRetry · onClose(Esc) · onArrowDown · picked · name · addr · onReset(✕) · roomValue · onRoomChange · placeholder · id · invalid · searchLabel
>        sheet(v1.0.19e · 모바일) = 결과를 칸 아래 펼침 대신 아래 시트로

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| value | string | 검색어 | `''` | 입력칸 값(controlled). | Text |
| onChange | function | 입력 변경 | 없음 |  | 코드 전용 |
| onSearch | function | [검색] · Enter | 없음 | 비었거나 `loading`이면 부르지 않음. | 코드 전용 |
| onClear | function | ⊗(지우기) 누름 | 없음 | 글자가 있을 때 칸 안 오른쪽 ⊗가 보임. | 코드 전용 |
| loading | boolean | `true` \| `false` | false | [검색] 버튼을 찾는 중 상태로(누름 막힘 · 흰 도는 표시). | Boolean |
| status | enum | `idle` \| `loading` \| `done` \| `empty` \| `error` | `idle` | 결과 목록 상태. `idle`은 목록을 안 그림. `done`=결과 줄, `empty`=없음 한 줄, `error`=오류 한 줄 + [다시 시도]. | Variant |
| count | string \| node | 결과 개수 글 | 없음 | `done`일 때 위쪽 글(예: ""서울" 검색 결과 n건"). | Text |
| hits | array | `[{ name, addr, pick, key }]` | `[]` | 결과 줄: 이름(굵게) · 주소(작은 회색) · `pick`(누르기) · `key`(키보드). | Slot(Result rows) |
| onRetry | function | [다시 시도] | 없음 | `error` 상태에서만 보임. | 코드 전용 |
| onClose | function | Esc · 바깥 | 없음 | `idle`이 아닐 때 Esc → `onClose`. Popover에도 전달. | 코드 전용 |
| onArrowDown | function | ↓ 키 | 없음 | `done`일 때 ↓가 결과 줄로 포커스를 넘기는 자리. | 코드 전용 |
| picked | boolean | `true` \| `false` | false | 고른 뒤 모양(이름 칸 + ✕ 지우고 다시 고르기). | Boolean(Picked) |
| name · addr | string | 고른 장소 이름 · 주소 | `''` | `picked`일 때 이름이 보임. 주소는 화면에 안 보이고 `aria-label`에만. | Text |
| onReset | function | ✕ 누름 | 없음 | `picked` 상태 ✕ 지우고 다시 고르기. | 코드 전용 |
| roomValue · onRoomChange | string · function | 호실 값 · 변경 | `''` | `onRoomChange`가 있어야 `picked` 아래에 "호실 (선택)" 칸이 보임. | Text + Boolean(Show room) |
| placeholder | string |  | `장례식장 이름 · 지역` |  | Text |
| searchLabel | string |  | `검색` | [검색] 버튼 글자. | Text |
| id | string |  | 없음 | 입력칸 id. | 코드 전용 |
| invalid | boolean |  | 없음 | TextField `invalid`로 전달. | Boolean(Error) |
| aria-label | string |  | `장례식장` | 입력칸 · 결과 목록 · ✕ 이름의 기준. | Text |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/PlaceSearchField.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.PlaceSearchField">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `TextField` · `Button` · `IconButton` · `Popover` · `ListRow`(`ListRow.List`) · `_core.js`. 이 파일들이 함께 있어야 함.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-place"><div class="iris-place__row1"><div class="iris-place__q"><span class="iris-input-wrap"><svg data-icon="i-search"></svg><input type="text" autocomplete="off" placeholder="장례식장 이름 · 지역" aria-label="장례식장" aria-expanded="false" class="iris-input" value=""></span></div><button disabled="" class="iris-btn iris-btn--l iris-btn--outlined iris-place__btn iris-btn--off-outlined" type="button" aria-disabled="true"><span class="iris-place__lbl">검색</span></button></div></div>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 563행 -->
<x-import component-from-global-scope="IRIS.PlaceSearchField" id="reg-hall" aria-label="장례식장" dc-props="{{ psReg }}"></x-import>
```
(`psReg` 안에 `value` · `onChange` · `onSearch` · `status` · `hits` · `picked` 등이 들어 있음.)

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.PlaceSearchField`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- 장례식장 찾기를 TextField + Button + 직접 만든 목록으로 → PlaceSearchField.
- 결과 목록을 `<select>`로 → 사용 금지.
- 글자 칠 때마다 자동으로 찾기 → 규칙상 [검색] · Enter에서만.

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `value`/`onChange`, `status`/`hits`/`picked`/`name`도 부모가 정함. 안에 상태 없음.
- 이벤트: `onSearch` · `onClear` · `onRetry` · `onClose` · `onReset` · `onRoomChange` · `onArrowDown`.
- 한글 입력 중 Enter(`isComposing`)는 무시.
- 꺼짐: 입력이 비었으면 [검색]이 `disabled`. 오류: `invalid`(칸) · `status="error"`(서버 오류 줄).

### 7. 제대로 썼는지 확인하는 법

- [ ] `status`가 5가지 중 하나이고 `hits`가 `{name, addr, pick, key}` 모양인지
- [ ] [검색] · Enter에서만 `onSearch`가 불리는지
- [ ] 고른 뒤 `picked` + `name`(+`addr`)로 전환했는지
- [ ] `aria-label`("장례식장")이 있는지
- [ ] 결과 · 오류 · 없음이 같은 자리 한 줄/목록으로 나오는지

### 8. 접근성

- 키보드: Enter = 검색, ↓ = 결과로(`onArrowDown`), Esc = 닫기(`onClose`). 결과 줄은 `tabIndex=0`, `key` 핸들러로 Enter 처리.
- 포커스 표시: 입력칸 `--border-focus`, 버튼 · 줄은 `--color-line-focus` 바깥선.
- 화면 읽기: 입력 `aria-label`, 목록 `role="listbox"`(결과) / `group`(그 외), 찾는 중 `role="status"`, 오류 `role="alert"`.
- 긴 글: 이름 16/600 · 주소 12 회색. 말줄임 처리는 확인 필요.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| status | Status | Variant | Idle/Loading/Done/Empty/Error |
| picked | Picked | Boolean |  |
| loading | Button loading | Boolean |  |
| value / placeholder | Value · Placeholder | Text |  |
| hits | Result row | Slot(반복) | 리스트 반복은 코드, 피그마는 3줄 예시(일대일 아님) |
| roomValue · onRoomChange | Show room field | Boolean |  |
| searchLabel | Button label | Text |  |
| on* · id · aria-label · className · boxStyle | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-focus-ring` | `rgba(0, 94, 235, .12)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--radius-full` | `9999px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-place { display: flex; flex-direction: column; gap: var(--space-8); min-width: 0 }
.iris-place__row1 { display: flex; align-items: stretch; gap: var(--space-8); min-width: 0 }
.iris-place__q { position: relative; flex: 1 1 auto; min-width: 0 }
.iris-place__q > .iris-input-wrap { --input-wrap-w: 100% }
.iris-place__q { --input-wrap-pr: 44px }
.iris-place__row1 { --btn-flex: none }
.iris-place__clear { position: absolute; right: var(--space-12); top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: var(--radius-full); background: transparent; color: var(--color-text-secondary); cursor: pointer }
.iris-place__clear svg { width: 20px; height: 20px; fill: currentColor }
.iris-place__clear:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-place__btn { position: relative }
.iris-place__btn.is-busy { cursor: default; background-image: none }
.iris-place__btn.is-busy .iris-place__lbl { visibility: hidden }
.iris-place__btn.is-busy .iris-place__spin { border-color: rgba(255, 255, 255, .4); border-top-color: currentColor }
.iris-place__spin { position: absolute; inset: 0; margin: auto; width: 20px; height: 20px; box-sizing: border-box; border-radius: var(--radius-full); border: 2px solid var(--color-focus-ring); border-top-color: var(--color-action-primary); animation: iris-spin .8s linear infinite }
.iris-place__spin.iris-place__spin--s { position: static; flex: none; width: 16px; height: 16px; margin: 0 }
@media (prefers-reduced-motion: reduce) { .iris-place__spin { animation: none } }
.iris-place__count { margin: 0; padding: var(--space-8) var(--space-16) var(--space-4); font: var(--text-caption); font-weight: 400; color: var(--color-text-secondary) }
.iris-place__row { cursor: pointer; padding: var(--space-4) var(--space-16); box-shadow: none }
.iris-place__row::before { inset: 0 }
.iris-place__row .iris-row__main { --row-main-gap: var(--space-4) }
.iris-place__row .iris-row__title { --row-title-font: var(--text-body-strong) }
.iris-place__addr { font: var(--text-caption); font-weight: 400; color: var(--color-text-secondary); overflow-wrap: anywhere }
.iris-place__line { display: flex; align-items: center; gap: var(--space-8); padding: var(--space-12) var(--space-16); font: var(--text-label); color: var(--color-text-secondary) }
.iris-place__grow { flex: 1 1 auto; min-width: 0 }
.iris-place__miss { display: flex; align-items: center; gap: var(--space-8); padding: var(--space-12) var(--space-16); box-shadow: inset 0 1px 0 var(--color-line-divider); font: var(--text-role-label); color: var(--color-text-primary) }
.iris-place__note { display: block; margin-top: var(--space-8) }
.iris-order--m .iris-place__row1, .iris-order--m .iris-field-row--search { --btn-px: var(--space-16); --btn-min-w: 0; --btn-primary-min-w: 0 }
.iris-order--m .iris-place__q:not(:has(.iris-place__clear)) { --input-wrap-pr: var(--space-16) }
```
