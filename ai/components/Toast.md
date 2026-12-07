# Toast

> 분류 **5 떠 있는 층** · 소스 [`iris-ds/components/Toast.js`](../../iris-ds/components/Toast.js) · 계약 [`iris-ds/contracts/Toast.md`](../../iris-ds/contracts/Toast.md) · 쓰인 화면 0장 · 디자인 시스템 v1.0.20j

작업 결과를 잠깐 알려 주는 아래쪽 검은 알림 줄(되돌리기 버튼 자리 포함).

## 언제 쓰나
- 쓸 때: "저장했어요" 같은 가벼운 결과 알림(+ "되돌리기").
- 쓰지 않을 때: 반드시 읽어야 하는 안내 · 오류 → Notice(화면에 남음). 확인이 필요한 질문 → Modal.
- 좌우 여백: 글만 있을 때 왼쪽 20 · 오른쪽 20(위아래 12). 버튼(TextButton)이 있으면(`:has(.iris-btn)`) 왼쪽 20 · 오른쪽 12 + 버튼 안쪽 8 = 글 끝에서 20, 위아래 8(버튼 32 + 16 = 높이 48).
- 폭 · 길이: 최대 폭 560, 글은 **두 줄까지**(넘치면 …), 버튼은 줄어들지 않음.
- 문구: 끝은 '~요'(예: '저장했어요', '인증번호를 다시 보냈어요'). 이것은 쓰는 쪽(화면) 글 규칙이며 CSS · 부품이 막지는 않음.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-toast` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 가져온 것: role="status" · aria-live="polite" · 되돌리기 버튼 자리(children)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-toast) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| children | node | 글자 + (선택) `IRIS.TextButton` | 없음 | 알림 글과 되돌리기 버튼 자리. | Text + Slot(Action) |
| role | string |  | `status`(비었을 때 자동) | 소스가 자동으로 넣음. | — |
| aria-live | string |  | `polite`(비었을 때 자동) | 소스가 자동으로 넣음. | — |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Toast.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Toast">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`. 되돌리기는 TextButton을 children으로 넣음.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-toast iris-toast--action" role="status" aria-live="polite"><span class="iris-toast__msg">승인했어요</span><button class="iris-btn iris-btn--text" type="button">되돌리기</button></div>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 2264행 -->
<x-import component-from-global-scope="IRIS.Toast">{{ toastMsg }}<sc-if value="{{ toastHasUndo }}"><x-import component-from-global-scope="IRIS.TextButton" onClick="{{ toastUndo }}">되돌리기</x-import></sc-if></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Toast`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `alert()` · 직접 만든 검은 `div` 알림 → Toast.
- Toast 안에 파란 채움 Button → 되돌리기는 TextButton.
- 안내 문구가 중요한데 Toast만 사용 → 사라지므로 Notice.

### 4. 동작 제어

- 값 없음. 켜고 끄기(보이기 · 숨기기)와 자동 사라짐 시간은 화면 쪽이 `sc-if`로 처리(부품에는 타이머가 없음. 시간값은 확인 필요).
- 안의 TextButton은 `.iris-toast .iris-btn--text` 규칙으로 흰 글자. 렌더 함수가 문자열 children을 `.iris-toast__msg`(두 줄 말줄임)로 감싸고, 마지막 자식이 문자열이 아니면 동작 자리로 따로 둠.
- 꺼짐 · 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `IRIS.Toast`인지(직접 만든 검은 상자 아님)
- [ ] 글이 두 줄 안에 들어가고 끝이 '~요'인지
- [ ] 되돌리기가 있다면 TextButton인지
- [ ] 화면 읽기용 `role="status"`가 살아 있는지(덮어쓰지 않음)

### 8. 접근성

- 키보드: 안의 되돌리기 TextButton은 Tab으로 닿음. Toast 자체는 포커스를 받지 않음.
- 화면 읽기: `role="status"` + `aria-live="polite"`로 새 알림이 읽힘.
- Esc · 자동 닫기: 부품에 없음 → 확인 필요.
- 긴 글: 최대 폭 560에서 두 줄까지(그 뒤 …), 높이 최소 48. 길면 문구를 줄이기.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| children(글) | Message | Text |  |
| children(되돌리기) | Action | Slot + Boolean(Show action) | TextButton 인스턴스 |
| role · aria-live | — | — | 코드 전용(자동) |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-text-on-primary` | `#FFFFFF` |
| `--iris-ink-900` | `#171719` |
| `--iris-ls` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-label` | `-0.008em` |
| `--radius-xl` | `12px` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--size-control-l` | `48px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-role-toast` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-toast` | `1400` |

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-toast { display: inline-flex; align-items: center; gap: var(--space-16); box-sizing: border-box; min-height: var(--size-control-l); max-width: 560px; padding: var(--space-12) var(--space-20); border-radius: var(--radius-xl); background: var(--iris-ink-900); color: var(--color-text-on-primary); font: var(--text-role-toast); box-shadow: var(--shadow-floating); z-index: var(--z-toast) }
.iris-toast { --btn-flex: none; --btn-text-color: var(--color-text-on-primary) }
.iris-toast.iris-toast--action { padding: var(--space-8) var(--space-12) var(--space-8) var(--space-20) }
.iris-toast__msg { min-width: 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; text-wrap: pretty }
:where(.iris, .iris *, .iris-modal, .iris-modal *, .iris-popover, .iris-popover *, .iris-sheet, .iris-sheet *, .iris-toast, .iris-toast *) { letter-spacing: var(--iris-ls, normal) }
:where(.iris-modal, .iris-popover, .iris-sheet, .iris-toast) { --iris-ls: var(--letter-spacing-label) }
```
