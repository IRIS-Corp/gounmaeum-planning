# BottomSheet

> 분류 **5 떠 있는 층** · 소스 [`iris-ds/components/BottomSheet.js`](../../iris-ds/components/BottomSheet.js) · 계약 [`iris-ds/contracts/BottomSheet.md`](../../iris-ds/contracts/BottomSheet.md) · 쓰인 화면 1장 · 디자인 시스템 v1.0.20j

모바일에서 **화면 아래에서 올라오는 창**(예: 신청 요약). 같은 동작을 하는 PC 쪽 부품이 `Modal`(좁은 화면에서는 `.iris-modal`이 숨겨지고 시트를 씀).

## 언제 쓰나
- 위쪽 모서리만 둥글고(`--radius-2xl`), 맨 위에 36x4 손잡이(`iris-sheet__handle`).
- 쓰지 않는 때: PC 화면 가운데 창 → `Modal`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-sheet` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 가져온 것: Modal과 같은 동작(role="dialog" · 포커스 가둠/되돌리기 · Esc = onClose)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-sheet, __grab, __handle, __head, __title, __body, __foot) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
> v1.0.19e Q44(모바일 시트 하나의 모양): 손잡이를 부품이 그림(맨 위 잡는 칸) · 손잡이를 아래로 80px 넘게 끌면 onClose(끄는 동안 --sheet-drag 토큰만 바꿈).
>   안에는 __head(제목 줄) → __body(내용, 길면 스크롤) → __foot(버튼 꽉 찬 폭)을 씁니다. 뒤 어둡게 = Modal.Dim(누르면 닫힘).

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `BottomSheet` = `div`(`iris-sheet`, `u.dialog`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `onClose` | 함수 | — | 없음 | Esc를 누르면 호출 | 대응 없음(이벤트) |
| `role` | string | `dialog` | `dialog` | 비어 있으면 채움 | 대응 없음 |
| `aria-modal` | `true` | — | `true` | 비어 있으면 채움 | 대응 없음 |
| `aria-label` | string | — | 없음 | 시트 이름 | Text |
| `tabIndex` | number | — | `-1` | 열 때 시트로 포커스 | 대응 없음 |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

`variant` · `size` 등 enum은 없음. 모양 변형은 `className`으로 `iris-sheet--msum`(신청 요약, `position:absolute` · 최대 높이 70vh)을 줌(index.html).

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/BottomSheet.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.BottomSheet">`

- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.dialog`(Modal과 같은 동작)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div aria-label="시간 고르기" class="iris-sheet" role="dialog" aria-modal="true" tabindex="-1"><div class="iris-sheet__grab" aria-hidden="true"><span class="iris-sheet__handle"></span></div><div class="iris-sheet__head"><h2 class="iris-sheet__title">시간 고르기</h2></div><div class="iris-sheet__body"><div aria-label="시간" class="iris-rlist" role="radiogroup"><button class="iris-rrow" role="radio" aria-checked="true" tabindex="0" type="button"><span class="iris-rrow__dot is-on" aria-hidden="true"></span><span class="iris-rrow__name">06:00</span></button><button class="iris-rrow" role="radio" aria-checked="false" tabindex="-1" type="button"><span class="iris-rrow__dot" aria-hidden="true"></span><span class="iris-rrow__name">06:30</span></button><button class="iris-rrow" role="radio" aria-checked="false" tabindex="-1" type="button"><span class="iris-rrow__dot" aria-hidden="true"></span><span class="iris-rrow__name">07:00</span></button></div></div><div class="iris-sheet__foot"><button class="iris-btn iris-btn--l iris-btn--primary iris-btn--block" type="button">고르기</button></div></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.BottomSheet" role="dialog" aria-modal="true" aria-label="신청 요약" class-name="iris-sheet--msum" onClick="{{ stop }}" onClose="{{ mSumClose }}">
  <div class="iris-sheet__handle" aria-hidden="true"></div>
  <div class="iris-summary iris-summary--sheet">…</div>
</x-import>
```

`index.html` 2473행. 손잡이는 `aria-hidden`, 이름은 `aria-label`, 닫기는 `onClose`.

#### 반례 (시스템을 우회하는 예)

- `<div style="position:fixed;bottom:0;border-radius:16px 16px 0 0;background:#fff">`로 시트를 새로 그림 → `IRIS.BottomSheet`.
- 손잡이를 `style="width:40px;height:5px;background:#ccc"`로 새로 만듦 → `iris-sheet__handle`.
- 시트 안 여백 · 모서리를 임의 px로 → `--space-*` · `--radius-*`.
- 시트 안 선택을 브라우저 기본 `<select>`로.
- `!important`로 `z-index`를 덮어씀(`--z-modal` 1300).

### 4. 동작 제어

- 값 보관: 열림 · 닫힘은 화면이 가짐.
- 이벤트: `onClose`(Esc). 시트 바깥 어두운 층은 소스에 없음(`Modal.Dim` 같은 부품이 시트에는 없음 → 닫기 버튼 · 바깥 누르기는 화면이 처리, 확인 필요).
- 포커스: 열 때 시트로 이동, Tab 가둠, 닫을 때 연 요소로 돌려줌(`u.dialog`).
- 꺼짐 · 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `role="dialog"` · `aria-modal` · `aria-label`이 있다.
- [ ] 맨 위에 `iris-sheet__handle`이 있고 `aria-hidden="true"`다.
- [ ] `onClose`로 Esc가 닫는다. 닫으면 연 버튼으로 포커스가 돌아간다.
- [ ] 아래 안전 영역 여백(`env(safe-area-inset-bottom)`)을 쓰는 기본 모양을 지켰다.
- [ ] PC 화면에서는 `Modal`을 쓰는지(둘을 섞지 않음).

### 8. 접근성

- 키보드: `Esc` = `onClose`, Tab은 시트 안에서만 순환.
- 포커스 돌아가기: 닫을 때 연 요소로.
- 화면 읽기: `dialog` · `aria-modal` · `aria-label`.
- 긴 글: `iris-sheet--msum`은 `max-height:70vh; overflow:auto`. 기본 시트의 긴 글 규칙은 소스에 없음(확인 필요).

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 시트 모양 | Variant | `className="iris-sheet--msum"` | Prop이 아닌 클래스 변형. Figma에서는 `종류=기본/요약`으로 둘 수 있음 |
| 손잡이 | Boolean(제안) | `iris-sheet__handle` 유무 | 코드는 클래스 요소 |
| 내용 | Slot | `BottomSheet` children | — |
| 이름 | Text | `aria-label` | 주석으로 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-control` | `rgba(112, 115, 124, .28)` |
| `--iris-ls` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-label` | `-0.008em` |
| `--motion-base` | `150ms ease` |
| `--radius-2xl` | `16px` |
| `--radius-full` | `9999px` |
| `--sheet-drag` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--size-control-s` | `32px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-modal` | `1300` |

## 쓰인 화면

[모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-sheet { position: fixed; left: 0; right: 0; bottom: 0; z-index: var(--z-modal); background: var(--color-bg-surface); border-radius: var(--radius-2xl) var(--radius-2xl) 0 0; padding: var(--space-12) var(--space-20) calc(var(--space-20) + env(safe-area-inset-bottom)) }
.iris-sheet { display: flex; flex-direction: column; max-height: 85%; transform: translateY(var(--sheet-drag, 0px)); transition: transform var(--motion-base) }
.iris-sheet__grab { flex: none; display: flex; justify-content: center; margin: calc(var(--space-12) * -1) calc(var(--space-20) * -1) 0; padding: var(--space-12) 0 var(--space-16); touch-action: none; cursor: grab }
.iris-sheet__handle { display: block; width: 36px; height: 4px; border-radius: var(--radius-full); background: var(--color-line-control) }
.iris-sheet__head { flex: none; display: flex; align-items: center; justify-content: space-between; gap: var(--space-12); min-height: var(--size-control-s); margin-bottom: var(--space-16) }
.iris-sheet__title { margin: 0; font: var(--text-title-3) }
.iris-sheet__body { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: var(--space-12) }
.iris-sheet__foot { flex: none; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: var(--space-8); padding-top: var(--space-16); --btn-flex: 1 1 auto; --btn-primary-flex: 1 1 auto; --btn-min-w: 0; --btn-primary-min-w: 0 }
.iris-sheet__body > .iris-sheet__wide, .iris-sheet__body > :where(.sc-host-x) > .iris-sheet__wide { --btn-align-self: stretch }
@media (prefers-reduced-motion: reduce) { .iris-sheet { transition: none } }
:where(.iris, .iris *, .iris-modal, .iris-modal *, .iris-popover, .iris-popover *, .iris-sheet, .iris-sheet *, .iris-toast, .iris-toast *) { letter-spacing: var(--iris-ls, normal) }
:where(.iris-modal, .iris-popover, .iris-sheet, .iris-toast) { --iris-ls: var(--letter-spacing-label) }
.iris-popover .iris-num, .iris-modal .iris-num, .iris-sheet .iris-num { font-variant-numeric: tabular-nums }
.iris-sheet__body .iris-tut__dots { margin-top: var(--space-4) }
.iris-sheet__body .iris-tut__title, .iris-sheet__body .iris-tut__desc { margin: 0 }
```
