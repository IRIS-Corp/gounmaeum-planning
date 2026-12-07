# PlaceSearchField 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/PlaceSearchField.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

장례식장 찾기 전용 칸: 입력 + 오른쪽 [검색] 버튼 + 결과 펼침 목록 + 고른 뒤 보기 + 호실(선택).

- 쓸 때: 경조사 등록 · 부고 작성에서 장례식장 이름 · 지역으로 찾아 하나 고르기(IRIS 전용).
- 글자만 칠 때는 찾지 않고 **[검색] 또는 Enter**에서만 `onSearch`. 직접 입력(목록 밖 값)은 없음.
- [검색] 버튼: 비었을 때 꺼짐(윤곽 · 회색) / 글자가 있으면 파랑 채움(허용된 `primary` 예외 중 하나) / 찾는 중 = 파랑 + 도는 표시.
- 쓰지 않을 때: 일반 검색 → SearchField. 일반 입력 → TextField.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/PlaceSearchField.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.PlaceSearchField">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `TextField` · `Button` · `IconButton` · `Popover` · `ListRow`(`ListRow.List`) · `_core.js`. 이 파일들이 함께 있어야 함.

## 3. 속성 표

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

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `value`/`onChange`, `status`/`hits`/`picked`/`name`도 부모가 정함. 안에 상태 없음.
- 이벤트: `onSearch` · `onClear` · `onRetry` · `onClose` · `onReset` · `onRoomChange` · `onArrowDown`.
- 한글 입력 중 Enter(`isComposing`)는 무시.
- 꺼짐: 입력이 비었으면 [검색]이 `disabled`. 오류: `invalid`(칸) · `status="error"`(서버 오류 줄).

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-bg-surface` · `--color-focus-ring` · `--color-line-default` · `--color-line-focus` · `--color-text-disabled` · `--color-text-secondary`
- 글자: `--text-body-strong` · `--text-caption` · `--text-label`
- 모양(둥글기 · 테두리 · 그림자): `--radius-full`
- 크기 · 여백: `--space-12` · `--space-16` · `--space-4` · `--space-8`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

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

## 7. 제대로 썼는지 확인하는 법

- [ ] `status`가 5가지 중 하나이고 `hits`가 `{name, addr, pick, key}` 모양인지
- [ ] [검색] · Enter에서만 `onSearch`가 불리는지
- [ ] 고른 뒤 `picked` + `name`(+`addr`)로 전환했는지
- [ ] `aria-label`("장례식장")이 있는지
- [ ] 결과 · 오류 · 없음이 같은 자리 한 줄/목록으로 나오는지

## 8. 접근성

- 키보드: Enter = 검색, ↓ = 결과로(`onArrowDown`), Esc = 닫기(`onClose`). 결과 줄은 `tabIndex=0`, `key` 핸들러로 Enter 처리.
- 포커스 표시: 입력칸 `--border-focus`, 버튼 · 줄은 `--color-line-focus` 바깥선.
- 화면 읽기: 입력 `aria-label`, 목록 `role="listbox"`(결과) / `group`(그 외), 찾는 중 `role="status"`, 오류 `role="alert"`.
- 긴 글: 이름 16/600 · 주소 12 회색. 말줄임 처리는 확인 필요.

## 9. Figma 속성 ↔ 코드 Prop 대응표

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
