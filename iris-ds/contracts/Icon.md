# Icon 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Icon.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

스프라이트(`#i-이름`) 아이콘을 `<svg><use>`로 그리는 가장 작은 부품.

- 쓸 때: 버튼 · 줄 · 메뉴 안에 아이콘을 이름으로 넣을 때(예: TextButton 안 `IRIS.Icon name="…"`).
- 쓰지 않을 때: 눌러야 하는 아이콘 → IconButton. 새 아이콘을 그리는 일은 하지 않음(아이콘 원본은 v3.9 path 그대로).
- 자기 크기 · 색 클래스가 없음. 크기는 부모 부품의 `svg` 규칙을 따름(혼자 쓸 때의 크기는 확인 필요).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Icon.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Icon">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`props`). SVG 스프라이트(`#i-*`)가 페이지에 있어야 그려짐.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| name | string | `plus` → `#i-plus` 또는 `#`로 시작하는 전체 이름 | 없음 | 비어 있으면 `<use>`를 그리지 않음(빈 주소 요청 0). | Instance swap(아이콘 이름) |
| aria-label | string | 읽을 이름 | 없음 | 있으면 의미 있는 아이콘으로 취급. | Text |
| aria-hidden | string | `true` | `aria-label`이 없으면 자동 `true` | 장식용 기본. | — |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 · 이벤트 없음(그림만). 꺼짐 · 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

없음. Icon은 자기 클래스가 없고, 안에 들어가는 부모 부품의 `svg` 규칙(크기 · `currentColor`)을 그대로 받습니다.

## 6. 바른 예 · 반례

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

## 7. 제대로 썼는지 확인하는 법

- [ ] `name`이 스프라이트에 있는 이름인지
- [ ] 장식이면 `aria-hidden`(기본), 뜻이 있으면 `aria-label`
- [ ] 색은 `currentColor`(부모 글자색)로만 바꾸는지

## 8. 접근성

- 키보드: 해당 없음(포커스 안 받음).
- 화면 읽기 이름: `aria-label`이 없으면 `aria-hidden="true"`로 숨김.
- 긴 글: 해당 없음.

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| name | Icon | Instance swap | 아이콘 컴포넌트 선택 |
| aria-label · aria-hidden | — | 코드 전용 |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.
