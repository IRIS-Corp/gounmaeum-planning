# DatePicker

> 계약 파일 · 소스: `iris-ds/components/DatePicker.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.16t(12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

날짜 한 개 또는 기간을 고르는 **달력 층**. 층(`DatePicker`) + 날짜 칸 묶음(`Grid`) + 날짜 한 칸(`Day`)으로 이루어진다.
- 기간 고르기(PeriodPicker 층 안의 범위 선택)는 `Grid range`와 `Day`의 `rangeStart/rangeEnd/inRange/edge`로 그린다.
- `PeriodFilter`와의 차이: PeriodFilter는 층을 여는 **버튼**, DatePicker는 **달력 그 자체**. `CalendarPanel`은 목록 옆의 보기용 달력(날짜 칸은 `DatePicker.Grid` · `Day`를 재사용).
- 쓰지 않는 때: 날짜를 글자로 직접 입력하는 칸 → `TextField`.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/DatePicker.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.DatePicker">`
- 날짜 묶음: `IRIS.DatePicker.Grid` · 날짜 칸: `IRIS.DatePicker.Day`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.layer`(Esc) · `u.props` · `u.compose`

## 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `DatePicker` = `div`(`iris-popover iris-popover--date`) · `DatePicker.Grid` = `div`(`iris-cal-grid`) · `DatePicker.Day` = `button`(`iris-day`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `DatePicker` `onClose` | 함수 | — | 없음 | Esc를 누르면 호출 | 대응 없음(이벤트) |
| `DatePicker` `role` · `aria-label` | string | 예: `dialog` · `날짜 고르기` | 없음 | 소스가 채우지 않음. 화면이 줌 | Text |
| `Grid` `panel` | boolean | `true` · `false` | `false` | `iris-cal-grid--panel`: 목록 옆 패널용 달력 모양 | Boolean `패널` |
| `Grid` `range` | boolean | `true` · `false` | `false` | `iris-cal-grid--range`: 범위 선택(오늘 둘레 · 범위 칠) | Boolean `범위` |
| `Day` `other` | boolean | `true` · `false` | `false` | 다른 달 칸(`is-other`, 글자 `--color-text-disabled`). 방향키 이동이 건너뜀 | Variant `상태=다른 달` |
| `Day` `sun` | boolean | `true` · `false` | `false` | 일요일(`is-sun`, 글자 `--color-text-danger`) | Boolean `일요일` |
| `Day` `today` | boolean | `true` · `false` | `false` | 오늘(`is-today`, 둘레선) | Variant `상태=오늘` |
| `Day` `edge` | boolean | `true` · `false` | `false` | 고른 날짜/범위 끝(`is-edge`, 배경 `--color-action-primary`) | Variant `상태=선택` |
| `Day` `inRange` | boolean | `true` · `false` | `false` | 범위 안(`is-in-range`, 배경 `--color-selected-bg`) | Variant `상태=범위 안` |
| `Day` `rangeStart` · `rangeEnd` | boolean | `true` · `false` | `false` | 범위 시작/끝 띠(`is-range-start/-end`) | Variant `상태=범위 시작/끝` |
| `Day` `picked` | boolean | `true` · `false` | `false` | 골라 둔 칸(`is-picked`, 배경 `--color-line-default`) | Variant `상태=고름` |
| `Day` `onClick` | 함수 | — | 없음 | 날짜를 고르는 핸들러 | 대응 없음(이벤트) |
| `Day` `disabled` · `loading` | boolean | `true` · `false` | `false` | `pressable` 공통 | Boolean `꺼짐` |
| `Day` `aria-label` | string | 예: `2026년 11월 9일` | 없음 | 날짜 칸 읽기 이름. 화면이 줌(index.html `c.aria`) | Text |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |



## 4. 동작 제어

- 값 보관: **controlled**. 고른 날짜 · 보이는 달은 화면 상태(`dpLabel` · `dpDays` · `dpPrev` · `dpNext`)가 가지며 `Day`의 불리언 Prop으로 모양을 정한다.
- 이벤트: `Day onClick`, 달 이동은 안의 `IconButton onClick`, `DatePicker onClose`(Esc).
- 키보드: `Grid` 안에서 ← → = 하루, ↑ ↓ = 한 주(7칸) 이동, `is-other` 칸은 건너뜀. 가장자리를 넘으면 이동하지 않음.
- 꺼짐 · 읽기 전용 · 오류: `Day`의 `disabled`만 가능. 특정 날짜 비허용 규칙은 소스에 없음(확인 필요).

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-popover--date` · `.iris-cal-grid` · `.iris-day` 및 `is-*`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-4`
- `--text-label`
- `--color-text-secondary`
- `--color-text-danger`
- `--size-cal-cell`
- `--text-caption`
- `--radius-full`
- `--color-text-primary`
- `--color-text-disabled`
- `--border-control`
- `--color-line-default`
- `--color-selected-bg`
- `--color-action-primary`
- `--color-text-on-primary`
- `--font-weight-semibold`
- `--space-16`
- `--text-label-strong`
- `--iris-day-ring`
- `--iris-day-dot`
- `--iris-day-band`
- `--color-line-today`
- `--letter-spacing-caption`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.DatePicker" data-pop="date" role="dialog" aria-label="날짜 고르기" box-style="top:calc(100% + var(--space-8));left:0">
  <div class="iris-popover__body">
    <x-import component-from-global-scope="IRIS.DatePicker.Grid">
      <sc-for list="{{ dows }}" as="w"><span class="dow">{{ w }}</span></sc-for>
      <sc-for list="{{ dpDays }}" as="c"><x-import component-from-global-scope="IRIS.DatePicker.Day" dc-props="{{ c.day }}" aria-label="{{ c.aria }}" onClick="{{ c.pick }}">{{ c.n }}</x-import></sc-for>
    </x-import>
  </div>
</x-import>
```

`index.html` 570행(머리의 이전 달 · 다음 달 `IconButton`은 줄임). 날짜 모양은 `Day`의 불리언 Prop(`dc-props`)으로, 위치만 `box-style`.

### 반례 (시스템을 우회하는 예)

- `<input type="date">`(브라우저 기본 날짜 선택) 또는 `<select>`로 연 · 월 · 일을 고르게 함 → `IRIS.DatePicker`.
- `Day`에 `style="background:#1a73e8;color:#fff"` → `edge`.
- 달력을 `<table>`로 새로 만듦 → `Grid` + `Day`.
- 칸 크기를 `width:35px`처럼 임의로 → `--size-cal-cell`(날짜 칸 36 + 점 줄 44 기준 소스 주석).
- `!important`로 `.iris-day.is-edge` 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] 날짜 칸은 `IRIS.DatePicker.Day`이고 모든 칸에 `aria-label`(날짜 전체)이 있다.
- [ ] 한 번에 `edge` 두 개 이하(범위면 시작/끝)다.
- [ ] 다른 달 날짜는 `other`로 표시되어 방향키가 건너뛴다.
- [ ] Esc로 닫히고 포커스가 여는 칸으로 돌아간다(`data-pop-trigger`).
- [ ] `PeriodFilter`를 열 때는 `Grid range`를 쓴다.

## 8. 접근성

- 키보드: ← → 하루, ↑ ↓ 한 주, 다른 달 칸 건너뜀, `Enter` · `Space`로 날짜 선택(`button`), `Esc` = `onClose`.
- 포커스 표시: `.iris-day`용 `:focus-visible` 규칙 없음(확인 필요).
- 포커스 돌아가기: 부품 자체는 안 함. 화면(`data-pop-trigger`)이 처리.
- 화면 읽기: 층 `role="dialog"` + `aria-label`, 날짜 칸마다 `aria-label`. 요일 줄은 `span.dow`로 장식 성격.
- 긴 글: 해당 없음(숫자 칸).

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 날짜 칸 상태 | Variant | `other` · `sun` · `today` · `edge` · `inRange` · `rangeStart` · `rangeEnd` · `picked` | 코드는 불리언 8개, Figma에서는 하나의 `상태` Variant로 합치되 일요일은 Boolean 따로 |
| 월 머리 | Slot | `iris-popover__body` 안 이전/다음 `IconButton` + 월 글자 | — |
| 범위 | Boolean | `Grid range` | — |
| 패널형 | Boolean | `Grid panel` | — |
| 날짜 숫자 | Text | `Day` children | — |
