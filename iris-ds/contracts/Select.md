# Select 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Select.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

IRIS 목록으로 하나 고르는 선택칸(높이 48 · 둥글기 12). **브라우저 기본 `<select>`는 쓰지 않음.**

- 쓸 때: 시각 · 구분처럼 정해진 보기 중 하나 고르기. 보기는 `<option>` 자식으로 줌(숨긴 기본 select에 두고 값 · onChange 원본으로 씀).
- 쓰지 않을 때: 보기가 2~3개로 눈에 다 보여야 하면 Radio · RadioCard. 날짜 → DatePicker. 직접 입력이 되는 곳 → TextField.
- 펼침 목록은 직접 그린 목록(`role="listbox"`, 공통 `.iris-menu`). 아래 자리가 모자라면 위로 열림.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Select.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Select">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rest` · `compose` · `useId` · `wrap`).

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| children | `<option>` 목록 | `<option value="…" disabled>`  | 없음 | `value=""` 옵션은 목록 줄이 아니라 안내 글(placeholder)로만 쓰임(목록에 안 나옴). | Slot(Options) |
| value · defaultValue · onChange · name · required · form | select 기본 속성 | — | — | 숨긴 `<select>`로 가고, 고르면 `change` 이벤트로 `onChange`가 `e.target.value`로 불림. | Text(Value) |
| disabled | boolean | `true` \| `false` | false | 열리지 않음. 회색 모양. | Variant(State) |
| invalid | boolean | `true` \| `false` | false | 칸 버튼에 `aria-invalid="true"`. 칸 오류 모양 CSS(.iris-select 오류)는 확인 필요. | Boolean(Error) |
| leadingIcon | string | 스프라이트 주소 | 없음 | 있으면 앞 아이콘 + `iris-input-wrap`로 감쌈. | Instance swap |
| wrapClassName · inputClassName · inputStyle · boxStyle | string \| object |  | 없음 | 자리 잡기용(`leadingIcon` 없는 경우 `boxStyle`은 칸 버튼에). | 코드 전용 |
| aria-label | string |  | 없음 | 칸(`role="combobox"`)과 목록 이름. | Text |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값은 숨긴 `<select>`가 들고 있음. 보통 부모가 `value` + `onChange`로 controlled로 씀(`defaultValue`만 쓰면 uncontrolled).
- 이벤트: `onChange`(e.target.value). 열기 · 닫기 상태는 부품 안에서 관리.
- 꺼짐 `disabled`, 오류 `invalid`. 읽기 전용: 소스에 없음(확인 필요).
- 비활성 `<option disabled>`은 건너뛰고 고르지 못함.

## 5. 쓰는 토큰

- 색: `--color-bg-disabled` · `--color-bg-row-hover` · `--color-bg-surface` · `--color-fill-neutral` · `--color-text-disabled` · `--color-text-primary`
- 글자: `--letter-spacing-body` · `--text-body`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--border-focus` · `--radius-lg` · `--radius-xl`
- 크기 · 여백: `--size-control-l` · `--space-12` · `--space-16` · `--space-4` · `--space-8`
- 움직임 · 층: `--motion-base`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 571행 -->
<x-import component-from-global-scope="IRIS.Select" aria-label="시각" value="{{ regTime }}" onChange="{{ setTime }}"><option value="">시각 선택</option><sc-for list="{{ regTimeOpts }}" as="t"><option value="{{ t.v }}" disabled="{{ t.off }}">{{ t.v }}</option></sc-for></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Select`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<select class="…">` 브라우저 기본 select 직접 사용 → 금지. `IRIS.Select`.
- 목록을 `div` + `ul`로 새로 그려 드롭다운 → Select(또는 Menu).
- 기본 안내 줄을 빈 `<option>`으로 목록에 넣기 → 안내는 `value=""` 첫 option 하나만.

## 7. 제대로 썼는지 확인하는 법

- [ ] `IRIS.Select`이고 `<select>` 직접 사용이 없는지
- [ ] 첫 `<option value="">`이 안내 글인지
- [ ] `value` + `onChange` 쌍
- [ ] `aria-label` 또는 옆 label이 있는지
- [ ] 목록이 잘 열리는지(아래 자리가 모자라면 위로)

## 8. 접근성

- 키보드: Enter · Space · ↓ · ↑ = 열기 / ↑↓ · Home · End = 이동 / Enter · Space = 고르기 / Esc = 닫고 칸으로 / Tab = 닫음.
- 포커스 표시: 칸 `--border-focus`, 고른 줄 `.is-active` 표시.
- 화면 읽기: 칸 `role="combobox"` + `aria-expanded` · `aria-controls` · `aria-activedescendant`, 목록 `role="listbox"` · 줄 `role="option"` + `aria-selected`.
- 긴 글: 칸에서 한 줄(말줄임 규칙은 확인 필요).

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| children(option) | Option | Slot(반복) | 코드는 `<option>` 자식, 피그마는 Menu 줄 인스턴스 |
| value | Value | Text |  |
| placeholder(첫 빈 option) | Placeholder | Text | 코드는 첫 `<option value="">`가 맡음(일대일 아님) |
| disabled | State=Disabled | Variant |  |
| invalid | State=Error | Variant |  |
| leadingIcon | Leading icon | Instance swap |  |
| open | State=Open | Variant | 코드 Prop이 아니라 내부 상태(일대일 아님) |
| onChange · aria-label · wrap* · className · boxStyle | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--field-h` | `var(--size-control-l` |
| `--field-pad` | `0 var(--space-16` |
| `--select-pl` | `var(--space-16` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).


## 변경 기록 (2026-12-07 TIME1 · v1.0.19y)
- 값이 비었을 때 보이는 안내 글('시간 선택' · '관계 선택' 등)은 TextField 자리표시와 같은 색 · 글자(자리표시 토큰). 고르면 검정.
- 문구: '시각' 대신 '시간'.
