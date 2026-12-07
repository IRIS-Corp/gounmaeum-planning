# CalendarPanel

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/CalendarPanel.js`](../../iris-ds/components/CalendarPanel.js) · 계약 [`iris-ds/contracts/CalendarPanel.md`](../../iris-ds/contracts/CalendarPanel.md) · 쓰인 화면 34장 · 디자인 시스템 v1.0.20j

오른쪽에 펼쳐지는 캘린더 패널(`aside`). 날짜 칸 아래 점(부고 · 경사)과 범례를 제공.

## 언제 쓰나
날짜 고르는 입력은 `DatePicker`(패널 안 날짜 칸은 `DatePicker.Day`를 씀), 도구 줄은 `Rail`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<aside>` · 기본 클래스 `iris-calpanel` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `CalendarPanel.Dots` (`<span>`) 기본 `iris-cal-dots`
- `CalendarPanel.Dot` (`<i>`) 기본 `iris-cal-dot` · `kind`: `iris-cal-dot--obit` · `size`: `iris-cal-dot--l`
- `CalendarPanel.Look` (`<div>`) `look`: `iris-calpanel--calev`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: aside + aria-label · 날짜 아래 점(부고 kind="obit" · 경사)
> 모양: iris-components.css 클래스(.iris-cal-dots, .iris-cal-dot, --obit (날짜 칸은 DatePicker.Grid · Day)) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| CalendarPanel | — | `aside` |  | 공통 Prop만(폭은 box-style로 받음, 화면 예: `calStyle`) | Slot |
| CalendarPanel.Dots | — | `span` |  | 날짜 아래 점 묶음 | Slot |
| CalendarPanel.Dot · kind | enum | `obit` | 없음(경사 색) | `obit` = 부고 점 | Variant |
| CalendarPanel.Dot · size | enum | `large` | 없음(작은 점) | 범례용 큰 점 | Variant |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/CalendarPanel.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.CalendarPanel">` (하위 부품은 `IRIS.CalendarPanel.Xxx`)
- 의존: _core, `DatePicker`(Grid · Day), `Rail`(열기 · 닫기), `Badge`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<aside aria-label="캘린더" class="iris-calpanel sheet-inline"><div class="iris-calpanel__head"><h3 class="iris-calpanel__title">2026년 12월</h3></div><div class="iris-cal-grid iris-cal-grid--panel"><span class="dow">일</span><span class="dow">월</span><span class="dow">화</span><span class="dow">수</span><span class="dow">목</span><span class="dow">금</span><span class="dow">토</span><span><button class="iris-day is-sun iris-day--grid iris-day--panel" type="button">6</button><span class="iris-cal-dots"></span></span><span><button class="iris-day is-today iris-day--grid iris-day--panel" type="button">7</button><span class="iris-cal-dots"><i class="iris-cal-dot iris-cal-dot--obit"></i></span></span><span><button class="iris-day iris-day--grid iris-day--panel" type="button">8</button><span class="iris-cal-dots"></span></span><span><button class="iris-day iris-day--grid iris-day--panel" type="button">9</button><span class="iris-cal-dots"><i class="iris-cal-dot iris-cal-dot--obit"></i><i class="iris-cal-dot"></i></span></span><span><button class="iris-day iris-day--grid iris-day--panel" type="button">10</button><span class="iris-cal-dots"></span></span><span><button class="iris-day iris-day--grid iris-day--panel" type="button">11</button><span class="iris-cal-dots"></span></span><span><button class="iris-day iris-day--grid iris-day--panel" type="button">12</button><span class="iris-cal-dots"></span></span></div></aside>
```

### 6. 바른 예 · 반례
바른 예(index.html 1432줄(범례). 패널 열기는 1408줄.)
```html
<span><x-import component-from-global-scope="IRIS.CalendarPanel.Dot" kind="obit" size="large"></x-import>부고</span><span><x-import component-from-global-scope="IRIS.CalendarPanel.Dot" size="large"></x-import>경사</span>
```
반례
- 점을 `<i style="background:#E5484D">` 로 직접 그리기(토큰 `--color-calendar-obit-dot`)
- 패널 폭을 임의 `width:400px` 로 덮기(`--layout-calendar`)
- 날짜 칸을 `<td>`로 새로 만들기(`DatePicker.Day` 사용)
- `.iris-calpanel { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
날짜 선택 값은 안의 `DatePicker.Day`와 쓰는 화면이 들고 있음. 이 부품은 점만 보여줌. 이벤트 없음. 꺼짐 · 오류 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] `aside`에 `aria-label`이 있나
- [ ] 부고 점은 `kind="obit"`, 경사는 값 없음인가
- [ ] 날짜 칸은 `DatePicker.Day`인가
- [ ] 프로젝트 규칙: 날짜 카드 280×108 · 열렸을 때 콘텐츠 폭 264~1164(닫히면 264~1492)를 지켰나

### 8. 접근성
`aside` + `aria-label`. 날짜 칸 키보드는 `DatePicker` 규칙. 점은 장식이라 날짜 `aria-label`에 부고 · 경사 건수를 넣어야 읽힘(index.html 1435줄: `c.aria`). 날짜 카드 280×108은 CSS에서 값을 직접 찾지 못함 → 확인 필요(소스에는 주석 "카드 108(v3.9)"만 있음).

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| CalendarPanel / Dot | Variant | `kind` · `size` | kind: 경사(기본) · obit, size: 기본 · large |
| Date Grid | Instance swap | `DatePicker.Grid · Day` | 별도 부품 |
| Panel | Slot | `children` |  |

일대일이 아닌 이유: 날짜 칸은 다른 부품(`DatePicker`)이라 Instance swap.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--cal-dots-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-bg-page` | `#F4F4F5` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-calendar-event-dot` | `#005EEB` |
| `--color-calendar-obit-dot` | `#46474C` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--iris-gray-150` | `#EAEBED` |
| `--layout-calendar` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-rail` | `84px` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-caption` | `-0.004em` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--size-control-s` | `32px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-40` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-calpanel__dh + .iris-empty--inline, .iris-calpanel__dh + :where(.sc-host-x) > .iris-empty--inline { --empty-mt: var(--space-4) }
.iris-cal-dots { display: flex; gap: var(--space-2); justify-content: center; height: 4px; margin-top: var(--cal-dots-mt, var(--space-2)) }
.iris-cal-dot { width: 4px; height: 4px; border-radius: var(--radius-full); background: var(--color-calendar-event-dot) }
.iris-cal-dot--l { width: 8px; height: 8px; display: inline-block }
.iris-cal-dot--obit { background: var(--color-calendar-obit-dot) }
.iris-calpanel { width: calc(var(--layout-calendar) - var(--layout-rail)); flex: none; overflow-y: auto; display: flex; flex-direction: column; gap: var(--space-12); padding: var(--space-20) var(--space-24); background: var(--color-bg-surface) }
.iris-calpanel__head { display: flex; align-items: center; gap: var(--space-8) }
.iris-calpanel__head h2 { margin: 0 }
.iris-calpanel__nav { margin-left: auto; display: flex }
.iris-calpanel__legend { display: flex; gap: var(--space-16); font: var(--text-label); color: var(--color-text-secondary) }
.iris-calpanel__legend > span, .iris-calpanel__legend > :where(.sc-host-x) > span { display: inline-flex; align-items: center; gap: var(--space-8) }
.iris-calpanel__day { margin-top: calc(var(--space-40) + var(--space-4)); display: flex; flex-direction: column; gap: var(--space-4) }
.iris-calpanel__day h3 { margin: 0 }
.iris-calpanel__day:has(> .iris-calpanel__dh) { gap: 0; margin-top: var(--space-8) }
.iris-calpanel__dh { padding: var(--space-20) 0 var(--space-8); font: var(--text-label); color: var(--color-text-secondary); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-calpanel--calev { border: 0; border-radius: var(--radius-lg); background: var(--color-bg-page); font-family: inherit; color: var(--color-text-primary) }
.iris-calpanel--calev:not([data-own="true"]):hover { background: var(--iris-gray-150) }
.iris-calpanel--calev:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-calpanel__empty { margin: 0; font: var(--text-label); color: var(--color-text-secondary) }
.iris-row__title, .iris-t-heading, .iris-t-body-strong, .iris-snb__company, .iris-calpanel__head h2 { --iris-ls: var(--letter-spacing-body) }
.iris-profile__sub, .iris-calpanel__legend, .iris-cal-grid--panel .dow, .iris-rail { --iris-ls: var(--letter-spacing-caption) }
.iris .iris-num, .iris-count, .iris-chip__count, .iris-table-footer, .iris-timeline__time, .iris-cf__logat, .iris-cf__amt, .iris-calpanel__head .iris-t-heading, .iris-table .iris-t-label, .iris-table .iris-t-label-emphasis, .iris-table .iris-t-label-strong, .iris-row__title .iris-t-label-strong { font-variant-numeric: tabular-nums }
.iris-calpanel { padding-top: var(--space-24) }
.iris-calpanel__head { height: var(--size-control-s) }
.iris-calpanel__legend { min-height: var(--space-24); align-items: center }
```
