# RadioRow 계약

> 소스 기준: v1.0.18f 반영(12/4, 원본은 12/2 스냅샷) · `iris-ds/components/RadioRow.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

목록 줄 하나가 곧 선택지(점 + 이름 + 배지 + 오른쪽 값). 창 안 "하나 고르기" 목록용.

- 쓸 때: 화환 상품 · 결제 수단 · 주소 결과처럼 줄로 이어진 선택지. 오른쪽에 가격 · 보조 글(`side`), 아래 줄 설명(`sub`).
- 쓰지 않을 때: 카드형 → RadioCard. 짧은 글 → Radio. 목록 줄이 아니라 이동만 하는 줄 → ListRow.
- 반드시 `RadioRow.List`(`role="radiogroup"`) 안에 넣음.

- **부고장 테마 줄(v1.0.18c)은 `IRIS.RadioRow`가 아니라 화면 전용 조합**입니다: `index.html` 1343줄의 `<div class="iris-sd__row iris-sd__trow" role="radio" aria-checked>`(+ 안의 `IRIS.Radio`). `RadioRow.js`에는 썸네일 · 보조 버튼 Prop이 없음 → 아래 규칙은 이 화면 조합의 모양이며 확인 필요: RadioRow 부품으로 올릴지.
  - 라디오 = 왼쪽, 줄 가운데 높이 · 썸네일 72×96(`iris-sd__tthumb`, `aria-hidden`) · 이름 16/600(`--text-role-row-title`) + 설명 14 회색 · 설명 아래 4 간격에 TextButton `크게 보기 ›`(클릭 시 `stopPropagation`이라 선택은 안 바뀜).
  - 고른 줄 = `--color-selected-bg` 바탕 + 썸네일 테두리 파랑 1.5. 오른쪽 ✓는 없음(`iris-sd__tcheck` 클래스는 CSS에 남았으나 쓰이지 않음).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/RadioRow.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.RadioRow">` · `IRIS.RadioRow.List`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rove` · `compose`). 같은 파일에 `RadioRow.List`.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| checked | boolean | `true` \| `false` | false | 선택됨. `aria-checked` + 점 채움. 선택된 줄만 `tabIndex=0`(나머지 -1). | Boolean(Selected) |
| off | boolean | `true` \| `false` | false | 선택 불가(투명도 .4 + `aria-disabled="true"`, 누르면 무시). `disabled`가 아니라 `off`를 씀. | Boolean(Off) |
| side | node | 가격 · 보조 글 | 없음 | 오른쪽 값(숫자 모양 고정 폭). | Text |
| badge | node | `IRIS.Badge` 등 | 없음 | 이름 옆(또는 `sub` 있으면 이름 줄 안) 배지 자리. | Slot(Badge) |
| sub | node \| string | 아래 줄 설명 | 없음 | 있으면 두 줄 줄(`iris-rrow--sub`, 최소 높이 64). 한 줄 말줄임. | Text + Boolean |
| onClick | function | 줄 누름 | 없음 | 선택 바꾸기는 부모가 함(`checked`를 바꿈). | 코드 전용 |
| children | node | 이름 | 없음 |  | Text(Name) |
| (List) children | node | `RadioRow`들 | 없음 | `RadioRow.List`: `div.iris-rlist`, `role="radiogroup"`(`aria-label`은 화면에서 넣음), ↑↓ · Home · End로 이동하면서 선택(`activate`). | Slot(Rows) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.


### 썸네일 변형 (v1.0.18h)
| Prop | 타입 | 값 | 기본값 | 설명 | Figma 속성(제안) |
|---|---|---|---|---|---|
| thumb | boolean | true · false | false | 썸네일 모양(라디오 → 썸네일 → 이름 · 설명 → 보조 동작). 줄은 div(role=radio), Enter · Space로 고름 | Variant `Type=Thumb` |
| children | node | 썸네일 내용 | 없음 | thumb일 때 썸네일 자리(aria-hidden) | Slot `Thumbnail` |
| actionLabel · actionAria · onAction | string · string · function | 예 '크게 보기 ›' | 없음 | 설명 아래 4 보조 동작(TextButton). 눌러도 고름은 안 바뀜 | Text `Action` + Boolean `Has action` |
바른 예: 설정 › 발송 설정 › 부고장 테마(라이트 · 한지 / 다크 · 먹). 고른 줄 = --color-selected-bg + 썸네일 테두리 1.5 파랑, 오른쪽 ✓ 없음.

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onClick`. 안에 상태 없음.
- 꺼짐: `off`(`aria-disabled`). 건너뛰고 방향키 이동도 안 함.
- 읽기 전용 · 오류: 없음. 기본 태그는 `button`이지만 `role="radio"`.

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-bg-surface` · `--color-line-default` · `--color-line-divider` · `--color-line-focus` · `--color-text-primary` · `--color-text-secondary`
- 글자: `--text-body-strong` · `--text-label` · `--text-nav`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--border-selected` · `--radius-full` · `--radius-lg`
- 크기 · 여백: `--size-check` · `--size-rail-item` · `--space-12` · `--space-16` · `--space-2` · `--space-20` · `--space-6` · `--space-8`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 1532행 -->
<x-import component-from-global-scope="IRIS.RadioRow.List" aria-label="화환 상품"><sc-for list="{{ prodCards }}" as="pc"><x-import component-from-global-scope="IRIS.RadioRow" checked="{{ pc.on }}" off="{{ pc.off }}" side="{{ pc.price }}" badge="{{ pc.badge }}" onClick="{{ pc.pick }}">{{ pc.name }}</x-import></sc-for></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.RadioRow`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `List` 없이 RadioRow만 나열 → 방향키 · `radiogroup`이 빠짐.
- 줄마다 `<button>`과 동그라미를 직접 그림 → RadioRow.
- 선택 불가를 `disabled`로 → `off`.

## 7. 제대로 썼는지 확인하는 법

- [ ] `RadioRow.List` + `aria-label`
- [ ] 한 번에 한 줄만 `checked`
- [ ] 선택 불가는 `off`
- [ ] 가격은 `side`, 배지는 `badge`, 설명은 `sub`
- [ ] 방향키 ↑↓로 이동되는지

## 8. 접근성

- 키보드: Tab으로 선택된 줄에 들어감, ↑↓ · Home · End로 이동하며 선택(`aria-disabled` 줄은 건너뜀). 선택은 Enter · Space로도(button).
- 포커스 표시: 줄 안쪽 2px `--color-line-focus` 바깥선(오프셋 -2).
- 화면 읽기: `role="radio"` + `aria-checked`, 묶음 `role="radiogroup"`.
- 긴 글: 이름 `min-width:0`로 줄어듦, `sub`는 한 줄 말줄임.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| checked | Selected | Boolean |  |
| off | Off | Boolean |  |
| children | Name | Text |  |
| side | Side value | Text + Boolean |  |
| badge | Badge | Slot(Badge 인스턴스) + Boolean |  |
| sub | Sub text | Text + Boolean |  |
| RadioRow.List | Radio row list | Slot | 별도 하위 부품 |
| onClick · as · className · boxStyle | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

> 부고장 테마 줄을 부품으로 올릴 때의 Figma 제안(코드 Prop은 아직 없음): `Thumbnail`(Slot, 72×96, 읽기 숨김) · `Description`(Text) · `Action`(Slot, TextButton `크게 보기 ›`) · `Selected`(Boolean, 바탕 `--color-selected-bg` + 썸네일 테두리 1.5).

## 변경 기록
- 2026-12-04 v1.0.18c: 부고장 테마 줄(라디오 왼쪽 · 썸네일 72×96 · 이름 16/600 + 설명 14 · 아래 4 `크게 보기 ›` · 고른 줄 selected-bg + 썸네일 파랑 1.5 · 오른쪽 ✓ 없음)을 문서화. 단 이 줄은 `IRIS.RadioRow`가 아니라 화면 전용 `iris-sd__trow` 조합이라 RadioRow Prop 변화 없음(확인 필요: 부품 승격 여부).
- 2026-12-04 v1.0.18h: 썸네일 변형(thumb · children · actionLabel/onAction) 부품에 더함 — 부고장 테마가 화면 전용 클래스(.iris-sd__trow) 대신 이 부품을 씀(앞의 '확인 필요' 해결).
