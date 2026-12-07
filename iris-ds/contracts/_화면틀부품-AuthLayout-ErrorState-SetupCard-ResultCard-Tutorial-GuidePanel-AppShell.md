# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js

### 4-37. 화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)
새 부품 7개 — 화면이 쓰던 클래스를 그대로 부품 클래스로 삼았습니다(모양 · 규칙 자리 그대로, 화면 HTML 그대로). 각 파일의 `<부품>.Look`에 칸 · 변형 클래스를 모두 적었습니다.

| 부품(파일) | 뿌리 클래스 | 칸 · 변형 | 모양 |
|---|---|---|---|
| AuthLayout(`AuthLayout.js`) · AuthLayout.Page | `.iris-auth` · `.iris-authpage` | `__art`(--flower) · `__shade` · `__pane` · `__form` · `__agree*` · `__co` 등 53 · `__top` · `__logo` · `__brand` | 로그인 · 인증 2단(그림 칸 · 그늘 · 폼) · 외부 입력 화면 위 줄 · 로고 |
| ErrorState(`ErrorState.js`) | `.iris-err` | `__head` · `__ic`(--danger/--warning) · `__box` · `__code` · `__desc` · `__acts` 등 11 | 오류 화면(EmptyState 계열): 아이콘 상자 · 제목 · 코드 · 동작 |
| SetupCard(`SetupCard.js`) | `.iris-setup` | `__banner`(--1/2/3) · `__card` · `__step` · `__check` 등 12 · Card 변형 `.iris-card--setup` | 처음 설정 카드 |
| ResultCard(`ResultCard.js`) · ResultCard.Mark | `.iris-done` · `.iris-done-mark` | `__icon` · `__item(s)` · `__name` · `__sub` · `__text` · `__title` · `__actions` | 완료 결과 · 완료 표시(48 파랑 원 + 흰 체크) |
| Tutorial(`Tutorial.js`) | `.iris-tut` | `__ill` · `__scr` · `__bar`(--40/60/80) · `__focus` · `__dots` 등 18 · Modal 변형 `.iris-modal--tut` | 튜토리얼 카드(4-22 · v1.0.19i) |
| GuidePanel(`GuidePanel.js`) · GuidePanel.Search | `.iris-gd` · `.iris-gq` | `__h` · `__sec` · `__tuts` · `__ask` 등 13 · `__pop` · `__row` · `__clear` 등 7 | 사용 가이드 판 · 가이드 찾기 |
| AppShell(`AppShell.js`) · .App · .Main · .Frame | `.iris-console` · `.iris-app` · `.iris-main` · `.iris-m-frame` | `--m` · `__body` · `__col` · `__scroll` · `.iris-main--plain` | 페이지 바탕 · 본문 칸 · 모바일 폰 틀 |

- 다른 부품과 한 칸에 붙던 곳은 그 부품의 변형으로: `.iris-card.iris-setup` → Card `setup` · `.iris-notice.iris-auth__notice` → Notice `--auth` · `.iris-rcard.iris-auth__co` → RadioCard `--auth-co` · `.iris-modal.iris-tut` → Modal `--tut`.
- Text에 `srOnly`(`.iris-sr-only`) 더함.
- 남은 화면 클래스(경조사 크게 보기 `.iris-cf` · 정책 표 `.iris-pol` · 화환 크게 보기 `.iris-fd`(기록 줄 → Timeline) · 문자 미리보기 `.iris-sp` · 모바일 단계 `.iris-mstep` · 모바일 요약 `.iris-msum` 등 28개 뿌리)의 모양 규칙 86개 → 4-35와 같은 방법으로 부품 변형 · 칸 40개(아래 표) + Text 36개: `.iris-rib2__sub`(label · secondary) · `.iris-cf__t`(body-strong) · `.iris-cf__amt`(body-strong) · `.iris-cf__amt--free`(label-strong · secondary) · `.iris-cf__chev`(secondary) · `.iris-cf__logat`(label · secondary) · `.iris-cf__ik`(label · secondary) · `.iris-cf__iv`(body) · `.iris-cf__k`(label · secondary) · `.iris-cf__v`(body-strong) · `.iris-cf__out--total`(body-strong) · `.iris-sp__line`(label · secondary) · `.iris-fcard__title`(heading) · `.iris-pol__fl`(body) · `.iris-cdlm__lead`(label · secondary) · `.iris-cdlm__res`(label · normal) · `.iris-gpick__title`(label-strong) · `.iris-gpick__k`(label · secondary) · `.iris-gpick__v`(label · medium) · `.iris-alert__desc`(body · secondary) · `.iris-loglist__time`(label · secondary) · `.iris-loglist__title`(label-strong) · `.iris-loglist__meta`(caption · regular · secondary) · `.iris-fold__k`(body-strong · normal) · `.iris-fold__v`(label · secondary) · `.iris-send__hint`(label · secondary) · `.iris-swap__note`(label · secondary) · `.iris-fd__h`(title-3) · `.iris-fd__k`(label · secondary) · `.iris-fd__lt`(body-strong) · `.iris-fd__lm`(label · secondary) · `.iris-fd__note`(label · secondary) · `.iris-mset__helph`(label-emphasis) · `.iris-msheet__desc`(label · secondary) · `.iris-mstep__t`(body-strong · normal) · `.iris-msum__k`(label · secondary).
- 이것으로 화면 클래스(부품 JS가 만들지 않는 클래스)가 직접 갖는 모양 규칙은 0입니다.

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-card--fl-eta` | `.iris-fl-eta` | {font: body-strong} |
| `.iris-card__cf-apprtext` | `.iris-cf__apprtext` | {font: body} |
| `.iris-card__cf-bar` | `.iris-cf__bar` | {border-radius: r-xl; background: bg-surface; box-shadow: 선 1px line-default} |
| `.iris-card__cf-dot` | `.iris-cf__dot` | {border-radius: r-full; background: status-warning-text} |
| `.iris-card__cf-logrow--warn` | `.iris-cf__logrow--warn` | .iris-card__cf-logrow--warn .iris-card__cf-logt {font-weight: semibold; color: status-warning-text} |
| `.iris-card__cf-logt` | `.iris-cf__logt` | {font: body} / .iris-card__cf-logrow--warn .iris-card__cf-logt {font-weight: semibold; color: status-warning-text} |
| `.iris-card__cf-s` | `.iris-cf__s` | {font: label; color: text-secondary} |
| `.iris-card__cf-sent` | `.iris-cf__sent` | :where(.sc-host-x) + :where(.sc-host-x) > .iris-card__cf-sent {box-shadow: 선 1px line-default} / {box-shadow: 선 -1px line-divider} |
| `.iris-card__cf-stop` | `.iris-cf__stop` | {border-radius: r-lg; background: bg-page; font: body; font-weight: 500; color: text-primar} |
| `.iris-card__cf-tile` | `.iris-cf__tile` | {border-radius: r-sm; background: bg-page; color: text-secondary} |
| `.iris-card__cf-todo` | `.iris-cf__todo` | :where(.sc-host-x) + :where(.sc-host-x) > .iris-card__cf-todo {box-shadow: 선 1px status-warning-line} |
| `.iris-card__de-note` | `.iris-de__note` | {font: caption; color: text-primary} |
| `.iris-card__fd-row` | `.iris-fd__row` | {box-shadow: 선 -1px line-divider} / .iris-card__fd-row:last-child {box-shadow: none} |
| `.iris-card__fd-v` | `.iris-fd__v` | {font: body} / .iris-card__fd-v.iris-card__fd-v--strong {font: body-strong} |
| `.iris-card__fd-v--strong` | `.iris-fd__v--strong` | .iris-card__fd-v.iris-card__fd-v--strong {font: body-strong} |
| `.iris-card__set-todo` | `.iris-set__todo` | {border-radius: r-full; background: text-warning} |
| `.iris-infobox__pm-kvbox` | `.iris-pm__kvbox` | .iris-infobox__pm-kvbox.iris-infobox__pm-kvbox--l {border-radius: r-lg} |
| `.iris-infobox__pm-kvbox--l` | `.iris-pm__kvbox--l` | .iris-infobox__pm-kvbox.iris-infobox__pm-kvbox--l {border-radius: r-lg} |
| `.iris-notice--draft-strip` | `.iris-draft-strip` | {border-radius: r-md; background: bg-subtle; font: label; color: text-secondary} |
| `.iris-preview--bubble` | `.iris-bubble` | {background: bg-subtle; border-radius: r-lg; font: label; color: text-primary} |
| `.iris-preview--sms-bubble` | `.iris-sms-bubble` | {border-radius: r-2xl r-2xl r-2xl var(--space-4); background: bg-surface; box-shadow: inset} |
| `.iris-preview--sms-preview` | `.iris-sms-preview` | {border-radius: r-xl; background: bg-subtle} |
| `.iris-preview__flpick-img` | `.iris-flpick__img` | {border-radius: r-lg; background: bg-subtle url('../assets/iris/iris-wreath.png') center / } / .iris-preview__flpick-img.is-stand {background-image: url('../assets/iris/iris-wreath-stand.png')} |
| `.iris-psteps--mstep` | `.iris-mstep` | {background: bg-surface} |
| `.iris-psteps__mstep-bar` | `.iris-mstep__bar` | {border-radius: r-xxs; background: line-default} / .iris-psteps__mstep-bar > i {border-radius: r-xxs; background: action-primary} |
| `.iris-radio__rgroup-label` | `.iris-rgroup__label` | {font: body-strong} |
| `.iris-radio__sp-bubble` | `.iris-sp__bubble` | {border-radius: var(--space-16) var(--space-16) var(--space-16) var(--space-4); background:} |
| `.iris-radio__sp-list` | `.iris-sp__list` | {box-shadow: 선 1px line-default} |
| `.iris-radio__sp-name` | `.iris-sp__name` | {font: body-strong; color: text-primary} |
| `.iris-radio__sp-pv` | `.iris-sp__pv` | {border-radius: r-lg; background: bg-subtle} |
| `.iris-radio__sp-row` | `.iris-sp__row` | .iris-radio.iris-radio__sp-row {border: 0; background: transparent; box-shadow: 선 -1px line-default; font-family: inherit} |
| `.iris-rcard--gpick` | `.iris-gpick` | {box-shadow: 선 -1px line-divider} |
| `.iris-summary--msum` | `.iris-msum` | {border: 0; background: transparent; font: inherit; color: text-primary} / .iris-summary--msum:focus-visible {outline: 2px solid line-focus; outline-offset: 2px} |
| `.iris-summary__msum-v` | `.iris-msum__v` | {font: body-strong; font-weight: 700} |
| `.iris-table__pol-bar` | `.iris-pol__bar` | {font: body-strong; color: text-primary} / .iris-table__pol-bar.is-idle {color: text-secondary} |
| `.iris-table__pol-name` | `.iris-pol__name` | {font-weight: medium} / .iris-table__pol-name.is-off {color: text-secondary} |
| `.iris-table__pol-note` | `.iris-pol__note` | {font: label; color: text-secondary} / .iris-table__pol-note.is-err {color: text-danger} |
| `.iris-table__pol-row` | `.iris-pol__row` | .iris-table--set .iris-table__org-row.iris-table__pol-row:hover {background: transparent} / .iris-table__pol-row > [role="cell"]:nth-child(2) {font: label; color: text-secondary} |
| `.iris-table__toolbar-count` | `.iris-toolbar__count` | {font: body-strong} |
| `.iris-timeline__loglist-row` | `.iris-loglist__row` | {box-shadow: 선 -1px line-divider} |

---
