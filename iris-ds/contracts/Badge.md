# Badge 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Badge.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

상태를 짧은 글자로 보여 주는 작은 라벨(+ 처리가 필요하다는 점 `Badge.Dot`).

- 쓸 때: "신규" · "임박" · "기본" 같은 상태 · 구분 표시. 색은 뜻으로 고름: `danger` · `warning` · `neutral` · `success`.
- 쓰지 않을 때: 숫자 개수 → CountBadge. 눌러서 고르는 것 → Chip. 눌리지 않는 부품임.
- `Badge.Dot`: 처리해야 할 항목 옆 작은 점.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Badge.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Badge">` · `IRIS.Badge.Dot`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`. 하위 `Badge.Dot`도 같은 파일.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| color | enum | `danger` \| `warning` \| `neutral` \| `success` | 없음(색 클래스 없음) | 상태 색(바탕 + 글자 쌍). | Variant |
| size | enum | `small` | 없음(24) | `small` = 높이 20 · 둥글기 4(`iris-badge--sm`). | Variant |
| children | node | 짧은 글 | 없음 | 줄바꿈 금지(`white-space: nowrap`). | Text |
| Badge.Dot | 하위 부품 | — | — | `.iris-dot`. `aria-label`이 없으면 자동 `aria-hidden="true"`. 위치는 화면에서 클래스로 잡음. | Boolean(Show dot) 또는 별도 컴포넌트 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 · 이벤트 없음(보여 주기만). 꺼짐 · 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

- 색: `--color-status-danger-bg` · `--color-status-danger-text` · `--color-status-neutral-bg` · `--color-status-neutral-text` · `--color-status-success-bg` · `--color-status-success-text` · `--color-status-warning-badge` · `--color-status-warning-bg` · `--color-status-warning-text` · `--color-text-danger` · `--color-text-primary` · `--color-text-secondary`
- 글자: `--letter-spacing-badge` · `--letter-spacing-caption` · `--letter-spacing-label` · `--text-caption`
- 모양(둥글기 · 테두리 · 그림자): `--radius-badge-s` · `--radius-full` · `--radius-md` · `--radius-sm`
- 크기 · 여백: `--size-badge` · `--size-count` · `--space-2` · `--space-4` · `--space-6` · `--space-8`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 265행 · 점 + 배지 -->
<span style="position:relative;display:inline-flex"><sc-if value="{{ r.dot }}"><x-import component-from-global-scope="IRIS.Badge.Dot" class-name="iris-row__dot"></x-import></sc-if><x-import component-from-global-scope="IRIS.Badge" dc-props="{{ r.badgeProps }}">{{ r.badge }}</x-import></span>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Badge`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<span style="background:#FFE5E5;color:red">` 같은 색 라벨 → `color="danger"`.
- 숫자 알림을 Badge로 → CountBadge.

## 7. 제대로 썼는지 확인하는 법

- [ ] `color`가 상태 뜻과 맞는지(위험=danger, 주의=warning, 보통=neutral, 완료=success)
- [ ] 한 줄 짧은 글인지
- [ ] 숫자 개수면 CountBadge로 바꿨는지

## 8. 접근성

- 키보드: 해당 없음(포커스 안 받음).
- 화면 읽기: 글자가 그대로 읽힘. 색만으로 뜻을 전하지 않도록 글자를 꼭 넣음.
- Badge.Dot은 장식(`aria-hidden`). 뜻이 있으면 `aria-label`.
- 긴 글: 줄바꿈 금지, 길면 줄여 쓰기.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| color | Status | Variant | Danger/Warning/Neutral/Success |
| size | Size | Variant | Default(24)/Small(20) |
| children | Label | Text |  |
| Badge.Dot | Dot | 별도 컴포넌트(또는 Boolean) | 코드가 별도 하위 부품이라 일대일 아님 |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--badge-mt` | `0` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
