# Tooltip 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Tooltip.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

가리키거나 포커스하면 보이는 짧은 설명 말풍선(`Tooltip`) + 그것을 붙이는 감싸개(`Tooltip.Host`).

- 쓸 때: **잘린(말줄임) 글의 전체 내용**을 보여 줄 때(`Tooltip.Host truncated`: 실제로 잘렸을 때만 보임).
- 쓰지 않을 때: 중요한 안내 · 오류 문구 → 화면에 글자로 직접(Notice). 클릭해서 여는 내용 → Popover. 글이 안 잘렸는데 습관으로 붙이지 않음.
- 현재 소스 화면에는 IconButton 이름 보이기 · 잠긴 Checkbox 이유에도 쓰인 곳이 있음(index.html 103 · 112 · 631행). "잘린 글에만" 규칙과의 관계는 확인 필요.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Tooltip.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Tooltip">` · `IRIS.Tooltip.Host`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`useId` · `compose`). 같은 파일에 `Tooltip.Host`.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| (Tooltip) children | node | 짧은 글 | 없음 | `role="tooltip"` · `id`(자동 `iris-tip-N`)가 자동으로 붙음. 최대 폭 280. | Text |
| (Host) placement | enum | `bottom` | 없음(위쪽) | `bottom`이면 아래로 열림(`is-below`). | Variant |
| (Host) truncated | boolean | `true` \| `false` | false | `true`이면 올릴 때 대상 글이 실제로 잘렸을 때만(scrollWidth > clientWidth) 보임. | Boolean |
| (Host) children | node | 대상 요소 + `IRIS.Tooltip` | 없음 | 첫 비-Tooltip 자식 = 대상. 대상에 `aria-describedby` 자동 연결(Tooltip `id`). | Slot(대상) + Text(말풍선) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 · 이벤트 없음. 보임 여부는 CSS(올림 · 포커스) + `truncated` 계산으로만 결정(지연 `--motion-tooltip-delay`).
- 꺼짐 · 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

- 색: `--color-text-on-primary`
- 글자: `--font-weight-regular` · `--text-caption`
- 모양(둥글기 · 테두리 · 그림자): `--radius-sm`
- 크기 · 여백: `--space-6` · `--space-8`
- 움직임 · 층: `--motion-fast` · `--motion-tooltip-delay` · `--z-popover`
- Atomic 직접 참조(Semantic 이름 없음): `--iris-ink-900`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.
> `--iris-*`는 Atomic 값을 바로 쓰는 자리입니다. Semantic 이름으로 바꿀지는 `docs/token-decisions.md`에서 확인 필요.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 112행 -->
<x-import component-from-global-scope="IRIS.Tooltip.Host"><x-import component-from-global-scope="IRIS.IconButton" size="small" aria-label="메뉴 펼치기" onClick="{{ toggleSnb }}"><svg><use href="#i-sidebar"></use></svg></x-import><x-import component-from-global-scope="IRIS.Tooltip" role="tooltip">메뉴 펼치기</x-import></x-import>
```
잘린 글은 `<x-import component-from-global-scope="IRIS.Tooltip.Host" truncated="true">` 안에 글 요소 + Tooltip을 넣음.

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Tooltip`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `title="…"` 속성으로 대신하기 → Tooltip.Host.
- 말풍선을 `position:absolute` 직접 위치 지정 → Host가 위치를 잡음.
- 안 잘리는 글에 `truncated` 없이 Tooltip 붙이기 → 규칙상 잘린 글에만.

## 7. 제대로 썼는지 확인하는 법

- [ ] Tooltip이 `Tooltip.Host` 안에 있는지
- [ ] 잘린 글이면 `truncated`를 켰는지
- [ ] Tooltip 안 글이 짧은지(한두 줄)
- [ ] 대상이 포커스를 받을 수 있는지(키보드로도 보이게)
- [ ] Tooltip에만 있는 중요한 정보가 없는지

## 8. 접근성

- 키보드: 대상에 Tab 포커스가 오면 보임(`:focus-within`).
- 포커스 표시: Tooltip은 포커스를 받지 않음.
- 화면 읽기: Tooltip `role="tooltip"` + 대상 `aria-describedby`.
- Esc로 닫기: 소스에 없음 → 확인 필요.
- 긴 글: 최대 폭 280, 안에서 줄바꿈(말줄임 없음).

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| (Tooltip) children | Text | Text |  |
| (Host) placement | Placement | Variant | Top/Bottom |
| (Host) truncated | Only when truncated | Boolean | 피그마에는 동작이 없어 메모로만 둠(일대일 아님) |
| (Host) children | Target | Slot | 대상 컴포넌트를 끼움 |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--tip-display` | `inline-block` |
| `--tip-pos` | `static` |
| `--tip-top` | `auto` |
| `--tip-bottom` | `auto` |
| `--tip-left` | `auto` |
| `--tip-tf` | `none` |
| `--tip-w` | `auto` |
| `--tip-z` | `auto` |
| `--tip-op` | `1` |
| `--tip-vis` | `visible` |
| `--tip-pe` | `auto` |
| `--tip-tr` | `none` |
| `--tip-delay` | `0s` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
