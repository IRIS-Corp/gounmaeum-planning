# Rail

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/Rail.js`](../../iris-ds/components/Rail.js) · 계약 [`iris-ds/contracts/Rail.md`](../../iris-ds/contracts/Rail.md) · 쓰인 화면 62장 · 디자인 시스템 v1.0.20j

화면 오른쪽 끝의 도구 줄(`aside`). 캘린더 · 가이드 같은 도구 버튼을 세로로 놓음.

## 언제 쓰나
왼쪽 메뉴는 `SideNav`, 펼쳐지는 내용 자체는 `CalendarPanel` · 가이드 패널. Rail은 버튼 줄만.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<aside>` · 기본 클래스 `iris-rail` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Rail.Item` (`<button>`) 기본 `iris-rail__item`
- `Rail.Sep` (`<div>`) 기본 `iris-rail__sep`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: aside + aria-label · 켜진 도구 aria-pressed
> 모양: iris-components.css 클래스(.iris-rail) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| Rail | — | `aside` |  | 공통 Prop만 | Slot |
| Rail.Item | — | `button`. `aria-pressed`(쓰는 쪽이 줌) |  | 도구 버튼. 폭 56(`--size-rail-item`) | Variant(pressed) |
| Rail.Sep | — |  | role=`separator` 자동 | 구분선 | 없음 |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Rail.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Rail">` (하위 부품은 `IRIS.Rail.Xxx`)
- 의존: _core, `IconButton`(접기 화살표), 아이콘
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<aside aria-label="오른쪽 도구" class="iris-rail"><button aria-pressed="true" class="iris-rail__item" type="button"><svg data-icon="i-cal"></svg>캘린더</button><div class="iris-rail__sep" role="separator"></div><button aria-pressed="false" class="iris-rail__item" type="button"><span class="iris-rail__ic"><svg data-icon="i-check"></svg><span class="iris-rail__dot" aria-hidden="true"></span></span>처음 설정</button><button aria-pressed="false" class="iris-rail__item" type="button"><svg data-icon="i-bookmark"></svg>가이드</button></aside>
```

### 6. 바른 예 · 반례
바른 예(index.html 1454줄. 바깥 1452줄 `IRIS.Rail aria-label="오른쪽 도구"`.)
```html
<x-import component-from-global-scope="IRIS.Rail.Item" aria-pressed="{{ rpCalPressed }}" onClick="{{ rpPickCal }}"><svg><use href="#i-cal"></use></svg>캘린더</x-import>
```
반례
- 도구 버튼을 `width:60px` 로 덮기(프로젝트 규칙: 버튼 폭 56 · 캘린더 · 가이드 둘 다)
- 켜진 상태를 클래스로 직접 칠하기(`aria-pressed` 사용)
- `<div style="position:fixed;right:0">` 로 도구 줄을 새로 만들기
- `.iris-rail button { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
켜진 도구 = `aria-pressed`를 쓰는 쪽이 들고 있음(controlled). 이벤트: `Rail.Item onClick`. 꺼짐 · 오류 상태 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] `aside`에 `aria-label`이 있나
- [ ] 캘린더 · 가이드 버튼 폭이 둘 다 56인가
- [ ] 켜진 도구에만 `aria-pressed="true"`인가
- [ ] 구분선은 `Rail.Sep`인가

### 8. 접근성
`aside` + `aria-label`. 항목 = `button`(Tab · Enter · Space), 켜짐은 `aria-pressed`. 방향키 이동은 소스에 없음 → 확인 필요. 글자(캘린더 · 가이드)가 같이 보여 읽는 이름이 있음. 긴 글 줄바꿈 없음(`white-space:nowrap`).

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Rail / Item | Variant | `Rail.Item aria-pressed` | Default · Pressed |
| Item / Icon | Instance swap | 안의 `svg` |  |
| Item / Label | Text | 안의 글 |  |

일대일이 아닌 이유: Pressed는 Prop이 아니라 `aria-pressed` 속성.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-nav-selected` | `rgba(112, 115, 124, .10)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--layout-rail` | `84px` |
| `--letter-spacing-caption` | `-0.004em` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--size-control-m` | `40px` |
| `--size-rail-item` | `56px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-rail { width: var(--layout-rail); display: flex; flex-direction: column; align-items: center; gap: var(--space-8); padding: var(--space-12) 0 var(--space-16); background: var(--color-bg-surface); box-shadow: inset 1px 0 0 var(--color-line-default); flex: none }
.iris-rail__ic { position: relative; display: inline-flex }
.iris-rail__dot { position: absolute; top: 0; right: -2px; width: 6px; height: 6px; border-radius: var(--radius-full); background: var(--color-action-primary); box-shadow: 0 0 0 2px var(--color-bg-surface) }
.iris-rail__sep { width: var(--size-control-m); height: 1px; background: var(--color-line-default); flex: none }
.iris-rail__item { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: var(--space-2); width: var(--size-rail-item); min-height: var(--size-rail-item); padding: var(--space-8) 0 0; border: 0; border-radius: var(--radius-lg); background: transparent; font: var(--text-label-strong); color: var(--color-text-secondary); cursor: pointer; white-space: nowrap }
.iris-rail__item svg { width: 24px; height: 24px; color: currentColor }
.iris-rail__item[aria-pressed="true"] { background: var(--color-fill-nav-selected); color: var(--color-text-primary) }
.iris-profile__sub, .iris-calpanel__legend, .iris-cal-grid--panel .dow, .iris-rail { --iris-ls: var(--letter-spacing-caption) }
```
