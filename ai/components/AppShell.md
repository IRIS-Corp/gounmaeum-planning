# AppShell

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/AppShell.js`](../../iris-ds/components/AppShell.js) · 계약 [`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`](../../iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md) · 쓰인 화면 62장 · 디자인 시스템 v1.0.20j

콘솔 바탕 틀(페이지 바탕 · 본문 칸 · 모바일 폰 틀)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-console` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `AppShell.App` (`<div>`) 기본 `iris-app`
- `AppShell.Main` (`<main>`) 기본 `iris-main`
- `AppShell.Frame` (`<div>`) 기본 `iris-m-frame`
- `AppShell.Look` (`<div>`) `look`: `iris-console--m` · `iris-console__body` · `iris-console__col` · `iris-console__scroll` · `iris-main--plain`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 콘솔 바탕 틀(페이지 바탕 · 본문 칸 · 모바일 폰 틀)
> 모양: .iris-app · .iris-console(--m) · .iris-main(--plain) · .iris-m-frame(폰 틀 390×844 · 모서리 · 그늘) + IRIS 토큰만.
> v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris iris-console" data-screen-label="콘솔"> <nav aria-label="메뉴" class="iris-snb"> <button class="iris-snb__company" aria-label="회사 바꾸기"><span class="iris-snb__logo">E</span><span class="iris-snb__name">E2E콘솔A</span><svg data-icon="svg"></svg></button> <div class="iris-snb__body"> <button class="iris-btn iris-btn--l iris-btn--primary iris-btn--block iris-snb__cta" type="button"><svg data-icon="svg"></svg>경조사 등록</button> <button aria-current="page" aria-label="홈 7건" class="iris-nav-item" type="button"><svg data-icon="svg"></svg><span>홈</span><span class="iris-count">7</span></button> <button aria-label="임직원 경조사 6건" class="iris-nav-item" type="button"><svg data-icon="svg"></svg><span>임직원 경조사</span><span class="iris-count">6</span></button> <button aria-label="거래처 화환 발송 1건" class="iris-nav-item" type="button"><svg data-icon="svg"></svg><span>거래처 화환 발송</span><span class="iris-count">1</span></button> <div class="iris-nav-sep" role="separator"></div> <div class="iris-nav-section">관리</div> <button class="iris-nav-item" type="button"><svg data-icon="svg"></svg><span>리포트 · 내역</span></button> <button class="iris-nav-item" type="button"><svg data-icon="svg"></svg><span>임직원</span></button> <button class="iris-nav-item" type="button"><svg data-icon="svg"></svg><span>거래처</span></button> </div> <div class="iris-snb__foot"> <button class="iris-nav-item" type="button"><svg data-icon="svg"></svg><span>설정</span></button> </div> <div class="iris-snb__prof"> <button aria-label="내 계정" aria-haspopup="menu" aria-expanded="false" data-ptrig="" class="iris-profile" type="button"><span class="iris-avatar">한</span><span class="iris-profile__text"><span class="iris-profile__name">한서연 팀장</span><span class="iris-profile__sub">대표 · 인사총무본부</span></span><svg data-icon="svg"></svg></button> </div> </nav> <div class="iris-console__col"> <header class="iris-topbar" style="flex: 0 0 auto;"> <h1 class="iris-topbar__title">한서연님, 오늘 처리할 일이 7건 있어요<span class="iris-topbar__date">2025년 5월 19일 월요일</span></h1> <span class="iris-gq"><span class="iris-search"><svg data-icon="svg"></svg><input placeholder="임직원 · 거래처 · 경조사 검색" aria-label="전체 찾기" aria-expanded="false" aria-controls="iris-gq-list" val …(줄임)  <!-- 화면: pc-01-home.html -->
```

## 계약 발췌 (`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`)

# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js
| GuidePanel(`GuidePanel.js`) · GuidePanel.Search | `.iris-gd` · `.iris-gq` | `__h` · `__sec` · `__tuts` · `__ask` 등 13 · `__pop` · `__row` · `__clear` 등 7 | 사용 가이드 판 · 가이드 찾기 |
| AppShell(`AppShell.js`) · .App · .Main · .Frame | `.iris-console` · `.iris-app` · `.iris-main` · `.iris-m-frame` | `--m` · `__body` · `__col` · `__scroll` · `.iris-main--plain` | 페이지 바탕 · 본문 칸 · 모바일 폰 틀 |
- 다른 부품과 한 칸에 붙던 곳은 그 부품의 변형으로: `.iris-card.iris-setup` → Card `setup` · `.iris-notice.iris-auth__notice` → Notice `--auth` · `.iris-rcard.iris-auth__co` → RadioCard `--auth-co` · `.iris-modal.iris-tut` → Modal `--tut`.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-page` | `#F4F4F5` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--layout-m-frame` | `390px` |
| `--layout-m-frame-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-m-padding` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-main-padding` | `24px` |
| `--radius-xl` | `12px` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-m-frame { width: var(--layout-m-frame); height: var(--layout-m-frame-h); margin: max(var(--space-24), calc((100vh - var(--layout-m-frame-h)) / 2)) auto; background: var(--color-bg-page); overflow: auto; position: relative; border-radius: var(--radius-xl); box-shadow: 0 0 0 1px var(--color-line-default) }
.iris-app { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; min-height: 100vh; background: var(--color-bg-page) }
.iris-main { padding: var(--layout-main-padding); min-width: 0 }
@media (max-width: 768px) { .iris-main { padding: var(--layout-m-padding) } }
.iris-main > .iris-order:first-child, .iris-main > :where(.sc-host-x):first-child > .iris-order { margin-top: var(--space-32) }
.iris-console--m .iris-done.iris-done--card { --done-pt: var(--space-32); --done-pb: var(--space-32) }
.iris-main.iris-main--plain { background: var(--color-bg-surface) }
.iris-m-frame:has(> .iris-console--m) { display: flex; flex-direction: column; overflow: hidden; transform: translateZ(0) }
.iris-m-frame > .iris-console--m { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-anchor: none }
.iris-console--m:has(.iris-dim) { overflow: hidden }
.iris-m-frame { overflow-anchor: none }
[data-scroll="main"] > .iris-main, [data-scroll="main"] > :where(.sc-host-x) > .iris-main { flex: 1 0 auto }
.iris-console { display: grid; grid-template-columns: auto minmax(0, 1fr); height: 100vh; overflow: hidden; background: var(--color-bg-page) }
.iris-console__col { display: flex; flex-direction: column; min-width: 0; min-height: 0 }
.iris-console__body { flex: 1 1 auto; min-height: 0; display: flex; position: relative }
.iris-console__scroll { flex: 1 1 auto; min-width: 0; overflow-y: auto; display: flex; flex-direction: column }
.iris-console--m { display: flex; flex-direction: column; min-height: 100%; background: var(--color-bg-page) }
```
