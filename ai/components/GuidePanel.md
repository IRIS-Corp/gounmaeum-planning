# GuidePanel

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/GuidePanel.js`](../../iris-ds/components/GuidePanel.js) · 계약 [`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`](../../iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md) · 쓰인 화면 5장 · 디자인 시스템 v1.0.20j

사용 가이드 판(구역 · 튜토리얼 묶음 · 문의 줄) · 가이드 찾기(질문 칸 · 결과 판)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-gd` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `GuidePanel.Search` (`<div>`) 기본 `iris-gq`
- `GuidePanel.Look` (`<div>`) `look`: `iris-gd__ask` · `iris-gd__chev` · `iris-gd__faqs` · `iris-gd__h` · `iris-gd__sec` · `iris-gd__tile` · `iris-gd__tiles` · `iris-gq__clear` · `iris-gq__none` · `iris-gq__pop` · `iris-gq__row` · `iris-gq__sub` · `iris-gq__t` · `iris-gq__tx`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 사용 가이드 판(구역 · 튜토리얼 묶음 · 문의 줄) · 가이드 찾기(질문 칸 · 결과 판)
> 모양: .iris-gd(__h · __sec · __ask) · .iris-gq(__pop · __row · __clear) + IRIS 토큰만.
> v1.0.19x FIX4b: 옛 튜토리얼 상자(__foot · __tut · __tutic · __tutt · __tuts · __auto) 뺌 — 튜토리얼 = ListRow 목록 두 줄
> v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-gd"><h2 class="iris-gd__h iris-t-title-3">가이드</h2><div role="tablist" aria-label="가이드" class="iris-tabs"><button role="tab" aria-selected="true" tabindex="0" class="iris-tab" type="button">자주 묻는 질문</button><button role="tab" aria-selected="false" tabindex="-1" class="iris-tab" type="button">바로 가기</button></div><div class="iris-gd__faqs" role="tabpanel"><div class="iris-faq is-open"><button type="button" class="iris-faq__q" aria-expanded="true" aria-controls="faqp3lpz5"><span class="iris-faq__qt">서류는 어떻게 요청하나요?</span><svg data-icon="i-chev-down" class="iris-faq__chev"></svg></button><div class="iris-faq__a" id="faqp3lpz5" role="region" aria-hidden="false"><div class="iris-faq__in"><p class="iris-faq__txt">경조사 상세에서 [서류 요청]을 눌러요.</p></div></div></div><div class="iris-faq"><button type="button" class="iris-faq__q" aria-expanded="false" aria-controls="faqd0sj1u"><span class="iris-faq__qt">화환 기준은 어디서 바꾸나요?</span><svg data-icon="i-chev-down" class="iris-faq__chev"></svg></button><div class="iris-faq__a" id="faqd0sj1u" role="region" aria-hidden="true"><div class="iris-faq__in"><p class="iris-faq__txt">설정 › 복지 정책에서 바꿔요.</p></div></div></div></div><h4 class="iris-gd__sec">튜토리얼</h4><div role="group" aria-label="튜토리얼" class="iris-list"><div role="button" tabindex="0" class="iris-row iris-row--press iris-row--nav"><span aria-hidden="true" class="iris-icontile iris-icontile--line"><svg data-icon="i-reset"></svg></span><div class="iris-row__main"><div class="iris-row__title">튜토리얼 다시 보기</div><div class="iris-row__sub">화면 3장 · 1분</div></div><svg data-icon="i-chev"></svg></div><div class="iris-row"><div class="iris-row__main"><span class="iris-t-label iris-c-normal">들어올 때마다 튜토리얼 보기</span></div><input aria-label="들어올 때마다 튜토리얼 보기" class="iris-switch" type="checkbox" role="switch" aria-checked="true" checked=""></div></div><div class="iris-gd__ask"><span>찾는 답이 없나요?</span><button class="iris-btn iris-btn--text" type="button">문의하기<svg data-icon="i-chev"></svg></button></div></div>
```

## 계약 발췌 (`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`)

# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js
| Tutorial(`Tutorial.js`) | `.iris-tut` | `__ill` · `__scr` · `__bar`(--40/60/80) · `__focus` · `__dots` 등 18 · Modal 변형 `.iris-modal--tut` | 튜토리얼 카드(4-22 · v1.0.19i) |
| GuidePanel(`GuidePanel.js`) · GuidePanel.Search | `.iris-gd` · `.iris-gq` | `__h` · `__sec` · `__tuts` · `__ask` 등 13 · `__pop` · `__row` · `__clear` 등 7 | 사용 가이드 판 · 가이드 찾기 |
| AppShell(`AppShell.js`) · .App · .Main · .Frame | `.iris-console` · `.iris-app` · `.iris-main` · `.iris-m-frame` | `--m` · `__body` · `__col` · `__scroll` · `.iris-main--plain` | 페이지 바탕 · 본문 칸 · 모바일 폰 틀 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-hover-layer` | `rgba(112, 115, 124, .05)` |
| `--color-line-focus` | `#005EEB` |
| `--color-line-subtle` | `rgba(112, 115, 124, .16)` |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--color-text-tertiary` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-topbar-search` | `280px` |
| `--motion-base` | `150ms ease` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-xl` | `12px` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--size-control-m` | `40px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-32` | `32px` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-table-head` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-popover` | `1000` |

## 쓰인 화면

[캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-gd { display: flex; flex-direction: column; gap: var(--space-16) }
.iris-gd__h { margin: 0; --iris-ls: inherit }
.iris-gd__faqs { display: flex; flex-direction: column }
.iris-gd__ask { display: flex; align-items: center; justify-content: space-between; gap: var(--space-12); min-height: var(--size-control-m); font: var(--text-label); color: var(--color-text-secondary) }
.iris-gd__ask { margin-top: var(--space-16); box-shadow: none }
.iris-gd__chev { flex: none; width: 16px; height: 16px; color: var(--color-text-placeholder) }
.iris-gd__tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-8) }
.iris-gd__tile { display: flex; align-items: center; gap: var(--space-8); min-height: 56px; padding: var(--space-12); border: 0; border-radius: var(--radius-lg); background: var(--color-bg-subtle); color: var(--color-text-primary); font: var(--text-label-strong); text-align: left; cursor: pointer; transition: background-color 150ms ease }
.iris-gd__tile:hover { background-image: linear-gradient(var(--color-fill-hover-layer), var(--color-fill-hover-layer)) }
.iris-gd__tile:focus { outline: none }
.iris-gd__tile:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-gd__tile > svg, .iris-gd__tile > :where(.sc-host-x) > svg { flex: none; width: 20px; height: 20px; color: var(--color-text-secondary) }
.iris-gd__tile > span { min-width: 0; overflow-wrap: anywhere }
.iris-gd__sec { margin: var(--space-8) 0 0; font: var(--text-role-table-head, var(--text-label-strong)); color: var(--color-text-secondary) }
.iris-gq { position: relative; display: flex; flex: 0 0 var(--layout-topbar-search); min-width: 0 }
.iris-gq { --search-flex: 1 1 auto; --search-max: none; --search-pr: 44px }
.iris-gq__pop { position: absolute; right: 0; top: calc(100% + var(--space-8)); z-index: var(--z-popover); width: max(100%, 480px); max-width: calc(100vw - var(--space-32)); padding: var(--space-8); display: flex; flex-direction: column; border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-line-subtle), var(--shadow-floating) }
.iris-gq__clear { position: absolute; right: var(--space-12); top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: var(--radius-full); background: transparent; color: var(--color-text-tertiary, var(--color-text-secondary)); cursor: pointer }
.iris-gq__clear svg { width: 20px; height: 20px; fill: currentColor }
.iris-gq__clear:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-gq__row { display: flex; align-items: center; gap: var(--space-16); min-height: 64px; padding: 0 var(--space-16); border-radius: var(--radius-md); cursor: pointer; transition: background-color var(--motion-base) }
.iris-gq__row:hover { background: var(--color-bg-row-hover) }
.iris-gq__tx { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: var(--space-2) }
.iris-gq__t { font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-gq__sub { font: var(--text-label); color: var(--color-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris-gq__none { margin: 0; min-height: 64px; display: flex; align-items: center; justify-content: center; font: var(--text-label); color: var(--color-text-secondary) }
```
