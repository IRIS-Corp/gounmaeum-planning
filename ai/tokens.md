# 토큰 (값의 유일한 출처: `iris-ds/iris-tokens.css`)

CSS 변수 183개 · 피그마 Variables: Atomic 39 · Semantic 45 · Number 192

- 화면 · 부품은 **의미 토큰(`--color-*`, `--space-*`, `--radius-*`, `--text-*` …)만** 써요. 기본 색(`--iris-*`)은 화면에서 직접 쓰지 않아요.
- 표에 없는 값(# · rgba · 임의 px)을 만들지 않아요. 필요하면 토큰을 더하자고 보고해요.
- "새 이름" = 피그마 Variables 이름(`iris-ds/iris-tokens.semantic.css`). 지금 코드는 왼쪽 이름을 써요.


## 1. 기본 색 (primitive)

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--iris-white` | `#FFFFFF` |  |  |  |
| `--iris-ink-900` | `#171719` |  | rgb(23,23,25)  기본 글자 |  |
| `--iris-ink-700` | `#37383C` |  | rgb(55,56,60)  보조 글자 바탕색(알파로 씀) |  |
| `--iris-gray-500` | `#70737C` |  | rgb(112,115,124) 선 · 채움 바탕색(알파로 씀) |  |
| `--iris-gray-600` | `#46474C` |  | rgb(70,71,76)  캘린더 '부고' 점 |  |
| `--iris-gray-50` | `#FAFAFB` |  | rgb(250,250,251) 줄 마우스 올림 |  |
| `--iris-gray-75` | `#F7F7F8` |  | rgb(247,247,248) 고른 줄 · 정보 상자 · 파일 칸 |  |
| `--iris-gray-100` | `#F4F4F5` |  | rgb(244,244,245) 페이지 바탕 · 꺼진 버튼 |  |
| `--iris-gray-150` | `#EAEBED` |  | rgb(234,235,237) 메뉴 숫자 배지 |  |
| `--iris-blue-500` | `#005EEB` |  | rgb(0,94,235)  주 색 |  |
| `--iris-red-600` | `#C11717` |  | rgb(193,23,23) 실패 · 위험 |  |
| `--iris-orange-700` | `#A85000` |  | rgb(168,80,0)  승인 필요 글자 |  |
| `--iris-orange-400` | `#FF9200` |  | rgb(255,146,0) 승인 필요 바탕(알파로 씀) |  |
| `--iris-pink-100` | `#FDE2EA` |  | rgb(253,226,234) 축하 리본 미리보기 |  |

## 2. 의미 색 (semantic)

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--color-text-primary` | `var(--iris-ink-900)` | `#171719` |  | Semantic/Foreground/Neutral/Primary |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |  | 설명 · 이름표 · 표 머리 · 꺼진 탭 (흰 바탕 대비 5.3:1) | Semantic/Foreground/Neutral/Secondary |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` |  | 입력칸 안내 글 · 메뉴 구역 이름 | Semantic/Foreground/Neutral/Tertiary |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |  | 꺼진 버튼 글자 · 지난달 날짜 · 빈 상태 아이콘 | Semantic/Foreground/Disable/Primary |
| `--color-text-on-primary` | `var(--iris-white)` | `#FFFFFF` |  | Semantic/Foreground/Neutral/Inverse |
| `--color-text-accent` | `var(--iris-blue-500)` | `#005EEB` |  | Semantic/Foreground/Brand/Primary |
| `--color-text-danger` | `var(--iris-red-600)` | `#C11717` |  | Semantic/Foreground/Negative/Primary |
| `--color-text-warning` | `var(--iris-orange-700)` | `#A85000` |  | Semantic/Foreground/Cautionary/Primary |
| `--color-bg-page` | `var(--iris-gray-100)` | `#F4F4F5` |  | Semantic/Background/Neutral/Primary |
| `--color-bg-surface` | `var(--iris-white)` | `#FFFFFF` | 카드 · 창 · 층 · 위쪽 줄 · 메뉴 | Semantic/Surface/Neutral/Primary |
| `--color-bg-subtle` | `var(--iris-gray-75)` | `#F7F7F8` | 정보 상자 · 파일 칸 · 시작하기 단계 칸 | Semantic/Surface/Neutral/Secondary |
| `--color-bg-row-hover` | `var(--iris-gray-50)` | `#FAFAFB` |  | Semantic/Surface/Neutral/Subtle |
| `--color-bg-row-selected` | `var(--iris-gray-75)` | `#F7F7F8` |  | Semantic/Surface/Neutral/Tertiary |
| `--color-bg-disabled` | `var(--iris-gray-100)` | `#F4F4F5` |  | Semantic/Surface/Disable/Primary |
| `--color-bg-dim` | `rgba(23, 23, 25, .40)` |  | 창 · 아래 시트 뒤 | Semantic/Static/Neutral/Secondary |
| `--color-fill-neutral` | `rgba(112, 115, 124, .08)` |  | 회색 배지 · 세그먼트 통 | Semantic/Surface/Inactive/Primary |
| `--color-fill-nav-selected` | `rgba(112, 115, 124, .10)` |  | [확정] 고른 메뉴 · 지금 쪽 번호 | Semantic/Surface/Inactive/Secondary |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |  | Solid Assistive 버튼 | Semantic/Surface/Inactive/Tertiary |
| `--color-fill-hover-layer` | `rgba(112, 115, 124, .05)` |  | 투명 부품 마우스 올림(글자 버튼 · 쪽 번호) | Semantic/Surface/Inactive/Subtle |
| `--color-fill-tile` | `var(--iris-gray-100)` | `#F4F4F5` | v1.0.19a 줄 앞 아이콘 상자 바탕(v3.9 gray-surface #F4F4F5) | Semantic/Surface/Neutral/Quaternary |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |  | 표 · 목록 줄 사이 | Semantic/Line/Neutral/Quaternary |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |  | 구역 선 · 위쪽 줄 아래 · 띠 위 · 층 테두리 | Semantic/Line/Neutral/Tertiary |
| `--color-line-control` | `rgba(112, 115, 124, .28)` |  | 입력칸 · 흰 버튼 · 칩 꺼짐 · 체크 · 라디오 꺼짐 | Semantic/Line/Neutral/Secondary |
| `--color-line-strong` | `var(--iris-ink-900)` | `#171719` | 고른 탭 밑줄 2px | Semantic/Line/Neutral/Strong |
| `--color-line-focus` | `var(--iris-blue-500)` | `#005EEB` |  | Semantic/Line/Brand/Focus |
| `--color-focus-ring` | `rgba(0, 94, 235, .12)` |  | 입력칸 포커스 바깥 4px | Semantic/Line/Brand/Subtle |
| `--color-action-primary` | `var(--iris-blue-500)` | `#005EEB` |  | Semantic/Surface/Brand/Primary |
| `--color-action-negative-bg` | `rgba(193, 23, 23, .08)` |  |  | Semantic/Surface/Negative/Primary |
| `--color-action-negative-text` | `var(--iris-red-600)` | `#C11717` |  | Semantic/Foreground/Negative/Primary |
| `--color-avatar-bg` | `rgba(0, 94, 235, .10)` |  | v1.0.8 프로필 동그라미 (v3.9) | Semantic/Surface/Brand/Tertiary |
| `--color-selected-bg` | `rgba(0, 94, 235, .08)` |  |  | Semantic/Surface/Brand/Secondary |
| `--color-selected-bg-strong` | `rgba(0, 94, 235, .10)` |  | v1.0.8 상태 칩 고름 (v3.9) | Semantic/Surface/Brand/Tertiary |
| `--color-selected-line` | `var(--iris-blue-500)` | `#005EEB` | 1.5px(고르기 카드 · 라디오) / 1px(칩) | Semantic/Line/Brand/Primary |
| `--color-status-danger-bg` | `rgba(193, 23, 23, .08)` |  |  | Semantic/Surface/Negative/Primary |
| `--color-status-danger-soft` | `rgba(193, 23, 23, .06)` |  | v1.0.8 '처리할 일' 상자 (v3.9) | Semantic/Surface/Negative/Subtle |
| `--color-status-danger-text` | `var(--iris-red-600)` | `#C11717` | 송금 실패 · 한도 도달 · 반려 사유 | Semantic/Foreground/Negative/Primary |
| `--color-status-warning-bg` | `rgba(255, 146, 0, .12)` |  |  | Semantic/Surface/Cautionary/Primary |
| `--color-status-warning-text` | `var(--iris-orange-700)` | `#A85000` |  | Semantic/Foreground/Cautionary/Primary |
| `--color-status-positive` | `#00BF40` |  | v1.0.8m5 완료 창 체크 아이콘(v3.9 status-positive) — 배지에는 안 씀 | Semantic/Foreground/Positive/Primary |
| `--color-status-warning-badge` | `var(--iris-orange-700)` | `#A85000` | v1.0.18ae UXB7: #B85C00(4.16) → #A85000 · 연주황 위 4.99 | Semantic/Foreground/Cautionary/Strong |
| `--color-status-warning-line` | `rgba(168, 80, 0, .2)` |  | v1.0.8k 크게 보기 '처리할 일' 줄 사이 (v3.9) | Semantic/Line/Cautionary/Primary |
| `--color-status-neutral-bg` | `rgba(112, 115, 124, .08)` |  |  | Semantic/Surface/Inactive/Primary |
| `--color-bg-inverse` | `#171719` |  | v1.0.8t 로그인 그림 바탕(v3.9 inverse-background) | Semantic/Background/Neutral/Inverse |
| `--color-overlay-auth` | `linear-gradient(90deg, rgba(0, 0, 0, .72) 0%, rgba(0, 0, 0, .42) 55%, rgba(0, 0, 0, .18) 100%)` |  | v1.0.8t v3.9 로그인 그림 어둡게 | Effect/Gradient-auth-overlay |
| `--color-text-on-inverse` | `#FFFFFF` |  |  | Semantic/Foreground/Neutral/Inverse |
| `--color-text-on-inverse-muted` | `rgba(255, 255, 255, .6)` |  |  | Semantic/Foreground/Inactive/Inverse |
| `--letter-spacing-eyebrow` | `.88px` |  |  | Typography/Letter-spacing/Eyebrow |
| `--color-line-today` | `rgba(112, 115, 124, .52)` |  | v1.0.15i v3.9 기간 고르기 달력 오늘 둘레 1px | Semantic/Line/Neutral/Primary |
| `--color-line-subtle` | `rgba(112, 115, 124, .16)` |  | v1.0.8v v3.9 설정 옆 패널 · 고르기 상자 테두리 | Semantic/Line/Neutral/Tertiary |
| `--color-status-warning-dot` | `#FF9200` |  | v1.0.8v v3.9 탭 '설정 필요' 점(cautionary) | Semantic/Surface/Cautionary/Secondary |
| `--text-tab-large` | `700 17px/24px var(--font-family-sans)` | `700 17px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | v1.0.8w v3.9 Tab size=large(headline2 bold) · 설정 탭 | Typography/Style/Tab-Large |
| `--color-status-success-bg` | `rgba(0, 150, 50, .08)` |  | v1.0.8t v3.9 ContentBadge green 8% · 완료만 | Semantic/Surface/Positive/Primary |
| `--color-status-success-text` | `rgb(0, 122, 41)` |  | v1.0.8t v3.9 --irx-st-ok | Semantic/Foreground/Positive/Strong |
| `--color-status-neutral-text` | `rgba(55, 56, 60, .74)` |  | 나머지 모든 상태 | Semantic/Foreground/Neutral/Secondary |
| `--color-notice-info-bg` | `rgba(0, 94, 235, .08)` |  |  | Semantic/Surface/Brand/Secondary |
| `--color-notice-danger-bg` | `rgba(193, 23, 23, .08)` |  |  | Semantic/Surface/Negative/Primary |
| `--color-notice-warning-bg` | `rgba(255, 146, 0, .10)` |  |  | Semantic/Surface/Cautionary/Subtle |
| `--color-notice-neutral-bg` | `var(--iris-gray-75)` | `#F7F7F8` |  | Semantic/Surface/Neutral/Secondary |
| `--color-calendar-obit-dot` | `var(--iris-gray-600)` | `#46474C` | 부고 점 | Semantic/Surface/Neutral/Strong |
| `--color-calendar-event-dot` | `var(--iris-blue-500)` | `#005EEB` | 경사 점 | Semantic/Surface/Brand/Primary |
| `--color-ribbon-celebrate` | `var(--iris-pink-100)` | `#FDE2EA` |  | Semantic/Surface/Accent/Primary |

## 3. 글자

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--font-family-sans` | `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |  |  | Typography/Family/Sans |
| `--font-family-serif` | `"Noto Serif KR", "Nanum Myeongjo", serif` |  | 부고장 내용에만 | Typography/Family/Serif |
| `--font-weight-regular` | `400` |  |  | Typography/Weight/Regular |
| `--font-weight-medium` | `500` |  | 펼친 메뉴 이름에만 | Typography/Weight/Medium |
| `--font-weight-semibold` | `600` |  |  | Typography/Weight/Semibold |
| `--font-weight-bold` | `700` |  |  | Typography/Weight/Bold |
| `--text-display` | `700 28px/38px var(--font-family-sans)` | `700 28px/38px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 큰 숫자 · 로그인 제목 | Typography/Style/Display |
| `--text-title-1` | `700 24px/32px var(--font-family-sans)` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 화면 제목 · 완료 제목 | Typography/Style/Title-1 |
| `--text-title-2` | `700 20px/28px var(--font-family-sans)` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 상세 제목 · 창 제목 | Typography/Style/Title-2 |
| `--text-title-3` | `700 18px/26px var(--font-family-sans)` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 카드 제목 · 요약 머리 · 모바일 위 줄 | Typography/Style/Title-3 |
| `--text-title-3-semibold` | `600 18px/26px var(--font-family-sans)` | `600 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | v1.0.8l 필터 층 제목 (v3.9) | Typography/Style/Title-3-Semibold |
| `--text-label-medium` | `500 14px/20px var(--font-family-sans)` | `500 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | v1.0.8l 필터 층 칩 (v3.9) | Typography/Style/Label-Medium |
| `--text-heading` | `700 16px/24px var(--font-family-sans)` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 구역 제목 · 달력 월 | Typography/Style/Heading |
| `--text-body-strong` | `600 16px/24px var(--font-family-sans)` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 줄 제목 · 폼 이름표 · Large 버튼 · 탭 | Typography/Style/Body-Strong |
| `--text-body` | `400 16px/24px var(--font-family-sans)` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 값 · 본문 · 입력 글자 | Typography/Style/Body |
| `--text-nav` | `500 16px/24px var(--font-family-sans)` | `500 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | [확정] 펼친 메뉴 이름(고르면 600) | Typography/Style/Nav |
| `--text-label-strong` | `600 14px/20px var(--font-family-sans)` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | Medium·Small 버튼 · 글자 링크 · 표 머리 · 칩 | Typography/Style/Label-Strong |
| `--text-label` | `400 14px/20px var(--font-family-sans)` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 설명 · 보조 · 값 줄 이름표 · 날짜 | Typography/Style/Label |
| `--text-label-emphasis` | `700 14px/20px var(--font-family-sans)` | `700 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | v1.0.1 · D-day 7일 안(검정) | Typography/Style/Label-Emphasis |
| `--letter-spacing-display` | `-0.02em` |  | v1.0.8 v3.9 측정: 28 → -0.56 | Typography/Letter-spacing/Display |
| `--letter-spacing-title-1` | `-0.023em` |  | 24 → -0.552 | Typography/Letter-spacing/Title-1 |
| `--letter-spacing-title-3` | `-0.012em` |  | 18 → -0.216 | Typography/Letter-spacing/Title-3 |
| `--letter-spacing-body` | `-0.012em` |  | 16 → -0.192 | Typography/Letter-spacing/Body |
| `--letter-spacing-label` | `-0.008em` |  | 14 → -0.112 | Typography/Letter-spacing/Label |
| `--letter-spacing-caption` | `-0.004em` |  | 12 → -0.048 | Typography/Letter-spacing/Caption |
| `--letter-spacing-strong` | `0` |  | v1.0.8l 16/600 목록 제목 · 카드 머리 (v3.9 normal) | Typography/Letter-spacing/Strong |
| `--letter-spacing-badge` | `0.0252em` |  | v1.0.8l 배지 12 → 0.302 (홈 · 크게 보기) | Typography/Letter-spacing/Badge |
| `--letter-spacing-bell` | `0.0311em` |  | v1.0.8l 종 숫자 12 → 0.373 | Typography/Letter-spacing/Bell |
| `--letter-spacing-text-btn` | `0.0145em` |  | v1.0.8l Text 버튼 14 → 0.203 | Typography/Letter-spacing/Text-Btn |
| `--letter-spacing-popover-title` | `-0.0107em` |  | v1.0.8l 필터 층 제목 18 → -0.192 | Typography/Letter-spacing/Popover-Title |
| `--letter-spacing-chip` | `0.0096em` |  | v1.0.8l 경조사 등록 칩 16 → 0.154 · 14 → 0.134 | Typography/Letter-spacing/Chip |
| `--letter-spacing-title-detail` | `-0.0194em` |  | v1.0.8k 경조사 크게 보기 제목 24 → -0.466 (v3.9) | Typography/Letter-spacing/Title-Detail |
| `--text-count` | `600 12px/20px var(--font-family-sans)` | `600 12px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | v1.0.8 숫자 배지 20 | Typography/Style/Count |
| `--text-caption` | `600 12px/16px var(--font-family-sans)` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 배지 · 접힌 메뉴 이름 · 요일 · 구역 이름 | Typography/Style/Caption |
| `--text-role-page-title` | `var(--text-title-1)` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 24/700/32 페이지 제목 | Typography/Role/Page-Title |
| `--text-role-panel-title` | `var(--text-title-2)` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 20/700/28 창 · 패널 제목 | Typography/Role/Panel-Title |
| `--text-role-card-title` | `var(--text-title-3)` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 18/700/26 카드 제목 | Typography/Role/Card-Title |
| `--text-role-section` | `var(--text-heading)` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 16/700/24 칸 제목 | Typography/Role/Section |
| `--text-role-row-title` | `var(--text-body-strong)` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 16/600/24 줄 · 표 제목 | Typography/Role/Row-Title |
| `--text-role-table-head` | `var(--text-label-strong)` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 14/600/20 표 머리 | Typography/Role/Table-Head |
| `--text-role-body` | `var(--text-body)` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 16/400/24 본문 · 값 | Typography/Role/Body |
| `--text-role-label` | `var(--text-label)` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 14/400/20 이름표 · 보조 | Typography/Role/Label |
| `--text-role-badge` | `var(--text-caption)` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 12/600/16 배지 | Typography/Role/Badge |
| `--text-role-btn-l` | `var(--text-body-strong)` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 16/600/24 버튼 L | Typography/Role/Btn-L |
| `--text-role-btn-m` | `var(--text-label-strong)` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 14/600/20 버튼 M · S | Typography/Role/Btn-M |
| `--text-role-tab` | `var(--text-body-strong)` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 16/600/24 탭(고름은 색 · 밑줄만) | Typography/Role/Tab |
| `--text-role-chip` | `var(--text-label-medium)` | `500 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 14/500/20 칩(고름 600) | Typography/Role/Chip |
| `--text-role-empty-title` | `var(--text-body-strong)` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 16/600/24 빈 상태 제목 | Typography/Role/Empty-Title |
| `--text-role-empty-desc` | `var(--text-label)` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 14/400/20 빈 상태 설명 | Typography/Role/Empty-Desc |
| `--text-role-toast` | `var(--text-label)` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` | 14/400/20 토스트 | Typography/Role/Toast |

## 4. 여백 (4 단위 + 2·6)

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--space-2` | `2px` |  |  | Space/2 |
| `--space-12` | `12px` |  |  | Space/12 |
| `--space-32` | `32px` |  |  | Space/32 |

## 5. 모서리 (높이 사다리)

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--radius-xxs` | `2px` |  | v1.0.8 진행 막대 칸 | Radius/Xxs |
| `--radius-badge-s` | `4px` |  | v1.0.10r 작은 배지 20(v3.9 '기본' 칩) | Radius/Badge-S |
| `--radius-xs` | `5px` |  | 체크박스 | Radius/Xs |
| `--radius-sm` | `6px` |  | 배지 · XSmall 버튼(28) | Radius/Sm |
| `--radius-md` | `8px` |  | Small 버튼(32) · 칩 · 쪽 번호 · 목록 줄 올림 바탕 · 세그먼트 칸 | Radius/Md |
| `--radius-lg` | `10px` |  | Medium 버튼(40) · 찾기칸 · 카드 안 상자 · 떠 있는 층 · 고르기 카드 · 세그먼트 통 · 메뉴 줄 | Radius/Lg |
| `--radius-xl` | `12px` |  | Large 버튼(48) · 입력칸(48) · 카드 · 상세 패널 · 창 | Radius/Xl |
| `--radius-2xl` | `16px` |  | 모바일 아래 시트 위 모서리만 | Radius/2xl |
| `--radius-full` | `9999px` |  |  | Radius/Full |

## 6. 높이

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--size-control-l` | `48px` |  | Large 버튼 · 입력칸 | Size/Control-L |
| `--size-control-m` | `40px` |  | Medium 버튼 · 찾기칸 · 세그먼트 통 · 메뉴 줄 · 아이콘 버튼 M | Size/Control-M |
| `--size-control-s` | `32px` |  | Small 버튼 · 칩 · 쪽 번호 · 아이콘 버튼 S · 세그먼트 칸 · 누르는 상자 | Size/Control-S |
| `--size-control-xs` | `28px` |  | XSmall 버튼 | Size/Control-Xs |
| `--size-badge` | `24px` |  |  | Size/Badge |
| `--size-check` | `20px` |  | 체크박스 · 라디오 (누르는 상자 32, 모바일 44) | Size/Check |
| `--size-touch-mobile` | `44px` |  |  | Size/Touch-Mobile |
| `--size-count` | `20px` |  |  | Size/Count |
| `--size-seg-item` | `92px` |  |  | Size/Seg-Item |
| `--size-chief-rel` | `140px` |  | v1.0.8i 상주 관계 칸 (v3.9) | Size/Chief-Rel |
| `--size-rail-item` | `56px` |  | v1.0.8 오른쪽 아이콘 줄 칸 | Size/Rail-Item |
| `--size-cal-cell` | `44px` |  | v1.0.8 캘린더 날짜 칸 36 + 점 줄 | Size/Cal-Cell |
| `--size-stat` | `96px` |  | v1.0.8 홈 요약 칸 | Size/Stat |
| `--size-line-tile` | `40px` |  | v1.0.19a 줄 앞 아이콘 상자(v3.9 lineTile 40 · 모바일 내 신청 줄) | Size/Line-Tile |
| `--layout-topbar-search` | `280px` |  | v1.0.8 위쪽 줄 찾기칸 | Layout/Topbar-Search |
| `--layout-cf-side` | `360px` |  |  | Layout/Cf-Side |

## 7. 그림자 · 테두리

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--shadow-none` | `none` |  | 카드 · 패널: 그림자 · 테두리 없음 | Effect/Shadow-None |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |  | 떠 있는 층 · 창 · 떠 있는 캘린더 | Effect/Shadow-Floating |
| `--shadow-knob` | `0 1px 2px rgba(23, 23, 25, .24)` |  | 스위치 손잡이 | Effect/Shadow-Knob |
| `--border-control` | `inset 0 0 0 1px var(--color-line-control)` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |  | Effect/Border-Control |
| `--border-selected` | `inset 0 0 0 1.5px var(--color-selected-line)` | `inset 0 0 0 1.5px #005EEB` |  | Effect/Border-Selected |
| `--border-focus` | `inset 0 0 0 1px var(--color-line-focus), 0 0 0 4px var(--color-focus-ring)` | `inset 0 0 0 1px #005EEB, 0 0 0 4px rgba(0, 94, 235, .12)` |  | Effect/Border-Focus |

## 8. 움직임 · 쌓임

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--motion-fast` | `120ms ease` |  | 투명도 | Motion/Fast |
| `--motion-base` | `150ms ease` |  | 색 · 바탕 | Motion/Base |
| `--motion-slow` | `220ms cubic-bezier(.2, 0, 0, 1)` |  | 폭(메뉴 접기 · 패널) | Motion/Slow |
| `--motion-tooltip-delay` | `300ms` |  | 툴팁 뜨기 전 기다림 · v1.0.4 | Motion/Tooltip-Delay |
| `--z-sticky` | `30` |  | 진행 표시 · 아래 고정 띠 · 표 머리 | Z-index/Sticky |
| `--z-header` | `40` |  |  | Z-index/Header |
| `--z-drawer` | `900` |  | 떠 있는 캘린더 칸 | Z-index/Drawer |
| `--z-popover` | `1000` |  | 필터 · 기간 · 메뉴 · 알림 · 프로필 층 | Z-index/Popover |
| `--z-modal` | `1300` |  | 창 · 아래 시트 | Z-index/Modal |
| `--z-toast` | `1400` |  |  | Z-index/Toast |

## 9. 화면 틀

| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |
|---|---|---|---|---|
| `--layout-snb` | `240px` |  |  | Layout/Snb |
| `--layout-topbar` | `64px` |  |  | Layout/Topbar |
| `--layout-rail` | `84px` |  |  | Layout/Rail |
| `--layout-main-padding` | `24px` |  |  | Layout/Main-Padding |
| `--layout-detail-panel` | `440px` |  | 임직원 · 거래처 · 조직. 경조사 · 화환은 목록:상세 = 4:6 | Layout/Detail-Panel |
| `--layout-form` | `720px` |  |  | Layout/Form |
| `--layout-bottombar` | `80px` |  |  | Layout/Bottombar |
| `--layout-bottombar-inset` | `calc(var(--layout-main-padding) + var(--space-32))` | `calc(24px + 32px)` | v1.0.17r F3 카드형 띠 안쪽 = 본문 여백 24 + 설정 카드 안쪽 32 → 띠 글 · 버튼 끝 = 카드 안 글 끝 | Layout/Bottombar/Inset |
| `--layout-modal-s` | `480px` |  |  | Layout/Modal-S |
| `--modal-pad-x` | `var(--space-24)` |  | v1.0.17x M02 창 안 좌우 기준선 하나(제목 · 본문 · 버튼 줄 · 닫기 ✕ 아이콘 끝) | Layout/Modal/Pad-X |
| `--layout-popover-filter` | `360px` |  |  | Layout/Popover-Filter |
| `--layout-auth-column` | `480px` |  |  | Layout/Auth-Column |
| `--layout-m-frame` | `390px` |  |  | Layout/M-Frame |
| `--layout-m-topbar` | `56px` |  |  | Layout/M-Topbar |
