# Modal

> 분류 **5 떠 있는 층** · 소스 [`iris-ds/components/Modal.js`](../../iris-ds/components/Modal.js) · 계약 [`iris-ds/contracts/Modal.md`](../../iris-ds/contracts/Modal.md) · 쓰인 화면 12장 · 디자인 시스템 v1.0.20j

화면을 덮고 **작업 하나를 끝내게 하는 창**(반려 사유 · 화환 선택 · 부고장 미리보기).

## 언제 쓰나
- **폭은 480 · 560 · 640만**: 기본 = 480(`--layout-modal-s`), `size="medium"` = 560(`--layout-modal-m`), `size="large"` = 640(`--layout-modal-l`).
- `Modal.Dim`이 바깥 어두운 층. 모바일(좁은 화면)에서는 `.iris-modal`이 숨겨지고 `BottomSheet`를 쓴다(소스 `@media`).
- `Popover`와의 차이: Popover는 가두지 않는 작은 층. `Toast`와의 차이: Toast는 자동으로 사라지는 알림.
- 쓰지 않는 때: 안내만 하는 한 줄 → `Notice`/`Toast`.

- **가로 기준선은 하나**: `--modal-pad-x`(24). 제목 · 본문 · 버튼 줄의 왼쪽/오른쪽 시작과 닫기 ✕ 아이콘 끝이 모두 24에서 맞음. 머리 오른쪽 여백은 24 − 6 = 18(닫기 버튼 32 안 아이콘 20의 안쪽 여백이 6이라 아이콘 끝이 24). 창마다 본문 좌우 여백을 따로 덮어쓰지 않음(v1.0.17x).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-modal` · 공통 동작 `dialog`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `size` | `large` → `iris-modal--l` · `medium` → `iris-modal--m` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Modal.Dim` (`<div>`) 기본 `iris-dim`
- `Modal.Look` (`<div>`) `look`: `iris-modal--tut`

소스 머리 설명(변경 기록 포함):

> 가져온 것: role="dialog" · aria-modal · 열면 창으로 포커스 · Tab 가둠(loop trapped) · 닫으면 연 버튼으로 되돌림 · Esc = onClose · Dim 누르면 닫힘
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-modal, --l, .iris-dim) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `Modal` = `div`(`iris-modal`, `u.dialog`) · `Modal.Dim` = `div`(`iris-dim`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `size` | enum | `medium`(560) · `large`(640) | 없음 = 480(`--layout-modal-s`) | 창 폭. 480 · 560 · 640 외 폭은 만들지 않음 | Variant `폭=480/560/640` |
| `onClose` | 함수 | — | 없음 | Esc를 누르면 호출(`stopPropagation` 후). 닫는 것은 화면 몫 | 대응 없음(이벤트) |
| `role` | string | `dialog` | `dialog` | 비어 있으면 `dialog` | 대응 없음 |
| `aria-modal` | `true` | — | `true` | 비어 있으면 `true` | 대응 없음 |
| `aria-label` | string | — | 없음 | 창 이름(제목 `h3`이 있어도 화면에서 같이 줌) | Text |
| `tabIndex` | number | — | `-1` | 열 때 창 자체로 포커스를 옮기기 위함 | 대응 없음 |
| `Modal.Dim` `onClick` | 함수 | — | 없음 | Dim을 누르면 닫는 핸들러는 화면이 연결(Dim 자체에는 닫는 코드 없음) | 대응 없음(이벤트) |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

창 안 구조(클래스, Prop 아님): `iris-modal__head`(제목 `iris-modal__title` 20/700 + 닫기 `IconButton`) · `iris-modal__body` · `iris-modal__foot`(버튼 줄).

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Modal.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Modal">`
- 바깥 어두운 층: `<x-import component-from-global-scope="IRIS.Modal.Dim">`(Modal을 감쌈)
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.dialog`(role · aria-modal · 포커스 가둠/되돌리기 · Esc) · `u.useScope` · `u.trap`

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div role="dialog" aria-label="이대로 보낼까요?" class="iris-modal" aria-modal="true" tabindex="-1"><div class="iris-modal__head"><h3 class="iris-modal__title">이대로 보낼까요?</h3><button aria-label="닫기" class="iris-icon-btn iris-icon-btn--s" type="button"><svg data-icon="i-x"></svg></button></div><div class="iris-modal__body"><div class="iris-infobox"><div class="iris-kv"><span class="iris-kv__key">화환</span><span class="iris-kv__value">근조 3단 화환</span></div><div class="iris-kv"><span class="iris-kv__key">부고장</span><span class="iris-kv__value">사내 공지 · 거래처</span></div></div></div><div class="iris-modal__foot"><button class="iris-btn iris-btn--l iris-btn--assistive" type="button">취소</button><button class="iris-btn iris-btn--l iris-btn--primary" type="button">보내기</button></div></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.Modal.Dim" onClick="{{ closeReject }}">
  <x-import component-from-global-scope="IRIS.Modal" role="dialog" aria-modal="true" aria-label="반려" onClick="{{ stop }}" onClose="{{ closeReject }}">
    <div class="iris-modal__head"><h3 class="iris-modal__title">신청을 반려할까요</h3><x-import component-from-global-scope="IRIS.IconButton" size="small" aria-label="닫기" onClick="{{ closeReject }}"><svg><use href="#i-x"></use></svg></x-import></div>
    <div class="iris-modal__body">…</div>
    <div class="iris-modal__foot"><x-import component-from-global-scope="IRIS.Button" size="large" variant="assistive" onClick="{{ closeReject }}">취소</x-import><x-import component-from-global-scope="IRIS.Button" size="large" variant="primary" disabled="{{ rejectOff }}" onClick="{{ submitReject }}">반려하기</x-import></div>
  </x-import>
</x-import>
```

`index.html` 1511~1526행 근처(일부 줄임). Dim → Modal → head · body · foot 순서, 닫기 `IconButton`에 `aria-label`, 버튼 줄은 창의 직접 자식.

#### 반례 (시스템을 우회하는 예)

- `<div style="width:520px;background:#fff;border-radius:10px">`처럼 폭 · 색 · 모서리를 임의로 → `size`로 480 · 560 · 640 중 하나.
- 버튼 줄을 `iris-modal__body` 안에 넣어 위 선이 안쪽에서 끊김 → 창의 직접 자식으로(선이 끝에서 끝까지).
- 창을 새로 만들고(`div role="dialog"`) 포커스 가둠 · Esc를 직접 구현함 → `IRIS.Modal`.
- `Dim`을 안 쓰고 `style="position:fixed;background:rgba(0,0,0,.4)"`로 직접 칠함 → `--color-bg-dim` · `IRIS.Modal.Dim`.
- 모달 안 선택을 브라우저 기본 `<select>`로(안에서는 `IRIS.Select`).
- `!important`로 `z-index` · 폭을 덮어씀.

- 창별로 `.iris-modal__body`에 좌우 `padding`을 따로 덮어씀(예: 20) → 기준선은 `--modal-pad-x` 하나(v1.0.17x에서 창별 덮어쓰기 제거).
- 닫기 ✕를 `box-style`로 옮겨 아이콘 끝이 24가 아니게 함 → 머리 padding이 이미 24 − 6.

### 4. 동작 제어

- 값 보관: 열림 · 닫힘은 화면이 `sc-if`로 들고 있다. 값 필드는 안의 부품이 가짐.
- 이벤트: `onClose`(Esc), `Modal.Dim onClick`(화면이 연결), 창 자체 `onClick={{stop}}`으로 Dim 클릭이 창 안에서 새지 않게(index.html 패턴).
- 포커스: 열 때 창으로 포커스, Tab · Shift+Tab은 창 안에서만 돎(`trap`), 닫을 때 **연 버튼으로 돌려줌**(`useScope`).
- 버튼 줄: `iris-modal__foot`가 창의 직접 자식이면 위 선(`inset 0 1px 0 var(--color-line-default)`)이 **창 왼쪽 끝~오른쪽 끝**까지 이어짐. 좌우 `--modal-pad-x`(24), 위 · 아래 16. 640(`--l`) 창만 위 · 아래 24(줄 높이 96, v3.9 예외).
- 여백 사슬(세로): 머리 위 24 · 머리 → 본문 20 · 본문 아래 → 버튼 줄 24(`iris-modal__body` 아래 여백) · 버튼 줄 위 · 아래 16. 본문 좌우는 24(`--modal-pad-x`). 머리 없는 확인 창(`iris-alert`)만 본문 위 24를 더 가짐.
- 꺼짐 · 읽기 전용 · 오류: 해당 없음(제출 버튼의 `disabled`는 안의 Button).

### 7. 제대로 썼는지 확인하는 법

- [ ] 폭이 480 · 560 · 640 중 하나다(`size` 없음 / `medium` / `large`).
- [ ] `onClose`가 연결되어 Esc로 닫힌다.
- [ ] 열면 창 안으로 포커스가 가고, Tab이 밖으로 새지 않고, 닫으면 연 버튼으로 돌아간다.
- [ ] `iris-modal__foot`가 `Modal`의 직접 자식이고 위 선이 끝에서 끝까지 보인다.
- [ ] `aria-label`이 있고 닫기 `IconButton`에도 `aria-label="닫기"`가 있다.
- [ ] 모바일 화면에서는 `BottomSheet`로 대체했는지(`.iris-modal { display:none }`).
- [ ] 제목 · 본문 · 버튼 줄의 왼쪽 시작 x가 같고(24), 닫기 ✕ 아이콘 끝도 오른쪽 24인가
- [ ] 본문 아래 → 버튼 줄 24, 버튼 줄 위 · 아래 16(640 `large`만 24)인가
- [ ] 창별 본문 좌우 `padding` 덮어쓰기가 없는가

### 8. 접근성

- 키보드: `Esc` = `onClose`. `Tab`/`Shift+Tab`은 창 안에서 순환(`trap`).
- 포커스 표시: 안의 Button · IconButton 규칙을 따름.
- 포커스 돌아가기: 닫을 때 연 요소로(`useScope`가 `document.activeElement`를 기억해 `focus()`).
- 화면 읽기: `role="dialog"` · `aria-modal="true"` · `aria-label`.
- 긴 글: 본문은 `overflow:auto`, 창 높이는 `min(760px, 100vh - 48px)`로 제한. 제목 줄바꿈 · 말줄임 규칙은 소스에 없음(확인 필요).

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 폭 | Variant | `size`(없음=480 · `medium`=560 · `large`=640) | 코드에서 기본값이 Prop 값 없음. Figma에서는 `폭=480/560/640`로 명시 |
| 제목 | Text | `iris-modal__title` 안의 글 | 클래스 안 글, Prop 아님 |
| 머리 · 본문 · 버튼 줄 | Slot | `__head` · `__body` · `__foot` | — |
| Dim | Boolean(제안) | `Modal.Dim`을 감쌀지 여부 | 코드는 별도 부품. Figma에서는 Dim 표시 Boolean으로 둘 수 있음 |
| 닫기 버튼 | Instance swap | `IconButton`(`aria-label="닫기"`) | — |
| 좌우 기준선 | 변수/레이아웃 규칙(제안) | `--modal-pad-x`(24) | Prop 아님. Figma에서는 창 Auto layout 좌우 패딩 24 하나로 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-dim` | `rgba(23, 23, 25, .40)` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--iris-ls` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-modal-l` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-modal-m` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-modal-s` | `480px` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-caption` | `-0.004em` |
| `--letter-spacing-label` | `-0.008em` |
| `--modal-pad-x` | `var(--space-24)` |
| `--radius-xl` | `12px` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-modal` | `1300` |

## 쓰인 화면

[승인 확인 창](../../prototype/screens/pc-02-approve.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-dim { position: fixed; inset: 0; background: var(--color-bg-dim); z-index: var(--z-modal); display: grid; place-items: center }
.iris-modal { width: var(--layout-modal-s); max-width: calc(100vw - 48px); max-height: min(760px, calc(100vh - 48px)); display: flex; flex-direction: column; background: var(--color-bg-surface); color: var(--color-text-primary); border-radius: var(--radius-xl); box-shadow: var(--shadow-floating) }
.iris-modal--l { width: var(--layout-modal-l) }
.iris-modal--l > .iris-modal__foot, .iris-modal--l > :where(.sc-host-x) > .iris-modal__foot { padding-top: var(--space-24); padding-bottom: var(--space-24) }
.iris-modal__head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-16); padding: var(--space-24) calc(var(--modal-pad-x) - var(--space-6)) var(--space-20) var(--modal-pad-x) }
.iris-modal__title { font: var(--text-title-2); margin: 0 }
.iris-modal__body { padding: 0 var(--modal-pad-x) var(--space-24); overflow: auto }
.iris-modal__foot { display: flex; justify-content: flex-end; gap: var(--space-8); padding: var(--space-16) var(--modal-pad-x); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-modal__foot { --btn-lead-mr: auto }
@media (max-width: 768px) { .iris-modal { display: none } }
:where(.iris, .iris *, .iris-modal, .iris-modal *, .iris-popover, .iris-popover *, .iris-sheet, .iris-sheet *, .iris-toast, .iris-toast *) { letter-spacing: var(--iris-ls, normal) }
:where(.iris-modal, .iris-popover, .iris-sheet, .iris-toast) { --iris-ls: var(--letter-spacing-label) }
.iris-modal--m { width: var(--layout-modal-m) }
.iris-modal__body--lists { display: flex; flex-direction: column; gap: var(--space-24) }
.iris-modal__note { margin: 0; font: var(--text-label); color: var(--color-text-secondary) }
.iris-modal__desc { margin: 0; font: var(--text-body); color: var(--color-text-secondary) }
.iris-modal__title { --iris-ls: var(--letter-spacing-body) }
.iris-modal .iris-t-body-strong, .iris-modal .iris-field:has(.iris-select) > .iris-field__label { --iris-ls: var(--letter-spacing-body) }
.iris-modal__note { --iris-ls: var(--letter-spacing-caption) }
.iris-modal .iris-notice__desc { --iris-ls: normal }
.iris-popover .iris-num, .iris-modal .iris-num, .iris-sheet .iris-num { font-variant-numeric: tabular-nums }
.iris-dim.iris-dim--top { z-index: calc(var(--z-modal) + 1) }
.iris-modal__foot--split > * { flex: 1 1 0 }
.iris-modal__body.iris-org__addb { display: flex; flex-direction: column; gap: var(--space-16) }
.iris-modal.iris-modal--tut { overflow: hidden }
.iris-modal__foot > .iris-cdlm__alt, .iris-modal__foot > :where(.sc-host-x) > .iris-cdlm__alt { margin-right: auto; margin-left: calc(var(--space-8) * -1) }
.iris-modal__body.iris-alert { display: flex; flex-direction: column; gap: var(--space-8); padding-top: var(--space-24) }
.iris-modal__body.iris-cm { display: flex; flex-direction: column; gap: var(--space-16) }
.iris-console--m:has(.iris-dim) { overflow: hidden }
```
