# Switch 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Switch.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

즉시 켜고 끄는 스위치(40×24).

- 쓸 때: 저장 버튼 없이 바로 적용되는 켜기/끄기 설정(예: "지정하면 안내 문자 보내기").
- 쓰지 않을 때: 폼에서 항목 선택 → Checkbox. 하나만 고르기 → Radio 계열.
- **크기 40×24**(손잡이 18 · 안쪽 3)로 고정.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Switch.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Switch">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`checkInput`).

## 3. 속성 표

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

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onChange`(또는 `onCheckedChange`).
- 꺼짐 `disabled`. 읽기 전용 · 오류: 없음.
- 켜짐 색 `--color-action-primary`, 꺼짐 `--color-line-default`.

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-bg-surface` · `--color-line-default` · `--color-line-focus`
- 모양(둥글기 · 테두리 · 그림자): `--radius-full` · `--shadow-knob`
- 움직임 · 층: `--motion-base`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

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

## 7. 제대로 썼는지 확인하는 법

- [ ] `aria-label` 또는 옆 글자와 연결
- [ ] `checked` + `onChange` 쌍
- [ ] 즉시 적용되는 설정에만 썼는지
- [ ] 크기를 바꾸지 않았는지(40×24)

## 8. 접근성

- 키보드: Tab 이동, Space로 켜고 끔.
- 포커스 표시: 2px `--color-line-focus` 바깥선(오프셋 2).
- 화면 읽기: `role="switch"` + `aria-checked` + `aria-label`.
- 긴 글: 해당 없음(옆 글자는 화면에서).

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| checked | On | Boolean |  |
| disabled | State=Disabled | Variant |  |
| aria-label | Accessibility name | Text(레이어 이름) | 일대일 아님 |
| className · boxStyle · as · onChange | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.
