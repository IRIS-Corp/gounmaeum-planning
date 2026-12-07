# TopBar

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/TopBar.js`](../../iris-ds/components/TopBar.js) · 계약 [`iris-ds/contracts/TopBar.md`](../../iris-ds/contracts/TopBar.md) · 쓰인 화면 62장 · 디자인 시스템 v1.0.20j

화면 위 `header`. 안에 탭 띠 · 단계 띠(`Sub`), 종(`Bell`), 모바일 위 띠(`Mobile`)가 있음.

## 언제 쓰나
왼쪽 메뉴는 `SideNav`, 오른쪽 도구 줄은 `Rail`, 탭 자체는 `Tabs`(Sub 안에 넣음), 단계 표시는 `Stepper`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<header>` · 기본 클래스 `iris-topbar` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `TopBar.Sub` (`<div>`) 기본 `iris-subbar` · `variant`: `iris-subbar--tabs` · `iris-subbar--stepper`
- `TopBar.Mobile` (`<header>`) 기본 `iris-m-topbar`
- `TopBar.Bell` (`<button>`) 기본 `iris-bell`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: header · 탭 · 단계 띠(Sub) · 모바일 위 띠(Mobile)
> 모양: iris-components.css 클래스(.iris-topbar, .iris-subbar, --tabs/--stepper, .iris-m-topbar) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| TopBar | — | `header` |  | 공통 Prop만 | Slot |
| TopBar.Sub · variant | enum | `tabs` \| `stepper` | 없음 | 탭 띠 / 단계 띠 높이 | Variant |
| TopBar.Mobile | — | `header` |  | 모바일 위 띠. 공통 Prop만 | Slot |
| TopBar.Bell · count | string \| number | 숫자. 비어 있거나 0이면 배지 없음, 99 넘으면 `99+` | 없음 | 종 위 숫자 배지(`aria-hidden`) | Text |
| TopBar.Bell · loading · disabled | boolean | `true` \| `false` | 없음 | `pressable` 공통: 누름 막기 + `aria-busy` / `aria-disabled` | Boolean |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/TopBar.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.TopBar">` (하위 부품은 `IRIS.TopBar.Xxx`)
- 의존: _core, `Tabs` · `Stepper`(Sub 안), `IconButton`(Mobile 안), 아이콘 `#i-bell`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<header class="iris-topbar"><h2 class="iris-topbar__title">경조사 등록</h2><button aria-label="알림 3건" class="iris-bell" type="button"><svg data-icon="i-bell"></svg><span class="iris-bell__count" aria-hidden="true">3</span></button></header>
```

### 6. 바른 예 · 반례
바른 예(index.html 124줄. 같은 파일 130줄에 `TopBar.Sub variant="tabs"`.)
```html
<x-import component-from-global-scope="IRIS.TopBar.Bell" count="{{ bellCount }}" aria-label="{{ bellAria }}" aria-expanded="{{ ntfExp }}" onClick="{{ ntfToggle }}"><svg><use href="#i-bell"></use></svg></x-import>
```
반례
- `<div style="height:64px;background:#fff">` 로 위 띠를 새로 만들기
- 종 숫자 배지를 `<span style="background:#3366FF">` 로 직접 그리기(`count` 사용)
- `TopBar.Sub` 대신 탭 줄을 임의 높이로 만들기
- `.iris-topbar { position:static !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
값을 들고 있지 않음. 이벤트는 안의 요소(`Bell onClick` 등). `Bell`은 `aria-expanded`를 쓰는 쪽이 줌. 오류 상태 없음.

- 종(`Bell`) 올림 `--color-fill-assistive`(.12) · 누름 `--color-line-default`(.16): IconButton과 같은 규칙(v1.0.17z). 모서리 `--radius-sm`.

### 7. 제대로 썼는지 확인하는 법
- [ ] 위 띠는 `header` 하나만 두었나
- [ ] 종 숫자는 `count`로 넘겼나(0이면 배지 없음 확인)
- [ ] 탭 띠 = `Sub variant="tabs"`, 단계 띠 = `Sub variant="stepper"`인가
- [ ] 종 버튼에 `aria-label`을 줬나

### 8. 접근성
`header`(랜드마크). `Bell`은 `button`(Tab · Enter · Space), 배지는 `aria-hidden`이라 숫자는 `aria-label`로 알려야 함. 포커스 표시는 공통 포커스 링. 탭 키보드는 `Tabs` 규칙을 따름.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| TopBar / Sub | Variant | `TopBar.Sub variant` | tabs · stepper |
| Bell / Count | Text | `TopBar.Bell count` | 0 · 빈 값 = 배지 없음 |
| Mobile | Variant(제안) | `TopBar.Mobile` | 별도 하위 컴포넌트 |

일대일이 아닌 이유: TopBar는 하위 부품(Sub · Bell · Mobile)으로 나뉘어 Figma에서는 별도 컴포넌트 또는 Variant로 나눠야 함.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--bell-count-top` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--bell-size` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-line-control` | `rgba(112, 115, 124, .28)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--layout-form` | `720px` |
| `--layout-form-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-m-topbar` | `56px` |
| `--layout-subbar-stepper` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-subbar-tabs` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-summary` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-topbar` | `64px` |
| `--layout-topbar-search` | `280px` |
| `--letter-spacing-bell` | `0.0311em` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-title-1` | `-0.023em` |
| `--letter-spacing-title-detail` | `-0.0194em` |
| `--radius-full` | `9999px` |
| `--radius-sm` | `6px` |
| `--size-control-l` | `48px` |
| `--size-count` | `20px` |
| `--size-touch-mobile` | `44px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-nav` | `500 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-1` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-header` | `40` |
| `--z-sticky` | `30` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-topbar { height: var(--layout-topbar); display: flex; align-items: center; gap: var(--space-16); padding: 0 var(--space-20) 0 var(--space-24); background: var(--color-bg-surface); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-topbar__title { font: var(--text-title-1); margin: 0; flex: 1 1 auto; display: flex; align-items: baseline }
.iris-topbar__date { font: var(--text-label); color: var(--color-text-secondary); margin-left: var(--space-12) }
.iris-topbar .iris-search { flex: 0 0 var(--layout-topbar-search) }
.iris-bell { position: relative; display: inline-grid; place-items: center; width: var(--bell-size, var(--size-control-l)); height: var(--bell-size, var(--size-control-l)); border: 0; padding: 0; border-radius: var(--radius-sm); background: transparent; color: var(--color-text-primary); cursor: pointer; flex: none }
.iris-bell:hover { background: var(--color-fill-assistive) }
.iris-bell:active { background: var(--color-line-default) }
.iris-bell > svg { width: 22px; height: 22px }
.iris-bell__count { position: absolute; --bell-count-top: var(--space-2); min-width: var(--size-count); height: var(--size-count); padding: 0 var(--space-6); display: inline-grid; place-items: center; border-radius: var(--radius-full); background: var(--color-action-primary); color: var(--color-text-on-primary); font: var(--text-caption); box-shadow: 0 0 0 2px var(--color-bg-surface); box-sizing: border-box }
.iris-bell__count { top: var(--bell-count-top) }
.iris-subbar { position: sticky; top: 0; z-index: var(--z-sticky); display: flex; align-items: center; padding: 0 var(--space-24); background: var(--color-bg-surface); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-subbar--tabs { height: var(--layout-subbar-tabs) }
.iris-subbar--tabs .iris-tabs { --tabs-line: none }
.iris-subbar--stepper { height: var(--layout-subbar-stepper) }
.iris-m-topbar { position: sticky; top: 0; z-index: var(--z-header); height: var(--layout-m-topbar); display: flex; align-items: center; gap: var(--space-4); padding: 0 var(--space-8) 0 var(--space-20); background: var(--color-bg-surface); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-m-topbar__title { font: var(--text-title-3); margin: 0; flex: 1 1 auto }
.iris-m-topbar.iris-m-topbar--back { padding-left: 0; gap: var(--space-8) }
.iris-m-topbar { --icon-btn-size: var(--size-touch-mobile); --bell-size: var(--size-touch-mobile) }
.iris-m-topbar .iris-bell__count { --bell-count-top: calc(var(--space-2) * -1) }
.iris-topbar__title { --iris-ls: var(--letter-spacing-title-1) }
.iris-subbar--stepper > .iris-stepper, .iris-subbar--stepper > :where(.sc-host-x) > .iris-stepper { --stepper-w: min(100%, calc(var(--layout-form) + var(--layout-form-gap) + var(--layout-summary))); --stepper-m: 0 auto; --stepper-gap: var(--space-12) }
.iris-subbar--stepper .iris-step__sep { display: block; flex: none }
.iris-subbar--stepper .iris-step { --step-lh: 24px }
.iris-subbar--stepper .iris-step__no { --step-no-font: var(--text-label-strong) }
.iris-topbar__crumb { display: inline-flex; align-items: center; font: var(--text-nav); color: var(--color-text-secondary); --iris-ls: var(--letter-spacing-body) }
.iris-topbar__crumb::after { content: ""; flex: none; width: 1px; height: 14px; margin: 0 var(--space-12); background: var(--color-line-control) }
.iris-topbar__date, .iris-panel__sub { --iris-ls: normal }
.iris-bell__count { --iris-ls: var(--letter-spacing-bell) }
.iris-topbar__title.iris-topbar__title--screen { --iris-ls: var(--letter-spacing-title-detail) }
.iris-bell__count { right: var(--space-2) }
```
