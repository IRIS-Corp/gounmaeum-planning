# Radio 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Radio.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

같은 `name`끼리 묶여 하나만 고르는 동그란 선택칸(글자까지 누르는 영역).

- 쓸 때: 짧은 보기 중 하나(예: 적용 시점). 보기가 몇 개 안 되고 한눈에 보여야 할 때.
- 쓰지 않을 때: 설명이 붙은 큰 카드 → RadioCard. 목록 줄형(가격 · 보조 글) → RadioRow. 보기 많음 → Select. 켜고 끄기 → Switch · Checkbox.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Radio.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Radio">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`checkInput`).

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| checked | boolean \| string |  | 없음 | 선택됨(controlled). | Boolean(Selected) |
| defaultChecked | boolean |  | 없음 | uncontrolled 초기값. | Boolean |
| name | string |  | 없음 | 같은 이름끼리 한 묶음(방향키 이동은 기본 radio 동작). | 코드 전용 |
| onChange | function |  | 없음 |  | 코드 전용 |
| onCheckedChange | function | `(checked) => …` | 없음 |  | 코드 전용 |
| disabled | boolean |  | false | 회색 칸. | Variant(State) |
| inputClassName | string |  | 없음 | `<input>` 클래스. | 코드 전용 |
| children | node | 라벨 글 | 없음 |  | Text(Label) |
| wrap* | — | — | 없음 | 바깥 요소 속성. | 코드 전용 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onChange`. 묶음은 `name`으로.
- 꺼짐 `disabled`. 오류 · 읽기 전용 모양: 없음.

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-bg-disabled` · `--color-bg-surface` · `--color-line-default` · `--color-line-focus`
- 글자: `--text-body`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--border-selected` · `--radius-full`
- 크기 · 여백: `--size-check` · `--size-control-s` · `--size-touch-mobile` · `--space-12` · `--space-16` · `--space-8`
- 움직임 · 층: `--motion-base` · `--motion-fast`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 1770행 -->
<div role="radiogroup" aria-label="적용 시점" class="iris-pol__when"><sc-for list="{{ pol.when }}" as="o"><x-import component-from-global-scope="IRIS.Radio" as="label" name="pol-when" checked="{{ o.on }}" onChange="{{ o.pick }}">{{ o.label }}</x-import></sc-for></div>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Radio`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<input type="radio">` 직접 사용 → Radio.
- `name` 없이 여러 개 → 묶음이 안 됨.
- 한 묶음에 Radio와 Chip을 섞음.

## 7. 제대로 썼는지 확인하는 법

- [ ] 같은 묶음에 같은 `name`
- [ ] 묶음에 `role="radiogroup"` + `aria-label`
- [ ] `as="label"`로 글자까지 눌리는지
- [ ] `checked` + `onChange` 쌍

## 8. 접근성

- 키보드: Tab으로 묶음에 들어가고 방향키로 이동(기본 radio 동작), Space로 선택.
- 포커스 표시: 2px `--color-line-focus` 바깥선.
- 화면 읽기 이름: 라벨 글자 + 묶음 `aria-label`.
- 긴 글: 줄바꿈.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| checked | Selected | Boolean |  |
| disabled | State=Disabled | Variant |  |
| children | Label | Text |  |
| name · as · className · boxStyle · wrap* · onChange | — | — | 코드 전용(name은 피그마에 없음) |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--check-row-min` | `var(--size-control-s` |
| `--radio-pos` | `static` |
| `--radio-top` | `auto` |
| `--radio-right` | `auto` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
