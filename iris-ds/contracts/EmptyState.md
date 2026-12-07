# EmptyState

> 계약 파일 · 소스: `iris-ds/components/EmptyState.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.18f(12/4 반영, 원본 12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

목록 · 카드가 **비었을 때** 보여 주는 안내 한 칸. **카드 하나에 하나**만. 구성: 아이콘 32 · 제목(16/600 `--text-body-strong`) · 설명(14/400 `--text-label`, 최대 폭 360) · (필요할 때만) 버튼 하나.
- 규칙: 데이터가 없으면 **표 머리를 그리지 않는다**. 카드 머리에 같은 버튼이 이미 있으면 **안에 버튼을 또 넣지 않는다**. **데이터가 전혀 없을 때는 '기간 초기화' · '조건 지우기'를 넣지 않고**, 필터 때문에 있는 데이터가 가려졌을 때만 넣는다.
- `Notice`와의 차이: Notice는 화면 안 안내 띠, EmptyState는 비어 있음 상태.

- **크기 세 가지**(Prop이 아니라 `class-name`): ① 기본(카드 안, 위 · 아래 48) ② 작게 `iris-empty--s`(패널: 알림 · 찾기 · 패널 안 구역, 위 · 아래 24, 아이콘 24) ③ 한 줄 `iris-empty--inline`(캘린더 일정 없는 날: 아이콘 · 제목 · 설명 없이 회색 14/400 글 한 줄, 왼쪽 정렬, 안쪽 여백 0). 글 규칙(제목 16/600 · 설명 14/400)은 기본 · 작게가 같음.
- **아이콘 규칙**: 빈 상태 아이콘 = 그 목록이 속한 메뉴/기능의 아이콘(왼쪽 메뉴 · 가이드 바로가기). 화면 데이터 규칙이라 CSS에서는 확인 불가(확인 필요: 화면 전체 빈 상태 아이콘 일치 점검은 12/4 로그 기준 13곳).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/EmptyState.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.EmptyState">`
- 안쪽(클래스, Prop 아님): `iris-empty__title` · `iris-empty__desc` · `<svg>`(또는 `IRIS.Icon`) · `IRIS.Button`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `Icon` · `Button`(선택)

## 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `EmptyState` = `div`(`iris-empty`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

`variant` · `size` 등 enum · bool은 없음. 변형은 `className`으로 줌: `iris-empty--hist`(처리 내역, 위로 8 당김) · `iris-empty--s`(작게, 화면에서 8곳) · `iris-empty--inline`(한 줄, 캘린더 그날 1곳). 한 줄(`inline`)은 `<svg>` · `iris-empty__title` · `iris-empty__desc` 없이 글만 children으로 넣음. 캘린더 날짜 제목(`iris-calpanel__dh`) 바로 아래에서는 위 여백 +4.

## 4. 동작 제어

- 값 보관: 없음(표시 전용). 어떤 안내를 보일지는 화면이 계산(`emptyTitle` · `emptyHasCond` · `emptyPerOnly` 등).
- 이벤트: 안 버튼의 `onClick`만.
- 꺼짐 · 읽기 전용 · 오류: 없음. `EmptyState` 안에 `role="status"`를 붙이는지는 소스 규칙 없음(확인 필요).

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-empty` · `__title` · `__desc` · `.iris-empty .iris-btn`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-48`
- `--space-24`
- `--color-text-disabled`
- `--space-12`
- `--text-body-strong`
- `--text-label`
- `--color-text-secondary`
- `--space-4`
- `--space-16`
- `--letter-spacing-strong`
- `--space-32`
- `--space-8`
- `--radius-lg`
- `--color-bg-subtle`
- 역할 토큰 `--text-role-empty-title`(16/600/24) · `--text-role-empty-desc`(14/400/20)는 `iris-tokens.css`에 정의돼 있으나 현재 CSS는 `--text-body-strong` · `--text-label`을 직접 씀(같은 값). 확인 필요: 전환 시점.
- 작게 · 한 줄 변형: 아이콘 24 · 아래 여백 8, 한 줄은 `--text-label` + `--color-text-secondary`.

- 아이콘 크기 32 · 설명 최대 폭 360은 CSS 직접 값(토큰 아님).
- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.EmptyState" class-name="iris-empty--hist">
  <svg><use href="#i-cal"></use></svg>
  <div class="iris-empty__title">아직 처리한 내역이 없어요</div>
  <div class="iris-empty__desc">승인 · 발송을 하면 여기에 쌓입니다</div>
</x-import>
```

`index.html` 211행. 아이콘 + 제목 + 설명, 버튼 없음(카드에 같은 동작이 있을 때). 필터로 가려졌을 때(index.html 302행)만 설명 + `조건 지우기`/`기간 초기화` 버튼을 함께 쓴다.

### 반례 (시스템을 우회하는 예)

- `<div style="text-align:center;padding:50px;color:#999">`로 빈 상태를 새로 만듦 → `IRIS.EmptyState`.
- 한 카드 안에 EmptyState를 둘 이상 둠.
- 데이터가 아예 없는데 `조건 지우기` · `기간 초기화` 버튼을 넣음 (필터 때문에 가려진 경우에만).
- 카드 머리에 '등록' 버튼이 이미 있는데 EmptyState 안에도 같은 버튼을 넣음.
- 빈 표에 `<thead>`를 그대로 남김.
- 제목을 `font-size:18px;font-weight:700` 인라인으로 → `iris-empty__title`(16/600).
- `!important`로 `.iris-empty` 여백(`--space-48`)을 덮어씀.

### 바른 예 2 (작게 · 한 줄)

```html
<x-import component-from-global-scope="IRIS.EmptyState" class-name="iris-empty--s">…알림 없음…</x-import>
<x-import component-from-global-scope="IRIS.EmptyState" class-name="iris-empty--inline">일정이 없어요</x-import>
```

`index.html` 1459행(한 줄). 반례 추가: 캘린더 빈 날에 아이콘 · 제목을 넣음 → 한 줄(`inline`)은 글만. 패널 안에 큰 기본 크기(위 · 아래 48)를 씀 → `iris-empty--s`.

## 7. 제대로 썼는지 확인하는 법

- [ ] 한 카드에 EmptyState가 하나다.
- [ ] 구성이 아이콘 → 제목(16/600) → 설명(14/400) 순서이고 버튼은 최대 하나다.
- [ ] 빈 표라면 표 머리가 없다.
- [ ] 카드 머리에 같은 버튼이 있으면 안에는 버튼이 없다.
- [ ] 데이터가 전혀 없으면 `기간 초기화`/`조건 지우기`가 없다(필터가 가렸을 때만).
- [ ] 크기가 자리에 맞는가(카드 = 기본, 패널 = `iris-empty--s`, 캘린더 빈 날 = `iris-empty--inline`)
- [ ] 아이콘이 그 목록의 메뉴/기능 아이콘과 같은가(한 줄 변형은 아이콘 없음)

## 8. 접근성

- 키보드: 안 버튼은 Tab으로 이동(`Button` 규칙).
- 화면 읽기: 제목 · 설명이 글로 읽힘. 아이콘은 장식(`aria-hidden` 권장, 소스가 붙이지는 않음 → 확인 필요). 갱신 알림 `role="status"` 규칙은 소스에 없음(확인 필요).
- 긴 글: 설명은 최대 폭 360에서 줄바꿈, 가운데 정렬. 말줄임 없음.

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 아이콘 | Instance swap | `svg`/`Icon` children | — |
| 제목 | Text | `iris-empty__title` | — |
| 설명 | Text | `iris-empty__desc` | — |
| 버튼 | Boolean + Instance swap | `Button`(선택) | Boolean `버튼 있음`(기본 꺼짐) |
| 안내 종류 | Variant(제안) | 화면 로직(`emptyHasCond` 등) | 코드에 Prop이 없고 화면이 고른 글. Figma에서는 `종류=처음 비어 있음/필터로 가려짐`을 주석으로 |
| 크기 | Variant(제안) | `class-name` `iris-empty--s` · `iris-empty--inline`(없음 = 기본) | 코드에 Prop이 없고 class-name. Figma에서 `크기=기본/작게/한 줄`로 두되 한 줄은 아이콘 · 제목 · 설명 레이어 없음 |


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--empty-mt` | `0` |

## 변경 기록
- 2026-12-04 v1.0.16z8 · v1.0.17y · v1.0.17i: 크기 3종(기본 / 작게 `iris-empty--s` 위아래 24 / 한 줄 `iris-empty--inline` 회색 14/400 글 한 줄, 왼쪽 정렬) · 빈 상태 아이콘 = 그 메뉴/기능 아이콘 규칙. 카드당 하나 · 빈 표는 머리 없음 · 데이터 없으면 기간 초기화 없음(기존 규칙 유지). Prop 변화 없음(class-name).
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
