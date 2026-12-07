# EmptyState

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/EmptyState.js`](../../iris-ds/components/EmptyState.js) · 계약 [`iris-ds/contracts/EmptyState.md`](../../iris-ds/contracts/EmptyState.md) · 쓰인 화면 30장 · 디자인 시스템 v1.0.20j

목록 · 카드가 **비었을 때** 보여 주는 안내 한 칸. **카드 하나에 하나**만. 구성: 아이콘 32 · 제목(16/600 `--text-body-strong`) · 설명(14/400 `--text-label`, 최대 폭 360) · (필요할 때만) 버튼 하나.

## 언제 쓰나
- 규칙: 데이터가 없으면 **표 머리를 그리지 않는다**. 카드 머리에 같은 버튼이 이미 있으면 **안에 버튼을 또 넣지 않는다**. **데이터가 전혀 없을 때는 '기간 초기화' · '조건 지우기'를 넣지 않고**, 필터 때문에 있는 데이터가 가려졌을 때만 넣는다.
- `Notice`와의 차이: Notice는 화면 안 안내 띠, EmptyState는 비어 있음 상태.

- **크기 세 가지**(Prop이 아니라 `class-name`): ① 기본(카드 안, 위 · 아래 48) ② 작게 `iris-empty--s`(패널: 알림 · 찾기 · 패널 안 구역, 위 · 아래 24, 아이콘 24) ③ 한 줄 `iris-empty--inline`(캘린더 일정 없는 날: 아이콘 · 제목 · 설명 없이 회색 14/400 글 한 줄, 왼쪽 정렬, 안쪽 여백 0). 글 규칙(제목 16/600 · 설명 14/400)은 기본 · 작게가 같음.
- **아이콘 규칙**: 빈 상태 아이콘 = 그 목록이 속한 메뉴/기능의 아이콘(왼쪽 메뉴 · 가이드 바로가기). 화면 데이터 규칙이라 CSS에서는 확인 불가(확인 필요: 화면 전체 빈 상태 아이콘 일치 점검은 12/4 로그 기준 13곳).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-empty` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `EmptyState.Look` (`<div>`) `look`: `iris-empty--fl-photoempty`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 아이콘 · 제목 · 설명 · 버튼 하나 자리
> 모양: iris-components.css 클래스(.iris-empty) + IRIS 토큰만.

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `EmptyState` = `div`(`iris-empty`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

`variant` · `size` 등 enum · bool은 없음. 변형은 `className`으로 줌: `iris-empty--hist`(처리 내역, 위로 8 당김) · `iris-empty--s`(작게, 화면에서 8곳) · `iris-empty--inline`(한 줄, 캘린더 그날 1곳). 한 줄(`inline`)은 `<svg>` · `iris-empty__title` · `iris-empty__desc` 없이 글만 children으로 넣음. 캘린더 날짜 제목(`iris-calpanel__dh`) 바로 아래에서는 위 여백 +4.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/EmptyState.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.EmptyState">`
- 안쪽(클래스, Prop 아님): `iris-empty__title` · `iris-empty__desc` · `<svg>`(또는 `IRIS.Icon`) · `IRIS.Button`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `Icon` · `Button`(선택)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-empty"><svg data-icon="i-gift"></svg><div class="iris-empty__title">아직 보낸 화환이 없어요</div><div class="iris-empty__desc">거래처에 화환을 보내면 여기에 모여요</div><button class="iris-btn iris-btn--m iris-btn--primary" type="button"><svg data-icon="i-plus"></svg>화환 보내기</button></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.EmptyState" class-name="iris-empty--hist">
  <svg><use href="#i-cal"></use></svg>
  <div class="iris-empty__title">아직 처리한 내역이 없어요</div>
  <div class="iris-empty__desc">승인 · 발송을 하면 여기에 쌓입니다</div>
</x-import>
```

`index.html` 211행. 아이콘 + 제목 + 설명, 버튼 없음(카드에 같은 동작이 있을 때). 필터로 가려졌을 때(index.html 302행)만 설명 + `조건 지우기`/`기간 초기화` 버튼을 함께 쓴다.

#### 반례 (시스템을 우회하는 예)

- `<div style="text-align:center;padding:50px;color:#999">`로 빈 상태를 새로 만듦 → `IRIS.EmptyState`.
- 한 카드 안에 EmptyState를 둘 이상 둠.
- 데이터가 아예 없는데 `조건 지우기` · `기간 초기화` 버튼을 넣음 (필터 때문에 가려진 경우에만).
- 카드 머리에 '등록' 버튼이 이미 있는데 EmptyState 안에도 같은 버튼을 넣음.
- 빈 표에 `<thead>`를 그대로 남김.
- 제목을 `font-size:18px;font-weight:700` 인라인으로 → `iris-empty__title`(16/600).
- `!important`로 `.iris-empty` 여백(`--space-48`)을 덮어씀.

#### 바른 예 2 (작게 · 한 줄)

```html
<x-import component-from-global-scope="IRIS.EmptyState" class-name="iris-empty--s">…알림 없음…</x-import>
<x-import component-from-global-scope="IRIS.EmptyState" class-name="iris-empty--inline">일정이 없어요</x-import>
```

`index.html` 1459행(한 줄). 반례 추가: 캘린더 빈 날에 아이콘 · 제목을 넣음 → 한 줄(`inline`)은 글만. 패널 안에 큰 기본 크기(위 · 아래 48)를 씀 → `iris-empty--s`.

### 4. 동작 제어

- 값 보관: 없음(표시 전용). 어떤 안내를 보일지는 화면이 계산(`emptyTitle` · `emptyHasCond` · `emptyPerOnly` 등).
- 이벤트: 안 버튼의 `onClick`만.
- 꺼짐 · 읽기 전용 · 오류: 없음. `EmptyState` 안에 `role="status"`를 붙이는지는 소스 규칙 없음(확인 필요).

### 7. 제대로 썼는지 확인하는 법

- [ ] 한 카드에 EmptyState가 하나다.
- [ ] 구성이 아이콘 → 제목(16/600) → 설명(14/400) 순서이고 버튼은 최대 하나다.
- [ ] 빈 표라면 표 머리가 없다.
- [ ] 카드 머리에 같은 버튼이 있으면 안에는 버튼이 없다.
- [ ] 데이터가 전혀 없으면 `기간 초기화`/`조건 지우기`가 없다(필터가 가렸을 때만).
- [ ] 크기가 자리에 맞는가(카드 = 기본, 패널 = `iris-empty--s`, 캘린더 빈 날 = `iris-empty--inline`)
- [ ] 아이콘이 그 목록의 메뉴/기능 아이콘과 같은가(한 줄 변형은 아이콘 없음)

### 8. 접근성

- 키보드: 안 버튼은 Tab으로 이동(`Button` 규칙).
- 화면 읽기: 제목 · 설명이 글로 읽힘. 아이콘은 장식(`aria-hidden` 권장, 소스가 붙이지는 않음 → 확인 필요). 갱신 알림 `role="status"` 규칙은 소스에 없음(확인 필요).
- 긴 글: 설명은 최대 폭 360에서 줄바꿈, 가운데 정렬. 말줄임 없음.

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 아이콘 | Instance swap | `svg`/`Icon` children | — |
| 제목 | Text | `iris-empty__title` | — |
| 설명 | Text | `iris-empty__desc` | — |
| 버튼 | Boolean + Instance swap | `Button`(선택) | Boolean `버튼 있음`(기본 꺼짐) |
| 안내 종류 | Variant(제안) | 화면 로직(`emptyHasCond` 등) | 코드에 Prop이 없고 화면이 고른 글. Figma에서는 `종류=처음 비어 있음/필터로 가려짐`을 주석으로 |
| 크기 | Variant(제안) | `class-name` `iris-empty--s` · `iris-empty--inline`(없음 = 기본) | 코드에 Prop이 없고 class-name. Figma에서 `크기=기본/작게/한 줄`로 두되 한 줄은 아이콘 · 제목 · 설명 레이어 없음 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--empty-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-strong` | `0` |
| `--radius-lg` | `10px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-48` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-empty-desc` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-empty-title` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 홈(대표 · 신청 없음)](../../prototype/screens/m-01-home-admin.html) · [오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-empty { display: flex; flex-direction: column; align-items: center; text-align: center; padding: var(--space-48) var(--space-24) }
.iris-empty > svg, .iris-empty > :where(.sc-host-x) > svg { width: 32px; height: 32px; color: var(--color-text-disabled); margin-bottom: var(--space-12) }
.iris-empty__title { font: var(--text-role-empty-title) }
.iris-empty__desc { font: var(--text-role-empty-desc); color: var(--color-text-secondary); max-width: 360px; margin-top: var(--space-4) }
.iris-empty { --btn-m: var(--space-16) 0 0 }
.iris-empty.iris-empty--s { padding: var(--space-24) var(--space-16) }
.iris-empty.iris-empty--s > svg, .iris-empty.iris-empty--s > :where(.sc-host-x) > svg { width: 24px; height: 24px; margin-bottom: var(--space-8) }
.iris-empty.iris-empty--inline { display: block; padding: 0; text-align: left; font: var(--text-label); color: var(--color-text-secondary) }
.iris-empty--inline { margin-top: var(--empty-mt, 0) }
.iris-calpanel__dh + .iris-empty--inline, .iris-calpanel__dh + :where(.sc-host-x) > .iris-empty--inline { --empty-mt: var(--space-4) }
.iris-empty { padding-left: var(--space-16); padding-right: var(--space-16) }
.iris-empty__title { --iris-ls: var(--letter-spacing-strong) }
.iris-empty.iris-empty--hist { margin-top: calc(var(--space-8) * -1) }
.iris-empty.iris-fl-photoempty { padding: var(--space-24) var(--space-16) }
.iris-empty.iris-empty--fl-photoempty { border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
```
