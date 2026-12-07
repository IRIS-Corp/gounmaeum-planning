# Button 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Button.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

채운 면 · 윤곽 · 약한 회색으로 "누르면 일이 일어나는" 동작을 하는 기본 버튼.

- 쓸 때: 저장 · 등록 · 확인 · 취소 · 삭제 같은 동작. 크기는 Large(48) · Medium(40) · Small(32) · XSmall(28).
- 파란 채움(`variant="primary"`)은 **한 화면에 하나**(그 화면의 주 동작). 예외: [검색] · [인증번호 받기]가 켜져 있을 때(글자가 있을 때)는 같이 써도 됨.
- 나머지 동작은 `outlined`(윤곽) 또는 `assistive`(약한 회색 면), 위험 동작은 `negative`.
- 쓰지 않을 때: 아이콘만 있는 버튼 → IconButton. 글자만 있는 약한 링크 · 더 보기 → TextButton. 값 고르기 → Chip · Select · Radio.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Button.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Button">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`) 하나뿐. 다른 부품 의존 없음.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| size | enum | `large` \| `medium` \| `small` \| `xsmall` | 없음(크기 클래스가 안 붙음. 화면에서는 늘 지정) | 48 · 40 · 32 · 28 높이. large는 최소 폭 96. | Variant |
| variant | enum | `primary` \| `assistive` \| `negative` \| `outlined` | 없음 | 채운 파랑 / 약한 회색 면 / 위험(빨강) / 윤곽. | Variant |
| fullWidth | boolean | `true` \| `false` | false | 가로 100%(`iris-btn--block`). | Boolean |
| fit | boolean | `true` \| `false` | false | 최소 폭 없이 글 길이대로(`iris-btn--fit`). | Boolean |
| loading | boolean | `true` \| `false` | false | 누름 막기 + `aria-busy`. 도는 표시는 부품이 그리지 않음(필요하면 화면에서 안에 그림. PlaceSearchField 참고). | Boolean |
| disabled | boolean | `true` \| `false` | false | `disabled` + `aria-disabled`. 회색 꺼짐 모양. | Boolean |
| type | string | `button` \| `submit` 등 | `button`(태그가 button일 때) | 폼 안에서 실수로 제출되지 않게 기본 `button`. | 코드 전용 |
| onClick | function | 누를 때 부르는 함수 | 없음 | loading이면 막힘. | 코드 전용 |
| children | node | 글자 · 앞쪽 `<svg>` | 없음 | 버튼 안 내용. 아이콘은 16(Large 20)으로 자동 크기. | Text(라벨) + Instance swap(아이콘) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 없음(누르는 부품). 동작은 `onClick`으로만 내보냄.
- 꺼짐: `disabled` → 회색 면 · 회색 글자, 포커스 못 받음, `aria-disabled="true"`.
- 로딩: `loading` → 클릭 · 마우스다운 · 포인터다운을 모두 막음, `aria-busy="true"`.
- 읽기 전용 · 오류 상태: 없음.

## 5. 쓰는 토큰

- 색: `--color-action-negative-bg` · `--color-action-negative-text` · `--color-action-primary` · `--color-bg-disabled` · `--color-bg-surface` · `--color-fill-assistive` · `--color-line-default` · `--color-line-focus` · `--color-text-disabled` · `--color-text-on-primary` · `--color-text-primary`
- 글자: `--font-family-sans` · `--font-weight-semibold` · `--letter-spacing-body` · `--letter-spacing-label` · `--text-label`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--radius-lg` · `--radius-md` · `--radius-sm` · `--radius-xl`
- 크기 · 여백: `--size-control-l` · `--size-control-m` · `--size-control-s` · `--size-control-xs` · `--size-touch-mobile` · `--space-12` · `--space-16` · `--space-2` · `--space-20` · `--space-4` · `--space-6` · `--space-8`
- 움직임 · 층: `--motion-base`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 163행 · 카드 안 주 동작(내용에 따라 variant가 정해짐) -->
<x-import component-from-global-scope="IRIS.Button" size="medium" variant="{{ st.variant }}" class-name="iris-btn--block" onClick="{{ st.go }}">{{ st.cta }}</x-import>

<!-- index.html 505행 · 약한 동작은 assistive, 비었으면 disabled -->
<x-import component-from-global-scope="IRIS.Button" size="medium" variant="assistive" disabled="{{ F.memoOff }}" onClick="{{ F.addMemo }}">남기기</x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Button`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- 한 화면에 파란 채움 버튼 둘 이상 → 하나만 `primary`, 나머지는 `outlined` · `assistive`.
- 글자만 있는 링크를 Button으로 → `TextButton`.

## 7. 제대로 썼는지 확인하는 법

- [ ] `<button>`을 직접 쓰지 않고 `IRIS.Button`인지
- [ ] `size`를 넣었는지(48 / 40 / 32 / 28 중 하나)
- [ ] 한 화면에 `variant="primary"`가 하나뿐인지([검색] · [인증번호 받기] 켜짐 상태 예외)
- [ ] 꺼짐은 `disabled`, 진행 중은 `loading`으로 처리했는지(클래스로 흉내 내지 않음)
- [ ] 색 · 높이를 인라인 / `!important`로 바꾸지 않았는지

## 8. 접근성

- 키보드: Tab으로 이동, Enter · Space로 누름(기본 button 동작).
- 포커스 표시: `:focus-visible` 2px `--color-line-focus` 바깥선(오프셋 2). 포커스 돌아가기는 열린 층(Modal 등) 쪽 책임.
- 화면 읽기 이름: 안의 글자. 아이콘만 넣으면 안 됨(IconButton + `aria-label`).
- 긴 글: 줄바꿈 없이 한 줄 기준. 잘리는 글이면 Tooltip.Host `truncated` 확인 필요(Button 자체는 말줄임 규칙을 갖고 있지 않음).

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| size | Size | Variant | Large/Medium/Small/XSmall ↔ large/medium/small/xsmall |
| variant | Type | Variant | Primary/Assistive/Negative/Outlined |
| fullWidth | Full width | Boolean |  |
| fit | Fit | Boolean | 피그마는 Auto layout 폭으로 대체 가능(일대일 아님) |
| loading | Loading | Boolean | 도는 표시는 코드가 안 그림 → 피그마에서는 아이콘 슬롯으로 별도 표현(일대일 아님) |
| disabled | State = Disabled | Variant | hover · pressed · focus는 CSS 상태라 피그마 State Variant로만 표현 |
| children(글자) | Label | Text |  |
| children(앞 아이콘) | Leading icon | Instance swap + Boolean(Show icon) | 코드는 children에 `<svg>`를 넣는 방식이라 일대일이 아님 |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--btn-m` | `0` |
| `--btn-flex` | `0 1 auto` |
| `--btn-align-self` | `auto` |
| `--btn-justify-self` | `auto` |
| `--btn-min-w` | `var(--btn-size-min, auto` |
| `--btn-primary-flex` | `var(--btn-flex, 0 1 auto` |
| `--btn-primary-min-w` | `var(--btn-min-w, var(--btn-size-min, auto` |
| `--btn-lead-mr` | `0` |
| `--btn-text-color` | `var(--color-action-primary` |
| `--btn-text-pad` | `0 var(--space-8` |
| `--btn-text-r` | `var(--radius-sm` |
| `--btn-text-gap` | `var(--space-4` |
| `--btn-text-m` | `var(--btn-m, 0` |
| `--pop-btn-gap` | `var(--space-6` |
| `--btn-text-ml` | `calc(var(--space-8` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
