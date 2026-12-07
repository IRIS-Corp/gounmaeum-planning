# DatePicker

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/DatePicker.js`](../../iris-ds/components/DatePicker.js) · 계약 [`iris-ds/contracts/DatePicker.md`](../../iris-ds/contracts/DatePicker.md) · 쓰인 화면 29장 · 디자인 시스템 v1.0.20j

날짜 한 개 또는 기간을 고르는 **달력 층**. 층(`DatePicker`) + 날짜 칸 묶음(`Grid`) + 날짜 한 칸(`Day`)으로 이루어진다.

## 언제 쓰나
- 기간 고르기(PeriodPicker 층 안의 범위 선택)는 `Grid range`와 `Day`의 `rangeStart/rangeEnd/inRange/edge`로 그린다.
- `PeriodFilter`와의 차이: PeriodFilter는 층을 여는 **버튼**, DatePicker는 **달력 그 자체**. `CalendarPanel`은 목록 옆의 보기용 달력(날짜 칸은 `DatePicker.Grid` · `Day`를 재사용).
- 쓰지 않는 때: 날짜를 글자로 직접 입력하는 칸 → `TextField`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-popover iris-popover--date` · 공통 동작 `custom`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `DatePicker.Grid` (`<div>`) 기본 `iris-cal-grid` · `panel` → `iris-cal-grid--panel` · `range` → `iris-cal-grid--range`
- `DatePicker.Day` (`<button>`) 기본 `iris-day` · `other` → `is-other` · `sun` → `is-sun` · `today` → `is-today` · `edge` → `is-edge` · `inRange` → `is-in-range` · `rangeStart` → `is-range-start` · `rangeEnd` → `is-range-end` · `picked` → `is-picked`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 날짜 층 Esc = onClose · 날짜 칸 방향키(좌우 하루 · 위아래 한 주) · 다른 달 칸 건너뜀
> 모양: iris-components.css 클래스(.iris-popover--date, .iris-cal-grid, .iris-day, 변형 .iris-day--grid/--panel/--range, .is-other/.is-sun/.is-today/.is-edge/.is-in-range) + IRIS 토큰만.

### 3. 속성(Prop) 표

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

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/DatePicker.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.DatePicker">`
- 날짜 묶음: `IRIS.DatePicker.Grid` · 날짜 칸: `IRIS.DatePicker.Day`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.layer`(Esc) · `u.props` · `u.compose`

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-cal-grid"><span class="dow">일</span><span class="dow">월</span><span class="dow">화</span><span class="dow">수</span><span class="dow">목</span><span class="dow">금</span><span class="dow">토</span><button class="iris-day is-other is-sun iris-day--grid" type="button">29</button><button class="iris-day is-other iris-day--grid" type="button">30</button><button class="iris-day iris-day--grid" type="button">1</button><button class="iris-day iris-day--grid" type="button">2</button><button class="iris-day iris-day--grid" type="button">3</button><button class="iris-day iris-day--grid" type="button">4</button><button class="iris-day iris-day--grid" type="button">5</button><button class="iris-day is-sun iris-day--grid" type="button">6</button><button class="iris-day is-today iris-day--grid" type="button">7</button><button class="iris-day iris-day--grid" type="button">8</button><button class="iris-day is-edge iris-day--grid" type="button">9</button><button class="iris-day iris-day--grid" type="button">10</button><button class="iris-day iris-day--grid" type="button">11</button><button class="iris-day iris-day--grid" type="button">12</button></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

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

#### 반례 (시스템을 우회하는 예)

- `<input type="date">`(브라우저 기본 날짜 선택) 또는 `<select>`로 연 · 월 · 일을 고르게 함 → `IRIS.DatePicker`.
- `Day`에 `style="background:#1a73e8;color:#fff"` → `edge`.
- 달력을 `<table>`로 새로 만듦 → `Grid` + `Day`.
- 칸 크기를 `width:35px`처럼 임의로 → `--size-cal-cell`(날짜 칸 36 + 점 줄 44 기준 소스 주석).
- `!important`로 `.iris-day.is-edge` 덮어씀.

### 4. 동작 제어

- 값 보관: **controlled**. 고른 날짜 · 보이는 달은 화면 상태(`dpLabel` · `dpDays` · `dpPrev` · `dpNext`)가 가지며 `Day`의 불리언 Prop으로 모양을 정한다.
- 이벤트: `Day onClick`, 달 이동은 안의 `IconButton onClick`, `DatePicker onClose`(Esc).
- 키보드: `Grid` 안에서 ← → = 하루, ↑ ↓ = 한 주(7칸) 이동, `is-other` 칸은 건너뜀. 가장자리를 넘으면 이동하지 않음.
- 꺼짐 · 읽기 전용 · 오류: `Day`의 `disabled`만 가능. 특정 날짜 비허용 규칙은 소스에 없음(확인 필요).

### 7. 제대로 썼는지 확인하는 법

- [ ] 날짜 칸은 `IRIS.DatePicker.Day`이고 모든 칸에 `aria-label`(날짜 전체)이 있다.
- [ ] 한 번에 `edge` 두 개 이하(범위면 시작/끝)다.
- [ ] 다른 달 날짜는 `other`로 표시되어 방향키가 건너뛴다.
- [ ] Esc로 닫히고 포커스가 여는 칸으로 돌아간다(`data-pop-trigger`).
- [ ] `PeriodFilter`를 열 때는 `Grid range`를 쓴다.

### 8. 접근성

- 키보드: ← → 하루, ↑ ↓ 한 주, 다른 달 칸 건너뜀, `Enter` · `Space`로 날짜 선택(`button`), `Esc` = `onClose`.
- 포커스 표시: `.iris-day`용 `:focus-visible` 규칙 없음(확인 필요).
- 포커스 돌아가기: 부품 자체는 안 함. 화면(`data-pop-trigger`)이 처리.
- 화면 읽기: 층 `role="dialog"` + `aria-label`, 날짜 칸마다 `aria-label`. 요일 줄은 `span.dow`로 장식 성격.
- 긴 글: 해당 없음(숫자 칸).

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 날짜 칸 상태 | Variant | `other` · `sun` · `today` · `edge` · `inRange` · `rangeStart` · `rangeEnd` · `picked` | 코드는 불리언 8개, Figma에서는 하나의 `상태` Variant로 합치되 일요일은 Boolean 따로 |
| 월 머리 | Slot | `iris-popover__body` 안 이전/다음 `IconButton` + 월 글자 | — |
| 범위 | Boolean | `Grid range` | — |
| 패널형 | Boolean | `Grid panel` | — |
| 날짜 숫자 | Text | `Day` children | — |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--color-action-primary` | `#005EEB` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-today` | `rgba(112, 115, 124, .52)` |
| `--color-selected-bg` | `rgba(0, 94, 235, .08)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-weight-semibold` | `600` |
| `--iris-day-band` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--iris-day-dot` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--iris-day-ring` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-caption` | `-0.004em` |
| `--radius-full` | `9999px` |
| `--size-cal-cell` | `44px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-cal-grid { display: grid; grid-template-columns: repeat(7, 36px); gap: var(--space-4) 0 }
.iris-cal-grid--panel { grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 0; justify-items: center }
.iris-cal-grid.iris-cal-grid--panel .dow { width: 100%; height: 28px; font: var(--text-label); color: var(--color-text-secondary) }
.iris-cal-grid.iris-cal-grid--panel .dow:first-child { color: var(--color-text-danger) }
.iris-cal-grid--panel > span:not(.dow), .iris-cal-grid--panel > :where(.sc-host-x) > span:not(.dow) { height: var(--size-cal-cell) }
.iris-day.iris-day--panel.is-other { color: var(--color-text-secondary) }
.iris-cal-grid--panel { --cal-dots-mt: 0 }
.iris-cal-grid .dow { height: 24px; display: grid; place-items: center; font: var(--text-caption); color: var(--color-text-secondary) }
.iris-day { width: 36px; height: 36px; display: grid; place-items: center; border: 0; padding: 0; border-radius: var(--radius-full); background: transparent; font: var(--text-label); color: var(--color-text-primary); cursor: pointer; font-variant-numeric: tabular-nums }
.iris-day.is-other { color: var(--color-text-disabled) }
.iris-day.is-sun { color: var(--color-text-danger) }
.iris-day.is-today { box-shadow: var(--border-control) }
.iris-day.is-picked { background: var(--color-line-default) }
.iris-day.is-in-range { border-radius: 0; background: var(--color-selected-bg) }
.iris-day.is-edge { background: var(--color-action-primary); color: var(--color-text-on-primary); font-weight: var(--font-weight-semibold) }
.iris-popover--date .iris-popover__body { padding: var(--space-16) }
.iris-cal-grid.iris-cal-grid--range { grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 0 }
.iris-cal-grid.iris-cal-grid--range .dow { height: 28px; font: var(--text-label-strong) }
.iris-cal-grid.iris-cal-grid--range .dow:first-child { color: var(--color-text-danger) }
.iris-day.iris-day--range { --iris-day-dot: transparent; --iris-day-band: none; width: 100%; border-radius: 0; box-shadow: none; --iris-day-ring: transparent; background: radial-gradient(circle closest-side, transparent calc(100% - 1.5px), var(--iris-day-ring) calc(100% - 1px), var(--iris-day-ring) 100%, transparent 100%) center / 36px 36px no-repeat, radial-gradient(circle closest-side, var(--iris-day-dot) calc(100% - 0.5px), transparent 100%) center / 36px 36px no-repeat, var(--iris-day-band) }
.iris-day.iris-day--range.is-today { --iris-day-ring: var(--color-line-today) }
.iris-day.iris-day--range.is-in-range { background-color: var(--color-selected-bg) }
.iris-day.iris-day--range.is-edge { --iris-day-dot: var(--color-action-primary) }
.iris-day.iris-day--range.is-range-start { --iris-day-band: linear-gradient(to right, transparent 50%, var(--color-selected-bg) 50%) }
.iris-day.iris-day--range.is-range-end { --iris-day-band: linear-gradient(to right, var(--color-selected-bg) 50%, transparent 50%) }
.iris-profile__sub, .iris-calpanel__legend, .iris-cal-grid--panel .dow, .iris-rail { --iris-ls: var(--letter-spacing-caption) }
.iris-day.iris-day--panel { margin-top: var(--space-4) }
.iris-cal-grid--range .dow { --iris-ls: var(--letter-spacing-caption) }
.iris-day.iris-day--range.is-other { color: var(--color-text-primary); opacity: 0.28 }
.iris-day.iris-day--range.is-other.is-sun { color: var(--color-text-danger) }
.iris-day.iris-day--grid:disabled, .iris-day.iris-day--grid[aria-disabled="true"] { opacity: .28; cursor: default }
```
