# AuthLayout

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/AuthLayout.js`](../../iris-ds/components/AuthLayout.js) · 계약 [`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`](../../iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md) · 쓰인 화면 7장 · 디자인 시스템 v1.0.20j

로그인 · 인증 화면 틀(그림 칸 · 그늘 · 폼 칸 · 동의 줄)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-auth` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `AuthLayout.Page` (`<div>`) 기본 `iris-authpage`
- `AuthLayout.Look` (`<div>`) `look`: `iris-auth--v39` · `iris-auth__acts` · `iris-auth__agree` · `iris-auth__agreeall` · `iris-auth__agreelist` · `iris-auth__agreerow` · `iris-auth__art` · `iris-auth__art--flower` · `iris-auth__back` · `iris-auth__backbtn` · `iris-auth__co` · `iris-auth__codewrap` · `iris-auth__coini` · `iris-auth__col` · `iris-auth__colist` · `iris-auth__coname` · `iris-auth__copy` · `iris-auth__cotx` · `iris-auth__demo` · `iris-auth__demohead` · `iris-auth__demolist` · `iris-auth__demorow` · `iris-auth__demos` · `iris-auth__demot` · `iris-auth__demotx` · `iris-auth__done` · `iris-auth__err` · `iris-auth__eyebrow` · `iris-auth__fields` · `iris-auth__form` · `iris-auth__head` · `iris-auth__headtxt` · `iris-auth__keep` · `iris-auth__msg` · `iris-auth__msg--co` · `iris-auth__msg--up` · `iris-auth__notice` · `iris-auth__or` · `iris-auth__ortx` · `iris-auth__pane` · `iris-auth__rule` · `iris-auth__rules` · `iris-auth__send` · `iris-auth__shade` · `iris-auth__steps` · `iris-auth__sub` · `iris-auth__terms` · `iris-auth__timer` · `iris-auth__title` · `iris-auth__who` · `iris-auth__whom` · `iris-auth__whon` · `iris-auth__whotx` · `iris-authpage__brand` · `iris-authpage__logo` · `iris-authpage__top`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 로그인 · 인증 화면 틀(그림 칸 · 그늘 · 폼 칸 · 동의 줄)
> 모양: .iris-auth(PC 2단: 그림 + 폼) · .iris-authpage(외부 입력 화면 위 줄 · 로고) + IRIS 토큰만.
> v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-auth iris-auth--v39"><div class="iris-auth__pane"><div class="iris-auth__form"><div class="iris-auth__headtxt"><p class="iris-auth__title">휴대폰 번호로 로그인해요</p><p class="iris-auth__sub">회사가 등록한 휴대폰 번호와 비밀번호를 넣어 주세요</p></div><div class="iris-auth__fields"><label class="iris-field"><span class="iris-field__label">휴대폰 번호</span><input placeholder="010-0000-0000" type="tel" class="iris-input"></label><label class="iris-field"><span class="iris-field__label">비밀번호</span><input placeholder="비밀번호" type="password" class="iris-input"></label><div class="iris-auth__keep"><label class="iris-check"><input type="checkbox">로그인 유지</label><button class="iris-btn iris-btn--text" type="button">비밀번호 재설정<svg data-icon="i-chev"></svg></button></div></div><div class="iris-auth__acts"><button class="iris-btn iris-btn--l iris-btn--primary iris-btn--block" type="button">로그인</button><div class="iris-auth__or" role="separator" aria-label="또는"><span></span><span class="iris-auth__ortx">또는</span><span></span></div><button class="iris-btn iris-btn--l iris-btn--outlined iris-btn--block" type="button">처음이신가요? 휴대폰 인증으로 시작</button></div></div></div><div class="iris-auth__art iris-auth__art--flower" aria-hidden="true"></div></div>
```

## 계약 발췌 (`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`)

# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js
|---|---|---|---|
| AuthLayout(`AuthLayout.js`) · AuthLayout.Page | `.iris-auth` · `.iris-authpage` | `__art`(--flower) · `__shade` · `__pane` · `__form` · `__agree*` · `__co` 등 53 · `__top` · `__logo` · `__brand` | 로그인 · 인증 2단(그림 칸 · 그늘 · 폼) · 외부 입력 화면 위 줄 · 로고 |
| ErrorState(`ErrorState.js`) | `.iris-err` | `__head` · `__ic`(--danger/--warning) · `__box` · `__code` · `__desc` · `__acts` 등 11 | 오류 화면(EmptyState 계열): 아이콘 상자 · 제목 · 코드 · 동작 |
| SetupCard(`SetupCard.js`) | `.iris-setup` | `__banner`(--1/2/3) · `__card` · `__step` · `__check` 등 12 · Card 변형 `.iris-card--setup` | 처음 설정 카드 |
- 다른 부품과 한 칸에 붙던 곳은 그 부품의 변형으로: `.iris-card.iris-setup` → Card `setup` · `.iris-notice.iris-auth__notice` → Notice `--auth` · `.iris-rcard.iris-auth__co` → RadioCard `--auth-co` · `.iris-modal.iris-tut` → Modal `--tut`.
- Text에 `srOnly`(`.iris-sr-only`) 더함.
- 남은 화면 클래스(경조사 크게 보기 `.iris-cf` · 정책 표 `.iris-pol` · 화환 크게 보기 `.iris-fd`(기록 줄 → Timeline) · 문자 미리보기 `.iris-sp` · 모바일 단계 `.iris-mstep` · 모바일 요약 `.iris-msum` 등 28개 뿌리)의 모양 규칙 86개 → 4-35와 같은 방법으로 부품 변형 · 칸 40개(아래 표) + Text 36개: `.iris-rib2__sub`(label · secondary) · `.iris-cf__t`(body-strong) · `.iris-cf__amt`(body-strong) · `.iris-cf__amt--free`(label-strong · secondary) · `.iris-cf__chev`(secondary) · `.iris-cf__logat`(label · secondary) · `.iris-cf__ik`(label · secondary) · `.iris-cf__iv`(body) · `.iris-cf__k`(label · secondary) · `.iris-cf__v`(body-strong) · `.iris-cf__out--total`(body-strong) · `.iris-sp__line`(label · secondary) · `.iris-fcard__title`(heading) · `.iris-pol__fl`(body) · `.iris-cdlm__lead`(label · secondary) · `.iris-cdlm__res`(label · normal) · `.iris-gpick__title`(label-strong) · `.iris-gpick__k`(label · secondary) · `.iris-gpick__v`(label · medium) · `.iris-alert__desc`(body · secondary) · `.iris-loglist__time`(label · secondary) · `.iris-loglist__title`(label-strong) · `.iris-loglist__meta`(caption · regular · secondary) · `.iris-fold__k`(body-strong · normal) · `.iris-fold__v`(label · secondary) · `.iris-send__hint`(label · secondary) · `.iris-swap__note`(label · secondary) · `.iris-fd__h`(title-3) · `.iris-fd__k`(label · secondary) · `.iris-fd__lt`(body-strong) · `.iris-fd__lm`(label · secondary) · `.iris-fd__note`(label · secondary) · `.iris-mset__helph`(label-emphasis) · `.iris-msheet__desc`(label · secondary) · `.iris-mstep__t`(body-strong · normal) · `.iris-msum__k`(label · secondary).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-inverse` | `#171719` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-hover-layer` | `rgba(112, 115, 124, .05)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-overlay-auth` | `linear-gradient(90deg, rgba(0, 0, 0, .72) 0%, rgba(0, 0, 0, .42) 55%, rgba(0, 0, 0, .18) 100%)` |
| `--color-status-positive` | `#00BF40` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-on-inverse` | `#FFFFFF` |
| `--color-text-on-inverse-muted` | `rgba(255, 255, 255, .6)` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-weight-bold` | `700` |
| `--font-weight-medium` | `500` |
| `--font-weight-regular` | `400` |
| `--layout-auth-column` | `480px` |
| `--layout-auth-top` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-auth-top-mobile` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-m-padding` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-auth-head` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-eyebrow` | `.88px` |
| `--radius-md` | `8px` |
| `--radius-xl` | `12px` |
| `--space-10` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-12` | `12px` |
| `--space-128` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-48` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-display` | `700 28px/38px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[로그인](../../prototype/screens/pc-00-login.html) · [첫 로그인 · 인증번호 입력](../../prototype/screens/pc-00-login-code.html) · [로그인 · 회사 고르기](../../prototype/screens/pc-00-login-company.html) · [로그인 · 새 기기 확인(대표)](../../prototype/screens/pc-00-login-device.html) · [로그인 · 일반 임직원 안내](../../prototype/screens/pc-00-login-emp.html) · [로그인 · 오류(등록 안 된 번호)](../../prototype/screens/pc-00-login-error.html) · [첫 로그인 · 본인 확인(인증번호)](../../prototype/screens/pc-00-login-verify.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-auth { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-height: 100vh; background: var(--color-bg-surface) }
.iris-auth__col { width: var(--layout-auth-column); max-width: 100%; margin: 0 auto; padding-top: var(--layout-auth-top); display: flex; flex-direction: column; gap: var(--space-16) }
.iris-auth__art { background: var(--color-bg-subtle) }
@media (max-width: 768px) { .iris-auth { grid-template-columns: minmax(0, 1fr) } }
@media (max-width: 768px) { .iris-auth__art { display: none } }
@media (max-width: 768px) { .iris-auth__col { width: 100%; padding: var(--layout-auth-top-mobile) var(--layout-m-padding) 0 } }
.iris-auth__art.iris-auth__art--flower { position: relative; overflow: hidden; display: flex; align-items: center; background-color: var(--color-bg-inverse); background-image: url('assets/login-flower.png'); background-size: cover; background-position: 85% center }
.iris-auth__shade { position: absolute; inset: 0; background: var(--color-overlay-auth) }
.iris-auth__copy { position: relative; padding: 0 calc(var(--space-48) + var(--space-8)); display: flex; flex-direction: column; gap: var(--space-20) }
.iris-auth__eyebrow { font: var(--text-caption); font-weight: var(--font-weight-medium); --iris-ls: var(--letter-spacing-eyebrow); color: var(--color-text-on-inverse-muted) }
.iris-auth__head { margin: 0; font: var(--text-display); --iris-ls: var(--letter-spacing-auth-head); color: var(--color-text-on-inverse) }
.iris-authpage { min-height: 100vh; display: flex; flex-direction: column; background: var(--color-bg-surface) }
.iris-authpage__top { position: relative; z-index: 1; flex: none; height: 72px; display: flex; align-items: center; gap: var(--space-10, 10px); padding: 0 var(--space-24); box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-authpage__logo { width: 32px; height: 32px; border-radius: var(--radius-md); background: var(--color-text-primary); color: var(--color-text-on-primary); display: grid; place-items: center; font: var(--text-body-strong); font-weight: var(--font-weight-bold) }
.iris-authpage__brand { font: var(--text-title-2); --iris-ls: -0.02em }
.iris-auth.iris-auth--v39 { flex: 1 1 auto; min-height: calc(100vh - 72px) }
.iris-auth__pane { min-width: 0; display: flex; align-items: flex-start; padding: var(--layout-auth-top) var(--space-24) var(--space-48) calc(var(--space-128, 128px) + var(--space-8)); box-sizing: border-box }
.iris-auth__form { width: 31.1vw; min-width: min(320px, 100%); max-width: min(480px, 100%); display: flex; flex-direction: column; gap: var(--space-24) }
.iris-auth__headtxt { display: flex; flex-direction: column; gap: var(--space-8); margin-bottom: var(--space-8) }
.iris-auth__title { margin: 0; font: var(--text-display); --iris-ls: var(--letter-spacing-auth-head) }
.iris-auth__sub { margin: 0; font: var(--text-label); color: var(--color-text-secondary); text-wrap: pretty }
.iris-auth__fields { display: flex; flex-direction: column; gap: var(--space-16) }
.iris-auth__fields { --field-stack: 0 }
.iris-auth__err { margin: calc(var(--space-8) * -1) 0 0; font: var(--text-caption); font-weight: var(--font-weight-regular); color: var(--color-text-danger) }
.iris-auth__keep { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-8) var(--space-12); margin-top: calc(var(--space-4) * -1) }
.iris-auth__acts { display: flex; flex-direction: column; gap: var(--space-20) }
.iris-auth__or { display: flex; align-items: center; gap: var(--space-12) }
.iris-auth__or > span:not(.iris-auth__ortx) { flex: 1 1 auto; height: 1px; background: var(--color-line-default) }
.iris-auth__ortx { font: var(--text-label); color: var(--color-text-secondary) }
.iris-auth__terms { margin: var(--space-16) 0 0; font: var(--text-caption); font-weight: var(--font-weight-regular); line-height: 18px; color: var(--color-text-secondary); text-align: center }
.iris-auth__terms a { color: var(--color-text-secondary); text-decoration: underline; text-underline-offset: 2px }
.iris-auth__headtxt { align-items: flex-start }
.iris-auth__back { min-height: 32px; margin: calc(var(--space-8) * -1) 0 0 calc(var(--space-4) * -1); display: flex; align-items: center }
.iris-auth__backbtn { color: var(--color-text-secondary) }
.iris-auth__steps { min-height: 24px; margin-bottom: var(--space-16); display: flex; align-items: center }
.iris-auth__demo { margin-top: var(--space-32); padding: var(--space-16); border-radius: var(--radius-xl); background: var(--color-fill-hover-layer); display: flex; flex-direction: column; gap: var(--space-12) }
.iris-auth__demohead { display: flex; align-items: center; gap: var(--space-8) }
.iris-auth__demohead > .iris-auth__demos { flex: 1 1 auto }
.iris-auth__demolist { display: flex; flex-direction: column; gap: var(--space-12) }
.iris-auth__demorow { display: flex; align-items: center; gap: var(--space-12) }
.iris-auth__demotx { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2) }
.iris-auth__demot { font: var(--text-label-strong); color: var(--color-text-primary) }
.iris-auth__demos { font: var(--text-caption); font-weight: var(--font-weight-regular); line-height: 18px; color: var(--color-text-secondary) }
.iris-auth__send { --btn-flex: none; --btn-min-w: 112px }
.iris-auth__codewrap { position: relative; display: block }
.iris-auth__timer { position: absolute; right: var(--space-16); top: 50%; transform: translateY(-50%); font: var(--text-label-strong); color: var(--color-text-danger); pointer-events: none }
.iris-auth__msg { margin: calc(var(--space-8) * -1) 0 0; font: var(--text-label); color: var(--color-text-secondary) }
.iris-auth__msg--up { margin-top: calc(var(--space-12) * -1) }
.iris-auth__msg--co { margin: var(--space-8) 0 var(--space-4) }
.iris-auth__who { display: flex; align-items: center; gap: var(--space-12); padding: var(--space-16); border-radius: var(--radius-xl); background: var(--color-bg-subtle) }
.iris-auth__whotx { min-width: 0 }
.iris-auth__whon { margin: 0; font: var(--text-body-strong) }
.iris-auth__whom { margin: 0; font: var(--text-label); color: var(--color-text-secondary) }
.iris-auth__agree { display: flex; flex-direction: column; box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-auth__agreeall { padding: var(--space-16); box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-auth__agreelist { display: flex; flex-direction: column; gap: var(--space-12); padding: var(--space-16) }
.iris-auth__agreerow { display: flex; align-items: center; justify-content: space-between; gap: var(--space-8) }
.iris-auth__rules { display: flex; flex-direction: column; gap: var(--space-8) }
.iris-auth__rule { display: flex; align-items: center; gap: var(--space-8); font: var(--text-caption); font-weight: var(--font-weight-regular); line-height: 18px; color: var(--color-text-secondary) }
.iris-auth__rule > svg { flex: none; width: 16px; height: 16px; color: var(--color-text-disabled) }
.iris-auth__rule.is-on { color: var(--color-text-primary) }
.iris-auth__rule.is-on > svg { color: var(--color-status-positive) }
.iris-auth__colist { display: flex; flex-direction: column; gap: var(--space-12) }
.iris-auth__coini { width: 40px; height: 40px; flex: none; border-radius: var(--radius-xl); background: var(--color-bg-subtle); display: grid; place-items: center; font: var(--text-body-strong); font-weight: var(--font-weight-bold) }
.iris-auth__cotx { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2) }
.iris-auth__coname { display: flex; align-items: center; gap: var(--space-6) }
.iris-auth__done { display: flex; flex-direction: column }
@media (max-width: 768px) { .iris-auth__pane { padding: var(--layout-auth-top-mobile) var(--layout-m-padding) var(--space-48) } }
@media (max-width: 768px) { .iris-auth__form { width: 100% } }
```
