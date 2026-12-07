# Card

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/Card.js`](../../iris-ds/components/Card.js) · 계약 [`iris-ds/contracts/Card.md`](../../iris-ds/contracts/Card.md) · 쓰인 화면 65장 · 디자인 시스템 v1.0.20j

칸 묶음(div) · 머리(Head: 제목 + 설명 + 오른쪽 동작) · 제목은 h2(as로 바꿈)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-card` · 공통 동작 `없음`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `variant` | `subtle` → `iris-card--subtle` · `fill` → `iris-card--fill` · `paysum` → `iris-card--paysum` · `done` → `iris-card--done` · `org-pane` → `iris-card--org-pane` · `setup` → `iris-card--setup` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Card.Head` (`<div>`) 기본 `iris-card__head` · `bar` → `iris-card__head--bar` · `gap` → `iris-card__head--gap` · `tight` → `iris-card__head--tight` · `send` → `iris-card__head--send`
- `Card.Title` (`<h2>`) 기본 `iris-card__title`
- `Card.Desc` (`<p>`) 기본 `iris-card__desc`
- `Card.Help` (`<p>`) 기본 `iris-card__help`
- `Card.More` (`<div>`) 기본 `iris-card__more`
- `Card.Look` (`<div>`) `look`: `iris-card--fl-eta` · `iris-card__cf-apprtext` · `iris-card__cf-bar` · `iris-card__cf-dot` · `iris-card__cf-logrow--warn` · `iris-card__cf-logt` · `iris-card__cf-s` · `iris-card__cf-sent` · `iris-card__cf-stop` · `iris-card__cf-tile` · `iris-card__cf-todo` · `iris-card__de-note` · `iris-card__fd-row` · `iris-card__fd-v` · `iris-card__fd-v--strong` · `iris-card__set-todo` · `iris-card__cd-name` · `iris-card__cd-stat` · `iris-card__scf-big` · `iris-card__scf-line--tot` · `iris-card__scf-rows` · `iris-card__scf-v` · `iris-card__scf-who` · `iris-card__sfd-ribsum`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 칸 묶음(div) · 머리(Head: 제목 + 설명 + 오른쪽 동작) · 제목은 h2(as로 바꿈)
> 모양: iris-components.css 클래스(.iris-card, --subtle/--fill/--paysum/--done, __head(--bar/--gap/--tight/--send), __title, __desc, __help, __more) + IRIS 토큰만.
> 변형 토큰(그 카드에만): --card-p · --card-r · --card-mt · --card-mb · 제목 --card-title-font
> v1.0.19l CMP2: variant="org-pane"(조직 옆 패널 카드 = 테두리 1px line-subtle)
> v1.0.19k CMP1: 화면이 쓰던 .iris-card 클래스를 정식 부품으로(모양 그대로)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<section class="iris-card sheet-sec" data-sec="tokens" id="tokens"> <div class="iris-card__head"><div><h2 class="iris-card__title">토큰</h2><p class="iris-card__desc">색 · 글자 · 여백 · 모서리 · 크기 · 배치 — iris-tokens.css 지금 값</p></div></div> <p class="sheet-note">값은 <code class="sheet-code">iris-tokens.css</code>에서 그대로 읽어 왔어요(216개). 예: <code class="sheet-code">--color-text-warning</code> · <code class="sheet-code">--color-status-warning-badge</code> = <b>#A85000</b>.</p><div class="sheet-col"><div class="sheet-item"><p class="sheet-cap"><b>색 · 의미</b> · 화면 · 부품이 쓰는 색 59개</p><div class="sheet-tks"><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-primary"></i><code class="sheet-code">--color-text-primary</code><span class="sheet-val">#171719</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-secondary"></i><code class="sheet-code">--color-text-secondary</code><span class="sheet-val">rgba(55, 56, 60, .74)</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-placeholder"></i><code class="sheet-code">--color-text-placeholder</code><span class="sheet-val">rgba(55, 56, 60, .61)</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-disabled"></i><code class="sheet-code">--color-text-disabled</code><span class="sheet-val">rgba(55, 56, 60, .28)</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-on-primary"></i><code class="sheet-code">--color-text-on-primary</code><span class="sheet-val">#FFFFFF</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-accent"></i><code class="sheet-code">--color-text-accent</code><span class="sheet-val">#005EEB</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-danger"></i><code class="sheet-code">--color-text-danger</code><span class="sheet-val">#C11717</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-text-warning"></i><code class="sheet-code">--color-text-warning</code><span class="sheet-val">#A85000</span></div><div class="sheet-tk sheet-tk--sw"><i class="sheet-sw sheet-c--color-bg-page"></i><co …(줄임)
```

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--card-mb` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--card-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--card-p` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--card-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--card-r` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--card-title-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-bg-page` | `#F4F4F5` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-subtle` | `rgba(112, 115, 124, .16)` |
| `--color-status-warning-line` | `rgba(168, 80, 0, .2)` |
| `--color-status-warning-text` | `#A85000` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--color-text-warning` | `#A85000` |
| `--font-weight-semibold` | `600` |
| `--layout-m-card-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-m-padding` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-modal-m` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-title-3` | `-0.012em` |
| `--radius-2xl` | `16px` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--radius-sm` | `6px` |
| `--radius-xl` | `12px` |
| `--size-control-s` | `32px` |
| `--size-seg-item` | `92px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-48` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-64` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-80` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-card-title` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-row-title` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 홈(내 신청)](../../prototype/screens/m-01-home.html) · [모바일 · 홈(대표 · 신청 없음)](../../prototype/screens/m-01-home-admin.html) · [모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [모바일 · 설정(보기만 · 도움)](../../prototype/screens/m-05-settings.html) · [모바일 · 설정(대표 · PC 안내)](../../prototype/screens/m-05-settings-admin.html) · [모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-card { background: var(--color-bg-surface); --card-r: var(--radius-xl); --card-p: var(--card-pad, var(--space-24)) }
.iris-card { padding: var(--card-p); border-radius: var(--card-r); margin-top: var(--card-mt, 0); margin-bottom: var(--card-mb, 0) }
.iris-card--subtle { background: var(--color-bg-subtle) }
.iris-card__head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--space-16); margin-bottom: var(--space-8) }
.iris-card__title { --card-title-font: var(--text-title-3); margin: 0 }
.iris-card__title { font: var(--card-title-font) }
.iris-card__desc { font: var(--text-label); color: var(--color-text-secondary); margin-top: var(--space-4) }
.iris-card__head + .iris-section, .iris-panel__head + .iris-section { --section-pt: 0; --section-line: none; --section-mt: var(--space-16) }
@media (max-width: 768px) { .iris-card + .iris-card { --card-mt: var(--layout-m-card-gap) } }
.iris-set .iris-card.iris-set__card.iris-cd__card { gap: var(--space-24) }
.iris-card__head--bar { align-items: center; min-height: var(--size-control-s) }
.iris-card__head--gap { margin-bottom: var(--space-16) }
.iris-card__more { display: flex; justify-content: center }
.iris-order .iris-card__title { --card-title-font: var(--text-role-card-title); --iris-ls: var(--letter-spacing-title-3) }
.iris-order .iris-card__head + .iris-section--plain, .iris-order .iris-card__head + :where(.sc-host-x) > .iris-section--plain { margin-top: calc(var(--space-32) + var(--space-4)) }
.iris-card__head .iris-seg > button, .iris-card__head .iris-seg > :where(.sc-host-x) > button { --seg-item-mw: var(--size-seg-item) }
.iris-order .iris-card__head:has(.iris-seg) + .iris-section--plain { margin-top: calc(var(--space-48) + var(--space-4)) }
.iris-card__head.iris-card__head--send { margin-bottom: calc(var(--space-24) + var(--space-2)); align-items: center }
.iris-card__head--send .iris-t-heading { white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris-card__head--send > .iris-check, .iris-card__head--send > :where(.sc-host-x) > .iris-check { --check-mw: 0 }
.iris-card__head--send { --tip-host-min-w: 0 }
.iris-card__head.iris-card__head--send:has(+ .iris-send__hint), .iris-card__head.iris-card__head--send:has(+ :where(.sc-host-x) > .iris-send__hint) { margin-bottom: var(--space-8) }
.iris-order .iris-card__head { --btn-text-pad: 0 var(--space-12) }
.iris-card.iris-card--done { width: var(--layout-modal-m); display: flex; flex-direction: column; align-items: center; gap: var(--space-24); --card-p: var(--space-48) var(--space-24); --card-r: var(--radius-2xl); text-align: center }
.iris-order .iris-card__head + .iris-kv, .iris-order .iris-card__head + :where(.sc-host-x) > .iris-kv { --kv-mt: var(--space-24) }
.iris-card__cf-s { font: var(--text-label); color: var(--color-text-secondary) }
:where(.sc-host-x) + :where(.sc-host-x) > .iris-card__cf-todo, .iris-card__cf-todo + .iris-card__cf-todo { box-shadow: inset 0 1px 0 var(--color-status-warning-line) }
.iris-card__cf-dot { border-radius: var(--radius-full); background: var(--color-status-warning-text) }
:where(.sc-host-x) + :where(.sc-host-x) > .iris-card__cf-sent, .iris-card__cf-sent + .iris-card__cf-sent { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-card__cf-tile { border-radius: var(--radius-sm); background: var(--color-bg-page); color: var(--color-text-secondary) }
.iris-card__cf-logt { font: var(--text-body) }
.iris-card__cf-logrow--warn .iris-card__cf-logt { font-weight: var(--font-weight-semibold); color: var(--color-status-warning-text) }
.iris-card__cf-apprtext { font: var(--text-body) }
.iris-card__cf-bar { border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-card__head--tight { min-height: 26px }
.iris-card__head--tight { --btn-text-pad: var(--space-4) var(--space-8); --btn-text-m: calc(var(--space-4) * -1) calc(var(--space-8) * -1); --btn-text-gap: var(--space-2) }
.iris-card__more { --btn-text-pad: var(--space-4) var(--space-8); --btn-text-m: calc(var(--space-4) * -1) calc(var(--space-8) * -1); --btn-text-gap: var(--space-4) }
.iris-card__head.iris-card__head--bar { margin-bottom: var(--space-16) }
.iris-card__more { padding-top: var(--space-8) }
.iris-card__head--bar { --btn-text-m: 0 calc(var(--space-8) * -1); --btn-text-gap: var(--space-2) }
.iris-card__head--bar.iris-card__head--tight { --btn-text-m: calc(var(--space-4) * -1) calc(var(--space-8) * -1) }
.iris-order .iris-card__head > .iris-seg, .iris-order .iris-card__head > :where(.sc-host-x) > .iris-seg { position: relative; top: calc(var(--space-4) * -1); right: var(--space-4) }
.iris-card--fl-eta { font: var(--text-body-strong) }
.iris-card__head.iris-rp__head { align-items: flex-end }
.iris-tabs .iris-tab, .iris-card__title { --iris-ls: normal }
.iris-card.iris-card--paysum { padding-top: calc(var(--space-24) + var(--space-4)) }
.iris-card--paysum .iris-card__head { --btn-align-self: flex-start; --btn-m: calc(var(--space-4) * -1) 0 0 }
.iris-card--paysum .iris-infobox.iris-rp__tile { gap: var(--space-2) }
.iris-card--paysum .iris-rp__tile .iris-rp__amt { margin-top: 0 }
.iris-card.iris-pfull__card { display: flex; flex-direction: column; gap: var(--space-16) }
.iris-card.iris-card--setup { display: flex; flex-direction: column; gap: var(--space-24) }
.iris-card__set-todo { border-radius: var(--radius-full); background: var(--color-text-warning) }
.iris-card.iris-set__card { flex: 1 1 0; display: flex; flex-direction: column; gap: var(--space-16) }
.iris-card.iris-org__pane { flex: 0 0 440px; width: 440px; display: flex; flex-direction: column; gap: var(--space-24) }
.iris-card.iris-card--org-pane { box-shadow: inset 0 0 0 1px var(--color-line-subtle) }
.iris-card.iris-set__card { min-width: 360px }
.iris-set .iris-card.iris-set__card { gap: var(--space-16); --card-p: var(--space-32) }
.iris-card.iris-set__card.iris-cd__lim { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: var(--space-24); row-gap: var(--space-24); align-items: start }
.iris-card__cd-name > b { font: var(--text-body-strong); font-variant-numeric: tabular-nums }
.iris-card__cd-stat { font: var(--text-label); color: var(--color-text-secondary) }
.iris-card__cd-stat.is-red { color: var(--color-text-danger) }
.iris-card__sfd-ribsum { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-card__de-note { font: var(--text-caption); color: var(--color-text-primary) }
.iris-card__help { flex-basis: 100%; margin: 0; font: var(--text-role-label); color: var(--color-text-secondary) }
.iris-card__cf-stop { border-radius: var(--radius-lg); background: var(--color-bg-page); font: var(--text-body); font-weight: 500; color: var(--color-text-primary) }
.iris-card__cf-sent { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-card__cf-sent:last-child { box-shadow: none }
.iris-card.iris-card--fill { min-height: calc(100dvh - var(--space-64) - var(--space-24) * 2) }
.iris-card.iris-org__pane { --card-mt: var(--space-4); max-height: calc(100dvh - var(--space-64) - var(--space-80) - var(--space-8)); overflow-y: auto }
.iris-card__fd-row { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-card__fd-row:last-child { box-shadow: none }
.iris-card__fd-v { font: var(--text-body) }
.iris-card__fd-v.iris-card__fd-v--strong { font: var(--text-body-strong) }
.iris-card__scf-who { font: var(--text-role-row-title); color: var(--color-text-primary) }
.iris-card__scf-v { font: var(--text-role-body) }
.iris-card__scf-rows .iris-card__scf-big + .iris-card__scf-v, .iris-card__scf-big { font: var(--text-role-card-title); color: var(--color-text-primary) }
.iris-card__scf-line--tot { color: var(--color-text-primary) }
.iris-card__scf-line--tot > b { font: var(--text-role-card-title) }
.iris-home--m > .iris-card, .iris-home--m > :where(.sc-host-x) > .iris-card { --card-p: var(--layout-m-padding) }
.iris-card.iris-mset__tabs { --card-pad: 0 var(--layout-m-padding) }
.iris-card.iris-mset__card { --card-pad: var(--layout-m-padding); display: flex; flex-direction: column; gap: var(--space-12) }
.iris-card.iris-mset__help { --card-pad: var(--space-16) var(--layout-m-padding) var(--space-8); display: flex; flex-direction: column; gap: var(--space-8) }
.iris-card.iris-flm { --card-pad: var(--layout-m-padding); display: flex; flex-direction: column; gap: var(--space-12) }
.iris-order--m .iris-card { --card-p: var(--layout-m-padding); --card-r: var(--radius-xl) }
.iris-order--m .iris-card + .iris-card, .iris-order--m :where(.sc-host-x) + :where(.sc-host-x) > .iris-card, .iris-order--m .iris-card.iris-card { --card-mt: 0; --card-mb: var(--layout-m-card-gap) }
```
