# Modal

> 계약 파일 · 소스: `iris-ds/components/Modal.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.18f(12/4 반영, 원본 12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

화면을 덮고 **작업 하나를 끝내게 하는 창**(반려 사유 · 화환 선택 · 부고장 미리보기).
- **폭은 480 · 560 · 640만**: 기본 = 480(`--layout-modal-s`), `size="medium"` = 560(`--layout-modal-m`), `size="large"` = 640(`--layout-modal-l`).
- `Modal.Dim`이 바깥 어두운 층. 모바일(좁은 화면)에서는 `.iris-modal`이 숨겨지고 `BottomSheet`를 쓴다(소스 `@media`).
- `Popover`와의 차이: Popover는 가두지 않는 작은 층. `Toast`와의 차이: Toast는 자동으로 사라지는 알림.
- 쓰지 않는 때: 안내만 하는 한 줄 → `Notice`/`Toast`.

- **가로 기준선은 하나**: `--modal-pad-x`(24). 제목 · 본문 · 버튼 줄의 왼쪽/오른쪽 시작과 닫기 ✕ 아이콘 끝이 모두 24에서 맞음. 머리 오른쪽 여백은 24 − 6 = 18(닫기 버튼 32 안 아이콘 20의 안쪽 여백이 6이라 아이콘 끝이 24). 창마다 본문 좌우 여백을 따로 덮어쓰지 않음(v1.0.17x).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Modal.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Modal">`
- 바깥 어두운 층: `<x-import component-from-global-scope="IRIS.Modal.Dim">`(Modal을 감쌈)
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.dialog`(role · aria-modal · 포커스 가둠/되돌리기 · Esc) · `u.useScope` · `u.trap`

## 3. 속성(Prop) 표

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

## 4. 동작 제어

- 값 보관: 열림 · 닫힘은 화면이 `sc-if`로 들고 있다. 값 필드는 안의 부품이 가짐.
- 이벤트: `onClose`(Esc), `Modal.Dim onClick`(화면이 연결), 창 자체 `onClick={{stop}}`으로 Dim 클릭이 창 안에서 새지 않게(index.html 패턴).
- 포커스: 열 때 창으로 포커스, Tab · Shift+Tab은 창 안에서만 돎(`trap`), 닫을 때 **연 버튼으로 돌려줌**(`useScope`).
- 버튼 줄: `iris-modal__foot`가 창의 직접 자식이면 위 선(`inset 0 1px 0 var(--color-line-default)`)이 **창 왼쪽 끝~오른쪽 끝**까지 이어짐. 좌우 `--modal-pad-x`(24), 위 · 아래 16. 640(`--l`) 창만 위 · 아래 24(줄 높이 96, v3.9 예외).
- 여백 사슬(세로): 머리 위 24 · 머리 → 본문 20 · 본문 아래 → 버튼 줄 24(`iris-modal__body` 아래 여백) · 버튼 줄 위 · 아래 16. 본문 좌우는 24(`--modal-pad-x`). 머리 없는 확인 창(`iris-alert`)만 본문 위 24를 더 가짐.
- 꺼짐 · 읽기 전용 · 오류: 해당 없음(제출 버튼의 `disabled`는 안의 Button).

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-modal` · `--m` · `--l` · `__head/__title/__body/__foot` · `.iris-dim`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--color-bg-dim`
- `--z-modal`
- `--layout-modal-s`
- `--color-bg-surface`
- `--color-text-primary`
- `--radius-xl`
- `--shadow-floating`
- `--layout-modal-l`
- `--space-24`
- `--space-16`
- `--space-20`
- `--text-title-2`
- `--space-8`
- `--color-line-default`
- `--letter-spacing-label`
- `--layout-modal-m`
- `--text-label`
- `--color-text-secondary`
- `--text-body`
- `--letter-spacing-body`
- `--letter-spacing-caption`
- `--layout-m-frame-h`
- `--modal-pad-x`(24, 창 안 가로 기준선, `iris-tokens.css`)
- `--space-6`(머리 오른쪽 = `--modal-pad-x` − `--space-6`)


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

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

### 반례 (시스템을 우회하는 예)

- `<div style="width:520px;background:#fff;border-radius:10px">`처럼 폭 · 색 · 모서리를 임의로 → `size`로 480 · 560 · 640 중 하나.
- 버튼 줄을 `iris-modal__body` 안에 넣어 위 선이 안쪽에서 끊김 → 창의 직접 자식으로(선이 끝에서 끝까지).
- 창을 새로 만들고(`div role="dialog"`) 포커스 가둠 · Esc를 직접 구현함 → `IRIS.Modal`.
- `Dim`을 안 쓰고 `style="position:fixed;background:rgba(0,0,0,.4)"`로 직접 칠함 → `--color-bg-dim` · `IRIS.Modal.Dim`.
- 모달 안 선택을 브라우저 기본 `<select>`로(안에서는 `IRIS.Select`).
- `!important`로 `z-index` · 폭을 덮어씀.

- 창별로 `.iris-modal__body`에 좌우 `padding`을 따로 덮어씀(예: 20) → 기준선은 `--modal-pad-x` 하나(v1.0.17x에서 창별 덮어쓰기 제거).
- 닫기 ✕를 `box-style`로 옮겨 아이콘 끝이 24가 아니게 함 → 머리 padding이 이미 24 − 6.

## 7. 제대로 썼는지 확인하는 법

- [ ] 폭이 480 · 560 · 640 중 하나다(`size` 없음 / `medium` / `large`).
- [ ] `onClose`가 연결되어 Esc로 닫힌다.
- [ ] 열면 창 안으로 포커스가 가고, Tab이 밖으로 새지 않고, 닫으면 연 버튼으로 돌아간다.
- [ ] `iris-modal__foot`가 `Modal`의 직접 자식이고 위 선이 끝에서 끝까지 보인다.
- [ ] `aria-label`이 있고 닫기 `IconButton`에도 `aria-label="닫기"`가 있다.
- [ ] 모바일 화면에서는 `BottomSheet`로 대체했는지(`.iris-modal { display:none }`).
- [ ] 제목 · 본문 · 버튼 줄의 왼쪽 시작 x가 같고(24), 닫기 ✕ 아이콘 끝도 오른쪽 24인가
- [ ] 본문 아래 → 버튼 줄 24, 버튼 줄 위 · 아래 16(640 `large`만 24)인가
- [ ] 창별 본문 좌우 `padding` 덮어쓰기가 없는가

## 8. 접근성

- 키보드: `Esc` = `onClose`. `Tab`/`Shift+Tab`은 창 안에서 순환(`trap`).
- 포커스 표시: 안의 Button · IconButton 규칙을 따름.
- 포커스 돌아가기: 닫을 때 연 요소로(`useScope`가 `document.activeElement`를 기억해 `focus()`).
- 화면 읽기: `role="dialog"` · `aria-modal="true"` · `aria-label`.
- 긴 글: 본문은 `overflow:auto`, 창 높이는 `min(760px, 100vh - 48px)`로 제한. 제목 줄바꿈 · 말줄임 규칙은 소스에 없음(확인 필요).

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 폭 | Variant | `size`(없음=480 · `medium`=560 · `large`=640) | 코드에서 기본값이 Prop 값 없음. Figma에서는 `폭=480/560/640`로 명시 |
| 제목 | Text | `iris-modal__title` 안의 글 | 클래스 안 글, Prop 아님 |
| 머리 · 본문 · 버튼 줄 | Slot | `__head` · `__body` · `__foot` | — |
| Dim | Boolean(제안) | `Modal.Dim`을 감쌀지 여부 | 코드는 별도 부품. Figma에서는 Dim 표시 Boolean으로 둘 수 있음 |
| 닫기 버튼 | Instance swap | `IconButton`(`aria-label="닫기"`) | — |
| 좌우 기준선 | 변수/레이아웃 규칙(제안) | `--modal-pad-x`(24) | Prop 아님. Figma에서는 창 Auto layout 좌우 패딩 24 하나로 |

## 변경 기록
- 2026-12-04 v1.0.17x: 가로 기준선 `--modal-pad-x` = 24 하나(제목 · 본문 · 버튼 줄 · 닫기 ✕ 아이콘 끝). 머리 오른쪽 24 − 6, 본문 아래 → 버튼 줄 24, 버튼 줄 위아래 16(640 large 24 = v3.9 예외), 창별 본문 padding 덮어쓰기 4개 제거. Prop 변화 없음.
