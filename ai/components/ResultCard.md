# ResultCard

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/ResultCard.js`](../../iris-ds/components/ResultCard.js) · 계약 [`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`](../../iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md) · 쓰인 화면 1장 · 디자인 시스템 v1.0.20j

완료 결과(완료 표시 · 받은 항목 줄 · 동작)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-done` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `ResultCard.Mark` (`<span>`) 기본 `iris-done-mark`
- `ResultCard.Look` (`<div>`) `look`: `iris-done__actions` · `iris-done--card` · `iris-done__icon` · `iris-done__item` · `iris-done__items` · `iris-done__name` · `iris-done__sub` · `iris-done__text` · `iris-done__title`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 완료 결과(완료 표시 · 받은 항목 줄 · 동작)
> 모양: .iris-done · __icon · __item(줄 선) · __name · __sub · __title · .iris-done-mark(48 파랑 원 + 흰 체크) + IRIS 토큰만.
> v1.0.20g FIX10: 변형 card(.iris-done--card) = 완료 카드 위 · 아래 40(모바일 32) · 토큰 --done-pt · --done-pb
> v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-card iris-card--done iris-done iris-done--card"><span class="iris-done-mark"><svg data-icon="i-check"></svg></span><div class="iris-done__text"><h2 class="iris-t-title-1">등록하고 발송했어요</h2><p class="iris-done__sub">화환은 승인되면 3시간 안에 빈소로 가요</p></div><div class="iris-done__items"><div class="iris-done__item"><span class="iris-done__name">근조 3단 화환</span><span class="iris-badge iris-badge--neutral">주문 접수</span></div><div class="iris-done__item"><span class="iris-done__name">부고장</span><span class="iris-badge iris-badge--neutral">보냄</span></div></div><div class="iris-done__actions"><button class="iris-btn iris-btn--l iris-btn--primary" type="button">경조사 상세 보기</button><button class="iris-btn iris-btn--l iris-btn--assistive" type="button">홈으로</button></div></div>
```

## 계약 발췌 (`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`)

# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js
| SetupCard(`SetupCard.js`) | `.iris-setup` | `__banner`(--1/2/3) · `__card` · `__step` · `__check` 등 12 · Card 변형 `.iris-card--setup` | 처음 설정 카드 |
| ResultCard(`ResultCard.js`) · ResultCard.Mark | `.iris-done` · `.iris-done-mark` | `__icon` · `__item(s)` · `__name` · `__sub` · `__text` · `__title` · `__actions` | 완료 결과 · 완료 표시(48 파랑 원 + 흰 체크) |
| Tutorial(`Tutorial.js`) | `.iris-tut` | `__ill` · `__scr` · `__bar`(--40/60/80) · `__focus` · `__dots` 등 18 · Modal 변형 `.iris-modal--tut` | 튜토리얼 카드(4-22 · v1.0.19i) |
| GuidePanel(`GuidePanel.js`) · GuidePanel.Search | `.iris-gd` · `.iris-gq` | `__h` · `__sec` · `__tuts` · `__ask` 등 13 · `__pop` · `__row` · `__clear` 등 7 | 사용 가이드 판 · 가이드 찾기 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-status-positive` | `#00BF40` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--done-pb` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--done-pt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--font-weight-semibold` | `600` |
| `--layout-modal-s` | `480px` |
| `--letter-spacing-body` | `-0.012em` |
| `--radius-full` | `9999px` |
| `--radius-md` | `8px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-40` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-done-mark { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: var(--radius-full); background: var(--color-action-primary); color: var(--color-text-on-primary) }
.iris-done-mark svg { width: 24px; height: 24px }
.iris-done__text { display: flex; flex-direction: column; gap: var(--space-4) }
.iris-done__text h2 { margin: 0 }
.iris-done__sub { font: var(--text-label); color: var(--color-text-secondary) }
.iris-done__items { width: 100%; max-width: var(--layout-modal-s); display: flex; flex-direction: column; text-align: left }
.iris-done__item { display: flex; align-items: center; gap: var(--space-12); padding: var(--space-16) 0; box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-done__name { flex: 1 1 auto; min-width: 0; font: var(--text-body) }
.iris-done .iris-badge { --badge-r: var(--radius-md) }
.iris-done__actions { display: flex; gap: var(--space-8) }
.iris-done { display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--space-16); padding: var(--done-pt, var(--space-8)) 0 var(--done-pb, var(--space-8)) }
.iris-done.iris-done--card { --done-pt: var(--space-40); --done-pb: var(--space-40) }
.iris-console--m .iris-done.iris-done--card { --done-pt: var(--space-32); --done-pb: var(--space-32) }
.iris-done__icon { width: 48px; height: 48px; color: var(--color-status-positive) }
.iris-done__title { margin: 0; font: var(--text-title-2); font-weight: var(--font-weight-semibold); --iris-ls: var(--letter-spacing-body) }
.iris-done__sub { margin: 0 }
```
