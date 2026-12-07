# Tutorial

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/Tutorial.js`](../../iris-ds/components/Tutorial.js) · 계약 [`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`](../../iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md) · 쓰인 화면 4장 · 디자인 시스템 v1.0.20j

튜토리얼 카드(그림 칸 · 단순 화면 막대 · 강조 링 · 진행 점)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-tut` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Tutorial.Look` (`<div>`) `look`: `iris-tut__bar` · `iris-tut__bar--40` · `iris-tut__bar--60` · `iris-tut__bar--80` · `iris-tut__body` · `iris-tut__btns` · `iris-tut__card` · `iris-tut__desc` · `iris-tut__dot` · `iris-tut__dots` · `iris-tut__focus` · `iris-tut__foot` · `iris-tut__ill` · `iris-tut__ill--m` · `iris-tut__lines` · `iris-tut__row` · `iris-tut__scr` · `iris-tut__title`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 튜토리얼 카드(그림 칸 · 단순 화면 막대 · 강조 링 · 진행 점)
> 모양: .iris-tut · __ill(--m) · __scr · __bar(--40/60/80) · __focus · __dots + IRIS 토큰만.
> v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div role="dialog" aria-label="튜토리얼" class="iris-modal iris-tut iris-modal--tut" aria-modal="true" tabindex="-1"><div class="iris-tut__body"><div class="iris-tut__ill" aria-hidden="true"><div class="iris-tut__scr"><span class="iris-tut__bar iris-tut__bar--60"></span><span class="iris-tut__bar iris-tut__bar--40"></span><span class="iris-tut__focus"><span class="iris-tut__card"><span class="iris-card__title">처리할 일</span><span class="iris-tut__bar iris-tut__bar--80"></span><span class="iris-tut__bar iris-tut__bar--60"></span></span></span></div></div><span role="img" aria-label="3장 중 1장" class="iris-tut__dots"><span class="iris-tut__dot is-on"></span><span class="iris-tut__dot"></span><span class="iris-tut__dot"></span></span><p class="iris-tut__title">처리할 일부터 봐요</p><p class="iris-tut__desc">승인 · 서류가 필요한 경조사가 홈 맨 위에 모여요</p></div><div class="iris-modal__foot"><button class="iris-btn iris-btn--l iris-btn--assistive" type="button">건너뛰기</button><button class="iris-btn iris-btn--l iris-btn--primary" type="button">다음</button></div></div>
```

## 계약 발췌 (`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`)

# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js
| ResultCard(`ResultCard.js`) · ResultCard.Mark | `.iris-done` · `.iris-done-mark` | `__icon` · `__item(s)` · `__name` · `__sub` · `__text` · `__title` · `__actions` | 완료 결과 · 완료 표시(48 파랑 원 + 흰 체크) |
| Tutorial(`Tutorial.js`) | `.iris-tut` | `__ill` · `__scr` · `__bar`(--40/60/80) · `__focus` · `__dots` 등 18 · Modal 변형 `.iris-modal--tut` | 튜토리얼 카드(4-22 · v1.0.19i) |
| GuidePanel(`GuidePanel.js`) · GuidePanel.Search | `.iris-gd` · `.iris-gq` | `__h` · `__sec` · `__tuts` · `__ask` 등 13 · `__pop` · `__row` · `__clear` 등 7 | 사용 가이드 판 · 가이드 찾기 |
| AppShell(`AppShell.js`) · .App · .Main · .Frame | `.iris-console` · `.iris-app` · `.iris-main` · `.iris-m-frame` | `--m` · `__body` · `__col` · `__scroll` · `.iris-main--plain` | 페이지 바탕 · 본문 칸 · 모바일 폰 틀 |
- 다른 부품과 한 칸에 붙던 곳은 그 부품의 변형으로: `.iris-card.iris-setup` → Card `setup` · `.iris-notice.iris-auth__notice` → Notice `--auth` · `.iris-rcard.iris-auth__co` → RadioCard `--auth-co` · `.iris-modal.iris-tut` → Modal `--tut`.
- Text에 `srOnly`(`.iris-sr-only`) 더함.
- 남은 화면 클래스(경조사 크게 보기 `.iris-cf` · 정책 표 `.iris-pol` · 화환 크게 보기 `.iris-fd`(기록 줄 → Timeline) · 문자 미리보기 `.iris-sp` · 모바일 단계 `.iris-mstep` · 모바일 요약 `.iris-msum` 등 28개 뿌리)의 모양 규칙 86개 → 4-35와 같은 방법으로 부품 변형 · 칸 40개(아래 표) + Text 36개: `.iris-rib2__sub`(label · secondary) · `.iris-cf__t`(body-strong) · `.iris-cf__amt`(body-strong) · `.iris-cf__amt--free`(label-strong · secondary) · `.iris-cf__chev`(secondary) · `.iris-cf__logat`(label · secondary) · `.iris-cf__ik`(label · secondary) · `.iris-cf__iv`(body) · `.iris-cf__k`(label · secondary) · `.iris-cf__v`(body-strong) · `.iris-cf__out--total`(body-strong) · `.iris-sp__line`(label · secondary) · `.iris-fcard__title`(heading) · `.iris-pol__fl`(body) · `.iris-cdlm__lead`(label · secondary) · `.iris-cdlm__res`(label · normal) · `.iris-gpick__title`(label-strong) · `.iris-gpick__k`(label · secondary) · `.iris-gpick__v`(label · medium) · `.iris-alert__desc`(body · secondary) · `.iris-loglist__time`(label · secondary) · `.iris-loglist__title`(label-strong) · `.iris-loglist__meta`(caption · regular · secondary) · `.iris-fold__k`(body-strong · normal) · `.iris-fold__v`(label · secondary) · `.iris-send__hint`(label · secondary) · `.iris-swap__note`(label · secondary) · `.iris-fd__h`(title-3) · `.iris-fd__k`(label · secondary) · `.iris-fd__lt`(body-strong) · `.iris-fd__lm`(label · secondary) · `.iris-fd__note`(label · secondary) · `.iris-mset__helph`(label-emphasis) · `.iris-msheet__desc`(label · secondary) · `.iris-mstep__t`(body-strong · normal) · `.iris-msum__k`(label · secondary).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-fill-tile` | `#F4F4F5` |
| `--color-focus-ring` | `rgba(0, 94, 235, .12)` |
| `--color-line-control` | `rgba(112, 115, 124, .28)` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--motion-base` | `150ms ease` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--radius-xl` | `12px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-tut__body { display: flex; flex-direction: column; padding: var(--space-24) }
.iris-tut__ill { flex: none; display: flex; align-items: center; justify-content: center; height: 200px; border-radius: var(--radius-xl); background: var(--color-fill-tile); overflow: hidden }
.iris-tut__ill.iris-tut__ill--m { height: 180px }
.iris-tut__scr { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12); width: 280px; max-width: calc(100% - var(--space-32)); padding: var(--space-20); box-sizing: border-box; border-radius: var(--radius-lg); background: var(--color-bg-surface); pointer-events: none }
.iris-tut__bar { display: block; height: 8px; border-radius: var(--radius-full); background: var(--color-fill-assistive) }
.iris-tut__bar--80 { width: 80% }
.iris-tut__bar--60 { width: 60% }
.iris-tut__bar--40 { width: 40% }
.iris-tut__focus { display: inline-flex; border-radius: var(--radius-xl); box-shadow: 0 0 0 2px var(--color-action-primary), 0 0 0 6px var(--color-focus-ring) }
.iris-tut__card { display: flex; flex-direction: column; gap: var(--space-8); width: 200px; padding: var(--space-16); box-sizing: border-box; border-radius: var(--radius-xl); background: var(--color-bg-surface) }
.iris-tut__row { display: flex; align-items: center; gap: var(--space-12); width: 100% }
.iris-tut__lines { flex: 1 1 auto; display: flex; flex-direction: column; gap: var(--space-8) }
.iris-tut__dots { display: flex; align-items: center; gap: var(--space-6); margin-top: var(--space-24) }
.iris-tut__dot { width: 8px; height: 8px; border-radius: var(--radius-full); background: var(--color-line-control); transition: width var(--motion-base) }
.iris-tut__dot.is-on { width: 20px; background: var(--color-action-primary) }
.iris-tut__title { margin: var(--space-12) 0 0; font: var(--text-title-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris-tut__desc { margin: var(--space-4) 0 0; font: var(--text-body); color: var(--color-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris-tut__foot { display: flex; align-items: center; gap: var(--space-8); margin-top: var(--space-24) }
.iris-tut__btns { display: flex; gap: var(--space-8); margin-left: auto; --btn-min-w: 96px }
.iris-sheet__body .iris-tut__dots { margin-top: var(--space-4) }
.iris-sheet__body .iris-tut__title, .iris-sheet__body .iris-tut__desc { margin: 0 }
```
