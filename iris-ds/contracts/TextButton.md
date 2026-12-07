# TextButton 계약

> 소스 기준: v1.0.18f 반영(12/4, 원본은 12/2 스냅샷) · `iris-ds/components/TextButton.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

배경 없이 글자만 있는 약한 동작 버튼(파란 글자가 기본).

- 쓸 때: "전체 보기 ›" · "더 보기" · "되돌리기" · "지우기" 같은 보조 동작이나 이동 링크.
- 기본 = **파란 글자**. 오른쪽 `›`(chevron, `#i-chev`)은 **다른 화면으로 이동**할 때만 붙임.
- 약한 동작(지우기 · 해제 · 되돌리기)은 `color="assistive"`(회색 글자).
- 쓰지 않을 때: 주 동작 → Button. 아이콘만 → IconButton.

- 접는 줄(`더 입력하기 ⌄` / `접기 ⌃`, 2단계의 접힌 줄 `[변경 ⌄]` 등)은 이동이 아니므로 `color="assistive"`(회색)로 씀. `›`는 **다른 화면으로 이동**할 때만, 펼침 · 접힘은 `⌄`(`#i-chev-down`) · `⌃`(`#i-chev-up`).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/TextButton.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.TextButton">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`). 다른 부품 의존 없음.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| size | enum | `large` \| `medium` \| `small` \| `xsmall` | 없음 | CSS `.iris-btn--text`가 높이 32 · 글자 14/600으로 고정해서 실제 모양은 같음. 크기 클래스를 넣을 때의 효과는 확인 필요. | Variant |
| color | enum | `primary` \| `assistive` | `primary`(클래스 없이 파랑) | `assistive` = 회색 글자(`--color-text-secondary`). 올림 `--color-fill-neutral`(.08, 전에는 .05) · 누름 `--color-fill-assistive`(.12). 기본(파랑)은 올림 `--color-selected-bg` · 누름 `--color-selected-bg-strong`. | Variant |
| loading · disabled · type · onClick | Button과 같음 | — | — | `pressable` 공통 동작. 꺼짐은 투명 바탕 + 회색 글자. | Boolean / 코드 전용 |
| children | node | 글자 · `<svg>` | 없음 | 뒤 `›` 아이콘은 이동일 때만. | Text + Instance swap |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 없음. `onClick`만 내보냄.
- 꺼짐: `disabled`(+`aria-disabled`) → 투명 바탕, 회색 글자.
- 로딩: Button과 같음(누름 막기 + `aria-busy`).

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-fill-assistive`(회색 누름) · `--color-fill-neutral`(회색 올림) · `--color-selected-bg` · `--color-selected-bg-strong` · `--color-text-on-primary` · `--color-text-secondary`
- 글자: `--letter-spacing-text-btn` · `--text-label-strong`
- 모양(둥글기 · 테두리 · 그림자): `--radius-sm`
- 크기 · 여백: `--size-control-s` · `--space-12` · `--space-16` · `--space-2` · `--space-4` · `--space-8`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 202행 · 이동 링크: 파랑 + › -->
<x-import component-from-global-scope="IRIS.TextButton" onClick="{{ goReport }}">전체 보기<svg><use href="#i-chev"></use></svg></x-import>

<!-- index.html 181행 · 약한 동작: 회색 -->
<x-import component-from-global-scope="IRIS.TextButton" color="assistive" onClick="{{ vwFClear }}">전체 보기</x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.TextButton`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- 이동이 아닌 동작에 `›`를 붙임 → `›`는 이동일 때만.
- 주 동작을 TextButton으로 숨김 → Button.

**바른 예 2**(접는 줄, `index.html` 626줄 근처 · 회색 + ⌄/⌃)

```html
<x-import component-from-global-scope="IRIS.TextButton" color="assistive" aria-expanded="{{ docOpenStr }}" onClick="{{ docFoldToggle }}">{{ docFoldLabel }}<svg><use href="#i-chev-down"></use></svg></x-import>
```

반례 추가: 접기 · 펼치기 버튼을 파랑(기본)으로 둠 → `color="assistive"`. 접는 줄에 `›`를 붙임 → ⌄/⌃.

## 7. 제대로 썼는지 확인하는 법

- [ ] 기본(파랑) / `color="assistive"`(회색)를 뜻에 맞게 골랐는지
- [ ] `›` 아이콘이 화면 이동에만 쓰였는지
- [ ] 한 줄 글인지(길면 줄이거나 Tooltip.Host `truncated`)
- [ ] `<a>` · `<span onclick>` 대신 TextButton인지
- [ ] 접는 줄(더 입력하기 · 접기 · 변경 ⌄)이 `color="assistive"`이고 아이콘이 `⌄`/`⌃`인지
- [ ] 올림 · 누름 색이 부품 CSS 값(파랑: selected-bg, 회색: .08 / .12)인지(직접 칠하지 않았는지)

## 8. 접근성

- 키보드: Tab · Enter · Space.
- 포커스 표시: 2px `--color-line-focus` 바깥선.
- 화면 읽기 이름: 글자. 같은 이름("전체 보기")이 여러 번 나오면 `aria-label`로 구분 확인 필요.
- 긴 글: 한 줄. 잘림 안내는 Tooltip.Host.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| size | Size | Variant | CSS가 고정해서 사실상 한 크기(일대일 아님) |
| color | Color | Variant | Primary/Assistive |
| children(글자) | Label | Text |  |
| children(› 아이콘) | Trailing chevron | Boolean + Instance swap | 이동일 때만 켬 |
| loading · disabled | Loading · State=Disabled | Boolean / Variant |  |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--btn-text-color` | `var(--color-action-primary` |
| `--btn-text-pad` | `0 var(--space-8` |
| `--btn-text-r` | `var(--radius-sm` |
| `--btn-text-gap` | `var(--space-4` |
| `--btn-text-m` | `var(--btn-m, 0` |
| `--btn-text-ml` | `calc(var(--space-8` |

## 변경 기록
- 2026-12-04 v1.0.17z · v1.0.18f: 회색(assistive) 올림 .05 → .08(`--color-fill-neutral`) · 누름 .12(`--color-fill-assistive`). 접는 줄(더 입력하기 ⌄/접기 ⌃ · 2단계 접힌 줄 [변경 ⌄])은 회색 assistive, `›`는 이동일 때만. Prop 변화 없음.
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).


## 변경 기록 (2026-12-06 BTN1 · v1.0.19v)
- 기본 색: 파랑(primary) → **검정**(text-strong 14/600), 꺾쇠 › 같은 색. 올림 바탕 회색 8% · 누름 12%. `color="danger"`(빨강) · assistive(회색)는 그대로. 파랑 글 텍스트 버튼은 쓰지 않음(12/2 P11 규칙 바꿈).
