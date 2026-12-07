# Switch

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/Switch.js`](../../iris-ds/components/Switch.js) · 계약 [`iris-ds/contracts/Switch.md`](../../iris-ds/contracts/Switch.md) · 쓰인 화면 8장 · 디자인 시스템 v1.0.20j

즉시 켜고 끄는 스위치(40×24).

## 언제 쓰나
- 쓸 때: 저장 버튼 없이 바로 적용되는 켜기/끄기 설정(예: "지정하면 안내 문자 보내기").
- 쓰지 않을 때: 폼에서 항목 선택 → Checkbox. 하나만 고르기 → Radio 계열.
- **크기 40×24**(손잡이 18 · 안쪽 3)로 고정.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<input>` · 기본 클래스 `iris-switch` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 가져온 것: role="switch" · aria-checked · checked · onCheckedChange · disabled · Space로 켜고 끔
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-switch) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| checked | boolean \| string | `true` \| `false` \| `'true'` \| `'false'` \| `''` | 없음 | 켜짐 상태(controlled). `aria-checked`가 자동으로 같이 바뀜. | Boolean(On) |
| defaultChecked | boolean |  | 없음 | uncontrolled 초기값. | Boolean |
| onChange | function |  | 없음 |  | 코드 전용 |
| onCheckedChange | function | `(checked) => …` | 없음 |  | 코드 전용 |
| disabled | boolean |  | false | 꺼짐. 전용 CSS(`:disabled`)는 보이지 않음 → 모양은 확인 필요. | Variant(State) |
| aria-label | string | 화면 읽기 이름 | 없음 | 글자가 안 붙는 부품이므로 필수로 쓰기. | Text |
| role · type | — | — | `switch` · `checkbox`(자동) | 소스가 자동으로 넣음. | — |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Switch.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Switch">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`checkInput`).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<input aria-label="켬" class="iris-switch" type="checkbox" role="switch" aria-checked="true" checked="">
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 1263행 -->
<div class="iris-org__sms"><span>지정하면 안내 문자 보내기</span><x-import component-from-global-scope="IRIS.Switch" aria-label="지정하면 안내 문자 보내기" checked="{{ op.sms }}" onChange="{{ op.smsToggle }}"></x-import></div>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Switch`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<div class="toggle">`을 직접 만들어 스위치처럼 → Switch.
- 크기를 `width:52px`로 바꿈 → 40×24 고정.
- 저장을 눌러야 적용되는 설정에 Switch → Checkbox.

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onChange`(또는 `onCheckedChange`).
- 꺼짐 `disabled`. 읽기 전용 · 오류: 없음.
- 켜짐 색 `--color-action-primary`, 꺼짐 `--color-line-default`.

### 7. 제대로 썼는지 확인하는 법

- [ ] `aria-label` 또는 옆 글자와 연결
- [ ] `checked` + `onChange` 쌍
- [ ] 즉시 적용되는 설정에만 썼는지
- [ ] 크기를 바꾸지 않았는지(40×24)

### 8. 접근성

- 키보드: Tab 이동, Space로 켜고 끔.
- 포커스 표시: 2px `--color-line-focus` 바깥선(오프셋 2).
- 화면 읽기: `role="switch"` + `aria-checked` + `aria-label`.
- 긴 글: 해당 없음(옆 글자는 화면에서).

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| checked | On | Boolean |  |
| disabled | State=Disabled | Variant |  |
| aria-label | Accessibility name | Text(레이어 이름) | 일대일 아님 |
| className · boxStyle · as · onChange | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-focus` | `#005EEB` |
| `--motion-base` | `150ms ease` |
| `--radius-full` | `9999px` |
| `--shadow-knob` | `0 1px 2px rgba(23, 23, 25, .24)` |

## 쓰인 화면

[거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-switch { appearance: none; margin: 0; width: 40px; height: 24px; border-radius: var(--radius-full); background: var(--color-line-default); position: relative; cursor: pointer; transition: background-color var(--motion-base); flex: none }
.iris-switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: var(--radius-full); background: var(--color-bg-surface); box-shadow: var(--shadow-knob); transition: transform var(--motion-base) }
.iris-switch:checked { background: var(--color-action-primary) }
.iris-switch:checked::after { transform: translateX(16px) }
.iris-switch:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
```
