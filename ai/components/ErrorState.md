# ErrorState

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/ErrorState.js`](../../iris-ds/components/ErrorState.js) · 계약 [`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`](../../iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md) · 쓰인 화면 6장 · 디자인 시스템 v1.0.20j

오류 화면(EmptyState 계열 · 아이콘 상자 · 제목 · 코드 · 동작)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-err` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `ErrorState.Look` (`<div>`) `look`: `iris-err__acts` · `iris-err__box` · `iris-err__code` · `iris-err__desc` · `iris-err__head` · `iris-err__ic` · `iris-err__ic--danger` · `iris-err__ic--warning` · `iris-err__main` · `iris-err__title` · `iris-err__tx`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 오류 화면(EmptyState 계열 · 아이콘 상자 · 제목 · 코드 · 동작)
> 모양: .iris-err · __head · __ic(--danger/--warning) · __box · __code + IRIS 토큰만.
> v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-err"><header class="iris-err__head">고운마음</header><div class="iris-err__main"><div class="iris-err__box"><span class="iris-err__ic iris-err__ic--warning" aria-hidden="true"><svg data-icon="i-err-lock"></svg></span><div class="iris-err__tx"><h1 class="iris-err__title">이 화면을 볼 권한이 없어요</h1><p class="iris-err__desc">설정과 권한은 대표 · 관리자만 볼 수 있어요 필요하면 회사 관리자에게 권한을 요청하세요</p></div><div class="iris-err__acts"><button class="iris-btn iris-btn--l iris-btn--assistive iris-btn--fit" type="button">이전으로</button><button class="iris-btn iris-btn--l iris-btn--primary iris-btn--fit" type="button">홈으로</button></div><p class="iris-err__code">오류 코드 403</p></div></div></div>
```

## 계약 발췌 (`iris-ds/contracts/_화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell.md`)

# _화면틀부품-AuthLayout-ErrorState-SetupCard-ResultCard-Tutorial-GuidePanel-AppShell

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-37 (화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js
| AuthLayout(`AuthLayout.js`) · AuthLayout.Page | `.iris-auth` · `.iris-authpage` | `__art`(--flower) · `__shade` · `__pane` · `__form` · `__agree*` · `__co` 등 53 · `__top` · `__logo` · `__brand` | 로그인 · 인증 2단(그림 칸 · 그늘 · 폼) · 외부 입력 화면 위 줄 · 로고 |
| ErrorState(`ErrorState.js`) | `.iris-err` | `__head` · `__ic`(--danger/--warning) · `__box` · `__code` · `__desc` · `__acts` 등 11 | 오류 화면(EmptyState 계열): 아이콘 상자 · 제목 · 코드 · 동작 |
| SetupCard(`SetupCard.js`) | `.iris-setup` | `__banner`(--1/2/3) · `__card` · `__step` · `__check` 등 12 · Card 변형 `.iris-card--setup` | 처음 설정 카드 |
| ResultCard(`ResultCard.js`) · ResultCard.Mark | `.iris-done` · `.iris-done-mark` | `__icon` · `__item(s)` · `__name` · `__sub` · `__text` · `__title` · `__actions` | 완료 결과 · 완료 표시(48 파랑 원 + 흰 체크) |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-status-danger-bg` | `rgba(193, 23, 23, .08)` |
| `--color-status-warning-bg` | `rgba(255, 146, 0, .12)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--color-text-warning` | `#A85000` |
| `--iris-gray-150` | `#EAEBED` |
| `--radius-full` | `9999px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-40` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-modal` | `1300` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-err { position: fixed; inset: 0; z-index: calc(var(--z-modal) - 100); display: flex; flex-direction: column; background: var(--color-bg-surface) }
.iris-err__head { height: 60px; flex: none; display: flex; align-items: center; padding: 0 var(--space-32); box-shadow: inset 0 -1px 0 var(--color-line-default); font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-err__main { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; padding: var(--space-40) }
.iris-err__box { width: 440px; max-width: 100%; display: flex; flex-direction: column; align-items: center; gap: var(--space-16); text-align: center }
.iris-err__ic { width: 64px; height: 64px; display: grid; place-items: center; border-radius: var(--radius-full); background: var(--iris-gray-150); color: var(--color-text-secondary) }
.iris-err__ic--danger { background: var(--color-status-danger-bg); color: var(--color-text-danger) }
.iris-err__ic--warning { background: var(--color-status-warning-bg); color: var(--color-text-warning) }
.iris-err__ic > svg { width: 32px; height: 32px; fill: currentColor }
.iris-err__tx { display: flex; flex-direction: column; gap: var(--space-8) }
.iris-err__title { margin: 0; font: var(--text-title-3); font-weight: 600; color: var(--color-text-primary) }
.iris-err__desc { margin: 0; font: var(--text-label); color: var(--color-text-secondary); white-space: pre-line }
.iris-err__acts { display: flex; gap: var(--space-8); margin-top: var(--space-8) }
.iris-err__code { margin: var(--space-8) 0 0; font: var(--text-label); color: var(--color-text-secondary) }
```
