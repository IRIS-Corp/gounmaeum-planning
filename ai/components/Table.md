# Table

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/Table.js`](../../iris-ds/components/Table.js) · 계약 [`iris-ds/contracts/Table.md`](../../iris-ds/contracts/Table.md) · 쓰인 화면 26장 · 디자인 시스템 v1.0.20j

목록 데이터를 **표**로 보여 주는 부품(`thead` · `tbody` 그대로). 줄 사이 선은 `box-shadow` 한 줄이고 **마지막 줄 아래 선은 없다**(`tbody tr:last-child td { box-shadow:none }`).

## 언제 쓰나
- `ListRow`와의 차이: Table = 열이 있는 비교 가능한 데이터(경조사 목록), ListRow = 한 줄에 제목 · 부제 · 메타만 있는 목록.
- **데이터가 없을 때는 표 머리(`thead`)를 그리지 않고 `EmptyState`를 보여 준다.**
- 쓰지 않는 때: 키-값 짝 보기 → `KeyValueRow`.

- **줄 틀은 하나**(v1.0.17w2/w3): 머리와 모든 줄이 같은 칸 틀을 씀. `<table>`은 `table-layout: fixed` + `colWidths`로, div 격자 목록(예: 법인카드 줄 `iris-cd__row`)은 머리와 줄이 같은 `grid-template-columns`로 맞춤 — 줄마다 글 폭(`max-content`)으로 칸 폭이 달라지는 방식은 쓰지 않음(줄마다 x가 어긋남). 좁은 폭에서는 칸을 `fr` + 고정 폭만으로 줄이고 일부 칸은 숨김.
- **선은 줄이 직접 그림**: 머리 `th`와 각 `td`가 자기 아래 선을 그림(`box-shadow`). 부모(표 · 목록 상자)의 inset 그림자로 선을 그리지 않음(줄 올림 배경이 부모 선을 덮어 사라짐, v1.0.17j). 선은 줄 사이에만, 마지막 줄 아래는 없음.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<table>` · 기본 클래스 `iris-table` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `layout` | `auto` → `iris-table--auto` · `fixed` → `iris-table--fixed` |
| `density` | `list` → `iris-table--list` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Table.Wrap` (`<div>`) 기본 `iris-table-wrap`
- `Table.Footer` (`<div>`) 기본 `iris-table-footer`
- `Table.Look` (`<div>`) `look`: `iris-table__row--press` · `iris-table__pol-bar` · `iris-table__pol-name` · `iris-table__pol-note` · `iris-table__toolbar-count` · `iris-table--org` · `iris-table--set` · `iris-table__csv-box` · `iris-table__csv-head` · `iris-table__csv-list` · `iris-table__csv-name` · `iris-table__csv-row` · `iris-table__csv-sect` · `iris-table__csv-sms` · `iris-table__csv-stat` · `iris-table__csv-v` · `iris-table__org-addb` · `iris-table__org-cand` · `iris-table__org-cands` · `iris-table__org-chev` · `iris-table__org-ini` · `iris-table__org-mgr` · `iris-table__org-mgrs` · `iris-table__org-n` · `iris-table__org-none` · `iris-table__org-none--in` · `iris-table__org-person` · `iris-table__org-pick` · `iris-table__org-pn` · `iris-table__org-pph` · `iris-table__org-prow` · `iris-table__org-pteam` · `iris-table__org-row` · `iris-table__org-row--head` · `iris-table__org-sec` · `iris-table__org-sechead` · `iris-table__org-sms` · `iris-table__org-tbtn` · `iris-table__org-team` · `iris-table__org-teamlist` · `iris-table__org-teams` · `iris-table__org-warn` · `iris-table__org-who` · `iris-table__pol-row` · `iris-table__rc-grp` · `iris-table__rc-head` · `iris-table__rc-no` · `iris-table__rc-row` · `iris-table__rp-amt` · `iris-table__rp-budhead` · `iris-table__rp-desc` · `iris-table__rp-head` · `iris-table__rp-tbl` · `iris-table__rp-tilehead`

소스 머리 설명(변경 기록 포함):

> 가져온 것: table · thead · tbody 구조 그대로 · 칸 폭(colWidths → colgroup) · 줄 고름(aria-selected) · 자동 폭(layout="auto")
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-table, --auto, .iris-table-wrap, .iris-table-footer) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `Table` = `table`(`iris-table`) · `Table.Wrap` = `div`(`iris-table-wrap`) · `Table.Footer` = `div`(`iris-table-footer`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `layout` | enum | `auto`(`iris-table--auto`) · `fixed`(`iris-table--fixed`) | 없음(기본 `table-layout:fixed`, 폭 100%) | 칸 폭 방식. `auto`는 내용 따라, `fixed`는 `colWidths` 따라 | Variant `폭 방식` |
| `density` | enum | `list`(`iris-table--list`) | 없음 | 목록형 밀도: 머리 44 · 줄 64, 위 여백 `--space-8` | Variant `밀도` |
| `colWidths` | string(쉼표로 나눈 폭) | 예: `112px,22.8%,13.3%,17%,18.7%,`(빈 칸은 자동) | 없음 | `colgroup`의 `col` 폭을 만듦. DOM에는 안 전달됨 | Text `칸 폭` |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

열 · 셀 보조 클래스(Prop 아님): `iris-table__title` · `__sub` · `__num`(오른쪽 맞춤) · `__fit` · `__check` · `__wide`(좁은 폭에서 숨김) · 줄 클래스 `is-two-line` · `is-total`. 줄 선택은 `tr aria-selected="true"`.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Table.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Table">`
- 바깥 감쌈: `IRIS.Table.Wrap`(좁아지면 `.iris-table__wide` 열을 숨기는 컨테이너 쿼리) · 아래 쪽 번호 줄: `IRIS.Table.Footer`(+ `Pagination`)
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `Badge`(셀 안) · `Pagination`(바닥 줄 안, 선택)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<table class="iris-table"><colgroup><col style="width: 112px;"><col><col><col style="width: 120px;"></colgroup><thead><tr><th>상태</th><th>대상 임직원</th><th>경조사</th><th class="iris-table__fit">발인</th></tr></thead><tbody><tr class="is-two-line" aria-selected="true"><td><span class="iris-badge iris-badge--neutral">진행 중</span></td><td class="iris-table__title">박철수 차장<span class="iris-table__sub">인사총무본부 인사팀</span></td><td>부친상<span class="iris-table__sub">서울추모공원 장례식장 3호실</span></td><td class="iris-table__fit iris-num iris-w-bold">12/9 (수)</td></tr><tr class="is-two-line"><td><span class="iris-badge iris-badge--warning">승인 대기</span></td><td class="iris-table__title">최민석 부장<span class="iris-table__sub">안전관리실 안전팀</span></td><td>모친상<span class="iris-table__sub">한빛병원 장례식장 1호실</span></td><td class="iris-table__fit iris-num iris-w-bold">12/10 (목)</td></tr><tr><td><span class="iris-badge iris-badge--success">완료</span></td><td class="iris-table__title">최유리 사원</td><td>본인 결혼</td><td class="iris-table__fit iris-num iris-w-bold iris-c-secondary">12/5 (토)</td></tr></tbody></table>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.Table" layout="fixed" density="list" class-name="{{ fullTableCls }}" col-widths="{{ fullTableCols }}">
  <thead><tr><th>상태</th><th>대상 임직원</th><th>경조사</th><th>일정</th></tr></thead>
  <tbody>
    <sc-for list="{{ rows }}" as="r">
      <tr aria-selected="{{ r.sel }}" onClick="{{ r.open }}">
        <td><x-import component-from-global-scope="IRIS.Badge" dc-props="{{ r.badgeProps }}">{{ r.badge }}</x-import></td>
        <td class="iris-table__title">{{ r.name }}<span class="iris-table__sub">{{ r.org }}</span></td>
        …
      </tr>
    </sc-for>
  </tbody>
</x-import>
```

`index.html` 245~252행(줄임). `<thead>`/`<tbody>`는 그대로, 폭은 `col-widths`, 선택은 `aria-selected`, 제목 셀은 `iris-table__title`.

#### 반례 (시스템을 우회하는 예)

- `<table style="border:1px solid #ddd">` + `td style="border-bottom:1px solid #eee"`처럼 선을 직접 그림 → 부품 CSS가 줄 사이에만 선을 그림.
- 마지막 줄 아래에도 선을 그림 / 머리 아래와 첫 줄 위에 선이 두 번 쌓임.
- `<div>`와 CSS grid로 표를 새로 만듦.
- `th`에 `style="background:#f7f7f7;font-size:13px"` → 머리 글자는 `--text-label-strong`.
- 데이터가 없는데 `<thead>`만 남겨 둠 → 머리 없이 `EmptyState`.
- 정렬 기준을 브라우저 기본 `<select>`로(필요하면 `IRIS.Select`).
- `!important`로 줄 높이(52/64) 덮어씀.

### 4. 동작 제어

- 값 보관: 줄 데이터 · 선택은 화면이 가짐. 선택 줄은 `<tr aria-selected="true">`(배경 `--color-bg-row-selected`).
- 이벤트: `tr onClick`(줄 전체 `cursor:pointer`, 올림 `--color-bg-row-hover`). 정렬 · 쪽 이동은 부품에 없음(화면 · `Pagination`).
- 규칙: 줄 사이에만 선(마지막 줄 아래 없음) · 선은 줄(셀)이 직접 그림(부모 inset 그림자 아님) · 머리와 줄이 같은 칸 틀 · 선은 두 겹이 쌓이지 않음(머리 아래 `--color-line-default`, 줄 아래 `--color-line-divider`, 합계 줄 위만 `--color-line-default`).
- 데이터 없음: 머리 없이 `EmptyState`. 꺼짐 · 읽기 전용 · 오류: 소스에 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `thead`/`tbody` 구조이고 셀 안 줄바꿈 부제는 `iris-table__sub`다.
- [ ] 마지막 줄 아래에 선이 없다. 선이 두 줄 쌓이지 않는다.
- [ ] 데이터가 0이면 표 머리 없이 `EmptyState` 하나만 보인다.
- [ ] 선택 줄은 `aria-selected`로 표시했다. 숫자 열은 `iris-table__num`이다.
- [ ] `colWidths`를 쓰면 `layout="fixed"`이고 합이 100%에 가깝다(확인 필요: 합 검증 코드는 없음).
- [ ] 머리와 줄의 칸 x가 같은가(줄마다 `max-content`로 달라지지 않는가)
- [ ] 선을 부모 상자의 inset 그림자가 아니라 `th`/`td`(줄)가 그리는가

### 8. 접근성

- 키보드: `tr`은 `tabIndex`가 없어 줄 전체 클릭은 마우스 전용(확인 필요: 줄 키보드 접근은 소스에 없음). 안의 버튼 · 링크는 Tab으로 닿음.
- 포커스 표시: `tr`용 규칙 없음.
- 화면 읽기: `table` · `th` · `td` 네이티브 구조. 줄 선택은 `aria-selected`(단, `tr`에는 `role="row"`가 기본이라 `aria-selected`는 `grid`/`treegrid`가 아닌 표에서 해석이 제한됨 → 확인 필요).
- 긴 글: 머리 `white-space:nowrap`, 목록형 부제는 말줄임(`.iris-table--list td .iris-table__sub`). 값 말줄임에 Tooltip을 쓰는지는 소스에 없음.

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 폭 방식 | Variant | `layout` | — |
| 밀도 | Variant | `density=list` | — |
| 칸 폭 | Text | `colWidths` | Figma에서는 열 너비를 Auto layout으로 직접 지정 |
| 머리 · 몸통 · 바닥 | Slot | `thead` · `tbody` · `Table.Footer` | — |
| 선택 줄 | Variant | `tr aria-selected` | Figma에서는 줄 컴포넌트 `상태=선택` |
| 감싸기 | Boolean(제안) | `Table.Wrap` | 좁은 폭 열 숨김(`__wide`)은 Figma 규칙 문서로 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-row-selected` | `#F7F7F8` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-focus` | `#005EEB` |
| `--color-line-subtle` | `rgba(112, 115, 124, .16)` |
| `--color-status-neutral-bg` | `rgba(112, 115, 124, .08)` |
| `--color-status-warning-bg` | `rgba(255, 146, 0, .12)` |
| `--color-status-warning-text` | `#A85000` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--color-text-warning` | `#A85000` |
| `--font-weight-bold` | `700` |
| `--font-weight-medium` | `500` |
| `--font-weight-regular` | `400` |
| `--font-weight-semibold` | `600` |
| `--letter-spacing-badge` | `0.0252em` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-chip` | `0.0096em` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-strong` | `0` |
| `--letter-spacing-text-btn` | `0.0145em` |
| `--motion-base` | `150ms ease` |
| `--org-who-sub` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-xl` | `12px` |
| `--rp-amt-fw` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--size-control-l` | `48px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-40` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-heading` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-panel-title` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-row-title` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-table { width: 100%; border-collapse: collapse; table-layout: fixed }
.iris-table th.iris-table__col--120 { width: 120px }
.iris-table th.iris-table__col--140 { width: 140px }
.iris-table th { height: 44px; padding: 0 var(--space-12); text-align: left; font: var(--text-label-strong); color: var(--color-text-secondary); background: var(--color-bg-surface); box-shadow: inset 0 -1px 0 var(--color-line-default); white-space: nowrap }
.iris-table td { height: 52px; padding: var(--space-8) var(--space-12); font: var(--text-body); vertical-align: middle; box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-table tr.is-two-line td { height: 64px }
.iris-table th:first-child, .iris-table td:first-child { padding-left: var(--space-16) }
.iris-table td.iris-table__title { font: var(--text-body-strong) }
.iris-table .iris-table__sub { display: block; margin-top: var(--space-2); font: var(--text-label); color: var(--color-text-secondary) }
.iris-table .iris-table__num { text-align: right; font-variant-numeric: tabular-nums }
.iris-table tbody tr { cursor: default; transition: background-color var(--motion-base) }
.iris-table tbody tr.iris-table__row--press { cursor: pointer }
.iris-table tbody tr:where(.iris-table__row--press):hover { background: var(--color-bg-row-hover) }
.iris-table tbody tr[aria-selected="true"] { background: var(--color-bg-row-selected) }
.iris-table tbody tr:last-child td { box-shadow: none }
.iris-table-footer { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding-top: var(--space-16); font: var(--text-label); color: var(--color-text-secondary) }
.iris-table--auto { table-layout: auto }
.iris-table th.iris-table__fit, .iris-table td.iris-table__fit { width: 1%; white-space: nowrap }
.iris-table th.iris-table__check, .iris-table td.iris-table__check { width: var(--size-control-l); padding-right: 0 }
.iris-table-wrap { container-type: inline-size; min-width: 0 }
.iris-table__toolbar-count { font: var(--text-body-strong) }
.iris-table tr.is-total td { font: var(--text-heading); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-table tr.is-total td.iris-table__num { font-variant-numeric: tabular-nums }
.iris-table tr.is-total { cursor: default }
.iris-table tr.is-total:hover { background: transparent }
.iris-table th.iris-table__num { text-align: right }
.iris-table--fixed { table-layout: fixed; width: 100% }
.iris-table.iris-table--list { margin-top: var(--space-8) }
.iris-table--list th { height: 44px; background: var(--color-bg-surface); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table--list td { height: 64px; box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table--list tbody tr[aria-selected="true"] td { background: var(--color-bg-row-selected) }
.iris-table td .iris-table__sub--danger { color: var(--color-text-danger); font: var(--text-label-strong) }
.iris-table td .iris-table__sub--warning { color: var(--color-text-warning); font: var(--text-label-strong) }
.iris-table td .iris-table__sub--plain { color: var(--color-text-secondary) }
.iris-table--list td .iris-table__sub { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris-table.iris-table--list.iris-table--done-s { margin-top: var(--space-16) }
.iris-table--list td.iris-table__cell { font: var(--text-body) }
.iris-table--list td.iris-table__date { font: var(--text-body); font-weight: var(--font-weight-bold); font-variant-numeric: tabular-nums }
.iris-table--list td.iris-table__date--plain { color: var(--color-text-secondary) }
.iris-table--list .iris-badge--neutral { --badge-color: var(--color-text-primary) }
.iris-table .iris-badge, .iris-panel .iris-badge { --iris-ls: var(--letter-spacing-label) }
.iris-row__main--tight > .iris-row__title, .iris-panel .iris-row__title, .iris-table__title, .iris-todobox__title, .iris-cf__h, .iris-cf__t { --iris-ls: var(--letter-spacing-strong) }
.iris .iris-num, .iris-count, .iris-chip__count, .iris-table-footer, .iris-timeline__time, .iris-cf__logat, .iris-cf__amt, .iris-calpanel__head .iris-t-heading, .iris-table .iris-t-label, .iris-table .iris-t-label-emphasis, .iris-table .iris-t-label-strong, .iris-row__title .iris-t-label-strong { font-variant-numeric: tabular-nums }
.iris-table__sub { --iris-ls: var(--letter-spacing-label) }
.iris-table--list th, .iris-table--list td { padding-left: var(--space-16); padding-right: var(--space-16) }
.iris-table__cell, .iris-table--list td.iris-table__date { --iris-ls: var(--letter-spacing-body) }
.iris-table--list td.iris-table__date .iris-table__sub { font-variant-numeric: tabular-nums }
.iris-table.iris-table--list.iris-table--after-bar { margin-top: var(--space-20) }
.iris-table.iris-table--list.iris-table--after-bar-s, .iris-table.iris-table--fl { margin-top: var(--space-16) }
.iris-table--after-bar-s th:nth-child(n+2), .iris-table--after-bar-s td:nth-child(n+2) { padding-left: var(--space-8) }
.iris-table--fl th, .iris-table--fl td { padding-left: var(--space-16) }
.iris-table--after-bar-s .iris-badge--neutral { --badge-color: var(--color-text-secondary) }
.iris-table--fl td { font-variant-numeric: tabular-nums }
.iris-table.iris-table--people { margin-top: var(--space-40) }
.iris-table--people th { --iris-ls: var(--letter-spacing-text-btn) }
.iris-table--people .iris-badge { --iris-ls: var(--letter-spacing-badge) }
.iris-table--people td.iris-table__cell { --iris-ls: var(--letter-spacing-chip) }
.iris-table--people td.iris-table__cell .iris-table__sub { --iris-ls: var(--letter-spacing-label) }
.iris-table__rp-amt { font-weight: var(--rp-amt-fw, var(--font-weight-semibold)) }
.iris-table.iris-rp__tbl { margin-top: var(--space-16) }
.iris-table.iris-rp__tbl th, .iris-table.iris-rp__tbl td { padding-left: var(--space-20); padding-right: var(--space-20) }
.iris-table.iris-rp__tbl th:first-child, .iris-table.iris-rp__tbl td:first-child { padding-left: var(--space-16) }
.iris-table.iris-rp__tbl th:last-child, .iris-table.iris-rp__tbl td:last-child { padding-right: var(--space-16) }
.iris-table tr.is-total td { font-weight: var(--font-weight-semibold) }
.iris-table--people td.iris-table__title { font-weight: var(--font-weight-semibold) }
.iris-table-footer.iris-table-footer--pt { padding-left: var(--space-20) }
.iris-infobox--rp-tile em, .iris-table__rp-desc em { font-style: normal }
.iris-table__rp-budhead > span { font: var(--text-body) }
.iris-table__rp-head p { color: var(--color-text-secondary) }
.iris-table__rp-tbl td:first-child { font-weight: var(--font-weight-semibold) }
.iris-table--num-regular tr.is-total td.iris-table__num { font-weight: var(--font-weight-regular) }
.iris-table--num-regular td.iris-table__num { font-weight: var(--font-weight-regular) }
.iris-table.iris-table--pay { margin-top: calc(var(--space-32) + var(--space-4)) }
.iris-table--pay td:first-child { font-weight: var(--font-weight-semibold) }
.iris-table.iris-table--log { margin-top: var(--space-40) }
.iris-table-footer.iris-table-footer--pt { padding-right: var(--space-20) }
.iris-table.iris-table--card th:first-child, .iris-table.iris-table--card td:first-child { padding-left: 0 }
.iris-table.iris-table--card th:last-child, .iris-table.iris-table--card td:last-child { padding-right: 0 }
.iris-table--people.iris-table--emp th:not(:first-child), .iris-table--people.iris-table--emp td:not(:first-child) { padding-left: var(--space-20) }
.iris-table--people td.iris-table__cell { white-space: nowrap }
.iris-table--list.iris-table--people .iris-badge--neutral { --badge-color: var(--color-text-secondary) }
.iris-table__org-row { border-radius: var(--radius-md); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__org-row--head { background: var(--color-bg-subtle); box-shadow: none; font: var(--text-label); color: var(--color-text-secondary) }
.iris-table__org-row.is-sel { background: var(--color-fill-assistive) }
.iris-table__org-row:where([tabindex]):not(.iris-table__org-row--head):hover { background: var(--color-bg-row-hover) }
.iris-table__org-teams { font: var(--text-body); color: var(--color-text-primary) }
.iris-table__org-mgrs { font: var(--text-role-body) }
.iris-table__org-mgrs.is-none { font: var(--text-label); color: var(--color-text-secondary) }
.iris-table__org-n { font: var(--text-body) }
.iris-table__org-row--head .iris-table__org-n { font: var(--text-label) }
.iris-table__org-sec h3, .iris-table__org-sechead h3 { font: var(--text-body-strong); font-weight: var(--font-weight-bold) }
.iris-table__org-mgr { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__org-ini { border-radius: var(--radius-full); background: var(--color-status-neutral-bg); font: var(--text-label-strong); color: var(--color-text-secondary) }
.iris-table__org-who > b { font: var(--text-role-row-title) }
.iris-table__org-who > span:last-child { font: var(--text-label); color: var(--org-who-sub, var(--color-text-secondary)) }
.iris-table__org-none { font: var(--text-label); color: var(--color-text-secondary); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__org-none--in { box-shadow: none }
.iris-table__org-pick { border-radius: var(--radius-xl); box-shadow: inset 0 0 0 1px var(--color-line-subtle) }
.iris-table__org-cand { border: none; background: transparent; font-family: inherit; box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__org-warn { border-radius: var(--radius-lg); background: var(--color-status-warning-bg) }
.iris-table__org-warn > span { font: var(--text-label-strong); color: var(--color-status-warning-text) }
.iris-table__org-sms { font: var(--text-label) }
.iris-table__org-cands > .iris-table__org-cand:last-child, .iris-table__org-cands > :where(.sc-host-x):last-child > .iris-table__org-cand { box-shadow: none }
.iris-table__org-addb > .iris-table__org-sms, .iris-table__org-addb > :where(.sc-host-x) > .iris-table__org-sms { font: var(--text-role-body) }
.iris-table__org-teamlist { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-table__org-team { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__org-tbtn { border: none; background: transparent; font-family: inherit }
.iris-table__org-tbtn > b { font: var(--text-body-strong) }
.iris-table__org-chev { color: var(--color-text-secondary) }
.iris-table__org-person { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__org-prow { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__org-prow:last-child { box-shadow: none }
.iris-table__org-prow:hover { background: var(--color-bg-row-hover) }
.iris-table__org-prow:focus { outline: none }
.iris-table__org-prow:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: -2px }
.iris-table__org-pn > b { font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-table__org-pn > span, .iris-table__org-pteam, .iris-table__org-pph { font: var(--text-label); color: var(--color-text-secondary) }
.iris-table--org > .iris-table__org-row:last-child, .iris-row__perm-body:last-child, .iris-row__sd-list > .iris-row__sd-row:last-child { box-shadow: none }
.iris-table__rc-row { box-shadow: inset 0 -1px 0 var(--color-line-default); font: var(--text-body); color: var(--color-text-primary) }
.iris-table__rc-head { background: var(--color-bg-surface); font: var(--text-label-strong); color: var(--color-text-secondary) }
.iris-table__rc-grp { font: var(--text-label-strong); color: var(--color-text-secondary); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__rc-no { color: var(--color-text-disabled) }
.iris-table--set .iris-table__org-row { border-radius: 0 }
.iris-table--set .iris-table__org-row--head { background: transparent; font: var(--text-label-strong); color: var(--color-text-secondary); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table--set .iris-table__org-row--head .iris-table__org-n { font: var(--text-label-strong) }
.iris-table--set .iris-table__org-teams { font: var(--text-body); color: var(--color-text-primary) }
.iris-table--set .iris-table__org-row.is-sel { background: var(--color-fill-assistive) }
.iris-table--set .iris-table__org-row.iris-table__pol-row:hover { background: transparent }
.iris-table__pol-name { font-weight: var(--font-weight-medium) }
.iris-table__pol-name.is-off { color: var(--color-text-secondary) }
.iris-table__pol-note { font: var(--text-label); color: var(--color-text-secondary) }
.iris-table__pol-note.is-err { color: var(--color-text-danger) }
.iris-table__pol-bar { font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-table__pol-bar.is-idle { color: var(--color-text-secondary) }
.iris-table__pol-bar.is-err { color: var(--color-text-danger) }
.iris-table--list.iris-rcp__tbl td { height: 52px }
.iris-table__csv-box { border-radius: var(--radius-xl); box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-table__csv-head { background: var(--color-bg-subtle); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table__csv-stat + .iris-table__csv-stat { box-shadow: inset 1px 0 0 var(--color-line-default) }
.iris-table__csv-v { font: var(--text-role-panel-title); font-variant-numeric: tabular-nums; color: var(--color-text-primary) }
.iris-table__csv-v.is-zero { color: var(--color-text-secondary) }
.iris-table__csv-v.is-red { color: var(--color-text-danger) }
.iris-table__csv-sect { font: var(--text-body-strong) }
.iris-table__csv-list { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-table__csv-row + .iris-table__csv-row { box-shadow: inset 0 1px 0 var(--color-line-divider) }
.iris-table__csv-name { font: var(--text-body-strong) }
.iris-table__csv-sms { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-table--set .iris-table__org-mgrs.is-none { font: var(--text-body); color: var(--color-text-primary) }
.iris-table__pol-name { font: var(--text-body-strong) }
.iris-table__pol-row > [role="cell"]:nth-child(2) { font: var(--text-label); color: var(--color-text-secon
/* …(길어서 줄임 · 전체는 iris-ds/iris-components.css) */
```
