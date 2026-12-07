# Avatar 계약

> 소스 기준: v1.0.16t 스냅샷(12/2) · `iris-ds/components/Avatar.js` · `iris-components.css`. "Figma"는 지금은 이 프로젝트(Claude Design)를 뜻함(나중에 피그마로 옮길 때 쓸 이름을 9번에 제안).

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

이름의 이니셜을 담는 동그란 사람 표시(프로필 · 목록 앞).

- 쓸 때: 내 계정 · 사람 줄 앞의 이니셜 원(예: "김").
- 쓰지 않을 때: 사진 썸네일 · 장식 아이콘 → IconTile 등 다른 부품(이 배치 밖).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Avatar.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Avatar">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`. 다른 부품 의존 없음.

## 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| size | enum | `large` | 없음(32) | `large` = 40. 화면에 `size="small"`을 쓰는 곳(index.html 1964행)이 있지만 `small` 값은 소스에 없어 효과가 없음(기본 32) → 확인 필요(정리 대상). | Variant |
| children | node | 이니셜 1~2글자 | 없음 | 글자 14/600, 파랑 글자 · 연한 바탕. | Text |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 4. 동작 제어

- 값 · 이벤트 없음. 꺼짐 · 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

- 색: `--color-action-primary` · `--color-avatar-bg`
- 글자: `--text-caption` · `--text-label-strong`
- 모양(둥글기 · 테두리 · 그림자): `--radius-full` · `--radius-sm`

> 위는 `iris-components.css`가 이 부품 클래스에서 지금 실제로 참조하는 CSS 변수(현재 이름)입니다. 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 있습니다.

## 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 2085행 -->
<x-import component-from-global-scope="IRIS.Avatar">{{ cmIni }}</x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Avatar`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<div style="width:36px;border-radius:50%;background:#e0e8ff">` → Avatar(32 / 40만).
- 사진을 Avatar에 억지로 → 사진 부품 확인 필요(소스에 없음).

## 7. 제대로 썼는지 확인하는 법

- [ ] 이니셜 글자만 들어갔는지(1~2글자)
- [ ] 크기는 기본(32) 또는 `large`(40)뿐인지
- [ ] 이름이 옆에 글자로 따로 있는지(Avatar만으로 뜻 전달하지 않음)

## 8. 접근성

- 키보드: 해당 없음.
- 화면 읽기: 이니셜이 그대로 읽힘 → 옆에 실제 이름 글자를 둠. 단독으로 쓰면 `aria-label`로 이름을 줌.
- 긴 글: 해당 없음(이니셜만).

## 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| size | Size | Variant | Default(32)/Large(40) |
| children | Initials | Text |  |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.
