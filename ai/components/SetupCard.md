# SetupCard

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/SetupCard.js`](../../iris-ds/components/SetupCard.js) · 계약 [`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`](../../iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md) · 쓰인 화면 1장 · 디자인 시스템 v1.0.20j

처음 설정 카드(띠 그림 · 단계 · 체크)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-setup` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `SetupCard.Look` (`<div>`) `look`: `iris-setup__banner` · `iris-setup__banner--1` · `iris-setup__banner--2` · `iris-setup__banner--3` · `iris-setup__body` · `iris-setup__card` · `iris-setup__check` · `iris-setup__grid` · `iris-setup__head` · `iris-setup__step` · `iris-setup__text` · `iris-setup__tt`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 처음 설정 카드(띠 그림 · 단계 · 체크)
> 모양: .iris-setup · __banner(--1/2/3) · __card · __step · __check + IRIS 토큰만.
> v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<section class="iris-setup iris-card iris-card--setup"><div class="iris-setup__head"><div class="iris-setup__text"><h2 class="iris-ppane__h iris-t-title-3">시작하기 · 함께 설정해요</h2><p class="iris-ppane__sub iris-t-label iris-c-secondary">세 단계만 설정하면 바로 쓸 수 있어요 · 1/3 완료</p></div></div><div class="iris-setup__grid"><div class="iris-setup__card"><span class="iris-setup__banner iris-setup__banner--1" aria-hidden="true"></span><div class="iris-setup__body"><div class="iris-setup__step"><span class="iris-setup__check" aria-hidden="true"><svg data-icon="i-check"></svg></span><span>1단계 완료</span></div><div class="iris-setup__tt"><strong>임직원 불러오기</strong><span>엑셀로 올리거나 직접 등록해요</span></div></div><button class="iris-btn iris-btn--m iris-btn--assistive iris-btn--block" type="button">다시 보기</button></div><div class="iris-setup__card"><span class="iris-setup__banner iris-setup__banner--2" aria-hidden="true"></span><div class="iris-setup__body"><div class="iris-setup__step"><span>2단계</span></div><div class="iris-setup__tt"><strong>복지 정책 정하기</strong><span>관계별 경조 휴가와 화환 기준을 정해요</span></div></div><button class="iris-btn iris-btn--m iris-btn--primary iris-btn--block" type="button">복지 정책 정하기</button></div><div class="iris-setup__card"><span class="iris-setup__banner iris-setup__banner--3" aria-hidden="true"></span><div class="iris-setup__body"><div class="iris-setup__step"><span>3단계</span></div><div class="iris-setup__tt"><strong>첫 경조사 등록</strong><span>임직원의 부고 · 결혼을 등록해 보내요</span></div></div><button class="iris-btn iris-btn--m iris-btn--assistive iris-btn--block" type="button">경조사 등록</button></div></div></section>
```

## 계약 발췌 (`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`)

# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js
| ErrorState(`ErrorState.js`) | `.iris-err` | `__head` · `__ic`(--danger/--warning) · `__box` · `__code` · `__desc` · `__acts` 등 11 | 오류 화면(EmptyState 계열): 아이콘 상자 · 제목 · 코드 · 동작 |
| SetupCard(`SetupCard.js`) | `.iris-setup` | `__banner`(--1/2/3) · `__card` · `__step` · `__check` 등 12 · Card 변형 `.iris-card--setup` | 처음 설정 카드 |
| ResultCard(`ResultCard.js`) · ResultCard.Mark | `.iris-done` · `.iris-done-mark` | `__icon` · `__item(s)` · `__name` · `__sub` · `__text` · `__title` · `__actions` | 완료 결과 · 완료 표시(48 파랑 원 + 흰 체크) |
| Tutorial(`Tutorial.js`) | `.iris-tut` | `__ill` · `__scr` · `__bar`(--40/60/80) · `__focus` · `__dots` 등 18 · Modal 변형 `.iris-modal--tut` | 튜토리얼 카드(4-22 · v1.0.19i) |
- 다른 부품과 한 칸에 붙던 곳은 그 부품의 변형으로: `.iris-card.iris-setup` → Card `setup` · `.iris-notice.iris-auth__notice` → Notice `--auth` · `.iris-rcard.iris-auth__co` → RadioCard `--auth-co` · `.iris-modal.iris-tut` → Modal `--tut`.
- Text에 `srOnly`(`.iris-sr-only`) 더함.
- 남은 화면 클래스(경조사 크게 보기 `.iris-cf` · 정책 표 `.iris-pol` · 화환 크게 보기 `.iris-fd`(기록 줄 → Timeline) · 문자 미리보기 `.iris-sp` · 모바일 단계 `.iris-mstep` · 모바일 요약 `.iris-msum` 등 28개 뿌리)의 모양 규칙 86개 → 4-35와 같은 방법으로 부품 변형 · 칸 40개(아래 표) + Text 36개: `.iris-rib2__sub`(label · secondary) · `.iris-cf__t`(body-strong) · `.iris-cf__amt`(body-strong) · `.iris-cf__amt--free`(label-strong · secondary) · `.iris-cf__chev`(secondary) · `.iris-cf__logat`(label · secondary) · `.iris-cf__ik`(label · secondary) · `.iris-cf__iv`(body) · `.iris-cf__k`(label · secondary) · `.iris-cf__v`(body-strong) · `.iris-cf__out--total`(body-strong) · `.iris-sp__line`(label · secondary) · `.iris-fcard__title`(heading) · `.iris-pol__fl`(body) · `.iris-cdlm__lead`(label · secondary) · `.iris-cdlm__res`(label · normal) · `.iris-gpick__title`(label-strong) · `.iris-gpick__k`(label · secondary) · `.iris-gpick__v`(label · medium) · `.iris-alert__desc`(body · secondary) · `.iris-loglist__time`(label · secondary) · `.iris-loglist__title`(label-strong) · `.iris-loglist__meta`(caption · regular · secondary) · `.iris-fold__k`(body-strong · normal) · `.iris-fold__v`(label · secondary) · `.iris-send__hint`(label · secondary) · `.iris-swap__note`(label · secondary) · `.iris-fd__h`(title-3) · `.iris-fd__k`(label · secondary) · `.iris-fd__lt`(body-strong) · `.iris-fd__lm`(label · secondary) · `.iris-fd__note`(label · secondary) · `.iris-mset__helph`(label-emphasis) · `.iris-msheet__desc`(label · secondary) · `.iris-mstep__t`(body-strong · normal) · `.iris-msum__k`(label · secondary).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--radius-full` | `9999px` |
| `--radius-xl` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-heading` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[홈 · 첫 로그인(처음 설정)](../../iris-screens/pc-01-home-first.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-setup__head { display: flex; align-items: center; gap: var(--space-16) }
.iris-setup__text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: var(--space-4) }
.iris-setup__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-16) }
.iris-setup__card { display: flex; flex-direction: column; gap: var(--space-16); padding: var(--space-20); border-radius: var(--radius-xl); min-height: 200px; background: var(--color-bg-subtle) }
.iris-setup__banner { display: block; flex: none; width: 100%; height: 140px; border-radius: var(--radius-xl); background-color: var(--color-bg-surface); background-size: auto 120px; background-position: center; background-repeat: no-repeat }
.iris-setup__banner--1 { background-image: url('../assets/iris/iris-illust-employees.png') }
.iris-setup__banner--2 { background-image: url('../assets/iris/iris-illust-checklist.png') }
.iris-setup__banner--3 { background-image: url('../assets/iris/iris-illust-calendar.png') }
.iris-setup__body { display: flex; flex-direction: column; gap: var(--space-8); flex: 1 1 auto }
.iris-setup__step { display: flex; align-items: center; gap: var(--space-4); height: 20px; font: var(--text-label-strong); color: var(--color-text-secondary) }
.iris-setup__check { width: 16px; height: 16px; flex: none; border-radius: var(--radius-full); background: var(--color-action-primary); color: var(--color-text-on-primary); display: inline-flex; align-items: center; justify-content: center }
.iris-setup__tt { display: flex; flex-direction: column; gap: var(--space-4) }
.iris-setup__tt > strong { font: var(--text-heading); color: var(--color-text-primary) }
.iris-setup__tt > span { font: var(--text-label); color: var(--color-text-secondary) }
```
