# SearchField 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/SearchField.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

앞에 돋보기가 있는 한 줄 검색칸. 높이 40 · 둥글기 10(작은 입력칸).

- 쓸 때: 목록 위 툴바 · 상단 전체 찾기 같은 가벼운 검색(글자 치면서 걸러냄).
- 쓰지 않을 때: 폼의 입력칸 → TextField(48). 결과 목록 + [검색] 버튼이 필요한 장례식장 찾기 → PlaceSearchField.
- 폭: 최소 120 · 최대 360.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/SearchField.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.SearchField">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rest` · `wrapExtra` · `compose`).

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| icon | string | 스프라이트 주소 | `#i-search` | 앞 아이콘 바꾸기. | Instance swap |
| onClear | function | Esc를 눌렀을 때 부를 함수 | 없음 | 있을 때만 Esc가 `onClear`를 부름. ⊗ 버튼은 그리지 않음. | 코드 전용 |
| inputClassName | string | 클래스 이름 | 없음 | `<input>`에 붙는 클래스. | 코드 전용 |
| value · onChange · placeholder · onKeyDown · aria-* · … | input 기본 속성 | — | — | 나머지 모두 `<input>`에 전달. | Text · Variant |
| children | node | 입력칸 뒤에 붙는 내용(예: 결과 목록) | 없음 | `<input>` 뒤에 그려짐. | Slot |
| wrap*(wrapOnClick · wrapRole · wrapId · …) | — | — | 없음 | 바깥 `span`에 붙는 속성. | 코드 전용 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `value` + `onChange`.
- 이벤트: `onChange`, `onKeyDown`, Esc → `onClear`.
- 꺼짐 · 오류 전용 모양: 소스에 없음(확인 필요). 포커스: `--border-focus`.

## 5. 쓰는 토큰

- 색: `--color-bg-surface` · `--color-text-placeholder` · `--color-text-primary` · `--color-text-secondary`
- 글자: `--text-body`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--border-focus` · `--radius-lg`
- 크기 · 여백: `--layout-topbar-search` · `--size-control-m` · `--space-12`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 226행 -->
<x-import component-from-global-scope="IRIS.SearchField" placeholder="{{ searchPh }}" aria-label="경조사 찾기" value="{{ q }}" onChange="{{ setQ }}"></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.SearchField`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<input>` + 돋보기 svg를 직접 겹치기 → SearchField.
- 목록 툴바에서 TextField(48)를 검색칸으로 → SearchField(40).

## 7. 제대로 썼는지 확인하는 법

- [ ] `aria-label`이 있는지(placeholder만으로는 이름이 안 됨)
- [ ] `value` + `onChange` 쌍
- [ ] 높이 40 / 둥글기 10을 바꾸지 않았는지
- [ ] [검색] 버튼이 필요한 경우 PlaceSearchField로 갈아탔는지

## 8. 접근성

- 키보드: Tab 이동, 입력. Esc = `onClear`(있을 때).
- 포커스 표시: 테두리 `--border-focus`.
- 화면 읽기 이름: `aria-label` 필수. 돋보기 `svg`는 장식.
- 긴 글: 한 줄, 넘치면 안에서 스크롤.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| icon | Leading icon | Instance swap |  |
| value / placeholder | Value · Placeholder | Text |  |
| children | Trailing / Results | Slot |  |
| onClear | — | — | 코드 전용(Esc 동작) |
| inputClassName · wrap* · className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--search-flex` | `1 1 auto` |
| `--search-w` | `auto` |
| `--search-max` | `360px` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
