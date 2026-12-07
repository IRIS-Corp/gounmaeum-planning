# IRIS 디자인 시스템 v0.4.0-ds · 토큰 결정 기록

- 기준: Claude Design 스냅샷 12/2 (v1.0.16t)의 `iris-ds/iris-tokens.css`. 옛 `iris-tokens.json`(163개)은 낡아서 참고만 했고, 값은 전부 CSS를 따랐습니다.
- 이번 핸드오프는 **추가만** 합니다. 옛 iris-tokens.css · 부품 · 화면은 안 바꿨습니다. 새 이름은 옛 변수를 가리키는 줄이라 화면이 안 바뀝니다.
- 새 파일: `iris-ds/iris-tokens.json`(Figma Variables 구조) · `iris-ds/iris-tokens.semantic.css`(새 이름) · 이 문서.
- 쓰는 곳 수 = `var(--이름)` 같은 글자가 나온 횟수. 열 이름: **부품CSS**(iris-components.css) · **화면**(index.html) · **JS·dc**(components/*.js + prototype-dev/iris-console-v0.4.0.html, 참고용) · **토큰내**(iris-tokens.css 안에서 다른 토큰이 가리키는 수).
- 말 풀이: **Atomic** = 색 이름 + 명도 번호만 있는 '원료 색'. **Semantic** = '글자 · 면 · 선' 같은 쓰임 이름. **알파** = 투명도가 섞인 색.

## (a) 현재 토큰 전체 목록

표시: 🔸원시값 = 의미(Semantic) 이름인데 var()가 아니라 값(#, rgba)을 직접 가짐 · 🔹한 화면 전용 · 🔁 같은 값이 다른 이름에도 있음 · ⚪ 쓰는 곳 0 (JS·dc 포함해도 0)

| 이름 | 값(최종) | 층 | 부품CSS | 화면 | JS·dc | 토큰내 | 표시 |
|---|---|---|---|---|---|---|---|
| `--iris-white` | `#FFFFFF` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 2 | 🔁 |
| `--iris-ink-900` | `#171719` | 기본 색(Atomic 역할) | 5 | 0 | 0 | 2 | 🔁 |
| `--iris-ink-700` | `#37383C` | 기본 색(Atomic 역할) | 1 | 0 | 0 | 0 |  |
| `--iris-gray-500` | `#70737C` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 0 | ⚪ |
| `--iris-gray-600` | `#46474C` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 1 | 🔁 |
| `--iris-gray-50` | `#FAFAFB` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 1 | 🔁 |
| `--iris-gray-75` | `#F7F7F8` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 3 | 🔁 |
| `--iris-gray-100` | `#F4F4F5` | 기본 색(Atomic 역할) | 2 | 0 | 0 | 2 | 🔁 |
| `--iris-gray-150` | `#EAEBED` | 기본 색(Atomic 역할) | 3 | 0 | 0 | 0 |  |
| `--iris-blue-500` | `#005EEB` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 5 | 🔁 |
| `--iris-red-600` | `#C11717` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 3 | 🔁 |
| `--iris-orange-700` | `#A85000` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 2 | 🔁 |
| `--iris-orange-400` | `#FF9200` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 0 | 🔁 ⚪ |
| `--iris-pink-100` | `#FDE2EA` | 기본 색(Atomic 역할) | 0 | 0 | 0 | 1 | 🔁 |
| `--color-text-primary` | `#171719` | 의미 색(Semantic 역할) | 84 | 0 | 0 | 0 | 🔁 |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` | 의미 색(Semantic 역할) | 183 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` | 의미 색(Semantic 역할) | 5 | 0 | 0 | 0 | 🔸 |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` | 의미 색(Semantic 역할) | 13 | 0 | 0 | 0 | 🔸 |
| `--color-text-on-primary` | `#FFFFFF` | 의미 색(Semantic 역할) | 14 | 0 | 0 | 0 | 🔁 |
| `--color-text-accent` | `#005EEB` | 의미 색(Semantic 역할) | 1 | 1 | 1 | 0 | 🔁 |
| `--color-text-danger` | `#C11717` | 의미 색(Semantic 역할) | 28 | 0 | 0 | 0 | 🔁 |
| `--color-text-warning` | `#A85000` | 의미 색(Semantic 역할) | 8 | 0 | 0 | 0 | 🔁 |
| `--color-bg-page` | `#F4F4F5` | 의미 색(Semantic 역할) | 10 | 3 | 3 | 0 | 🔁 |
| `--color-bg-surface` | `#FFFFFF` | 의미 색(Semantic 역할) | 60 | 0 | 0 | 0 | 🔁 |
| `--color-bg-subtle` | `#F7F7F8` | 의미 색(Semantic 역할) | 29 | 0 | 0 | 0 | 🔁 |
| `--color-bg-row-hover` | `#FAFAFB` | 의미 색(Semantic 역할) | 12 | 0 | 0 | 0 | 🔁 |
| `--color-bg-row-selected` | `#F7F7F8` | 의미 색(Semantic 역할) | 3 | 0 | 0 | 0 | 🔁 |
| `--color-bg-disabled` | `#F4F4F5` | 의미 색(Semantic 역할) | 4 | 0 | 0 | 0 | 🔁 |
| `--color-bg-dim` | `rgba(23, 23, 25, .40)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 |
| `--color-fill-neutral` | `rgba(112, 115, 124, .08)` | 의미 색(Semantic 역할) | 5 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-fill-nav-selected` | `rgba(112, 115, 124, .10)` | 의미 색(Semantic 역할) | 3 | 0 | 0 | 0 | 🔸 |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` | 의미 색(Semantic 역할) | 11 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-fill-hover-layer` | `rgba(112, 115, 124, .05)` | 의미 색(Semantic 역할) | 6 | 0 | 0 | 0 | 🔸 |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` | 의미 색(Semantic 역할) | 34 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-line-default` | `rgba(112, 115, 124, .16)` | 의미 색(Semantic 역할) | 77 | 1 | 1 | 0 | 🔸 🔁 |
| `--color-line-control` | `rgba(112, 115, 124, .28)` | 의미 색(Semantic 역할) | 6 | 0 | 0 | 1 | 🔸 |
| `--color-line-strong` | `#171719` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔁 |
| `--color-line-focus` | `#005EEB` | 의미 색(Semantic 역할) | 14 | 0 | 0 | 1 | 🔁 |
| `--color-focus-ring` | `rgba(0, 94, 235, .12)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 1 | 🔸 |
| `--color-action-primary` | `#005EEB` | 의미 색(Semantic 역할) | 36 | 0 | 0 | 0 | 🔁 |
| `--color-action-negative-bg` | `rgba(193, 23, 23, .08)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-action-negative-text` | `#C11717` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔁 |
| `--color-avatar-bg` | `rgba(0, 94, 235, .10)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-selected-bg` | `rgba(0, 94, 235, .08)` | 의미 색(Semantic 역할) | 9 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-selected-bg-strong` | `rgba(0, 94, 235, .10)` | 의미 색(Semantic 역할) | 2 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-selected-line` | `#005EEB` | 의미 색(Semantic 역할) | 2 | 0 | 0 | 1 | 🔁 |
| `--color-status-danger-bg` | `rgba(193, 23, 23, .08)` | 의미 색(Semantic 역할) | 3 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-status-danger-soft` | `rgba(193, 23, 23, .06)` | 의미 색(Semantic 역할) | 2 | 0 | 0 | 0 | 🔸 |
| `--color-status-danger-text` | `#C11717` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔁 |
| `--color-status-warning-bg` | `rgba(255, 146, 0, .12)` | 의미 색(Semantic 역할) | 4 | 0 | 0 | 0 | 🔸 |
| `--color-status-warning-text` | `#A85000` | 의미 색(Semantic 역할) | 7 | 0 | 0 | 0 | 🔁 |
| `--color-status-positive` | `#00BF40` | 의미 색(Semantic 역할) | 2 | 0 | 0 | 0 | 🔸 |
| `--color-status-warning-badge` | `#B85C00` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 |
| `--color-status-warning-line` | `rgba(168, 80, 0, .2)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 |
| `--color-status-neutral-bg` | `rgba(112, 115, 124, .08)` | 의미 색(Semantic 역할) | 2 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-bg-inverse` | `#171719` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-overlay-auth` | `linear-gradient(90deg, rgba(0, 0, 0, .72) 0%, rgba(0, 0, 0, .42) 55%, rgba(0, 0, 0, .18) 100%)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 |
| `--color-text-on-inverse` | `#FFFFFF` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-text-on-inverse-muted` | `rgba(255, 255, 255, .6)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 |
| `--letter-spacing-eyebrow` | `.88px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--letter-spacing-auth-head` | `-.84px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--color-line-today` | `rgba(112, 115, 124, .52)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 |
| `--color-line-subtle` | `rgba(112, 115, 124, .16)` | 의미 색(Semantic 역할) | 9 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-status-warning-dot` | `#FF9200` | 의미 색(Semantic 역할) | 0 | 0 | 0 | 0 | 🔸 🔁 ⚪ |
| `--text-tab-large` | `700 17px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--color-status-success-bg` | `rgba(0, 150, 50, .08)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 |
| `--color-status-success-text` | `rgb(0, 122, 41)` | 의미 색(Semantic 역할) | 2 | 0 | 0 | 0 | 🔸 |
| `--color-status-neutral-text` | `rgba(55, 56, 60, .74)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-notice-info-bg` | `rgba(0, 94, 235, .08)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-notice-danger-bg` | `rgba(193, 23, 23, .08)` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔸 🔁 |
| `--color-notice-warning-bg` | `rgba(255, 146, 0, .10)` | 의미 색(Semantic 역할) | 2 | 0 | 0 | 0 | 🔸 |
| `--color-notice-neutral-bg` | `#F7F7F8` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔁 |
| `--color-calendar-obit-dot` | `#46474C` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔁 |
| `--color-calendar-event-dot` | `#005EEB` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔁 |
| `--color-ribbon-celebrate` | `#FDE2EA` | 의미 색(Semantic 역할) | 1 | 0 | 0 | 0 | 🔁 |
| `--font-family-sans` | `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 1 | 0 | 0 | 16 |  |
| `--font-family-serif` | `"Noto Serif KR", "Nanum Myeongjo", serif` | 숫자(한 층) | 6 | 0 | 0 | 0 |  |
| `--font-weight-regular` | `400` | 숫자(한 층) | 15 | 0 | 0 | 0 |  |
| `--font-weight-medium` | `500` | 숫자(한 층) | 14 | 0 | 0 | 0 |  |
| `--font-weight-semibold` | `600` | 숫자(한 층) | 21 | 0 | 0 | 0 |  |
| `--font-weight-bold` | `700` | 숫자(한 층) | 7 | 0 | 0 | 0 |  |
| `--text-display` | `700 28px/38px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 4 | 0 | 0 | 0 |  |
| `--text-title-1` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 6 | 0 | 0 | 0 |  |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 14 | 0 | 0 | 0 |  |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 11 | 0 | 0 | 0 |  |
| `--text-title-3-semibold` | `600 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--text-label-medium` | `500 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--text-heading` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 14 | 0 | 0 | 0 |  |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 67 | 0 | 0 | 0 |  |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 44 | 0 | 0 | 0 |  |
| `--text-nav` | `500 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 10 | 0 | 0 | 0 |  |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 43 | 0 | 0 | 0 |  |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 121 | 0 | 0 | 0 |  |
| `--text-label-emphasis` | `700 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--letter-spacing-display` | `-0.02em` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--letter-spacing-title-1` | `-0.023em` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--letter-spacing-title-3` | `-0.012em` | 숫자(한 층) | 3 | 0 | 0 | 0 |  |
| `--letter-spacing-body` | `-0.012em` | 숫자(한 층) | 28 | 0 | 0 | 0 |  |
| `--letter-spacing-label` | `-0.008em` | 숫자(한 층) | 17 | 0 | 0 | 0 |  |
| `--letter-spacing-caption` | `-0.004em` | 숫자(한 층) | 6 | 0 | 0 | 0 |  |
| `--letter-spacing-strong` | `0` | 숫자(한 층) | 3 | 0 | 0 | 0 |  |
| `--letter-spacing-badge` | `0.0252em` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--letter-spacing-bell` | `0.0311em` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--letter-spacing-text-btn` | `0.0145em` | 숫자(한 층) | 3 | 0 | 0 | 0 |  |
| `--letter-spacing-popover-title` | `-0.0107em` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--letter-spacing-chip` | `0.0096em` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--letter-spacing-title-detail` | `-0.0194em` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--text-count` | `600 12px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 숫자(한 층) | 27 | 0 | 0 | 0 |  |
| `--space-2` | `2px` | 숫자(한 층) | 55 | 4 | 4 | 0 |  |
| `--space-4` | `4px` | 숫자(한 층) | 117 | 13 | 13 | 0 |  |
| `--space-6` | `6px` | 숫자(한 층) | 34 | 4 | 4 | 0 |  |
| `--space-8` | `8px` | 숫자(한 층) | 229 | 40 | 40 | 0 |  |
| `--space-12` | `12px` | 숫자(한 층) | 157 | 11 | 11 | 0 |  |
| `--space-16` | `16px` | 숫자(한 층) | 221 | 6 | 7 | 0 |  |
| `--space-20` | `20px` | 숫자(한 층) | 55 | 0 | 0 | 0 |  |
| `--space-24` | `24px` | 숫자(한 층) | 98 | 10 | 10 | 0 |  |
| `--space-32` | `32px` | 숫자(한 층) | 21 | 0 | 0 | 0 |  |
| `--space-40` | `40px` | 숫자(한 층) | 13 | 0 | 0 | 0 |  |
| `--space-48` | `48px` | 숫자(한 층) | 9 | 0 | 0 | 0 |  |
| `--space-64` | `64px` | 숫자(한 층) | 4 | 1 | 1 | 0 |  |
| `--space-80` | `80px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--radius-xxs` | `2px` | 숫자(한 층) | 3 | 0 | 0 | 0 |  |
| `--radius-badge-s` | `4px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--radius-xs` | `5px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--radius-sm` | `6px` | 숫자(한 층) | 19 | 0 | 0 | 0 |  |
| `--radius-md` | `8px` | 숫자(한 층) | 18 | 0 | 0 | 0 |  |
| `--radius-lg` | `10px` | 숫자(한 층) | 35 | 0 | 0 | 0 |  |
| `--radius-xl` | `12px` | 숫자(한 층) | 32 | 0 | 0 | 0 |  |
| `--radius-2xl` | `16px` | 숫자(한 층) | 8 | 0 | 0 | 0 |  |
| `--radius-full` | `9999px` | 숫자(한 층) | 33 | 0 | 0 | 0 |  |
| `--size-control-l` | `48px` | 숫자(한 층) | 15 | 0 | 0 | 0 |  |
| `--size-control-m` | `40px` | 숫자(한 층) | 16 | 0 | 0 | 0 |  |
| `--size-control-s` | `32px` | 숫자(한 층) | 17 | 0 | 0 | 0 |  |
| `--size-control-xs` | `28px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--size-badge` | `24px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--size-check` | `20px` | 숫자(한 층) | 4 | 0 | 0 | 0 |  |
| `--size-touch-mobile` | `44px` | 숫자(한 층) | 5 | 0 | 0 | 0 |  |
| `--size-count` | `20px` | 숫자(한 층) | 6 | 0 | 0 | 0 |  |
| `--size-seg-item` | `92px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--size-chief-rel` | `140px` | 숫자(한 층) | 0 | 0 | 0 | 0 | 🔹 ⚪ |
| `--size-rail-item` | `56px` | 숫자(한 층) | 3 | 0 | 0 | 0 |  |
| `--size-cal-cell` | `44px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--size-stat` | `96px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-topbar-search` | `280px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-cf-side` | `360px` | 숫자(한 층) | 1 | 0 | 0 | 0 | 🔹 |
| `--layout-cf-key` | `112px` | 숫자(한 층) | 1 | 0 | 0 | 0 | 🔹 |
| `--layout-cf-outkey` | `96px` | 숫자(한 층) | 1 | 0 | 0 | 0 | 🔹 |
| `--layout-cf-amt` | `88px` | 숫자(한 층) | 1 | 0 | 0 | 0 | 🔹 |
| `--layout-cf-badge` | `72px` | 숫자(한 층) | 1 | 0 | 0 | 0 | 🔹 |
| `--shadow-none` | `none` | 숫자(한 층) | 0 | 0 | 0 | 0 | ⚪ |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` | 숫자(한 층) | 8 | 1 | 1 | 0 |  |
| `--shadow-knob` | `0 1px 2px rgba(23, 23, 25, .24)` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` | 숫자(한 층) | 14 | 0 | 0 | 0 |  |
| `--border-selected` | `inset 0 0 0 1.5px #005EEB` | 숫자(한 층) | 3 | 0 | 0 | 0 |  |
| `--border-focus` | `inset 0 0 0 1px #005EEB, 0 0 0 4px rgba(0, 94, 235, .12)` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--motion-fast` | `120ms ease` | 숫자(한 층) | 4 | 0 | 0 | 0 |  |
| `--motion-base` | `150ms ease` | 숫자(한 층) | 15 | 0 | 0 | 0 |  |
| `--motion-slow` | `220ms cubic-bezier(.2, 0, 0, 1)` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--motion-tooltip-delay` | `300ms` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--z-sticky` | `30` | 숫자(한 층) | 4 | 0 | 0 | 0 |  |
| `--z-header` | `40` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--z-drawer` | `900` | 숫자(한 층) | 0 | 1 | 1 | 0 |  |
| `--z-popover` | `1000` | 숫자(한 층) | 7 | 1 | 1 | 0 |  |
| `--z-modal` | `1300` | 숫자(한 층) | 4 | 0 | 0 | 0 |  |
| `--z-toast` | `1400` | 숫자(한 층) | 1 | 1 | 1 | 0 |  |
| `--layout-snb` | `240px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-snb-collapsed` | `72px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-topbar` | `64px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-subbar-tabs` | `48px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-subbar-stepper` | `56px` | 숫자(한 층) | 1 | 1 | 1 | 0 |  |
| `--layout-rail` | `84px` | 숫자(한 층) | 2 | 1 | 1 | 0 |  |
| `--layout-calendar` | `412px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-main-padding` | `24px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-card-gap` | `24px` | 숫자(한 층) | 2 | 2 | 2 | 0 |  |
| `--layout-detail-panel` | `440px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-form` | `720px` | 숫자(한 층) | 2 | 1 | 1 | 0 |  |
| `--layout-summary` | `400px` | 숫자(한 층) | 4 | 0 | 0 | 0 |  |
| `--layout-form-gap` | `24px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-bottombar` | `80px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-modal-s` | `480px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-modal-m` | `560px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-modal-l` | `640px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-popover-filter` | `360px` | 숫자(한 층) | 1 | 1 | 1 | 0 |  |
| `--layout-popover-period` | `640px` | 숫자(한 층) | 1 | 1 | 1 | 0 |  |
| `--layout-popover-notice` | `400px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-popover-profile` | `280px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-auth-column` | `480px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-auth-top` | `120px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-auth-top-mobile` | `40px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-m-frame` | `390px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-m-frame-h` | `844px` | 숫자(한 층) | 3 | 0 | 0 | 0 |  |
| `--layout-m-topbar` | `56px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |
| `--layout-m-tabbar` | `56px` | 숫자(한 층) | 1 | 0 | 0 | 0 |  |
| `--layout-m-padding` | `20px` | 숫자(한 층) | 10 | 0 | 0 | 0 |  |
| `--layout-m-card-gap` | `12px` | 숫자(한 층) | 2 | 0 | 0 | 0 |  |

합계: 토큰 196개 (기본 색 14 · 의미 색 58 · 숫자 124). 🔸원시값 36개 · 🔹한 화면 전용 6개 · 🔁 중복 값 51개 · ⚪ 쓰는 곳 0 5개.

### 같은 값 묶음 (색)

| 값 | 이름들 |
|---|---|
| `#ffffff` | `--iris-white` · `--color-text-on-primary` · `--color-bg-surface` · `--color-text-on-inverse` |
| `#171719` | `--iris-ink-900` · `--color-text-primary` · `--color-line-strong` · `--color-bg-inverse` |
| `#46474c` | `--iris-gray-600` · `--color-calendar-obit-dot` |
| `#fafafb` | `--iris-gray-50` · `--color-bg-row-hover` |
| `#f7f7f8` | `--iris-gray-75` · `--color-bg-subtle` · `--color-bg-row-selected` · `--color-notice-neutral-bg` |
| `#f4f4f5` | `--iris-gray-100` · `--color-bg-page` · `--color-bg-disabled` |
| `#005eeb` | `--iris-blue-500` · `--color-text-accent` · `--color-line-focus` · `--color-action-primary` · `--color-selected-line` · `--color-calendar-event-dot` |
| `#c11717` | `--iris-red-600` · `--color-text-danger` · `--color-action-negative-text` · `--color-status-danger-text` |
| `#a85000` | `--iris-orange-700` · `--color-text-warning` · `--color-status-warning-text` |
| `#ff9200` | `--iris-orange-400` · `--color-status-warning-dot` |
| `#fde2ea` | `--iris-pink-100` · `--color-ribbon-celebrate` |
| `rgba(55, 56, 60, .74)` | `--color-text-secondary` · `--color-status-neutral-text` |
| `rgba(112, 115, 124, .08)` | `--color-fill-neutral` · `--color-status-neutral-bg` |
| `rgba(112, 115, 124, .12)` | `--color-fill-assistive` · `--color-line-divider` |
| `rgba(112, 115, 124, .16)` | `--color-line-default` · `--color-line-subtle` |
| `rgba(193, 23, 23, .08)` | `--color-action-negative-bg` · `--color-status-danger-bg` · `--color-notice-danger-bg` |
| `rgba(0, 94, 235, .10)` | `--color-avatar-bg` · `--color-selected-bg-strong` |
| `rgba(0, 94, 235, .08)` | `--color-selected-bg` · `--color-notice-info-bg` |

(18묶음)

### 한 화면 전용 · 거의 안 쓰는 숫자 토큰

- 확실한 것: `--layout-cf-side · -key · -outkey · -amt · -badge`(경조사 크게 보기 한 화면), `--size-chief-rel`(상주 관계 칸). v0.4.1에서 해당 부품 CSS의 지역 변수로 옮기는 것을 제안(값은 그대로).
- 화면·부품CSS에서 한 번도 안 나온 토큰(JS·dc 쓰임은 따로 확인): `--iris-white` · `--iris-gray-600` · `--iris-gray-50` · `--iris-gray-75` · `--iris-blue-500` · `--iris-red-600` · `--iris-orange-700` · `--iris-pink-100`
- 어디에서도 안 나온 토큰: `--iris-gray-500` · `--iris-orange-400` · `--color-status-warning-dot` · `--size-chief-rel` · `--shadow-none`

## (b) 옛 이름 → 새 이름 (색 토큰 전부)

- 새 CSS 이름 = Figma 이름을 소문자·하이픈으로. 지금은 새 이름이 옛 이름을 가리킵니다(v0.4.1에서 반대로).
- '대표' = 새 이름이 직접 가리키는 옛 이름. '합침' = 같은 새 이름으로 묶인 다른 옛 이름(값이 같음).

| 옛 이름 | 새 Figma 이름 | 새 CSS 이름 | 대응 Atomic | 구분 |
|---|---|---|---|---|
| `--iris-white` | `Atomic/Common/100` | `--atomic-common-100` | — | 기본 색 → Atomic |
| `--iris-ink-900` | `Atomic/Gray/10` | `--atomic-gray-10` | — | 기본 색 → Atomic |
| `--iris-ink-700` | `Atomic/Gray/20` | `--atomic-gray-20` | — | 기본 색 → Atomic |
| `--iris-gray-500` | `Atomic/Gray/50` | `--atomic-gray-50` | — | 기본 색 → Atomic |
| `--iris-gray-600` | `Atomic/Gray/30` | `--atomic-gray-30` | — | 기본 색 → Atomic |
| `--iris-gray-50` | `Atomic/Gray/98` | `--atomic-gray-98` | — | 기본 색 → Atomic |
| `--iris-gray-75` | `Atomic/Gray/97` | `--atomic-gray-97` | — | 기본 색 → Atomic |
| `--iris-gray-100` | `Atomic/Gray/96` | `--atomic-gray-96` | — | 기본 색 → Atomic |
| `--iris-gray-150` | `Atomic/Gray/90` | `--atomic-gray-90` | — | 기본 색 → Atomic |
| `--iris-blue-500` | `Atomic/Blue/50` | `--atomic-blue-50` | — | 기본 색 → Atomic |
| `--iris-red-600` | `Atomic/Red/40` | `--atomic-red-40` | — | 기본 색 → Atomic |
| `--iris-orange-700` | `Atomic/Orange/30` | `--atomic-orange-30` | — | 기본 색 → Atomic |
| `--iris-orange-400` | `Atomic/Orange/50` | `--atomic-orange-50` | — | 기본 색 → Atomic |
| `--iris-pink-100` | `Atomic/Pink/90` | `--atomic-pink-90` | — | 기본 색 → Atomic |
| `--color-text-primary` | `Foreground/Neutral/Primary` | `--foreground-neutral-primary` | `Atomic/Gray/10` | 대표 |
| `--color-text-secondary` | `Foreground/Neutral/Secondary` | `--foreground-neutral-secondary` | `Atomic/Gray/20-a74` | 대표 |
| `--color-text-placeholder` | `Foreground/Neutral/Tertiary` | `--foreground-neutral-tertiary` | `Atomic/Gray/20-a61` | 대표 |
| `--color-text-disabled` | `Foreground/Disable/Primary` | `--foreground-disable-primary` | `Atomic/Gray/20-a28` | 대표 |
| `--color-text-on-primary` | `Foreground/Neutral/Inverse` | `--foreground-neutral-inverse` | `Atomic/Common/100` | 대표 |
| `--color-text-accent` | `Foreground/Brand/Primary` | `--foreground-brand-primary` | `Atomic/Blue/50` | 대표 |
| `--color-text-danger` | `Foreground/Negative/Primary` | `--foreground-negative-primary` | `Atomic/Red/40` | 대표 |
| `--color-text-warning` | `Foreground/Cautionary/Primary` | `--foreground-cautionary-primary` | `Atomic/Orange/30` | 대표 |
| `--color-bg-page` | `Background/Neutral/Primary` | `--background-neutral-primary` | `Atomic/Gray/96` | 대표 |
| `--color-bg-surface` | `Surface/Neutral/Primary` | `--surface-neutral-primary` | `Atomic/Common/100` | 대표 |
| `--color-bg-subtle` | `Surface/Neutral/Secondary` | `--surface-neutral-secondary` | `Atomic/Gray/97` | 대표 |
| `--color-bg-row-hover` | `Surface/Neutral/Subtle` | `--surface-neutral-subtle` | `Atomic/Gray/98` | 대표 |
| `--color-bg-row-selected` | `Surface/Neutral/Tertiary` | `--surface-neutral-tertiary` | `Atomic/Gray/97` | 대표 |
| `--color-bg-disabled` | `Surface/Disable/Primary` | `--surface-disable-primary` | `Atomic/Gray/96` | 대표 |
| `--color-bg-dim` | `Static/Neutral/Secondary` | `--static-neutral-secondary` | `Atomic/Gray/10-a40` | 대표 |
| `--color-fill-neutral` | `Surface/Inactive/Primary` | `--surface-inactive-primary` | `Atomic/Gray/50-a08` | 대표 |
| `--color-fill-nav-selected` | `Surface/Inactive/Secondary` | `--surface-inactive-secondary` | `Atomic/Gray/50-a10` | 대표 |
| `--color-fill-assistive` | `Surface/Inactive/Tertiary` | `--surface-inactive-tertiary` | `Atomic/Gray/50-a12` | 대표 |
| `--color-fill-hover-layer` | `Surface/Inactive/Subtle` | `--surface-inactive-subtle` | `Atomic/Gray/50-a05` | 대표 |
| `--color-line-divider` | `Line/Neutral/Quaternary` | `--line-neutral-quaternary` | `Atomic/Gray/50-a12` | 대표 |
| `--color-line-default` | `Line/Neutral/Tertiary` | `--line-neutral-tertiary` | `Atomic/Gray/50-a16` | 대표 |
| `--color-line-control` | `Line/Neutral/Secondary` | `--line-neutral-secondary` | `Atomic/Gray/50-a28` | 대표 |
| `--color-line-strong` | `Line/Neutral/Strong` | `--line-neutral-strong` | `Atomic/Gray/10` | 대표 |
| `--color-line-focus` | `Line/Brand/Focus` | `--line-brand-focus` | `Atomic/Blue/50` | 대표 |
| `--color-focus-ring` | `Line/Brand/Subtle` | `--line-brand-subtle` | `Atomic/Blue/50-a12` | 대표 |
| `--color-action-primary` | `Surface/Brand/Primary` | `--surface-brand-primary` | `Atomic/Blue/50` | 대표 |
| `--color-action-negative-bg` | `Surface/Negative/Primary` | `--surface-negative-primary` | `Atomic/Red/40-a08` | 합침 |
| `--color-action-negative-text` | `Foreground/Negative/Primary` | `--foreground-negative-primary` | `Atomic/Red/40` | 합침 |
| `--color-avatar-bg` | `Surface/Brand/Tertiary` | `--surface-brand-tertiary` | `Atomic/Blue/50-a10` | 합침 |
| `--color-selected-bg` | `Surface/Brand/Secondary` | `--surface-brand-secondary` | `Atomic/Blue/50-a08` | 대표 |
| `--color-selected-bg-strong` | `Surface/Brand/Tertiary` | `--surface-brand-tertiary` | `Atomic/Blue/50-a10` | 대표 |
| `--color-selected-line` | `Line/Brand/Primary` | `--line-brand-primary` | `Atomic/Blue/50` | 대표 |
| `--color-status-danger-bg` | `Surface/Negative/Primary` | `--surface-negative-primary` | `Atomic/Red/40-a08` | 대표 |
| `--color-status-danger-soft` | `Surface/Negative/Subtle` | `--surface-negative-subtle` | `Atomic/Red/40-a06` | 대표 |
| `--color-status-danger-text` | `Foreground/Negative/Primary` | `--foreground-negative-primary` | `Atomic/Red/40` | 합침 |
| `--color-status-warning-bg` | `Surface/Cautionary/Primary` | `--surface-cautionary-primary` | `Atomic/Orange/50-a12` | 대표 |
| `--color-status-warning-text` | `Foreground/Cautionary/Primary` | `--foreground-cautionary-primary` | `Atomic/Orange/30` | 합침 |
| `--color-status-positive` | `Foreground/Positive/Primary` | `--foreground-positive-primary` | `Atomic/Green/40` | 대표 |
| `--color-status-warning-badge` | `Foreground/Cautionary/Strong` | `--foreground-cautionary-strong` | `Atomic/Orange/40` | 대표 |
| `--color-status-warning-line` | `Line/Cautionary/Primary` | `--line-cautionary-primary` | `Atomic/Orange/30-a20` | 대표 |
| `--color-status-neutral-bg` | `Surface/Inactive/Primary` | `--surface-inactive-primary` | `Atomic/Gray/50-a08` | 합침 |
| `--color-bg-inverse` | `Background/Neutral/Inverse` | `--background-neutral-inverse` | `Atomic/Gray/10` | 대표 |
| `--color-text-on-inverse` | `Foreground/Neutral/Inverse` | `--foreground-neutral-inverse` | `Atomic/Common/100` | 합침 |
| `--color-text-on-inverse-muted` | `Foreground/Inactive/Inverse` | `--foreground-inactive-inverse` | `Atomic/Common/100-a60` | 대표 |
| `--color-line-today` | `Line/Neutral/Primary` | `--line-neutral-primary` | `Atomic/Gray/50-a52` | 대표 |
| `--color-line-subtle` | `Line/Neutral/Tertiary` | `--line-neutral-tertiary` | `Atomic/Gray/50-a16` | 합침 |
| `--color-status-warning-dot` | `Surface/Cautionary/Secondary` | `--surface-cautionary-secondary` | `Atomic/Orange/50` | 대표 |
| `--color-status-success-bg` | `Surface/Positive/Primary` | `--surface-positive-primary` | `Atomic/Green/30-a08` | 대표 |
| `--color-status-success-text` | `Foreground/Positive/Strong` | `--foreground-positive-strong` | `Atomic/Green/20` | 대표 |
| `--color-status-neutral-text` | `Foreground/Neutral/Secondary` | `--foreground-neutral-secondary` | `Atomic/Gray/20-a74` | 합침 |
| `--color-notice-info-bg` | `Surface/Brand/Secondary` | `--surface-brand-secondary` | `Atomic/Blue/50-a08` | 합침 |
| `--color-notice-danger-bg` | `Surface/Negative/Primary` | `--surface-negative-primary` | `Atomic/Red/40-a08` | 합침 |
| `--color-notice-warning-bg` | `Surface/Cautionary/Subtle` | `--surface-cautionary-subtle` | `Atomic/Orange/50-a10` | 대표 |
| `--color-notice-neutral-bg` | `Surface/Neutral/Secondary` | `--surface-neutral-secondary` | `Atomic/Gray/97` | 합침 |
| `--color-calendar-obit-dot` | `Surface/Neutral/Strong` | `--surface-neutral-strong` | `Atomic/Gray/30` | 대표 |
| `--color-calendar-event-dot` | `Surface/Brand/Primary` | `--surface-brand-primary` | `Atomic/Blue/50` | 합침 |
| `--color-ribbon-celebrate` | `Surface/Accent/Primary` | `--surface-accent-primary` | `Atomic/Pink/90` | 대표 |
| `--color-overlay-auth` | `Effect/Gradient-auth-overlay` (Number 컬렉션, 문자열) | (이름 안 바꿈) | — | 그라데이션이라 색 변수 불가 |

옛 색 이름 71개 중 새 이름이 생긴 것 71개, 그라데이션 1개는 숫자 쪽에 둠.

### 새로 생긴 Atomic (39개)

| Figma 이름 | CSS 이름 | 값 |
|---|---|---|
| `Atomic/Common/100` | `--atomic-common-100` | `var(--iris-white)` |
| `Atomic/Common/0` | `--atomic-common-0` | `#000000` |
| `Atomic/Gray/10` | `--atomic-gray-10` | `var(--iris-ink-900)` |
| `Atomic/Gray/20` | `--atomic-gray-20` | `var(--iris-ink-700)` |
| `Atomic/Gray/30` | `--atomic-gray-30` | `var(--iris-gray-600)` |
| `Atomic/Gray/50` | `--atomic-gray-50` | `var(--iris-gray-500)` |
| `Atomic/Gray/90` | `--atomic-gray-90` | `var(--iris-gray-150)` |
| `Atomic/Gray/96` | `--atomic-gray-96` | `var(--iris-gray-100)` |
| `Atomic/Gray/97` | `--atomic-gray-97` | `var(--iris-gray-75)` |
| `Atomic/Gray/98` | `--atomic-gray-98` | `var(--iris-gray-50)` |
| `Atomic/Blue/50` | `--atomic-blue-50` | `var(--iris-blue-500)` |
| `Atomic/Red/40` | `--atomic-red-40` | `var(--iris-red-600)` |
| `Atomic/Orange/30` | `--atomic-orange-30` | `var(--iris-orange-700)` |
| `Atomic/Orange/50` | `--atomic-orange-50` | `var(--iris-orange-400)` |
| `Atomic/Orange/40` | `--atomic-orange-40` | `#B85C00` |
| `Atomic/Pink/90` | `--atomic-pink-90` | `var(--iris-pink-100)` |
| `Atomic/Green/40` | `--atomic-green-40` | `#00BF40` |
| `Atomic/Green/20` | `--atomic-green-20` | `rgb(0, 122, 41)` |
| `Atomic/Common/100-a60` | `--atomic-common-100-a60` | `rgba(255, 255, 255, .6)` |
| `Atomic/Gray/10-a40` | `--atomic-gray-10-a40` | `rgba(23, 23, 25, .40)` |
| `Atomic/Gray/20-a74` | `--atomic-gray-20-a74` | `rgba(55, 56, 60, .74)` |
| `Atomic/Gray/20-a61` | `--atomic-gray-20-a61` | `rgba(55, 56, 60, .61)` |
| `Atomic/Gray/20-a28` | `--atomic-gray-20-a28` | `rgba(55, 56, 60, .28)` |
| `Atomic/Gray/50-a05` | `--atomic-gray-50-a05` | `rgba(112, 115, 124, .05)` |
| `Atomic/Gray/50-a08` | `--atomic-gray-50-a08` | `rgba(112, 115, 124, .08)` |
| `Atomic/Gray/50-a10` | `--atomic-gray-50-a10` | `rgba(112, 115, 124, .10)` |
| `Atomic/Gray/50-a12` | `--atomic-gray-50-a12` | `rgba(112, 115, 124, .12)` |
| `Atomic/Gray/50-a16` | `--atomic-gray-50-a16` | `rgba(112, 115, 124, .16)` |
| `Atomic/Gray/50-a28` | `--atomic-gray-50-a28` | `rgba(112, 115, 124, .28)` |
| `Atomic/Gray/50-a52` | `--atomic-gray-50-a52` | `rgba(112, 115, 124, .52)` |
| `Atomic/Blue/50-a08` | `--atomic-blue-50-a08` | `rgba(0, 94, 235, .08)` |
| `Atomic/Blue/50-a10` | `--atomic-blue-50-a10` | `rgba(0, 94, 235, .10)` |
| `Atomic/Blue/50-a12` | `--atomic-blue-50-a12` | `rgba(0, 94, 235, .12)` |
| `Atomic/Red/40-a06` | `--atomic-red-40-a06` | `rgba(193, 23, 23, .06)` |
| `Atomic/Red/40-a08` | `--atomic-red-40-a08` | `rgba(193, 23, 23, .08)` |
| `Atomic/Orange/50-a10` | `--atomic-orange-50-a10` | `rgba(255, 146, 0, .10)` |
| `Atomic/Orange/50-a12` | `--atomic-orange-50-a12` | `rgba(255, 146, 0, .12)` |
| `Atomic/Orange/30-a20` | `--atomic-orange-30-a20` | `rgba(168, 80, 0, .2)` |
| `Atomic/Green/30-a08` | `--atomic-green-30-a08` | `rgba(0, 150, 50, .08)` |

명도는 색의 HSL 밝기를 반올림해 10 단위로 맞췄습니다. 같은 색 안에서 10 단위가 겹치는 회색만 사이 값을 씁니다(96 · 97 · 98). 알파 색은 `{색}/{명도}-a{퍼센트}` (예 Gray/50-a08 = 회색 50에 8%).

## (c) 합친 것 · 따로 둔 것 · 뺀 것 · 새로 채운 것

### 합친 것 (값이 같고 쓰임도 같아서 새 이름 하나로)

| 새 이름 | 합친 옛 이름 | 이유 |
|---|---|---|
| `Foreground/Neutral/Secondary` | `--color-text-secondary` · `--color-status-neutral-text` | 값이 같은 보조 글자(.74) |
| `Foreground/Neutral/Inverse` | `--color-text-on-primary` · `--color-text-on-inverse` | 둘 다 흰 글자. 어두운 바탕/파란 바탕 위 글자 |
| `Foreground/Negative/Primary` | `--color-text-danger` · `--color-status-danger-text` · `--color-action-negative-text` | 모두 #C11717 위험 글자 |
| `Foreground/Cautionary/Primary` | `--color-text-warning` · `--color-status-warning-text` | 모두 #A85000 경고 글자 |
| `Surface/Neutral/Secondary` | `--color-bg-subtle` · `--color-notice-neutral-bg` | 모두 #F7F7F8 안내·정보 칸 |
| `Surface/Inactive/Primary` | `--color-fill-neutral` · `--color-status-neutral-bg` | 모두 회색 8% 채움(배지) |
| `Surface/Brand/Primary` | `--color-action-primary` · `--color-calendar-event-dot` | 모두 파란색 면/점 |
| `Surface/Brand/Secondary` | `--color-selected-bg` · `--color-notice-info-bg` | 모두 파란 8% (선택 · 안내) |
| `Surface/Brand/Tertiary` | `--color-selected-bg-strong` · `--color-avatar-bg` | 모두 파란 10% 연한 채움 |
| `Surface/Negative/Primary` | `--color-status-danger-bg` · `--color-action-negative-bg` · `--color-notice-danger-bg` | 모두 빨강 8% 면 |
| `Line/Neutral/Tertiary` | `--color-line-default` · `--color-line-subtle` | 값 .16 같고 둘 다 구역/패널 테두리 |

### 따로 둔 것 (값은 같거나 비슷하지만 역할이 달라서)

| 이름들 | 이유 |
|---|---|
| `--color-bg-row-selected` ↔ `--color-bg-subtle` (#F7F7F8) | 고른 줄 vs 정보 상자. 역할이 달라 Surface/Neutral/Tertiary · Secondary로 분리 |
| `--color-bg-disabled` ↔ `--color-bg-page` (#F4F4F5) | 꺼진 면 vs 페이지 바탕. Surface/Disable · Background/Neutral |
| `--color-bg-inverse` ↔ `--color-text-primary` ↔ `--color-line-strong` (#171719) | 바탕 · 글자 · 선은 쓰임이 달라 따로 (Atomic은 Gray/10 하나를 같이 씀) |
| `--color-line-focus` ↔ `--color-selected-line` (#005EEB) | 포커스 vs 고름 |
| `--color-notice-warning-bg`(.10) ↔ `--color-status-warning-bg`(.12) | 값이 달라서 그대로 둠(값을 바꾸면 화면이 바뀜) |
| `--color-fill-nav-selected`(.10) · `fill-assistive`(.12) · `line-divider`(.12) · `fill-neutral`(.08) | 값이 비슷해도 각각 화면에 쓰이므로 합치지 않음 |

### 뺀 것

- 이번에는 **하나도 안 뺌**(화면이 바뀌면 안 되고 옛 이름은 그대로 두기 때문). 뺄 후보는 v0.4.1에서: 한 화면 전용 토큰(위 🔹) → 부품 지역 변수로, 쓰는 곳 0인 토큰(위 ⚪).

### 새로 채운 것

| 항목 | 이유 |
|---|---|
| `Atomic/Common/0` (#000000) | 강의 규칙(검정 = Common/0). 지금은 로그인 그림 그라데이션 안에서만 쓰이는 값이라 연결 변수는 없음 |
| Dark 모드 칸 | 값 null로 비워 둠(다크는 범위 밖) |
| Number 컬렉션의 글자 분해값(Weight · Size · Line-height) | 줄임 표기(`700 28px/38px …`)를 쪼갠 것. 값은 그대로 |
| 상태 색(hover · pressed · disabled · focus) | **새로 만들지 않음**. 이미 있는 값만 이름을 붙임(예: hover 줄=Surface/Neutral/Subtle, 꺼짐=Disable, 포커스=Line/Brand/Focus). pressed 색은 현재 화면에 없어서 비워 둠 |

## (d) 확인 필요

1. 알파 Atomic 이름: 규칙에는 알파가 없어 `{색}/{명도}-a{퍼센트}`(예 Gray/50-a08)로 임시 지음. 이 모양으로 괜찮은지?
2. Figma Variables는 투명도 조절 없이 별칭만 되므로 알파 색마다 Atomic이 따로 필요해 알파 Atomic이 21개 늘었음. 괜찮은지, 아니면 투명도를 Figma 쪽에서 따로 다루는지?
3. Static 용도는 `Static/Neutral/Secondary`(창 뒤 어둡게, 검정 40%) 하나뿐. 이게 정말 '모드 무관 고정색'인지.
4. `Foreground/Inactive/Inverse`(흰 60%): 변형 목록에 '흐린 반전'이 없어 Inactive 역할로 둠. 이름이 맞는지.
5. `--color-text-on-primary`와 `--color-text-on-inverse`를 `Foreground/Neutral/Inverse` 하나로 합침. 다크 모드에서 달라질 수 있으니 나중에 분리할지.
6. `--color-selected-bg-strong`(칩 고름)과 `--color-avatar-bg`(프로필 동그라미)를 파랑 10% 하나로 합침. 역할이 다르다고 보면 분리.
7. `--color-line-default`와 `--color-line-subtle`(둘 다 .16)을 합침. 쓰이는 곳이 다르면 분리.
8. `--color-calendar-event-dot`(파랑)을 `Surface/Brand/Primary`에 합침. 달력 점은 따로 둘지.
9. Line/Neutral 변형 순서(Strong=검정, Primary=.52, Secondary=.28, Tertiary=.16, Quaternary=.12)는 내가 정함. 강약 기준이 맞는지.
10. `Surface/Inactive/*` 4단계(.05 · .08 · .10 · .12)에 고른 메뉴(`fill-nav-selected`)가 들어감. '비활성'과 '고름'이 섞여 있어 이름이 어색할 수 있음.
11. `Foreground/Cautionary/Strong`(#B85C00)과 `Foreground/Cautionary/Primary`(#A85000)는 비슷한 주황. 하나로 줄일 수 있는지(값을 바꾸면 화면이 바뀌므로 이번엔 유지).
12. `--color-status-positive`(#00BF40)는 배지에 안 쓰고 완료 창 체크 아이콘에만 쓰임. Foreground/Positive/Primary로 둠.
13. Green 알파의 기준 색 (0,150,50)은 단색으로 쓰이는 곳이 없어 Atomic 단색은 안 만들고 알파(Green/30-a08)만 만듦.
14. 그림자 · 테두리(안쪽 그림자) · 로그인 그라데이션 · 움직임은 Figma COLOR가 아니라 Number 컬렉션 '문자열'로 둠. Figma Effect 스타일로 바꿀 때 다시 정해야 함.
15. letter-spacing은 em 문자열 그대로(Figma는 % · px). 옮길 때 단위 변환 규칙 필요.
16. 한 화면 전용 토큰(--layout-cf-* · --size-chief-rel)을 지역 변수로 옮기는 시점: v0.4.1로 미룸. 맞는지.
17. --size-chief-rel 줄에 다른 토큰들의 주석이 엉켜 붙어 있음(주석 정리 필요, 값에는 영향 없음). 마찬가지로 --color-selected-bg-strong · --color-status-warning-badge 줄 주석도 섞여 있음.
18. 토큰 파일 머리 버전이 v1.0.6인데 스냅샷은 v1.0.16t. 머리 글만 낡은 건지 확인.
19. 옛 json(163개)은 현재 CSS와 개수가 다름(현재 196개). 옛 json은 폐기해도 되는지.
20. Figma 컬렉션의 Atomic 모드 이름을 'Default'로 둠(Semantic만 Light/Dark).
21. 쓰는 곳 수는 iris-components.css와 index.html만 센 값. 다른 화면 파일(index_*.html 등)이나 로그인 화면은 안 셌음. 0으로 나온 토큰은 지우기 전에 다시 확인 필요.


## 2026-12-04 추가 (v1.0.17a · 17r · 17x)
| 새 이름 | 값 | 왜 |
|---|---|---|
| `--text-role-page-title` | `var(--text-title-1)` | 역할별 글자(A2-2) — 24/700/32 페이지 제목 |
| `--text-role-panel-title` | `var(--text-title-2)` | 역할별 글자(A2-2) — 20/700/28 창 · 패널 제목 |
| `--text-role-card-title` | `var(--text-title-3)` | 역할별 글자(A2-2) — 18/700/26 카드 제목 |
| `--text-role-section` | `var(--text-heading)` | 역할별 글자(A2-2) — 16/700/24 칸 제목 |
| `--text-role-row-title` | `var(--text-body-strong)` | 역할별 글자(A2-2) — 16/600/24 줄 · 표 제목 |
| `--text-role-table-head` | `var(--text-label-strong)` | 역할별 글자(A2-2) — 14/600/20 표 머리 |
| `--text-role-body` | `var(--text-body)` | 역할별 글자(A2-2) — 16/400/24 본문 · 값 |
| `--text-role-label` | `var(--text-label)` | 역할별 글자(A2-2) — 14/400/20 이름표 · 보조 |
| `--text-role-badge` | `var(--text-caption)` | 역할별 글자(A2-2) — 12/600/16 배지 |
| `--text-role-btn-l` | `var(--text-body-strong)` | 역할별 글자(A2-2) — 16/600/24 버튼 L |
| `--text-role-btn-m` | `var(--text-label-strong)` | 역할별 글자(A2-2) — 14/600/20 버튼 M · S |
| `--text-role-tab` | `var(--text-body-strong)` | 역할별 글자(A2-2) — 16/600/24 탭(고름은 색 · 밑줄만) |
| `--text-role-chip` | `var(--text-label-medium)` | 역할별 글자(A2-2) — 14/500/20 칩(고름 600) |
| `--text-role-empty-title` | `var(--text-body-strong)` | 역할별 글자(A2-2) — 16/600/24 빈 상태 제목 |
| `--text-role-empty-desc` | `var(--text-label)` | 역할별 글자(A2-2) — 14/400/20 빈 상태 설명 |
| `--text-role-toast` | `var(--text-label)` | 역할별 글자(A2-2) — 14/400/20 토스트 |
| `--modal-pad-x` | `var(--space-24)` | 창 안 좌우 기준선 하나(M02, 창마다 덮어쓰기 금지) |
| `--layout-bottombar-inset` | `calc(24 + 32)` | 설정 카드형 아래 띠 글 · 버튼 끝 = 카드 안 글(F3) |

상태 색은 새 토큰 없이 있는 값으로 정함(v1.0.17z): 아이콘 버튼 올림 `--color-fill-assistive`(.12) · 누름 `--color-line-default`(.16) · 회색 텍스트 버튼 올림 `--color-fill-neutral`(.08). `--color-fill-hover-layer`(.05)는 흰 바탕에서 안 보여 아이콘 버튼에서는 쓰지 않음.


## 2026-12-04 저녁 · PC 맞추기
- `--layout-card-gap` 16 → **24**. 페이지 카드 사이는 쌓는 칸(`.iris-stack` · `.iris-home` · `.iris-set__stack` · `.iris-order__col` · `.iris-cf` · `.iris-fd__stack`)의 gap 하나로만 정함. 카드 margin으로 사이를 주지 않음(v1.0.18u PC1). 가로 사이(목록 ↔ 상세)는 16 그대로(나란히 놓는 칸).
- 모바일 `--layout-m-card-gap` 12는 v0.4.1에서.

## 2026-12-06 · UX 점검 뒤
- `Foreground/Cautionary/Strong`(`--color-status-warning-badge`) Orange/40 #B85C00 → **Orange/30 #A85000**. 연주황 바탕 위 '승인 대기' 배지 글자 대비 4.16 → 4.99(4.5 이상). v1.0.18ae UXB7.
- 왼쪽 메뉴 묶음 이름('관리') 글자 색: 자리표시 색 → 보조 글 색(.74), 대비 3.66 → 5.27.

## 2026-12-06 · 모바일(v1.0.19a~g)
- 새 토큰: `--size-line-tile` 40(줄 앞 아이콘 상자) · `--color-fill-tile` = `var(--iris-gray-100)`(#F4F4F5, 새 원시 값 아님 · 새 이름 `Surface/Neutral/Quaternary` = `--surface-neutral-quaternary`) · Button L 변형 토큰 `--btn-px`(기본 20, 모바일 [검색] 16).
- 새 부품 변형: IconTile `size="line"`(.iris-icontile--line) · ListRow `.iris-row--nav`(줄 끝 › 20) · TopBar.Mobile `.iris-m-topbar--back` · PlaceSearchField `sheet` · 레이아웃 클래스 `.iris-kinds` · `.iris-dt--stack`.
