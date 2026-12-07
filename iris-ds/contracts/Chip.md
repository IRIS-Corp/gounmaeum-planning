# Chip 계약

> 소스 기준: v1.0.18f 반영(12/4, 원본은 12/2 스냅샷) · `iris-ds/components/Chip.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

누르면 값이 고르거나 풀리는 작은 알약 버튼(필터 · 적용된 조건 · 건수 필터).

- 쓸 때: 필터 켜고 끄기(`aria-pressed`), 적용된 조건 표시 + ✕로 빼기(`variant="applied"`), 상태별 건수 필터(`variant="count"`).
- 쓰지 않을 때: 하나만 고르는 설정 → Radio · RadioCard · SegmentedControl. 눌리지 않는 상태 표시 → Badge.
- 여러 개는 `Chip.Group`(줄바꿈 · 간격 8)으로 묶음.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Chip.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Chip">` · `IRIS.Chip.Group`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`). 같은 파일에 `Chip.Group`.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| variant | enum | `applied` \| `count` | 없음(기본 칩) | `applied` = 파란 연한 바탕(적용됨). `count` = 윤곽 + 안에 건수. | Variant |
| size | enum | `large` | 없음(32) | `large` = 높이 40. 글자: 12/4 설계는 14/500(고름 600, `--text-role-chip`, v1.0.17a)이나, 현재 소스는 뒤쪽 규칙(`.iris-chip.iris-chip--l`, 약 2116행)이 `--text-nav`(16/500, 고름도 500)로 덮어씀 → 확인 필요. | Variant |
| active | boolean | `true` \| `false` | 없음 | `aria-pressed`로 바뀜(`"true"`/`"false"`). 직접 `aria-pressed`를 주면 그것이 우선. | Boolean(Selected) |
| disabled · loading · type · onClick | Button과 같음 | — | — | `pressable` 공통 동작. | Boolean / 코드 전용 |
| children | node | 글자 · `<svg>` · 건수 `<span class="iris-chip__count…">` | 없음 | 건수 색 클래스: `--danger` · `--warning` · `--plain` · `--accent`(화면에서 붙임). | Text + Slot |
| Chip.Group | 하위 부품 | — | — | `div.iris-chips`. `role="group"` + `aria-label`은 화면에서 넣음. | Slot(칩 목록) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `active`(또는 `aria-pressed`) + `onClick`. Chip은 스스로 켜짐을 바꾸지 않음.
- 꺼짐 `disabled`, 로딩 `loading`은 Button과 같음.
- 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-bg-row-hover` · `--color-bg-surface` · `--color-fill-assistive` · `--color-line-default` · `--color-selected-bg` · `--color-selected-bg-strong` · `--color-selected-line` · `--color-text-accent` · `--color-text-danger` · `--color-text-primary` · `--color-text-secondary` · `--color-text-warning`
- 글자: `--font-weight-bold` · `--font-weight-medium` · `--font-weight-semibold` · `--letter-spacing-chip` · `--letter-spacing-text-btn` · `--text-label-medium` · `--text-label-strong` · `--text-nav`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--radius-lg` · `--radius-md`
- 크기 · 여백: `--size-control-m` · `--size-control-s` · `--space-12` · `--space-16` · `--space-2` · `--space-4` · `--space-6` · `--space-8`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

- 역할 토큰 `--text-role-chip`(= `--text-label-medium` 14/500/20)이 `.iris-chip--l`(712행)에 쓰였으나 뒤쪽 규칙이 `--text-nav`로 덮어써 **실제 적용 여부 확인 필요**(고름 600도 소스에서 못 찾음).

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 551행 · 한 줄 고르기 칩(큰 크기) -->
<x-import component-from-global-scope="IRIS.Chip.Group" role="group" aria-label="{{ relLabel }}"><sc-for list="{{ relChips }}" as="c"><x-import component-from-global-scope="IRIS.Chip" size="large" id="{{ c.id }}" aria-pressed="{{ c.on }}" onClick="{{ c.pick }}">{{ c.label }}</x-import></sc-for></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Chip`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- 선택 상태를 `class="on"`으로 직접 → `aria-pressed` / `active`.
- 하나만 골라야 하는데 Chip 여러 개 → Radio 계열.

## 7. 제대로 썼는지 확인하는 법

- [ ] 켜짐 상태가 `aria-pressed`(또는 `active`)로 표현되는지
- [ ] 여러 개는 `Chip.Group` + `aria-label`
- [ ] 적용 칩은 ✕ 아이콘이 있고 `aria-label`에 "○○ 조건 빼기" 같은 설명이 있는지
- [ ] 한 줄 알약 크기(32 / 40)를 지켰는지

## 8. 접근성

- 키보드: Tab 이동, Enter · Space로 누름. 방향키 이동은 없음(각 칩이 Tab 정지점).
- 포커스 표시: `:focus-visible` 바깥선.
- 화면 읽기 이름: 글자 + `aria-pressed`(눌림 상태). 적용 칩은 `aria-label` 권장.
- 긴 글: 한 줄. 잘리면 Tooltip.Host.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| variant | Type | Variant | Default/Applied/Count |
| size | Size | Variant | Default(32)/Large(40) |
| active | Selected | Boolean | 코드는 `aria-pressed` |
| disabled · loading | State=Disabled · Loading | Variant / Boolean |  |
| children(글자) | Label | Text |  |
| children(건수 · ✕) | Count · Remove icon | Text / Instance swap | 건수 색은 클래스라 피그마에서는 Variant로 표현(일대일 아님) |
| Chip.Group | Chip group | Slot | 별도 하위 부품 |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변경 기록
- 2026-12-04 v1.0.17a: 큰 칩(size l) 글자를 14/500(고름 600, `--text-role-chip`)으로 바꾸는 규칙 반영. 확인 필요: 소스 뒤쪽 규칙(약 2116행)이 16/500(`--text-nav`)으로 덮어써 실제 화면 값이 다를 수 있고, 고름 600은 소스에서 찾지 못함.
- 2026-12-04 v1.0.18h: 큰 크기(l)를 덮어쓰던 뒤쪽 --text-nav 규칙 지움 → 14/500, 고름 600(1600에서 관계 칩 14/500 · 고름 14/600 확인). 앞의 '확인 필요' 해결.
