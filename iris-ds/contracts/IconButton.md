# IconButton 계약

> 소스 기준: v1.0.18f 반영(12/4, 원본은 12/2 스냅샷) · `iris-ds/components/IconButton.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

글자 없이 아이콘 하나만 있는 정사각형 버튼.

- 쓸 때: 닫기 · 메뉴 접기 · 크게 보기 · 입력칸 안 ✕ 같이 뜻이 아이콘으로 충분한 동작. **`aria-label` 필수**.
- 쓰지 않을 때: 글자가 필요한 동작 → Button. 링크처럼 보이는 약한 동작 → TextButton. 파란 채움(`primary`)은 Button과 같은 "한 화면 하나" 규칙을 따름.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/IconButton.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.IconButton">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`). 아이콘은 `<svg><use href="#i-…"></svg>`로 넣음(Icon 부품 · 스프라이트).

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| size | enum | `medium` \| `small` | 없음 | `medium`=40(모서리 10 = `--radius-lg`, 둥글기 사다리), `small`=32(모서리 `--radius-md`). 아이콘은 20. | Variant |
| variant | enum | `primary` \| `assistive` \| `outlined` | 없음(투명 바탕) | 파랑 채움 / 약한 회색 면 / 윤곽(둥글기 10). | Variant |
| smallIcon | boolean | `true` \| `false` | false | 아이콘 14(`iris-icon-btn--icon-s`). | Boolean |
| back | boolean | `true` \| `false` | false | 뒤로가기 모양(원형 · 왼쪽 음수 여백). | Boolean |
| subtle | boolean | `true` \| `false` | false | 회색 아이콘(`--color-text-secondary`). | Boolean |
| aria-label | string | 화면 읽기 이름 | 없음(필수로 쓰기) | 소스는 필수라고 주석만 있고 코드로 막지는 않음. | Text |
| loading · disabled · type · onClick | Button과 같음 | — | — | `pressable` 공통 동작. | Boolean / 코드 전용 |
| children | node | `<svg><use href="#i-…"></svg>` | 없음 | 아이콘. | Instance swap |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 없음. `onClick`만 내보냄.
- 꺼짐 `disabled`(+`aria-disabled`), 로딩 `loading`은 Button과 같음.
- 꺼짐 모양 전용 CSS는 확인 필요(.iris-icon-btn:disabled 규칙은 따로 보이지 않음).

- 상태 색(투명 바탕 기본): 올림 `--color-fill-assistive`(.12, 전에는 .05 `--color-fill-hover-layer`라 흰 바탕에서 안 보였음) · 누름 `--color-line-default`(.16).
- 채운 변형은 바탕을 그대로 두고 어두운 층을 얹음: `primary` 올림 검정 .06 · 누름 .12, `assistive` 올림 검정 .06 · 누름 .12. `outlined`는 전용 상태 규칙이 없고 위 기본 규칙(올림 .12 · 누름 .16)을 따름.
- 종 버튼(`TopBar.Bell`, `.iris-bell`)도 올림 `--color-fill-assistive` · 누름 `--color-line-default`로 같음. 단 종은 크기 `--size-control-l` · 모서리 `--radius-sm`이라 위 크기 · 모서리 규칙(40 · 10)은 해당 없음.

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-bg-surface` · `--color-fill-assistive` · `--color-line-default`(누름) · `--color-line-focus` · `--color-text-on-primary` · `--color-text-primary` · `--color-text-secondary`
- 글자: `--text-label-strong`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--radius-full` · `--radius-lg` · `--radius-md` · `--radius-sm`
- 크기 · 여백: `--size-control-m` · `--size-control-s` · `--size-rail-item` · `--size-touch-mobile` · `--space-2` · `--space-4` · `--space-8`
- 움직임 · 층: `--motion-base`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 112행 · 아이콘 버튼 + Tooltip.Host -->
<x-import component-from-global-scope="IRIS.Tooltip.Host"><x-import component-from-global-scope="IRIS.IconButton" size="small" aria-label="메뉴 펼치기" onClick="{{ toggleSnb }}"><svg><use href="#i-sidebar"></use></svg></x-import><x-import component-from-global-scope="IRIS.Tooltip" role="tooltip">메뉴 펼치기</x-import></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.IconButton`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `aria-label` 없이 아이콘만 → 화면 읽기가 "버튼"으로만 읽음.
- `<div onclick>`에 아이콘 얹기 → `IRIS.IconButton`.

## 7. 제대로 썼는지 확인하는 법

- [ ] `aria-label`이 있는지
- [ ] `size`가 medium(40) / small(32) 중 하나인지
- [ ] 아이콘 크기를 `svg` 인라인 width로 바꾸지 않고 `smallIcon`으로 했는지
- [ ] 글자가 필요하면 Button / TextButton으로 바꿨는지
- [ ] 투명 바탕 IconButton의 올림이 `--color-fill-assistive`(.12), 누름이 `--color-line-default`(.16)인지(인라인으로 .05 같은 값을 만들지 않았는지)
- [ ] `size` 없음/`medium`일 때 모서리가 10인지(직접 `border-radius`를 주지 않았는지)

## 8. 접근성

- 키보드: Tab · Enter · Space(기본 button).
- 포커스 표시: 2px `--color-line-focus` 바깥선.
- 화면 읽기 이름: `aria-label`이 유일한 이름.
- 긴 글: 해당 없음. 아이콘 뜻 설명이 필요하면 옆의 Tooltip.Host 사용 규칙은 Tooltip 계약 참고.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| size | Size | Variant | Medium/Small |
| variant | Type | Variant |  |
| smallIcon | Small icon | Boolean |  |
| back | Back | Boolean |  |
| subtle | Subtle | Boolean |  |
| aria-label | Accessibility name | Text(속성 설명용) | 피그마에서는 레이어 이름으로 대신. 일대일 아님 |
| children | Icon | Instance swap |  |
| loading · disabled | Loading · State=Disabled | Boolean / Variant |  |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--icon-btn-size` | `auto` |

## 변경 기록
- 2026-12-04 v1.0.17z: 올림 .05(`--color-fill-hover-layer`) → `--color-fill-assistive`(.12) · 누름 `--color-line-default`(.16) · size medium(40) 모서리 10(`--radius-lg`, 사다리) · 채운 변형(primary · assistive) 누름에 어두운 .12 · 종 버튼도 같은 올림/누름. Prop 변화 없음(9번 그대로).
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
