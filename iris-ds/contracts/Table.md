# Table

> 계약 파일 · 소스: `iris-ds/components/Table.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.18f(12/4 반영, 원본 12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

목록 데이터를 **표**로 보여 주는 부품(`thead` · `tbody` 그대로). 줄 사이 선은 `box-shadow` 한 줄이고 **마지막 줄 아래 선은 없다**(`tbody tr:last-child td { box-shadow:none }`).
- `ListRow`와의 차이: Table = 열이 있는 비교 가능한 데이터(경조사 목록), ListRow = 한 줄에 제목 · 부제 · 메타만 있는 목록.
- **데이터가 없을 때는 표 머리(`thead`)를 그리지 않고 `EmptyState`를 보여 준다.**
- 쓰지 않는 때: 키-값 짝 보기 → `KeyValueRow`.

- **줄 틀은 하나**(v1.0.17w2/w3): 머리와 모든 줄이 같은 칸 틀을 씀. `<table>`은 `table-layout: fixed` + `colWidths`로, div 격자 목록(예: 법인카드 줄 `iris-cd__row`)은 머리와 줄이 같은 `grid-template-columns`로 맞춤 — 줄마다 글 폭(`max-content`)으로 칸 폭이 달라지는 방식은 쓰지 않음(줄마다 x가 어긋남). 좁은 폭에서는 칸을 `fr` + 고정 폭만으로 줄이고 일부 칸은 숨김.
- **선은 줄이 직접 그림**: 머리 `th`와 각 `td`가 자기 아래 선을 그림(`box-shadow`). 부모(표 · 목록 상자)의 inset 그림자로 선을 그리지 않음(줄 올림 배경이 부모 선을 덮어 사라짐, v1.0.17j). 선은 줄 사이에만, 마지막 줄 아래는 없음.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Table.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Table">`
- 바깥 감쌈: `IRIS.Table.Wrap`(좁아지면 `.iris-table__wide` 열을 숨기는 컨테이너 쿼리) · 아래 쪽 번호 줄: `IRIS.Table.Footer`(+ `Pagination`)
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `Badge`(셀 안) · `Pagination`(바닥 줄 안, 선택)

## 3. 속성(Prop) 표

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

## 4. 동작 제어

- 값 보관: 줄 데이터 · 선택은 화면이 가짐. 선택 줄은 `<tr aria-selected="true">`(배경 `--color-bg-row-selected`).
- 이벤트: `tr onClick`(줄 전체 `cursor:pointer`, 올림 `--color-bg-row-hover`). 정렬 · 쪽 이동은 부품에 없음(화면 · `Pagination`).
- 규칙: 줄 사이에만 선(마지막 줄 아래 없음) · 선은 줄(셀)이 직접 그림(부모 inset 그림자 아님) · 머리와 줄이 같은 칸 틀 · 선은 두 겹이 쌓이지 않음(머리 아래 `--color-line-default`, 줄 아래 `--color-line-divider`, 합계 줄 위만 `--color-line-default`).
- 데이터 없음: 머리 없이 `EmptyState`. 꺼짐 · 읽기 전용 · 오류: 소스에 없음.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-table` · `--auto/--fixed/--list` · `.iris-table-wrap` · `.iris-table-footer` · `th/td` 하위 규칙)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-12`
- `--text-label-strong`
- `--color-text-secondary`
- `--color-bg-surface`
- `--color-line-default`
- `--space-8`
- `--text-body`
- `--color-line-divider`
- `--space-16`
- `--text-body-strong`
- `--space-2`
- `--text-label`
- `--motion-base`
- `--color-bg-row-hover`
- `--color-bg-row-selected`
- `--size-control-l`
- `--text-heading`
- `--color-text-danger`
- `--color-text-warning`
- `--font-weight-bold`
- `--font-weight-regular`
- `--color-text-primary`
- `--letter-spacing-label`
- `--letter-spacing-strong`
- `--letter-spacing-body`
- `--space-20`
- `--space-40`
- `--letter-spacing-text-btn`
- `--letter-spacing-badge`
- `--letter-spacing-chip`
- `--font-weight-semibold`
- `--space-32`
- `--space-4`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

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

### 반례 (시스템을 우회하는 예)

- `<table style="border:1px solid #ddd">` + `td style="border-bottom:1px solid #eee"`처럼 선을 직접 그림 → 부품 CSS가 줄 사이에만 선을 그림.
- 마지막 줄 아래에도 선을 그림 / 머리 아래와 첫 줄 위에 선이 두 번 쌓임.
- `<div>`와 CSS grid로 표를 새로 만듦.
- `th`에 `style="background:#f7f7f7;font-size:13px"` → 머리 글자는 `--text-label-strong`.
- 데이터가 없는데 `<thead>`만 남겨 둠 → 머리 없이 `EmptyState`.
- 정렬 기준을 브라우저 기본 `<select>`로(필요하면 `IRIS.Select`).
- `!important`로 줄 높이(52/64) 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] `thead`/`tbody` 구조이고 셀 안 줄바꿈 부제는 `iris-table__sub`다.
- [ ] 마지막 줄 아래에 선이 없다. 선이 두 줄 쌓이지 않는다.
- [ ] 데이터가 0이면 표 머리 없이 `EmptyState` 하나만 보인다.
- [ ] 선택 줄은 `aria-selected`로 표시했다. 숫자 열은 `iris-table__num`이다.
- [ ] `colWidths`를 쓰면 `layout="fixed"`이고 합이 100%에 가깝다(확인 필요: 합 검증 코드는 없음).
- [ ] 머리와 줄의 칸 x가 같은가(줄마다 `max-content`로 달라지지 않는가)
- [ ] 선을 부모 상자의 inset 그림자가 아니라 `th`/`td`(줄)가 그리는가

## 8. 접근성

- 키보드: `tr`은 `tabIndex`가 없어 줄 전체 클릭은 마우스 전용(확인 필요: 줄 키보드 접근은 소스에 없음). 안의 버튼 · 링크는 Tab으로 닿음.
- 포커스 표시: `tr`용 규칙 없음.
- 화면 읽기: `table` · `th` · `td` 네이티브 구조. 줄 선택은 `aria-selected`(단, `tr`에는 `role="row"`가 기본이라 `aria-selected`는 `grid`/`treegrid`가 아닌 표에서 해석이 제한됨 → 확인 필요).
- 긴 글: 머리 `white-space:nowrap`, 목록형 부제는 말줄임(`.iris-table--list td .iris-table__sub`). 값 말줄임에 Tooltip을 쓰는지는 소스에 없음.

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 폭 방식 | Variant | `layout` | — |
| 밀도 | Variant | `density=list` | — |
| 칸 폭 | Text | `colWidths` | Figma에서는 열 너비를 Auto layout으로 직접 지정 |
| 머리 · 몸통 · 바닥 | Slot | `thead` · `tbody` · `Table.Footer` | — |
| 선택 줄 | Variant | `tr aria-selected` | Figma에서는 줄 컴포넌트 `상태=선택` |
| 감싸기 | Boolean(제안) | `Table.Wrap` | 좁은 폭 열 숨김(`__wide`)은 Figma 규칙 문서로 |

## 변경 기록
- 2026-12-04 v1.0.17w2/w3 · v1.0.17j: 머리와 모든 줄이 한 칸 틀 공유(줄마다 max-content 폭 금지, 좁은 폭은 fr + 고정 폭) · 선은 줄이 직접 그림(부모 inset 그림자는 올림 배경에 가려져 금지) · 줄 사이에만. Prop 변화 없음. 확인 필요: `Table.js`에는 변화 없고 규칙은 CSS · 화면(`iris-cd__row` 등)에서 구현.
