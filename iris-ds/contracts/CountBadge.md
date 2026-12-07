# CountBadge 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/CountBadge.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

숫자 개수를 동그란 알약으로 보여 주는 부품(99를 넘으면 `99+`).

- 쓸 때: 사이드 메뉴 항목 옆 처리할 건수. 처리 필요 = `color="danger"`(빨강).
- 쓰지 않을 때: 글자 상태 → Badge. 점만 → Badge.Dot.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/CountBadge.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.CountBadge">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`. 다른 부품 의존 없음.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| color | enum | `danger` | 없음(회색) | 처리 필요 = 빨강 바탕 · 흰 글자. | Variant |
| maxCount | number \| string | 숫자 | `99` | 숫자 children이 이 값보다 크면 `{maxCount}+`로 표시. | Text(숫자 상한) 또는 코드 전용 |
| children | node | 숫자 · 글자 | 없음 | 숫자가 아니면 그대로 보임. | Text |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 · 이벤트 없음. 꺼짐 · 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

- 색: `--color-bg-surface` · `--color-text-danger` · `--color-text-on-primary`
- 글자: `--letter-spacing-caption` · `--text-count`
- 모양(둥글기 · 테두리 · 그림자): `--radius-full`
- 크기 · 여백: `--size-count` · `--space-6`
- Atomic 직접 참조(Semantic 이름 없음): `--iris-gray-150` · `--iris-ink-700`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.
> `--iris-*`는 Atomic 값을 바로 쓰는 자리입니다. Semantic 이름으로 바꿀지는 `docs/token-decisions.md`에서 확인 필요.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 105행 · 사이드 메뉴 건수 -->
<sc-if value="{{ n.hasCount }}"><x-import component-from-global-scope="IRIS.CountBadge" dc-props="{{ n.countProps }}">{{ n.count }}</x-import></sc-if>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.CountBadge`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<span>`에 숫자를 넣고 `border-radius:50%`로 직접 만들기 → CountBadge.
- 건수를 `"100+"` 글자로 직접 적기 → 숫자를 넣고 `maxCount`에 맡김.

## 7. 제대로 썼는지 확인하는 법

- [ ] 숫자가 `children`으로 들어가는지(글자 `"99+"` 직접 입력 아님)
- [ ] 처리 필요인 건수에만 `danger`를 썼는지
- [ ] 앞뒤 메뉴 글자가 있는 부모에서 읽기 이름이 자연스러운지

## 8. 접근성

- 키보드: 해당 없음.
- 화면 읽기: 숫자만 읽힘. 뜻이 부족하면 부모의 `aria-label`에 "처리할 건 3건"처럼 같이 적음(index.html 85행 방식).
- 긴 글: 해당 없음(`maxCount`로 자리 고정).

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| color | Type | Variant | Default(회색)/Danger |
| maxCount | Max count | Text(숫자) | 코드는 계산, 피그마는 "99+" 보기 하나로 둠(일대일 아님) |
| children | Count | Text |  |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--count-line` | `none` |
| `--count-pos` | `static` |
| `--count-top` | `auto` |
| `--count-left` | `auto` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
