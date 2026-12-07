# RadioCard 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/RadioCard.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

카드 전체를 눌러 하나 고르는 큰 선택 카드(제목 + 설명 · 그림형 가능).

- 쓸 때: 종류 고르기처럼 설명이 붙은 2~4개 선택(예: 등록 종류, 테마).
- 쓰지 않을 때: 짧은 글만 → Radio. 목록 줄형(가격) → RadioRow. 켜고 끄기 → Switch.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/RadioCard.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.RadioCard">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`checkInput`). 안에 `.iris-radio`(Radio 모양)를 그림.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| twoLine | boolean | `true` \| `false` | false | 제목 + 설명 두 줄 카드(최소 높이 72, 기본은 56). | Boolean |
| media | boolean | `true` \| `false` | false | 그림형: 세로 배치, 라디오가 오른쪽 위로. | Boolean |
| checked · defaultChecked · onChange · onCheckedChange · name · disabled | Radio와 같음 | — | — | 안의 `<input type="radio">`로 전달. 선택되면 카드 바탕 · 테두리가 파랑 계열로. | Boolean(Selected) |
| inputClassName | string |  | 없음 | `<input>`에 붙는 클래스. | 코드 전용 |
| children | node | 제목 · 설명 · 썸네일 | 없음 | 화면에서 `iris-rcard__title` · `__desc` 클래스를 붙인 `span`으로 넣음. | Slot(Title · Description) + Text |
| wrap* | — | — | 없음 | 바깥 label 속성. | 코드 전용 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `checked` + `onChange`, 같은 `name`으로 묶음.
- 꺼짐 `disabled`: 글자 회색, 썸네일 흐리게, 커서 기본.
- 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

- 색: `--color-bg-surface` · `--color-fill-assistive` · `--color-line-default` · `--color-selected-bg` · `--color-text-disabled` · `--color-text-primary` · `--color-text-secondary`
- 글자: `--letter-spacing-body` · `--text-body-strong` · `--text-heading` · `--text-label`
- 모양(둥글기 · 테두리 · 그림자): `--border-control` · `--border-selected` · `--radius-lg` · `--radius-sm` · `--radius-xl`
- 크기 · 여백: `--space-12` · `--space-16`
- 움직임 · 층: `--motion-base`
- Atomic 직접 참조(Semantic 이름 없음): `--iris-ink-900`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.
> `--iris-*`는 Atomic 값을 바로 쓰는 자리입니다. Semantic 이름으로 바꿀지는 `docs/token-decisions.md`에서 확인 필요.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 533행 -->
<x-import component-from-global-scope="IRIS.RadioCard" name="reg-kind" checked="{{ k.on }}" onChange="{{ k.pick }}"><span class="iris-rcard__title">{{ k.title }}</span><span class="iris-rcard__desc">{{ k.desc }}</span></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.RadioCard`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `div` 카드에 `onclick`으로 선택 표시 직접 → RadioCard.
- 카드 안에 Radio를 또 넣기 → 부품이 이미 안에 포함.

## 7. 제대로 썼는지 확인하는 법

- [ ] 같은 묶음에 같은 `name`
- [ ] 제목 · 설명 클래스(`iris-rcard__title` · `__desc`)를 썼는지
- [ ] 카드 전체가 눌리는지
- [ ] `checked` + `onChange` 쌍
- [ ] 설명이 있으면 `twoLine`

## 8. 접근성

- 키보드: Radio와 같음(Tab, 방향키, Space).
- 포커스 표시: 안 라디오 칸에 2px 바깥선(카드 바깥선은 확인 필요).
- 화면 읽기: 카드 안 글(제목 + 설명)이 이름. 묶음에 `role="radiogroup"` + `aria-label`.
- 긴 글: 줄바꿈.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| twoLine | Two line | Boolean |  |
| media | Media | Boolean |  |
| checked | Selected | Boolean |  |
| disabled | State=Disabled | Variant |  |
| children(제목) | Title | Text |  |
| children(설명) | Description | Text + Boolean |  |
| children(썸네일) | Media | Slot |  |
| name · as · className · boxStyle · wrap* · onChange | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.
