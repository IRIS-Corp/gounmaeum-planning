# Icon

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/Icon.js`](../../iris-ds/components/Icon.js) · 계약 [`iris-ds/contracts/Icon.md`](../../iris-ds/contracts/Icon.md) · 쓰인 화면 0장 · 디자인 시스템 v1.0.20j

스프라이트(`#i-이름`) 아이콘을 `<svg><use>`로 그리는 가장 작은 부품.

## 언제 쓰나
- 쓸 때: 버튼 · 줄 · 메뉴 안에 아이콘을 이름으로 넣을 때(예: TextButton 안 `IRIS.Icon name="…"`).
- 쓰지 않을 때: 눌러야 하는 아이콘 → IconButton. 새 아이콘을 그리는 일은 하지 않음(아이콘 원본은 v3.9 path 그대로).
- 자기 크기 · 색 클래스가 없음. 크기는 부모 부품의 `svg` 규칙을 따름(혼자 쓸 때의 크기는 확인 필요).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<svg>` · 기본 클래스 `(없음 · 클래스 계약만)` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

>   + v3.9 소스 _regIcons()의 IRIS 전용 아이콘(iris-cal-heart · iris-gift · iris-folder · iris-funnel · iris-sliders) + v3.9 ext 필터 '초기화' 아이콘(reset). 새로 그린 아이콘 없음.
>   스프라이트 이름 → 원본 이름은 문서 아이콘 절의 표를 봅니다. viewBox 24 · 채운 면(fill currentColor) 또는 선 1.8.
> 동작 · 접근성: 스프라이트 기호(#i-*)를 그림. 이름이 비어 있으면 <use>를 그리지 않음(빈 href 불러오기 0). 장식용이면 aria-hidden.
> 모양: 부모 부품의 svg 규칙(크기 · 색 = currentColor)을 그대로 받음.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| name | string | `plus` → `#i-plus` 또는 `#`로 시작하는 전체 이름 | 없음 | 비어 있으면 `<use>`를 그리지 않음(빈 주소 요청 0). | Instance swap(아이콘 이름) |
| aria-label | string | 읽을 이름 | 없음 | 있으면 의미 있는 아이콘으로 취급. | Text |
| aria-hidden | string | `true` | `aria-label`이 없으면 자동 `true` | 장식용 기본. | — |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Icon.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Icon">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`props`). SVG 스프라이트(`#i-*`)가 페이지에 있어야 그려짐.

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 194행 · TextButton 안 아이콘(이름은 상태 값) -->
<x-import component-from-global-scope="IRIS.TextButton" onClick="{{ toggleMore }}">{{ moreLabel }}<x-import component-from-global-scope="IRIS.Icon" name="{{ moreIcon }}"></x-import></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Icon`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<svg><path d="…"/></svg>`를 화면에 직접 그림 → 스프라이트 이름으로.
- 새 아이콘을 임의로 그려 넣기 → 스프라이트에 없으면 먼저 추가 요청.

### 4. 동작 제어

- 값 · 이벤트 없음(그림만). 꺼짐 · 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `name`이 스프라이트에 있는 이름인지
- [ ] 장식이면 `aria-hidden`(기본), 뜻이 있으면 `aria-label`
- [ ] 색은 `currentColor`(부모 글자색)로만 바꾸는지

### 8. 접근성

- 키보드: 해당 없음(포커스 안 받음).
- 화면 읽기 이름: `aria-label`이 없으면 `aria-hidden="true"`로 숨김.
- 긴 글: 해당 없음.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| name | Icon | Instance swap | 아이콘 컴포넌트 선택 |
| aria-label · aria-hidden | — | 코드 전용 |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰인 화면

거의 모든 화면(버튼 · 줄 · 메뉴 안 아이콘). 화면 파일에서는 `<use>`를 펼친 `<svg>`로 들어가 있어서 따로 세지 않았어요.
