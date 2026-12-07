# IRIS 디자인 시스템 v1.0.8l

- 작성: 2026-11-29 · 대상: IRIS 고운마음 기업 경조사 운영 콘솔(데스크톱 · 모바일 390)
- 출처: `docs/IRIS-v39-기준.md`(11/18~11/27 결정 전부), 컴포넌트 시트 v3.9, 실제 화면 값 측정(1644 폭 21개 화면), 사용자 결정 기록
- 이 문서가 디자인과 개발의 **유일한 기준**입니다. 단, 보이는 모양은 **콘솔 v3.9 화면이 기준**입니다(2026-11-29 사용자 결정). 이 문서 값이 v3.9와 다르면 v3.9 값으로 고칩니다(v1.0.8부터 묶음마다).
- 바탕: IRIS 자체 토큰 · 부품입니다. 값은 `iris-tokens.css`, 모양은 `iris-components.css`, 동작 · 접근성 · 키보드는 `iris-ds/components/`의 IRIS 부품이 맡습니다. 바깥 디자인 시스템의 스타일 · 값 · 불러오기는 0입니다.
- 출처 표기: 일부 부품의 동작 구조는 Wanted Montage(montage-web, MIT License) 기반입니다. 각 부품 파일 머리 표기와 `LICENSE-montage.txt`에 남깁니다(12절).
- 값은 모두 `iris-tokens.css` · `iris-tokens.json`의 토큰 이름으로 씁니다. 숫자를 화면 코드에 직접 쓰지 않습니다.
- 표시: **[D1~D7]** = 2026-11-29 확정한 결정(아래 0절) · **[제안]** = 기준 문서에 없던 값을 지금 화면 값으로 채운 것
- 함께 주는 파일: `iris-tokens.css`(값) · `iris-tokens.json`(같은 값, 표준 토큰 형식) · `iris-components.css`(부품 코드) · `iris-ds-sheet.html`(부품 시트 — 브라우저로 열어 확인, 부품 js · css만 불러 혼자 열림 · v1.0.20j 판: 부품 62개 전부 · 토큰 216개 지금 값) · `components/`(IRIS 부품 62개 + 공통 `_core.js`) · `LICENSE-montage.txt`(원본 MIT 전문)

---

## 0. 확정한 결정 (2026-11-29 · 추천안으로 확정)

| # | 무엇 | 예전(섞여 있음) | 확정 |
|---|---|---|---|
| D1 | 카드 모서리 | 12 · 16(경조사 흰 카드 · 조직 패널 · 모바일 카드 · 완료 카드) | **12 하나** (모바일 아래 시트 위 모서리만 16) |
| D2 | '고름' 연파랑 | .06(고르기 카드) · .08(칩) · .10(상태 칩) | **.08 하나** · v1.0.8: 상태 칩 .10(v3.9) `selected-bg-strong` |
| D3 | 칩 글자 | 14/500, 고르면 600(폭 흔들림) | **14/600 고정** · v1.0.8: 상태 칩(`Chip variant="count"`)만 v3.9대로 꺼짐 14/500 회색 + 선 .16 / 켬 14/600 파랑 + 바탕 .10, 숫자 14/700 상태 색 |
| D4 | 창 폭 | 480 · 560(튜토리얼) · 640 | v1.0.8h v3.9로 되돌림: **480 · 560 · 640** (560 = 화환 바꾸기 · 결제 수단 바꾸기) |
| D5 | 아이콘 버튼 | 32 · 36(메뉴 · 머리) · 40 | **40 · 32 두 개** · v1.0.8: M 모서리 **6**(v3.9) · 캘린더 머리 아이콘 14 |
| D6 | 메뉴 줄 | 40 · 모서리 6 · 고른 바탕 .12(펼침) / .10(접힘) · 글자 16/500 | v1.0.8 v3.9로 되돌림: **40 · 모서리 6 · 고른 바탕 .12 · 꺼짐 16/500 .74, 고름 16/600 검정** |
| D7 | 안내 상자 · 정보 상자 모서리 | 12 | **10** (카드 안 상자 = 10 사다리) |

**사용자 결정 4 (2026-11-30 고침):** 반입 제한은 고를 때 처리. 배송 뒤 문제는 콘솔에서 다루지 않음(고운마음이 전화로 처리) — 배송 문제 상태 · 배송지 고치기 없음. 신청이 끝난 화환은 화환 줄(접수 · 배송 중 · 배송 완료)의 텍스트 버튼 [문의하기]로만 묻습니다.

---

## 1. 원칙

1. **한 곳에서 정하고 어디서나 같게.** 값은 토큰 → 부품 → 화면 순서로만 흐릅니다. 화면에서 부품 모양을 덮어쓰지 않습니다(덧씌우기 0).
2. **같은 모양 = 같은 부품.** 비슷한 모양을 새로 그리지 않습니다. 필요한 차이는 부품 속성(크기 · 밀도 · 종류)으로만 만듭니다.
3. **내가 할 일만 색.** 상태 색은 빨강(실패) · 주황(승인 필요) · 회색(나머지) 3가지뿐입니다.
4. **파랑은 아껴서.** 한 화면에 Solid Primary는 메뉴 [+ 경조사 등록] + 그 화면 핵심 동작 1개까지(창 · 시트 안은 그 안에서 1개). 예외: 거래처 화환 발송 화면 3개.
5. **글자는 왼쪽, 금액은 오른쪽.** 가운데 정렬은 빈 상태 · 완료 화면 · 버튼 글자 · 'n건 더 보기'만.
6. **기준 폭 1600×1000.** 1280 이상 데스크톱, 768 이하 모바일(390×844). 가로 스크롤 0, 글자 겹침 0, 12px 미만 글자 0.

---

## 2. 토큰

### 2-1. 색

**기본 색**

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--iris-ink-900` | #171719 | 기본 글자 |
| `--iris-blue-500` | #005EEB | 주 색(주 버튼 · 고름 · 포커스) |
| `--iris-red-600` | #C11717 | 실패 · 위험 |
| `--iris-orange-700` / `-400` | #A85000 / #FF9200 | 승인 필요(글자 / 바탕 알파) |
| `--iris-gray-50 / 75 / 100 / 150` | #FAFAFB / #F7F7F8 / #F4F4F5 / #EAEBED | 줄 올림 / 고른 줄 · 정보 상자 / 페이지 바탕 / 메뉴 숫자 배지 |
| `--iris-gray-500` | #70737C | 선 · 채움(알파로만 씀) |
| `--iris-gray-600` | #46474C | 캘린더 '부고' 점 |
| `--iris-pink-100` | #FDE2EA | 축하 리본 미리보기 |

**의미 색** (화면 코드는 이것만 씁니다)

| 묶음 | 토큰 → 값 |
|---|---|
| 글자 | `text-primary` #171719 · `text-secondary` rgba(55,56,60,.74) · `text-placeholder` .61 · `text-disabled` .28 · `text-on-primary` 흰 · `text-accent` 파랑 · `text-danger` 빨강 · `text-warning` #A85000 |
| 바탕 | `bg-page` #F4F4F5 · `bg-surface` 흰 · `bg-subtle` #F7F7F8 · `bg-row-hover` #FAFAFB · `bg-row-selected` #F7F7F8 · `bg-disabled` #F4F4F5 · `bg-dim` rgba(23,23,25,.40) |
| 채움 | `fill-neutral` rgba(112,115,124,.08) · `fill-nav-selected` .10 · `fill-assistive` .12 · `fill-hover-layer` .05 |
| 선 | `line-divider` .12(줄 사이) · `line-default` .16(구역 · 층 테두리 · 띠 위) · `line-control` .28(입력칸 · 흰 버튼 · 꺼진 체크) · `line-strong` #171719(고른 탭 2px) · `line-focus` 파랑 + `focus-ring` rgba(0,94,235,.12) |
| 고름 | `selected-bg` rgba(0,94,235,.08) [D2] · `selected-line` 파랑 |
| 상태 | 빨강 `status-danger` .08 바탕 + #C11717 · 주황 `status-warning` rgba(255,146,0,.12) + #A85000 · 회색 `status-neutral` .08 + .74 |
| 안내 상자 | 정보 rgba(0,94,235,.08) · 막힘 rgba(193,23,23,.08) · 주의 rgba(255,146,0,.10) · 보통 #F7F7F8 |

- 검정 채움 버튼 · 보라 · 초록 · 파랑 배지는 쓰지 않습니다.
- 날짜 · D-day 글자에는 빨강을 쓰지 않습니다.

### 2-2. 글자 (12단계)

글꼴: Pretendard(없으면 시스템 고딕). 명조(Noto Serif KR)는 부고장 내용에만 씁니다. 숫자 · 금액은 `font-variant-numeric: tabular-nums`.

| 토큰 | 크기/줄 높이 · 굵기 | 쓰는 곳 |
|---|---|---|
| `text-display` | 28/38 · 700 | 큰 숫자(리포트 · 요약) · 로그인 제목 |
| `text-title-1` | 24/32 · 700 | 화면 제목(위쪽 줄) · 홈 인사말 · 완료 제목 |
| `text-title-2` | 20/28 · 700 | 상세 제목 · 창 제목 · 합계 금액 |
| `text-title-3` | 18/26 · 700 | 카드 제목 · 주문 요약 머리 · 알림 층 머리 · 모바일 위 줄 제목 |
| `text-heading` | 16/24 · 700 | 카드 안 구역 제목 · 달력 월 · 보낼 것 카드 제목 |
| `text-body-strong` | 16/24 · 600 | 줄 제목(표 첫 칸 · 목록 줄) · 폼 · 창 이름표 · Large 버튼 · 탭 · 진행 표시 이름 |
| `text-body` | 16/24 · 400 | 값 · 본문 · 입력 글자 · 안내 글 |
| `text-nav` | 16/24 · 500 | 펼친 메뉴 이름(고르면 600) [D6] |
| `text-label-strong` | 14/20 · 600 | Medium · Small 버튼 · 글자 링크 · 표 머리 · 칩 [D3] · 날짜 줄 제목 |
| `text-label` | 14/20 · 400 | 설명 · 둘째 줄 · 값 줄 이름표 · 날짜 · 시각 · 도움말 |
| `text-label-emphasis` | 14/20 · 700 | (v1.0.8부터 D-day에 안 씀 — v3.9는 7일 안 14/600 검정, 그 밖 14/600 회색) |
| `text-caption` | 12/16 · 600 | 배지 · 접힌 메뉴 이름 · 모바일 탭 이름 · 요일 · 메뉴 구역 이름 · 알림 묶음 머리 |

**역할별 글자(v1.0.17a)** — 부품 · 화면 클래스는 역할 이름(`--text-role-*`)을 씁니다. 값은 위 단계를 가리킵니다.

| 역할 토큰 | 값 | 역할 |
|---|---|---|
| `text-role-page-title` | 24/700/32 | 페이지 제목 |
| `text-role-panel-title` | 20/700/28 | 창 · 패널 제목 · 크게 보기 금액 |
| `text-role-card-title` | 18/700/26 | 카드 제목(경조사 등록 단계 카드 포함) |
| `text-role-section` | 16/700/24 | 칸 제목 |
| `text-role-row-title` | 16/600/24 | 줄 · 표 제목 · 진행 표시 · 요약 항목 · 사람 이름 |
| `text-role-table-head` | 14/600/20 | 표 머리 |
| `text-role-body` | 16/400/24 | 본문 · 값 |
| `text-role-label` | 14/400/20 | 이름표 · 보조 · 안내 띠 설명 |
| `text-role-badge` | 12/600/16 | 배지 |
| `text-role-btn-l` · `-btn-m` | 16/600/24 · 14/600/20 | 버튼 L · M(S) |
| `text-role-tab` | 16/600/24 | 탭(고름은 색 · 밑줄만 — 알림 탭도 같음) |
| `text-role-chip` | 14/500/20 | 칩(고름 600) |
| `text-role-empty-title` · `-empty-desc` | 16/600/24 · 14/400/20 | 빈 상태 |
| `text-role-toast` | 14/400/20 | 토스트 |

- 필수 칸 남음(아래 띠): 검정 글자 버튼 쓰지 않음 — 이름표(14/400 회색) + 파랑 [입력 ›].
- 이 12단계 밖의 조합(예: 14/24, 16/22, 12/20)은 쓰지 않습니다.
- 한 카드 안에서 아래 단계 글자가 위 단계보다 크거나 같으면 안 됩니다(금액 숫자 제외).
- 고르기 부품(칩 · 탭 · 세그먼트 · 고르기 카드)은 켜짐 · 꺼짐에서 크기 · 굵기가 같습니다. 색 · 바탕 · 선만 바뀝니다.

### 2-3. 여백

간격 단계: **2 · 4 · 6 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80** (`--space-*`). 이 밖의 값은 쓰지 않습니다.

| 자리 | 값 |
|---|---|
| 본문 안쪽 · 카드 안쪽 | 24 |
| 카드 사이 | 16 (모바일 12) |
| 카드 안 구역 사이 | 24 + 1px `line-default` |
| 패널 안 흰 상자(임직원 · 거래처 상세) | 안쪽 20 · 사이 12 |
| 폼 · 창: 이름표 → 칸 / 칸 → 다음 이름표 | 8 / 24 |
| 버튼 사이 · 칩 사이 · 찾기칸 → 버튼 | 8 |
| 아이콘 → 글자 | 8 (글자 링크 4) |
| 목록 줄 위아래 안쪽 | 16 (줄 안 첫째 · 둘째 줄 사이 4) |
| 카드 제목 → 첫 줄 | 8 (+ 첫 줄 위 16) |
| 모바일 본문 좌우 · 카드 안쪽 | 20 |

### 2-4. 모서리 (높이 사다리)

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `radius-xs` | 5 | 체크박스 |
| `radius-sm` | 6 | 배지 · XSmall 버튼(28) |
| `radius-md` | 8 | Small 버튼(32) · 칩 · 쪽 번호 · 세그먼트 칸 · 목록 줄 올림 바탕 · 아이콘 버튼 S |
| `radius-lg` | 10 | Medium 버튼(40) · 찾기칸 · 아이콘 버튼 M · 메뉴 줄 · 카드 안 상자 · 안내 상자 [D7] · 떠 있는 층 · 고르기 카드 · 세그먼트 통 |
| `radius-xl` | 12 | Large 버튼(48) · 입력칸(48) · 카드 [D1] · 상세 패널 · 창 |
| `radius-2xl` | 16 | 모바일 아래 시트 위 모서리 |
| `radius-full` | 9999 | 동그라미(라디오 · 숫자 배지 · 점 · 스위치 · 프로필 · 진행 막대) |

### 2-5. 높이 · 크기

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `size-control-l` | 48 | Large 버튼 · 입력칸 · 고르기 · 날짜 · 시각 칸 |
| `size-control-m` | 40 | Medium 버튼 · 찾기칸 · 세그먼트 통 · 메뉴 줄 · 아이콘 버튼 M |
| `size-control-s` | 32 | Small 버튼 · 칩 · 쪽 번호 · 아이콘 버튼 S · 세그먼트 칸 · 체크 누르는 상자 |
| `size-control-xs` | 28 | XSmall 버튼 |
| `size-badge` | 24 | 배지 |
| `size-check` | 20 | 체크박스 · 라디오 |
| `size-touch-mobile` | 44 | 모바일 누르는 영역 최소 |

아이콘: 16(글자 14 옆 · 글자 링크 · 버튼 M/S) · 20(입력칸 · 창 ✕ · 안내 상자 · 펼친 메뉴) · 24(접힌 메뉴 · 모바일 탭 · 오른쪽 아이콘 줄) · 32(알림 아이콘 원 · 빈 상태) · 40/48(요약 칸 그림 · 일러스트). 선 아이콘(stroke 1.6)만 씁니다.

아이콘 목록(v1.0.9j · v3.9 원본, 스프라이트 이름 = v3.9 원본 이름 · 쓰는 곳):
- **출처 · 라이선스**: 콘솔 v3.9가 쓰던 SVG path 그대로. `iris-ds/iris-bundle.js`의 ICON_DATA(기반 디자인 시스템 아이콘 묶음 — 라이선스 · 출처는 `iris-ds/NOTICE.md`) + v3.9 소스 `_regIcons()`의 IRIS 전용 아이콘 + v3.9 ext 필터 '초기화' 아이콘. viewBox 24 · 채운 면(fill currentColor) 또는 선 1.8. 새로 그린 아이콘 없음(단, `i-sidebar` 메뉴 접기는 v3.9에 없는 버튼이라 예전 그림 그대로).
- i-home = home(홈) · i-cal-heart = iris-cal-heart(임직원 경조사) · i-gift = iris-gift(거래처 화환 발송) · i-chart = clock(리포트 · 내역) · i-users · i-person = person(임직원) · i-building = company(거래처) · i-gear = setting(설정)
- i-cal · i-calendar = calendar(캘린더 · 날짜 칸) · i-clock = clock(시각 · 마감) · i-search = search · i-filter = filter · i-funnel = iris-funnel · i-sliders = iris-sliders · i-folder = iris-folder · i-reset = reset(초기화) · i-bell = bell · i-bookmark = bookmark(사용 가이드)
- i-plus = plus · i-x = close · i-check = check · i-chev = chevron-right · i-chev-l = chevron-left · i-chev-down = chevron-down · i-chev-up = chevron-up · i-dots = more-horizontal · i-arrow-ur = arrow-up-right(크게 보기) · i-pencil = pencil · i-down = download · i-up = upload · i-file = line-document-text · i-send = send · i-tag = line-tag · i-play = play · i-list = list-category
- i-info = circle-info · i-alert · i-alert-fill = circle-exclamation-fill(막힘) · i-warn-fill = triangle-exclamation-fill(주의) · i-check-fill = circle-check-fill · i-close-fill = circle-close-fill · i-sparkle = sparkle-fill(튜토리얼 도움말)
- 색: 메뉴 = 고른 것 검정(text-primary) · 나머지 회색(text-secondary .74). 크기는 위 표(16 · 20 · 24 …).

### 2-6. 그림자 · 테두리 · 움직임 · 쌓임

- 카드 · 패널 · 표: 그림자 · 테두리 없음(회색 바탕 위 흰 카드로 구분).
- 떠 있는 것(층 · 창 · 떠 있는 캘린더): `shadow-floating` 0 8px 24px rgba(23,23,25,.12) + 1px `line-default`.
- 테두리는 안쪽 그림자로 그립니다(`border-control` · `border-selected` 1.5px · `border-focus`). 레이아웃이 흔들리지 않습니다.
- 움직임: 색 · 바탕 150ms · 투명도 120ms · 폭(메뉴 접기 · 패널) 220ms.
- 쌓임: 띠 30 · 위쪽 줄 40 · 떠 있는 캘린더 900 · 층 1000 · 창 · 시트 1300 · 알림 1400.

---

## 3. 화면 틀

```
┌ SNB 240 ┬──────── TopBar 64 (제목 24/700 · 찾기 · 알림) ────────┬ Rail 84 ┐
│ [+ 경조사 등록] │ SubBar 48(탭) / 56(진행 표시)                     │ 캘린더   │
│ 메뉴 줄 40     │ main: 바탕 #F4F4F5 · 안쪽 24 · 카드 사이 16        │ 412(펼침)│
│ ─ 관리 ─      │   흰 카드(r12 · 안쪽 24)                            │          │
│ 프로필 56      │ BottomBar 80 (폼 · 수정 모드)                       │          │
└──────────────┴───────────────────────────────────────────────────┴──────────┘
```

| 틀 | 값 |
|---|---|
| SNB | 240(접힘 72) · 흰 · 오른쪽 1px `line-default` |
| TopBar | 64 · 흰 · 아래 1px `line-default` · 화면 끝까지 한 줄 |
| SubBar | 탭 48 / 진행 표시 56 · 흰 · 아래 1px · sticky |
| 오른쪽 | 아이콘 줄 84 · 캘린더 펼침 412(아이콘 줄 포함) · 왼쪽 1px. 1280 이상 본문을 밀고, 미만은 떠 있는 층 |
| 상세 | 경조사 · 화환 = 목록 : 상세 = 4 : 6(상세 열리면 목록 간단 모드 3칸) / 임직원 · 거래처 · 조직 = 440 |
| 입력 폼 | 폼 720 + 사이 24 + 요약 400 = 1144, 본문 가운데. 요약 sticky(위 24). 2단 배치: 왼쪽 첫 카드와 오른쪽 요약 위 끝을 맞춘다(진행 줄 아래 → 첫 카드 · 요약 위 56 = 본문 여백 24 + 32, 화면마다 같음) |
| BottomBar | 80 · 본문 칸 안 sticky bottom · 띠 안 내용 틀 = 위 본문 틀 |
| 펼침 기본 | 홈 · 목록 · 설정 · 리포트 = 캘린더 펼침 / 폼 · 크게 보기 · 상세 열림 = 접힘 |

---

## 4. 컴포넌트

각 부품은 하나만 있습니다. 차이는 아래 '속성'으로만 만듭니다.

### 4-0. 상태 색 (공통 표, v1.0.18g 정리)
모든 누르는 부품의 마우스 올림 · 누름 · 초점 · 꺼짐을 한 곳에 둡니다. 화면에서 따로 정하지 않습니다.

| 부품 · 종류 | 올림 | 누름 | 초점 | 꺼짐 | 근거 |
|---|---|---|---|---|---|
| Button 채움(Primary · Assistive) | 위에 rgba(23,23,25,.06) 겹 | 겹 .12 | 2px 파랑 · 바깥 2(`:focus-visible`만) | `bg-disabled` + `text-disabled` | 4-1 |
| IconButton 투명(M 40 · r10 / S 32 · r8) | `fill-assistive` .12 | `line-default` .16 | 같음 | 같음 | v1.0.17z |
| IconButton Primary · Assistive | 겹 .06 | 겹 .12 | 같음 | 같음 | v1.0.17z |
| 위쪽 줄 알림 종 | IconButton 투명과 같음 | 같음 | 같음 | — | v1.0.17z |
| TextButton 기본(검정) · 빨강(danger) | `fill-neutral` .08 | `fill-assistive` .12 | 같음 | `text-disabled` | 4-1 · v1.0.19v |
| TextButton 회색(assistive) | `fill-neutral` .08 | `fill-assistive` .12 | 같음 | `text-disabled` | v1.0.17z |
| 표 · 목록 줄(누르는 줄) | `bg-row-hover` | — | 2px 파랑 | — | 4-14 · 4-16 |
| 고른 줄(라디오 줄 · 테마) | `selected-bg` 그대로(올림에도) | — | 2px 파랑 | — | v1.0.18c |
| 밑줄 바로가기(BottomBar) | 글자 회색 .74 → 검정 | — | 2px 파랑 | — | v1.0.18f |

- 선(위 · 아래)은 어느 상태에서도 그대로 보입니다(바탕이 선을 덮지 않음, 4-16). (v1.0.17j)
- 펼치기 · 접기 버튼(v1.0.20h FIX11 — 콘솔 전체 한 규칙, 전 v1.0.18f '회색'을 바꿈): TextButton 기본(검정 14/600) + 글 + 오른쪽 꺾쇠 16(사이 4) + `aria-expanded`. 닫힘 = 'n건 더 보기 · 더 입력하기 (선택) · 올리기 · 쓰기 · 자세히 · 받는 사람 보기 · 펼치기' + `#i-chev-down`, 열림 = '접기'(또는 '받는 사람 접기') + `#i-chev-up`. 꺾쇠를 돌려 만들지 않음 · `#i-up`(올리기 화살표)은 파일 올리기(FileDropzone)에만. 카드 아래 '더 보기 / 접기' = `.iris-card__more`(카드 가운데 · 높이 32 · 위 8 − 4 · 사이 4).

### 4-1. Button
| 종류(variant) | 바탕 · 글자 · 선 | 쓰는 곳 |
|---|---|---|
| Solid Primary | 파랑 · 흰 | 화면 핵심 1개, 창 · 시트 확인, 메뉴 [+ 경조사 등록] |
| Solid Assistive | `fill-assistive` · ink | 창 [취소] · [이전] · 그 자리 동작(수정 · 추가 · 요청) |
| Solid Negative | `action-negative-bg` · 빨강 | 반려 · 삭제 · 해제 |
| Outlined Assistive | 흰 + `border-control` · ink | 입력칸 옆 버튼 · 목록 위쪽 줄 보조([필터][기간][내려받기][⋯][+ 임직원 등록]) · 할 일 줄 버튼 · 카드 머리 [변경][+ 추가][수정] |
| Text | 투명 · ink 14/600 + 아이콘 16 · 누르는 높이 32 | 이동 · 펼치기('전체 보기' · 'n건 더 보기' · '변경 이력') |

**파랑 채움 = 화면당 주 행동 1개 — 예외**(사용자가 정함): ① 거래처 화환 발송 목록 머리 [+ 화환 보내기](L 48) — 오른쪽 상세 [승인하기](파랑 채움)와 같이 보여도 늘 파랑 채움(v1.0.20c FIX7 · 대표 · 일반 같음).

| 크기(size) | 높이 · 모서리 · 글자 · 좌우 안쪽 | 자리 |
|---|---|---|
| L | 48 · 12 · 16/600 · 20 · 최소 96 | 상세 결정 쌍([반려] 1 : [승인하기] 2) · 창 · 시트 아래 · BottomBar · 메뉴 CTA · 빈 화면 주 버튼 |
| M | 40 · 10 · 14/600 · 16 | 목록 위쪽 줄 · 상세 · 패널 머리 · [내려받기](어디서나) |
| S | 32 · 8 · 14/600 · 12 | 줄 · 상자 · 카드 머리 안 동작 |
| XS | 28 · 6 · 12/600 · 10 | 표 줄 안 아주 작은 버튼 |

**TextButton 색(v1.0.19v BTN1, 12/2 P11 '글자 버튼은 파랑 + ›'을 바꿈)**: 기본 = 검정 14/600(`text-primary`, v3.9) · 꺾쇠 › 도 같은 색(currentColor) · 올림 `fill-neutral` · 누름 `fill-assistive`. 회색(assistive) = 약한 동작, 빨강(danger) = 신청 취소 등 그대로. 파랑은 채움 버튼(화면당 주 행동 하나) · 초점 링 · 고른 칩에만 — 글자 버튼에는 쓰지 않음(`color="primary"`는 남겨 두되 콘솔 0곳, 링크 글 전용).

상태 [제안]: 올림 = 위에 rgba(23,23,25,.06) 겹 · 누름 .12 · 꺼짐 = `bg-disabled` + `text-disabled`(모든 종류 같음) · 키보드 초점 = 2px 파랑 테두리(바깥 2). 마우스로 누른 뒤엔 초점 테두리 없음.

**변형(v1.0.18k OVR3)** — 바깥(화면 · 다른 부품)은 버튼 모양 속성을 쓰지 않고 아래 토큰 값만 정합니다.

| 토큰 · 클래스 | 기본 | 쓰는 곳 |
|---|---|---|
| `--btn-m` · `--btn-flex` · `--btn-align-self` · `--btn-justify-self` · `--btn-min-w` | 0 · 0 1 auto · auto · auto · 크기별(L 96) | 빈 상태(위 16) · 결제 요약 머리 · 화환 고르기 줄 · 튜토리얼 버튼(96) · 인증번호 받기(112) · 장례식장 줄 |
| `--btn-primary-flex` · `--btn-primary-min-w` | `--btn-flex` · `--btn-min-w` | 결제 띠 · 모바일 아래 띠 |
| `--btn-lead-mr` | 0 | 창 버튼 줄 맨 앞 Negative(Modal = auto) |
| TextButton `--btn-text-pad` · `-gap` · `-r` · `-m` · `-ml`(flush 왼쪽) · `-color` | 0 8 · 4 · r6 · 0 · −8 · 검정/회색 | 카드 머리(tight · bar · 경조사 등록) · 문자 상자 · 기간 · 필터 머리 · 더 보기 · 서류 안내 · 복지 정책 · 토스트(흰 글) · 자주 묻는 질문 링크 |
| `.iris-btn--off-outlined` | — | 꺼져도 테두리 모양(장례식장 [검색] · 인증번호 [받기]) |

### 4-2. IconButton [D5]
M 40 · r10 · 아이콘 20 / S 32 · r8 · 아이콘 16~20. 종류 = 투명 · Assistive(`fill-assistive`). 이름표(aria-label) 필수.
변형 토큰(v1.0.18k): `--icon-btn-size`(모바일 위 줄 44) · 알림 종 `--bell-size`(모바일 44). 오른쪽 아이콘 줄 항목 = Rail 부품 자기 클래스 `.iris-rail__item`.

| 상태 | 투명 | Assistive · Primary |
|---|---|---|
| 기본 | 없음 | `fill-assistive` / 파랑 |
| 올림 | `fill-assistive` .12 | + 겹 rgba(23,23,25,.06) |
| 누름 | `line-default` .16 | + 겹 .12 |
| 초점 | 2px 파랑(바깥 2) | 같음 |

텍스트 버튼 회색(assistive): 올림 `fill-neutral` .08 · 누름 `fill-assistive` .12. 위쪽 줄 알림 종(.iris-bell)도 투명 아이콘 버튼과 같음. (v1.0.17z)

### 4-3. TextField · Select · DateField · TimeField · Textarea
- 변형 토큰(v1.0.18m OVR5, 그 요소에만): Field `--field-gap` · `--field-mt` / 안내 글 `--help-mt` · `--help-lh` · 오류 `--error-mt` · `--error-lh` / TextField `--input-pl` · `--input-pr` · 감싼 칸 `--input-wrap-w` / Select `--select-pl` · `--select-pr` · 목록 변형 `.iris-menu--select`(Select.js가 붙임, 예전 `.iris-sel__pop`).
- 48 · r12 · 흰 + `border-control` · 안쪽 좌우 16 · 글자 `text-body` · 안내 글 `text-placeholder`.
- 왼쪽 아이콘 20(.74) → 글자 x 44. 오른쪽 꺾쇠 · 달력 · 시계 20.
- TimeField(v1.0.3) = Select(30분 단위) + 왼쪽 clock 20 — `.iris-input-wrap` 안에 `.iris-select`. 모든 시간 칸 같음. 안내 글은 '시간 선택'('시각'은 쓰지 않음, v1.0.19y).
- **주소 · 장소 칸 규칙(v1.0.20d · v1.0.20e 버튼 하나로)**: 주소 · 장소를 찾는 버튼은 모두 [검색] — Button L 48 · primary · `.iris-place__btn`(좌우 20, 모바일 16) · 칸과 사이 8(`.iris-field-row--search`) · 화면 읽기 이름 '<칸 이름> 검색'. 주소를 받는 칸 = 읽기 전용 TextField(돋보기 · 칸 눌러도 열림 · 자리표시 '도로명 · 건물명 · 지번'(v1.0.20f — 돋보기 + [검색]이 '검색'을 말해 줌, 모바일에서 안 잘림)) + [검색](늘 켜짐) → '주소 검색' 창(Modal · 모바일 BottomSheet, 제목도 '주소 검색') → 칸에 '(우편번호) 도로명 주소', 아래 '상세 주소'(선택). 장소(장례식장 · 예식장) = PlaceSearchField + [검색](글을 쳐야 켜짐 · 못 찾으면 [주소로 검색] · [문의하기]). 손으로 주소를 치는 칸은 두지 않음.
- Select 빈 값(v1.0.19y): 값이 비어 첫 줄(value='') 안내 글이 보이면 `.iris-sel__val--ph` = `text-placeholder`(TextField 자리표시와 같은 색 · 같은 글자 16/400). 하나를 고르면 검정. PC · 모바일 모든 Select에 같음 — 안내 줄은 `<option value="">…</option>` 하나로만.
- DateField(v1.0.3) = 읽기 전용 입력칸 `.iris-input--picker` + 왼쪽 calendar 20 → 누르면 DatePicker 층(4-29). 바탕은 흰색(읽기 전용 회색 아님). 브라우저 기본 날짜 칸 쓰지 않음. 빠른 칩(오늘 · 내일 · 모레)은 칸 아래.
- 포커스 `border-focus` · 오류 = 1px 빨강 + 아래 14 빨강 한 줄 · 꺼짐 = `bg-disabled` · 읽기 전용 = `bg-subtle`.
- 이름표 `text-body-strong` → 8 → 칸 → 8 → 도움말 `text-label`. 필수 = 이름표 오른쪽 빨간 점 4(사이 4, '*' 없음).
- 필수 점 자리(v1.0.20g): 이름표(Field `.iris-field__label` · 서류 줄 `.iris-doc__label`) = inline-flex · align-items center · gap 4 → 점은 글 바로 뒤 4 · 글 줄 가운데(세로 보정 없음). 보조 글 있는 이름표(`--hint`)도 center · 보조 글은 점 뒤 8. 점 크기 4 · 빨강 그대로(잘 안 보이면 5~6 제안).
- Textarea 최소 112. '필수 항목입니다'는 제출을 눌렀는데 비었을 때만.

### 4-4. SearchField
40 · r10 · 흰 + `border-control` · 돋보기 20 · 글자 16/400 · 최소 120 · 최대 360. 포커스는 입력칸과 같음.

### 4-5. FieldWithButton
입력칸 48 + 사이 8 + Outlined Assistive L 48([인증번호 받기] · [재전송] · [직접 입력] · [예금주 조회]). 파랑 쓰지 않음.

- **select = IRIS Select 부품(48 · r12 · 16 · 꺾쇠 20, 작은 칸 32), 브라우저 기본 select 금지.** 펼침 목록 = 직접 그린 목록(떠 있는 층 공통 .iris-menu · 목록 안쪽 8 · 줄 48 · 안쪽 12 · r10 · 올림/이동 = row-hover · 고른 줄 = 회색 .08 + 500 + 오른쪽 체크 24(겹치면 고른 줄 모양) · 빈 값 안내 줄은 목록에 없음(칸 안 안내 글만), 칸 아래 4 띄워 열림 · 자리가 모자라면 위로 · 최대 높이 320 스크롤). 키보드: Enter · Space · ↓ · ↑ 열기 / ↑↓ · Home · End 이동 / Enter · Space 고르기 / Esc 닫고 칸에 포커스 / Tab · 바깥 누름 닫힘. role combobox + listbox/option · aria-expanded · aria-activedescendant(v1.0.15f). 칸 2개 나란히는 사이 12. 화면별로 칸 높이 · 모서리를 덮어쓰지 않음(v1.0.15e).

#### 4-5a. PlaceSearchField (v1.0.15 · 장례식장 찾기 = v3.9 칸 + [검색])
- **정한 것(11/30): v3.9 장례식장 칸에서 바뀌는 건 두 가지뿐.** ① 칸 밖 오른쪽 [검색] 버튼 ② 글을 칠 때 목록이 저절로 뜨지 않고 [검색] · Enter에서만 뜸 · 직접 입력 없음. 그 밖의 모양 · 흐름은 v3.9 그대로. 창(모달) 없음.
- 칸: 입력칸 48(왼쪽 돋보기 20 · 안내 '장례식장 이름 · 지역' · 글이 있으면 안쪽 오른쪽 회색 ⊗ 20 '지우기') + 8 + [검색] L 48(비었을 때 꺼짐 · 글이 있으면 Primary 채움).
- [검색] 상태: **비활성**(비었을 때 · 흰 바탕 · 선 .16 · 글자 .28 · Enter 무시) · **활성**(Button primary 채움 · 파랑 바탕 + 흰 글자 · 올림 · 누름도 primary 기본) · **찾는 중**(primary 채움 + 흰 도는 표시 20 · 누름 막힘). (개선 12/1 10:35)
- 결과: 칸 바로 아래 펼침 목록(Popover · 칸 아래 4 · r10 · 안쪽 8 · 최대 320 스크롤). 위 회색 '"검색어" 검색 결과 n건'(12) · 줄마다 이름 16/600 + 아래 주소 12 회색(사이 4). 찾는 중 '장례식장을 찾고 있어요' · 결과 없음 '찾는 장례식장이 없어요' · 연결 오류 '장례식장 정보를 불러오지 못했어요' + [다시 시도]는 같은 자리 한 줄. 반입 제한 표시는 목록에 없음(고른 뒤 상품 자동 교체 · 안내로). 글을 고치면 목록은 닫힘.
- 키보드: 검색 칸 ↓ = 첫 결과 · ↑↓ · Home/End · Enter/Space = 고르기 · Esc = 목록 닫기. 고르면 포커스는 고른 칸.
- 고른 뒤: 흰 칸에 이름(16/600) + 안쪽 오른쪽 ✕('장례식장 지우고 다시 고르기') · 바로 아래(사이 8) '호실 (선택)' 칸. 주소는 화면에 안 보이고 칸 aria-label에만('장례식장 · 주소'). 주소는 검색 목록 줄에만 보임(개선 12/1)(경조사 등록 · 거래처 화환 보내기. 부고장 보내기는 따로 있는 '호실' 줄). ✕ → 빈 칸 + [검색], 포커스는 검색 칸.
- 쓰는 곳(부품 하나): 경조사 등록 1단계 · 일반 계정 신청(부고) · 부고장 보내기 · 거래처 화환 보내기(근조). 예식장(경사)은 v3.9 자동 목록 그대로.

### 4-6. Checkbox
변형(v1.0.19m) `variant="cand"`(`.iris-check--cand`) = 담당자 후보 줄: 글 16/400 검정 · 줄 아래 1px `line-divider` · 꺼지면(잠김 아님) 글 · 안쪽 소속 글 모두 `text-disabled`(변형 토큰 `--org-who-sub`로 안쪽 글 색을 내려줌).
변형 토큰(v1.0.18m): Checkbox `--check-mh` · `--check-mw` / Radio `--radio-mh` · `--radio-pos` · `--radio-top` · `--radio-right`(그림 고르기 카드 오른쪽 위).
보이는 상자 20 · r5 · 누르는 상자 32(모바일 44). 끔 = 흰 + 1px `line-control` · 켬 = 파랑 + 흰 체크(선 2) · 일부 = 파랑 + 흰 가로줄 10×2 · 꺼짐 = `bg-disabled` + 1px · 고정 켬 = .16 + 체크 .74. 글자 사이 8. 여러 개 고르는 곳에만.

### 4-7. Radio
20 동그라미. 끔 = 흰 + 1px `line-control` · 켬 = 1.5px 파랑 + 가운데 점 8 파랑 · 꺼짐 = `bg-disabled`. 하나만 고르는 곳에만. 체크 모양 쓰지 않음.

### 4-8. RadioCard (고르기 카드)
- 줄형: 56(한 줄) / 72(두 줄) · r10 · 안쪽 16 · 라디오 왼쪽 16 → 12 → 제목 16/600 + 설명 14 회색.
- 그림형(기본 화환 · 부고장 테마 · 상품): 라디오 오른쪽 위(위 16 · 오른쪽 16).
- 끔 = 흰 + `border-control` · 켬 = `selected-bg` + `border-selected`. 한 선택지에 표시 1개.

### 4-9. Switch
52×32 · 켬 파랑 · 손잡이 흰 + `shadow-knob`. 바로 적용되는 설정에만(알림 + 되돌리기).

### 4-10. SegmentedControl
변형 토큰(v1.0.18m): 칸 최소 폭 `--seg-item-mw`(카드 머리 안 = `size-seg-item`).
통 40 · r10 · `fill-neutral` · 안쪽 4 / 칸 32 · r8 · 고름 = 흰 + ink 14/600, 안 고름 = 투명 + 회색 14/600.

### 4-11. Chip
변형 토큰(v1.0.18m): `--chip-bg` · `--chip-line` · `--chip-color` · `--chip-font` · `--chip-fw`(글자 토큰을 정하면 굵기도 같이 정함) · 숫자 `--chip-count-fw` · `--chip-count-color` · 묶음 `--chips-gap`.
32 · r8 · 좌우 12 · 14/600 [D3] · 사이 8. 끔 = 흰 + `border-control` · 켬 = `selected-bg` + 1px 파랑 + 파랑 글자. 적용 필터 칩 = 켬 모양 + × 16, 줄 끝 '모두 지우기'(Text). 상태 칩은 숫자를 글자 뒤에.

### 4-12. Tabs (밑줄 탭)
변형 토큰(v1.0.18n OVR6, 그 요소에만): Tab `--tab-h` · `--tab-pad` · `--tab-font` · `--tab-color` · `--tab-line`(고름 밑줄) · `--tab-display` · `--tab-align` · `--tab-gap`(숫자 배지 붙은 탭) / Tabs 줄 `--tabs-line`.
48 · `text-body-strong` · 탭 사이 24 · 꺼짐 회색 / 켬 ink + 아래 2px `line-strong` · 줄 아래 1px `line-divider`. 모든 탭(화면 탭 · 카드 안 탭 · 창 안 탭 · 알림 층 탭)이 이 하나.

### 4-13. Badge · CountBadge · Dot
- 변형 토큰(v1.0.18n OVR6): `--badge-pad` · `--badge-r` · `--badge-font` · `--badge-color` · `--badge-mt`. 숫자(.iris-num) 변형 클래스: `.iris-num--bar`(리포트 막대 옆 숫자 14/400 회색) · `.iris-num--use`(법인카드 사용 금액). Notice 변형 토큰: `--notice-gap` · `--notice-mt` · `-mr` · `-mb` · `-ml` · 제목 `--notice-title-color` · 설명 `--notice-desc-color` · 본문 `--notice-body-flex` · `--notice-body-mw`.
- Badge: 24 · r6 · 좌우 8 · `text-caption` · 상태 3색. 줄바꿈 금지.
- CountBadge: v1.0.8(v3.9) **20 동그라미 · 12/20 · 600 · #EAEBED + #37383C, 메뉴에서는 처리 필요도 회색**(빨강 없음) · 99+. 종 숫자 = 20 파랑 + 흰 글자 + 흰 테두리 2(`TopBar.Bell`).
- 처리 필요 점: 빨강 6, 배지 왼쪽 바깥 12.

### 4-14. Table
머리 44 · 흰 + 아래 1px `line-default` · `text-label-strong` 회색. 줄 52(한 줄) / 64(두 줄) · 사이 1px `line-divider` · 올림 `bg-row-hover` · 고름 `bg-row-selected`(줄 바탕에 파랑 없음). 첫 칸 왼쪽 16 · 첫 칸 `text-body-strong` · 나머지 `text-body` · 둘째 줄 `text-label` 회색(한 칸에 하나) · 상태 = 배지 칸(맨 앞) · 금액 · 숫자 오른쪽(머리도). 칸 폭: 짧은 값 칸(상태 · D-day · 날짜)은 **내용 폭**(가장 긴 값 + 좌우 안쪽, `.iris-table--auto` + `.iris-table__fit`), 나머지 칸이 남는 폭을 %로 나눔(한 칸 40% 이하, 금액 · 날짜 · 배지는 안 잘림). 상세가 열린 간단 모드의 D-day 칸도 내용 폭(64 고정 아님) — v1.0.2. 좁거나 상세가 열리면 덜 중요한 칸을 숨김. 가로 스크롤 0. 체크 칸 48 고정.

**표 칸 규칙(v1.0.18g 정리)**

| 규칙 | 내용 | 근거 |
|---|---|---|
| 같은 칸 격자 | 머리와 모든 줄이 같은 `grid-template-columns`를 씀. 칸 = `fr` 또는 고정 px만(`max-content` · `auto` 금지 — 줄마다 x가 달라짐) | v1.0.17w2 · w3 |
| 선 | 줄 사이에만 · 마지막 줄 아래 없음 · 선은 줄이 그림(부모 그림자로 그리지 않음) | v1.0.17j |
| 한 줄 | 칸 글 줄바꿈 금지 · 넘치면 말줄임 · 금액은 한 덩어리(`white-space: nowrap`) | v1.0.17w · w4 |
| 정렬 | 머리와 내용은 같은 x에서 시작(금액 칸을 오른쪽으로 하면 머리도 오른쪽) | v1.0.17w2 |
| 쓰는 곳 | 법인카드 표(카드 1fr · 용도 1fr · 사용 184 · 상태 160 · 끝 152 · 줄 64) | v1.0.17w2 |

### 4-15. TableFooter · Pagination
표 아래 한 줄: 왼쪽 '총 16건 중 1–10'(`text-label` 회색, 필터 시 '318명 중 42명 · 1–10') + 가운데 쪽 번호. 쪽 32 · r8 · 14/600 · 사이 4 · 지금 쪽 `fill-nav-selected` + ink · 나머지 회색 · 양끝 ‹ › 16(끝이면 꺼짐). 10줄씩, 7쪽 넘으면 1 … 5 6 7 … 20.

### 4-16. ListRow (머리 없는 목록)
**카드 안 목록 줄은 안쪽 0 · 글은 카드 기준선**(v1.0.19q): 줄 좌우 안쪽 여백 없음 — 배지 · 글 시작 = 카드 제목 x, 줄 끝 값 · › = 카드 오른쪽 기준선(홈 · 목록 카드 24 · 설정 카드 32 · 모바일 카드 20 · 알림 판 20). 누를 수 있는 줄(`press`)의 올림 바탕 = 줄 칸 그대로(기준선 밖으로 안 나감 · 모서리 0, 표 줄과 같은 방식). `.iris-row--inset`(좌우 16)은 아래 시트 고르기 목록(role="option")에서만.
**올림 바탕 · 손가락 커서 · 포커스 링은 누를 수 있는 줄에만**(v1.0.19r): ListRow `press` · role="button" · role="option" 줄, 표는 `.iris-table__row--press` 줄(누를 수 있는 `tr`), 설정 표는 tabindex가 있는 줄. 누를 수 없는 줄(최근 처리 내역 · 리포트 표 · 합계 줄 등)은 올려도 바탕 · 커서가 바뀌지 않음.

**카드 맨 끝 목록**(v1.0.19s): 목록이 카드의 마지막이면 ListRow.List `end` — 마지막 줄 아래 안쪽 0, 카드 아래 여백은 카드 안쪽 24만(v3.9 최근 처리 내역 값). 누를 수 있는 줄 목록에는 쓰지 않음(줄 안쪽이 누르는 칸).

**줄 + 따로 누르는 행동 버튼**(v1.0.19v, ListRow 변형 `split`): 줄에는 role · tabIndex를 두지 않고, 제목 칸을 `<button class="iris-row__title iris-row__link">`(배지 + 글)로 — 이 누름 칸이 줄 전체로 늘어나 배지 · 제목 · D-day 어디를 눌러도 상세. 행동 버튼은 `.iris-row__act` 칸에 Button S 테두리(줄 누름 칸 위) — 버튼 안에 버튼 없음 · Tab으로 제목 → 행동 버튼 차례. 올림 바탕은 줄 전체(`press`와 같이 씀) · 초점 링 = 제목 칸 초점일 때 줄 칸 안쪽 2px. 줄 높이 56 그대로(위아래 12). 대표 홈 처리할 일. 올림 바탕 · 초점 링은 글 뒤 — 누를 수 있는 줄(press · split · role button/option) 모두 `isolation: isolate` + `::before` z −1(v1.0.19x).

**날짜 · D-day 값**(v1.0.19w): 목록 · 표의 일정 · 도착 · D-day 값은 모두 같은 굵기 700(D-3 · 6/14 · 5/15 모두). 색만 다름 — 다가오는 날 검정, 지난 날 · 끝난 건 · 서류 대기 보조 회색, 하루 이내 빨강(홈 처리할 일). 줄 끝 값은 `.iris-row__meta--date`, 글 클래스는 `iris-t-label-emphasis` + `iris-c-normal` / `iris-c-secondary`, 표 일정 칸은 `.iris-table__date`(`--plain` = 회색만).
변형 `press`(v1.0.19p, `.iris-row--press`) = 줄 전체가 버튼(올림 바탕 · 포커스 링 = 줄 칸 그대로, v1.0.19q): role="button" · tabIndex 0 · Enter/Space(ListRow.js) · 높이 56(한 줄) · 올림 바탕 `bg-row-hover` · 키보드 포커스 = 줄 바탕 칸 안쪽 2px `line-focus` · 손가락 커서. 줄 끝 › 20 회색은 `--nav`와 함께. 칸 `.iris-row__text`(한 줄 · 길면 …) · `.iris-row__meta--danger`(오른쪽 값 빨강). 줄 안에 따로 [보기] 버튼을 두지 않음. 쓰는 곳: 홈 처리할 일(대표 · 관리자).
칸 `.iris-row__meta`(원래 있던 칸 · flex none · 14/400 회색 · 숫자 폭 같게, v1.0.19h에 한 줄 `white-space: nowrap`을 더함): 날짜 · 개수처럼 꺾이면 안 되는 짧은 값 — 한 줄 · 글 길이만큼 폭. 변형 토큰(v1.0.18l OVR4, 그 줄에만 · 쌓이지 않음): `--row-line`(선) · `--row-pad` · `--row-min` · `--row-mt` · 제목 `--row-title-font` · 본문 `--row-main-gap` · `--row-main-wrap`. RadioRow: `--rrow-min` · `--rrow-pad` · `--rrow-line` · `--rrow-name-font` · 묶음 변형 `.iris-rlist--boxed`(주소 결과 상자).
위아래 16 · 높이 = 내용 + 32 · 사이 1px `line-divider` · 마지막 줄 아래 선 없음 · 선은 줄이 그린다(부모 그림자로 그리지 않음 — 목록 맨 위 선이 필요하면 첫 줄이 위 선도 그림, 올림 · 누름 · 고름 바탕에 가려지지 않게). 첫 줄 = **상태 배지(맨 앞) → 8 → 제목 `text-body-strong` → 8 → D-day 14/600 검정(7일 안) / 14/600 회색(그 밖, 'M/D 예식') — v1.0.8** → 4 → 둘째 줄 `text-label` 회색. 오른쪽은 할 일 버튼 하나(Outlined S, 세로 가운데). 처리 필요 = 빨간 점 6을 배지 왼쪽 바깥 12에. 올림 · 고름 바탕은 좌우 8 넓혀 r8. 적용: 홈 처리할 일 · 최근 처리 내역 · 설정 목록 줄 · 알림. (v1.0.1: 배지 자리 = 맨 앞으로 확정)

### 4-17. KeyValueRow (이름 · 값 줄)
변형 토큰(v1.0.18m): `--kv-line`(선) · `--kv-mt`. 묶음 변형 `.iris-kvs--flush-top` · `--flush-bottom`은 이 토큰만 정함.
이름 `text-label` 회색 · 폭 96(패널 · 폼 · 창, 속성 `compact`) / 160(넓은 카드) · 사이 12 · 값 `text-body` 왼쪽(금액이면 오른쪽 + tabular). 이름은 값 첫 줄과 같은 줄 높이 24로 위 정렬. 줄 높이 최소 48(compact) / 56 · 줄 사이 1px `line-divider`. 값 안에 버튼 · 여러 줄이 들어가도 같은 부품(`children`).

### 4-18. Card · InfoBox · Notice
변형 토큰(v1.0.18l OVR4, 그 카드에만): `--card-p` · `--card-r` · `--card-mt`(카드 사이) · `--card-mb` · 제목 `--card-title-font`. Table 변형 `.iris-table--num-regular`(숫자 칸 400, 리포트 표).
- Card(v1.0.19k 정식 부품 · 계약 4-32): 흰 · r12 [D1] · 안쪽 24 · 선 · 그림자 없음. 머리 = 제목 `text-title-3` + (설명 `text-label`) + 오른쪽 버튼 S. 탭 이름을 카드 제목으로 반복하지 않음.
- **카드 안 표 = 카드 안쪽 여백(24)과 같은 선(v1.0.9e).** 표 머리 · 줄의 첫 칸 글 왼쪽 = 제목 왼쪽(24), 마지막 칸 오른쪽 끝 = 머리 버튼 오른쪽 끝(24), 줄 구분선도 같은 24 안쪽. 머리 칸 x = 줄 칸 x(같은 칸 폭). 표에 따로 좌우 들여쓰기 없음 — Table은 `iris-table--card`(첫 칸 왼쪽 · 끝 칸 오른쪽 0), 설정 표(`.iris-org`)는 좌우 0. 쓰는 곳: 설정 6탭(조직 · 권한 · 복지 정책 · 발송 설정 · 법인카드 · 부고장 테마) · 리포트 표 · 결제 내역 · 활동 로그 · 임직원 · 거래처 크게 보기 '최근 경조사'.
- InfoBox(카드 안 회색 상자 · v1.0.19l 정식 부품 `InfoBox.js`): `bg-subtle` · r10 [D7] · 안쪽 16 · 안 줄 사이 `line-divider`. 변형(v1.0.19m) `variant="rp-tile"`(`.iris-infobox--rp-tile`, 리포트 요약 칸 = 바탕 `bg-page`) · `"ribpv"`(`.iris-infobox--ribpv`, 리본 미리보기 상자).
- Notice(안내 상자): 4색 바탕 · r10 [D7] · 안쪽 16 · 아이콘 20(상자 색) + 제목 16/600 + 설명 14 + 오른쪽 Text 버튼(막힘 상자는 Solid Primary S). 바탕 없는 안내 상자 0.

### 4-19. EmptyState
변형 토큰(v1.0.18l): 한 줄 크기 위 여백 `--empty-mt`(캘린더 날짜 제목 아래 4).
- 아이콘 = 그 목록이 속한 메뉴 · 기능의 아이콘(왼쪽 메뉴 · 가이드 바로가기와 같은 것). 찾는 말 · 조건이 있을 때만 search. (v1.0.17i)
카드 안 가운데: 아이콘 32(`text-disabled`) → 12 → 제목 16/600 → 4 → 설명 14 회색(최대 360) → (그 화면에서만 하는 동작이면 Assistive M 하나). 조건 없이 0건 = '아직 ○○이 없어요' / 찾는 말 · 필터가 있을 때만 '찾는 결과가 없어요' + [조건 지우기].

빈 상태 규칙(개선 v1.0.16s P12): 데이터가 하나도 없을 때(시연 '빈 화면')는 그 카드 안 EmptyState 하나만 — 표 머리 · 요약 숫자 · 빈 표를 같이 두지 않음. 글은 해요체('…없어요'). 카드 머리 · 화면 위 줄에 같은 동작 버튼이 이미 있으면 빈 상태 안 버튼은 넣지 않음. 거르기 해제([조건 지우기] · [기간 초기화])는 데이터는 있는데 조건에 안 맞을 때만 — 데이터 자체가 없으면 쓰지 않음.

**EmptyState 크기(v1.0.18g 정리)**

| 크기 | 모양 | 쓰는 곳 | 근거 |
|---|---|---|---|
| 기본 | 위아래 48 · 아이콘 32 → 12 → 제목 16/600 → 4 → 설명 14 회색 · 가운데 | 카드 하나가 통째로 빈 곳(목록 · 표 · 설정 카드) | 4-19 |
| 작은(`--s`) | 위아래 24 · 아이콘 24 → 8 → 제목 · 설명 같음 | 알림 창 · 찾기 결과 · 패널 안 구역 · 창 안 목록(담당자 추가 등) | v1.0.16z8 |
| 한 줄(`--inline`) | 회색 글 한 줄 14/400 · 왼쪽 정렬 · 아이콘 · 제목 · 설명 없음 · 높이 20 | 캘린더 그날 '일정이 없어요'처럼 좁고 작은 목록 | v1.0.17y |

- 아이콘 = 그 목록이 속한 메뉴 · 기능 아이콘(왼쪽 메뉴 · 가이드 바로가기와 같은 것). 찾는 말 · 조건이 있을 때만 search. (v1.0.17i)
- 카드 안 EmptyState 하나 · 표 머리 없음 · 빈 상태 안 버튼은 머리 버튼과 겹치면 뺌. (v1.0.16s · v1.0.16z8)

### 4-20. ProgressBar · Stepper
- 변형 토큰(v1.0.18o OVR7, 그 요소에만): ProgressBar `--progress-flex` · `-w` · `-h` · `-bg` · `-mt` · `-mw` / 진행 단계 칸(.iris-psteps) `--psteps-mt` · `-mr` · `-mb` · `-ml` / Stepper `--stepper-w` · `-m` · `-gap` · 단계 `--step-gap` · `--step-font` · `--step-lh` · 번호 `--step-no-font`.
- ProgressBar: 상세 진행 4 / 한도 · 예산 6 · r full · 채움 파랑 · 바탕 .16 · 넘치면 빨강.
- Stepper(진행 표시, 하나의 부품): 원 24 · 지금 = 파랑 + 흰 숫자 · 끝남 = 파랑 + 흰 체크 · 남음 = 흰 + 1px `line-control` + 회색 숫자 · 이름 16/600(지금 ink · 나머지 회색) · 사이 › 16 · 간격 12. 속성 `narrow`(로그인 · 좁은 폭) = 이름 14/600 · 사이 4 · 원과 이름 6 · 한 줄 고정. 모바일 폼은 '1/2 이름' 16/600 + 4px 막대.

### 4-21. Modal (창) [D4]
S 480 · L 640 · r12 · `shadow-floating` · 뒤 `bg-dim`. 머리 위 24 · 좌우 24 · 제목 `text-title-2` + ✕ IconButton S(아이콘 20). 본문 좌우 24 · 칸 사이 24 · 넘치면 본문만 스크롤. 아래 줄: 위 1px `line-default` · 안쪽 16 24 · 오른쪽 정렬 L 48 · 최소 96 · 사이 8 · [취소] Assistive + [확인] Primary(위험하면 Negative) · 삭제는 왼쪽 끝. 키보드 Esc로 닫힘.
- 버튼 줄 위 선은 모든 창에서 창 끝에서 끝까지(Modal 기본값) — 창별 예외 없음(v1.0.16n, v3.9 문자 문구 창의 안쪽 선보다 콘솔 통일 우선).
- 창 안 좌우 24 하나(`--modal-pad-x`): 제목 · 본문 · 버튼 줄 · 닫기 ✕ 아이콘 끝이 모두 같은 x. 창마다 본문 여백을 덮어쓰지 않음. 제목 위 24 · 제목 → 본문 20 · 본문 → 버튼 줄 24 · 버튼 줄 위아래 16(예외: 640 창 버튼 줄 위아래 24 = v3.9). (v1.0.17x)

| 창 여백 | 값 | 근거 |
|---|---|---|
| 좌우(제목 · 본문 · 버튼 줄 · ✕ 아이콘 끝) | `--modal-pad-x` 24 하나 | v1.0.17x |
| 제목 위 · 제목 → 본문 · 본문 → 버튼 줄 | 24 · 20 · 24 | v1.0.17x |
| 버튼 줄 위아래 | 16(640 창만 24 = v3.9) | v1.0.17x |
| 창별 본문 여백 덮어쓰기 | 금지(머리 없는 확인 창은 위 24만) | v1.0.17x |
| 보내기 전 확인 창 | 480 · '이대로 보낼까요?' · 누구 경조사 / 보내는 것 줄마다 / 결제 · 합계 · [취소] [보내기] · Esc · 바깥 = 취소 · 일반은 '신청할까요?' | v1.0.17c |

### 4-22. BottomSheet (모바일 창)
v1.0.19e 하나의 모양(모바일의 모든 아래 시트): Modal.Dim(뒤 어둡게 · 누르면 닫힘) 안 BottomSheet — 손잡이(부품이 그림, 36×4 · 잡는 칸 폭 꽉, 아래로 80 넘게 끌면 닫힘) · 위 모서리 16 · 좌우 안쪽 20 · `__head`(제목 18/700 + 오른쪽 글 버튼 하나까지) → `__body`(사이 12 · 길면 스크롤 · 높이 최대 85%) → `__foot`(버튼 꽉 찬 폭, 2개면 반반 · 사이 8) · Esc · 포커스 가둠 · 열리면 뒤 스크롤 멈춤. 폰 틀 미리보기에서는 틀이 고정 위치의 기준(시트 · 어둡게가 틀 안). 쓰는 곳: 신청 요약 · 주문 요약 · 신청 취소 확인 · 보내기 확인 · 필터 · 시각 고르기 · 예식장 찾기 · 받는 분 찾기 · 주소 검색 · 장례식장 결과(PlaceSearchField `sheet`) · 사용 가이드 · 튜토리얼.
폭 100% · 위 모서리 16 · 손잡이 36×4 · 안쪽 20 · 뒤 `bg-dim`(누르면 닫힘) · 버튼 L 48 꽉 + 안전 여백. 모바일의 창 · 필터 · 기간 · 날짜 고르기는 모두 이 부품.

### 4-23. Popover (떠 있는 층)
**떠 있는 층 겉모양은 한 가지(v1.0.9d):** 흰 · r10(`radius-lg`, v3.9) · 1px `line-default` · `shadow-floating` · `z-popover`. Popover · DatePicker · Menu 세 부품이 같은 규칙(`.iris-popover, .iris-menu`)을 씁니다 — 겉모양 없이 뜨는 층 0개. 누른 버튼 아래 8(메뉴 4). 폭: 필터 360 · 기간 640 · 알림 400 · 프로필 280.
- FilterLayer: 머리 = 제목 16/700 + 오른쪽 위 '↺ 초기화'(Text S, 아이콘 16 선, 바꾼 값 없으면 꺼짐) · 본문 안쪽 16 · 아래 줄 위 1px + 안쪽 12 16 + [적용] M 40 오른쪽.
- Menu(⋯ · 프로필 · 연도 고르기): **Menu 자체가 떠 있는 층** — Popover로 감싸지 않고 단독으로 씀. 안쪽 4 · 최소 폭 160 · 줄 40 · 아이콘 16 + 14/600 · 위험 항목(관리자 해제 · 삭제 · 지우기 · 로그아웃) 빨강 글자(`danger`).
- Select 목록은 브라우저 기본 목록(그리지 않음).

### 4-24. Toast · Tooltip [제안]
- 변형(v1.0.18k OVR3): Toast 버튼 있음 = 부품이 붙이는 `.iris-toast--action`(오른쪽 12). Tooltip 위치 · 보임 = 토큰 `--tip-pos` · `--tip-top` · `--tip-bottom` · `--tip-left` · `--tip-tf` · `--tip-w` · `--tip-z` · `--tip-op` · `--tip-vis` · `--tip-pe` · `--tip-tr` · `--tip-delay` · `--tip-display` — Tooltip.Host(.iris-tip-host)가 정함(위 · 아래 is-below · 안 잘림 is-full). 호스트 최소 폭 `--tip-host-min-w`.
- Toast: 화면 아래 가운데 · 글 '…했어요' + [되돌리기] · 5초.
- Toast 규칙(v1.0.16x): 글 좌우 20 같게 — 버튼 없음 = 안쪽 20 · 20, 버튼 있음 = 오른쪽 12(버튼 안쪽 8 + 12 = 20, `:has(.iris-btn)`로 부품이 정함 · 화면 쪽 덮기 없음). 높이 최소 48 · 위아래 12(버튼 있으면 8 = 버튼 32 + 16) · 최대 폭 560, 긴 글은 두 줄까지 줄바꿈(높이 자동, 버튼은 줄지 않음). 말투는 '…했어요' 하나('…했습니다' 쓰지 않음), 여러 말은 ' · '로 잇기.
- Tooltip: 글자 12/16 이상 · 떠 있는 층 규칙. 꺼진 버튼 이유 설명에 씀.
- Tooltip 위치(v1.0.4): 대상 위 가운데 · 사이 8 · 최대 폭 280 · `motion-tooltip-delay` 300ms 뒤 표시 · 화면 밖이면 아래로(`.is-below`) · 꺼진 버튼은 감싼 칸(`.iris-tip-host`)에 걸어 띄움. 브라우저 기본 title 툴팁 쓰지 않음(모든 툴팁 이 부품).

### 4-25. BottomBar (아래 고정 띠, 하나의 부품)
80 · 흰 · 위 1px `line-default` · 그림자 없음 · 본문 칸 안 sticky bottom · 마지막 카드가 안 가리게 본문 아래 여백 = 80 + 24.
- 저장형: 왼쪽 '바뀐 내용 n곳'(카드 안쪽 +24) · 오른쪽 [취소][저장] L 48(카드 안쪽 −24).
- 결제형: 왼쪽 '필수 n개 남았어요 · 이름들' 16/600 회색(이름 누르면 그 칸) 또는 결제 수단 14 회색(폼 카드 왼쪽에 맞춤) · 오른쪽 [이전] 96 + 주 버튼 = 요약 칸 폭 400 안. 필수가 남으면 주 버튼 꺼짐.

| BottomBar 종류 · 규칙 | 내용 | 근거 |
|---|---|---|
| 카드형 띠 | 안쪽 = `--layout-bottombar-inset`(본문 여백 24 + 카드 안쪽 32) → 띠 글 시작 · 버튼 끝 = 위 카드 안 글 양 끝 · 화면에서 직접 넣는 여백 금지 | v1.0.17r |
| 필수 남음 | '필수 n개 남았어요'(14/600 검정) + 빈 칸 이름 밑줄 바로가기(14/400 회색 · 밑줄 1px · 띄움 3) · 3개까지 + ' 외 n개' · 파랑 [입력 ›] 없음 · 누르면 그 칸으로 이동 + 포커스 | v1.0.18f |
| 다 채움 | '결제 수단 · …' 14 회색(일반 = '결제 없음 · 관리자 승인 후 진행돼요') | 4-25 |
| 높이 | 80 그대로 | v1.0.18f |

### 4-26. SideNav · TopBar · RightRail · CalendarPanel
- 변형 토큰(v1.0.18o OVR7): 메뉴 줄 `--nav-w` · `-h` · `-dir` · `-justify` · `-gap` · `-pad` · `-font` · `-fw` · `-ta` · `-pos` · 아이콘 `--nav-ic`(접힘 = 24) / 숫자 배지 `--count-line` · `-pos` · `-top` · `-left` / 종 숫자 `--bell-count-top` / 캨린더 점 `--cal-dots-mt`(판 = 0).
- SideNav: 맨 위 회사 전환 40(`.iris-snb__company`, 로고 칸 28 · r6 + 회사 이름 14/600 + ›) → [+ 경조사 등록] L 48 파랑(그 화면에 있을 때만 Outlined) → 메뉴 줄 40 · r10 · 아이콘 20 + `text-nav`(고름 = `fill-nav-selected` + 600) · 오른쪽 CountBadge → 구역 이름 '관리' 12/600 `text-placeholder` → 프로필 56(아바타 32 + 이름 14/600 + 둘째 줄 14 회색 + ›). 접힘 72: [+ 경조사 등록] = IconButton M **primary**(40 · r10 · 파랑 + 흰 plus) + 툴팁 '경조사 등록' · 줄 64×56 · 아이콘 24 + 이름 12/600 · 배지 아이콘 오른쪽 위 · [메뉴 펼치기] 32 맨 아래. 프로필 줄 `.iris-profile`(56).
- 메뉴 순서(대표 · 관리자): 홈 · 임직원 경조사 · 거래처 화환 발송 — '관리' — **리포트 · 내역(한 줄, 안에 탭 3개)** · 임직원 · 거래처 · 설정. 일반: 홈 · 거래처 화환 발송 · 설정 + CTA [+ 경조사 신청].
- TopBar: 제목 `text-title-1` · 오른쪽 전체 찾기(SearchField) + 알림 IconButton M.
- RightRail: 아이콘 24 + 이름 12/600 버튼 줄([캘린더] — [처음 설정] — [사용 가이드]). [처음 설정]은 홈 상태 '첫 로그인'(3단계 덜 끝남)에서만 보임.
- CalendarPanel 412: 월 16/700 · 요일 12/600 · 날짜 칸 36 · 날짜 아래 점 4(`.iris-cal-dot`, 부고 #46474C · 경사 파랑, 사이 2) · 오늘 = 회색 원 테두리 · 고른 날 = 파랑 원 · 고른 날 목록(날짜 줄 14/600 + 일정 ListRow).

### 4-27. DetailPanel · SummaryPanel
변형 토큰(v1.0.18l OVR4): `--panel-p` · `--panel-pl` · `--panel-stack-pt` · `--panel-actions-top` · `--panel-box-p` · `--panel-box-r` · `--panel-head-align` · `--panel-head-gap`. Timeline `--timeline-gap`.
- DetailPanel: 흰 · r12 · 안쪽 24 · 머리 = 제목 `text-title-2` + 배지 + 둘째 줄 14 회색 + [↗ 크게 보기][✕](IconButton S) → 안내 상자 → 진행 막대 → 결정 쌍 L 48 1:2 → 구역들(사이 24 + 선). 임직원 · 거래처 = 바탕 #F4F4F5 + 흰 상자(r12 · 안쪽 20 · 사이 12).
- SummaryPanel 보낼 것 줄(v1.0.2 클래스): `.iris-summary__item`(64, 무료 줄 `--free` 48) = Checkbox + 그림 자리 `.iris-thumb` 40 · r8 · `bg-subtle` + 제목 16/600 · 둘째 줄 14 회색 + 금액 16/600 오른쪽. 요약 체크와 폼 카드 체크는 같은 상태 하나.
- 문자 미리보기 `.iris-bubble`(v1.0.2): `bg-subtle` · r10 · 안쪽 12 16 · 14/400 · 줄바꿈 그대로. 오른쪽 위 [문구 바꾸기] Text.
- 리본 미리보기 `.iris-ribbon`(v1.0.2): 세로 56×280 두 장(오른쪽 문구 · 왼쪽 보내는 사람) · 세로쓰기 16/600 · 근조 = 흰 + `border-control` / 축하 = `color-ribbon-celebrate`.
- 완료 체크 `.iris-done-mark`(v1.0.2): 48 동그라미 · 파랑 + 흰 체크 24.
- BottomBar 결제형 안쪽은 `.iris-order`와 같은 틀(`.iris-bottombar__inner.iris-order`): 글 = 폼 칸 왼쪽, 버튼 묶음 = 요약 칸 400.
- SummaryPanel 400: 머리 '주문 요약' 18/700 + 14 회색 → 보낼 것 줄(체크 + 그림 40 · 줄 64 · 무료 줄 48) → 선 → 결제 수단 16/700 + [변경] S → 선 → 합계 14 회색 · 결제 예정 금액 16/700 + 24/700 → 마감 안내 14(24시간 안이면 주황).

### 4-28. FileDropzone · FileRow
- 빈 칸: `bg-subtle` + 1px 점선 `line-control` · r12 · 안쪽 24 · 최소 112 · 가운데 아이콘 24 → [파일 선택] Outlined S → '또는 여기로 끌어오기 · JPG·PNG·PDF 10MB' 14 회색. 끌어오는 중 = 점선 파랑 + `selected-bg`. 오류 = 점선 빨강 + 14 빨강.
- 올린 뒤: 56 · r12 · 흰 + `border-control` · 파일 아이콘 20 + 이름 16 + 크기 14 회색 + ✕ IconButton S.

### 4-29. DatePicker · PeriodPicker
변형(v1.0.18o OVR7): 날짜 칸은 판이 알려 주는 칸 변형 `.iris-day--grid`(판 안) · `.iris-day--panel`(오른쪽 캨린더) · `.iris-day--range`(기간 고르기)로 모양을 바꿈 — DatePicker.Grid가 문맥으로 넘기고 Day가 클래스를 붙임(판 안에서 칸을 칠하지 않음).
DatePicker 층(v1.0.3, `.iris-popover--date`): 칸 아래 8 · 한 달 · 머리 = 월 16/700 + ‹ › IconButton S · 날짜 칸 36 · 오늘 회색 원 테두리 · 고른 날 파랑 원. 고르면 닫힘.
날짜 칸 36 · 14/400 · 양 끝 파랑 원 + 흰 600 · 사이 `selected-bg` 띠 · 일요일 빨강 글자 · 다른 달 .28 · 오늘 회색 원 테두리. 기간 층 640 = 빠른 칩(이번 달 · 지난달 · 최근 3개월 · 올해 · 전체) + 두 달 달력 + 아래 줄(기간 글 14/600 · 초기화 · [적용] M).

### 4-30. Avatar · IconTile
Avatar 32/40 · 동그라미 · `selected-bg` 계열 바탕 + 파랑 14/600 이니셜. IconTile 32 동그라미(알림 종류 · 실패는 빨강 바탕). v1.0.19a 변형 `size="line"`(`.iris-icontile--line`) = 줄 앞 아이콘 상자 `--size-line-tile` 40 · r12 · 바탕 `--color-fill-tile` · 아이콘 20 `text-secondary`(.74) · 상자 ↔ 글 16(줄 사이 12 + 오른쪽 4) — 모바일 내 신청 줄(v3.9 lineTile). 줄 앞 아이콘은 이 부품 안에 둡니다(맨 svg · 이름 없는 span 금지).

### 4-30b. 입력 · 이름표 부품 변형 토큰 (v1.0.18j OVR2)
화면은 부품 클래스를 다시 칠하지 않고, 자기 구역 클래스에서 아래 토큰 값만 정합니다(기본값은 부품 CSS 안).

| 부품 | 변형 토큰 | 쓰는 곳 |
|---|---|---|
| KeyValue(.iris-kv) | `--kv-key-w` · `--kv-gap` · `--kv-key-lh` · `--kv-key-pt` · `--kv-lined-pad` · `--kv-lined-min` · 묶음 `.iris-kvs--flush-top/--flush-bottom` | 보내는 사람 창 · 회사 정보 · 결제 상세 · 서명 미리보기 |
| Field | `--field-stack` · `--field-input-gap` · `--field-input-msg-mt` · `--field-input-msg-lh` | 로그인 · 휴대폰 창 · 외부 입력 폼 · 한도 창 |
| TextField · Select | `--field-h` · `--field-pad` · `--input-w` · `--input-wrap-pr` · `--ctl-flex` · `--ctl-min-w` · 읽기 전용 `--input-ro-bg` · `--input-ro-cursor` · `--input-ro-shadow` | 칸 줄 · 메모 · 주소 · 휴가 일수 · 장례식장 칸 |
| Textarea | `--textarea-h` · `--textarea-min` | 경조사 등록 · 문자 문구 창 · 휴대폰 창 |
| SearchField | `--search-flex` · `--search-w` · `--search-max` · `--search-h` · `--search-r` · `--search-pr` | 담당자 추가 창(꽉 · 48) · 위쪽 찾기 · 받는 사람 |
| FileDrop(.iris-drop) | `--drop-dir` · `-wrap` · `-justify` · `-gap` · `-min` · `-mt` · `-pad` · `-r` · `-cursor` · `-ic` · `-ic-display` | 경조사 등록 · 서류 줄 · 등록 창 |

### 4-31. 오늘 더한 부품 규칙 (v1.0.18g 정리)

| 부품 | 크기 · 모양 | 상태 | 쓰는 곳 | 근거 |
|---|---|---|---|---|
| Toast | 좌우 20 같게(버튼 있음 = 오른쪽 12 + 버튼 안쪽 8) · 최대 560 · 두 줄까지 · 위아래 12 · 글 14/400 · 말투 '~했어요' | 되돌리기 5초 | 전체 | v1.0.16x |
| ProgressSteps(Stepper 줄) | 단계 사이 chev 16 회색 · 이름 16/600/24 | 지금 ink · 남음 회색 | 경조사 등록 · 신청 · 화환 보내기 · 부고장 보내기 | v1.0.16v |
| FaqItem | 질문 줄 56(16/600 · 위아래 16) · 줄 사이 `line-divider`(마지막 아래 없음) · 답 14/400 회색 · 안쪽 0 0 16 · 링크는 답 아래 8 | 펼친 줄도 같은 선 | 가이드 | v1.0.17h |
| 가이드 튜토리얼 묶음 | 소제목 '튜토리얼' 14/600 회색 → 회색 상자 r12 · 좌우 16: 주 줄 56(↻ 20 + 16/600 + ›) / 딸린 줄 44(14/400 회색 · 글 시작 = 위 줄 글자 x · 스위치) · 문의는 상자 밖 맨 아래 한 줄 | — | 가이드 | v1.0.18e |
| StatTile 정보형 | 회색 상자 r12 · 3등분 · 사이 12 · 이름 14/600 회색 · 숫자 24/700 · 아래 글 한 줄(말줄임 + 전체 글 title) · 높이 같게 | 위험 숫자만 빨강 | 법인카드 요약 | v1.0.17n · v1.0.17v |
| RadioRow(그림 줄) | Radio 20(줄 가운데) → 썸네일 72×96 → 이름 16/600 · 설명 14 → 아래 4 '크게 보기 ›' · 줄 = 썸네일 + 위아래 16 | 고름 = 라디오 켬 + `selected-bg` + 썸네일 1.5 파랑 · radiogroup ↑↓ · 썸네일 aria-hidden | 발송 설정 부고장 테마 | v1.0.18c |
| Timeline | 점 사이 세로 1px `line-default` 이음선(점 가운데 x · 마지막 점 아래 없음) · 설명 14/400/20 회색 · 제목 ↔ 설명 2 | 첫 점만 검정 | 상세 '기록' · 화환 크게 보기 처리 기록 | v1.0.17b |
| SegmentedControl(카드 안 목록 바꾸기) | 카드 안 왼쪽 정렬 · 이름 '근조 화환 n' | — | 발송 설정 리본 인사말 | v1.0.18 |


### 4-32. Card (v1.0.19k CMP1 · 정식 부품)
파일: `components/Card.js` · 클래스 `.iris-card` (iris-components.css 4-18 구역). 모양은 바꾸지 않고 화면이 쓰던 클래스를 부품으로 묶었습니다.

| 칸 · 변형 | 클래스 | 모양 | 쓰는 곳 |
|---|---|---|---|
| Card | `.iris-card` | 바탕 `bg-surface` · 모서리 `--card-r`(기본 r12) · 안쪽 `--card-p`(기본 `--card-pad` 24, 모바일 20) · 위아래 `--card-mt` · `--card-mb` | 모든 흰 카드 |
| variant="subtle" | `.iris-card--subtle` | 바탕 `bg-subtle`(회색 카드) | (예전 `.iris-cf__card--subtle` 자리 — 지금 화면 쓰임 0) |
| variant="done" | `.iris-card--done` | 완료 창 카드: 폭 `layout-modal-m` · 안쪽 48 24 · r16 · 가운데 정렬 · 사이 24 | 신청 · 등록 · 보내기 완료 |
| variant="fill" · "paysum" | `.iris-card--fill` · `--paysum` | fill = 화면 높이 채움 · paysum = 결제 요약(위 28) | 설정 · 리포트 |
| Card.Head | `.iris-card__head` (+ `bar` · `gap` · `tight` · `send` = `--bar/--gap/--tight/--send`) | 제목 줄: 양 끝 정렬 · 사이 16 · 아래 8(bar · gap 16, send 26) | 카드 머리 |
| Card.Title | `.iris-card__title` | `--card-title-font`(기본 `text-title-3` 18/700) | 카드 제목 |
| Card.Desc · Card.Help | `.iris-card__desc` · `.iris-card__help` | `text-label` 14/400 · `text-secondary` | 제목 아래 설명 · 처음 보는 말 한 줄 |
| Card.More | `.iris-card__more` | 가운데 · 위 8 | '더 보기' 줄 |

쓰는 법: `IRIS.Card variant=…` · `IRIS.Card.Head bar tight` …, 또는 같은 클래스를 화면 HTML에 바로(카드 · 칸 배치 클래스 계약). 화면 구역 클래스(`.iris-cf__card` 등)는 배치(flex · gap)만, 카드 모양 차이는 변형 토큰(`--card-p` · `--card-r` · `--card-mt` · `--card-mb` · `--card-pad`)으로만 정합니다.

### 4-33. Section (v1.0.19k CMP1 · 정식 부품)
변형 토큰(v1.0.19o, 그 구역에만 · 안쪽 구역으로 안 내려감): `--section-mt` · `--section-pt` · `--section-line`. Card.Head · Panel 머리 바로 다음 구역은 머리 쪽 규칙이 이 토큰만 정함(선 없음 · 사이 16) — 다른 부품이 Section 모양을 직접 칠하지 않음. 패널 안 `h` 구역은 `.iris-section.iris-section--h` 하나로.
파일: `components/Section.js` · 클래스 `.iris-section` (4-18 구역). 카드 · 패널 안 구역.

| 칸 · 변형 | 클래스 | 모양 |
|---|---|---|
| Section | `.iris-section` | 위 구역과 사이 24 + 안쪽 위 24 + 위 선 1px `line-default`(첫 구역 · 카드 머리 바로 아래 구역은 선 없음 · 사이 16) |
| plain | `.iris-section--plain` | 선 없음 · 위 16 |
| h | `.iris-section--h` | 머리 구역: 위 16 · 선 1px · 제목 18/700(`text-title-3`) |
| kv · part · fold | `--kv`(제목 ↔ 첫 줄 12) · `--part`(요약 패널 안 다음 구역 24) · `--fold`(접는 구역) | |
| apart(v1.0.19z) | `.iris-section--apart` | 앞 칸(표 등)과 간격 32로만 나눔 · 위 선 · 안쪽 위 없음 — 복지 정책 기본 화환 |
| Section.Title | `.iris-section__title` | `text-role-section` 16/700 · 아래 8 |
| Section.Count | `.iris-section__count` | 제목 옆 6 · `text-label` 회색 |

### 4-34. Text (글자 유틸 · v1.0.19k CMP1 · 정식 부품)
파일: `components/Text.js` · 클래스는 iris-components.css 맨 위 '글자 단계' 구역. 화면 클래스는 글자 모양(글꼴 · 굵기 · 색)을 갖지 않고 이 클래스를 함께 붙입니다(화면 클래스에는 여백 · 줄임 · 글자 사이 `--iris-ls`만).

| 속성 | 값 → 클래스 | 토큰 |
|---|---|---|
| role | display · title-1 · title-2 · title-3 · heading · body-strong · body · nav · label-strong · label-medium · label · label-emphasis · caption → `.iris-t-<값>` | `--text-<값>`(2-2절 12단계 + label-medium) |
| tone | normal(`.iris-c-normal`, `text-primary` 검정) · secondary · warning · danger(`.iris-c-<값>`, `text-<값>`) · accent(`.iris-c-primary`, `action-primary` 파랑 — 예전 이름 그대로) | 색 토큰 |
| weight | semibold · bold · medium · regular → `.iris-w-<값>`(v1.0.19l bold · medium · regular 더함) | `--font-weight-<값>`(글자 단계 뒤에 두어 굵기만 바꿈) |

- 글자 사이: role 클래스 일부(label 계열 · display · title-3 · heading · body-strong)는 `--iris-ls`를 함께 정합니다. 예전 화면 글자 사이를 그대로 둬야 하는 칸은 그 화면 클래스에서 `--iris-ls`만 정합니다(예: `.iris-gd__h { --iris-ls: inherit }`).
- 쓰는 법: `IRIS.Text role="label" tone="secondary" as="p"` 또는 `class="iris-t-label iris-c-secondary"`.
- v1.0.19k로 옮긴 화면 글자: `.iris-cf__title`(title-1) · `.iris-cf__meta`(label · secondary) · `.iris-cf__h`(body-strong) · `.iris-gd__h`(title-3) · `.iris-cm__t`(body-strong) · `.iris-cm__s`(label · secondary) · `.iris-pf__name`(body-strong · normal) · `.iris-pf__sub`(label · secondary) · `.iris-ntf__h`(title-3 · normal) · `.iris-csv__title`(title-2 · semibold).


### 4-35. 줄 · 표 화면 변형 (v1.0.19l CMP2)
화면이 직접 그리던 줄 · 표 모양(줄 선 · hover · 고름 · 머리 줄 바탕 · 줄 안 글자)을 ListRow · Table 부품의 변형(`--`) · 칸(`__`) 클래스로 옮겼습니다. 화면 클래스는 그대로 두고 배치(display · grid · gap · 여백 · 크기)만 갖습니다. 부품 클래스는 화면 HTML에 함께 붙입니다(클래스 계약 — `ListRow.Look` · `Table.Look`의 look 값). 이름 규칙: `iris-row|iris-table` + `--<화면>-<변형>` 또는 `__<화면>-<칸>`. 규칙 자리는 예전 자리 그대로(겹침 순서 · 세기 같음 → 모양 그대로).
- 범위 변형 `.iris-table--set` = 설정 화면 칸(예전 `.iris-set`)에 붙어, 그 안 조직 · 권한 · 정책 · 법인카드 표를 설정 표 모양(머리 줄 14/600 회색 · 줄 높이 52 · 고른 줄 `fill-assistive`)으로.
- 새 정식 부품: InfoBox(`InfoBox.js`, `.iris-infobox` — 4-18 모양 그대로) · TextField.Required(`.iris-required`, 이름표 옆 필수 점 4×4 빨강).
- 글자만 있던 화면 클래스 39개는 Text 클래스로(4-34): `.iris-send-item__title`(body-strong) · `.iris-nc__lead`(secondary) · `.iris-nc__row`(label) · `.iris-nc__k`(secondary) · `.iris-nc__v`(medium) · `.iris-nc__pname`(semibold) · `.iris-nc__porg`(secondary) · `.iris-doc__ck`(normal) · `.iris-doc__val`(label · secondary) · `.iris-doc__title`(title-2 · semibold) · `.iris-doc__desc`(label · secondary) · `.iris-rps__h`(heading · normal) · `.iris-rps__frac`(label-strong · secondary) · `.iris-rps__sub`(label · secondary) · `.iris-rps__lb`(nav) · `.iris-rps__chev`(secondary) · `.iris-org__name`(body-strong) · `.iris-org__cname`(body) · `.iris-org__pname`(body-strong) · `.iris-org__addsub`(label · secondary) · `.iris-org__addnote`(label · secondary) · `.iris-perm__v`(body) · `.iris-rc__ok`(primary) · `.iris-rcp__pcount`(label · secondary) · `.iris-rcp__total`(body-strong) · `.iris-csv__file`(label · secondary) · `.iris-csv__k`(caption · secondary) · `.iris-csv__secn`(label-strong) · `.iris-csv__sub`(caption · regular · secondary) · `.iris-sd__first`(label · secondary) · `.iris-sd__rb`(body) · `.iris-rbx__h`(heading) · `.iris-rbx__sub`(label · secondary) · `.iris-rbx__name`(body) · `.iris-sd__ribk`(label-strong · secondary) · `.iris-sd__ribv`(body · normal) · `.iris-ntf__gl`(caption · semibold · secondary) · `.iris-ntf__sub`(label · secondary) · `.iris-ntf__none`(label · secondary). 글자 사이는 예전 값 그대로(화면 클래스 `--iris-ls` · 필요한 칸만 `inherit`). 창 안 `.iris-csv__sect` · `.iris-csv__name`은 창 글자 사이 규칙 때문에 Table 칸 클래스로.

ListRow 변형 · 칸 (50개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-row--doc` | `.iris-doc` | .iris-row--doc.iris-row--doc-last {box-shadow: none} |
| `.iris-row--doc-last` | `.iris-doc--last` | .iris-row--doc.iris-row--doc-last {box-shadow: none} |
| `.iris-row--ntf` | `.iris-ntf` | {border-radius: r-2xl; background: bg-surface; box-shadow: inset 0 0 0 1px line-subtle, var(--shadow-floating)} |
| `.iris-row--send-item` | `.iris-send-item` | {box-shadow: 선 -1px line-divider} / .iris-row--send-item:last-child {box-shadow: none} |
| `.iris-row__doc-cards` | `.iris-doc__cards` | {border-radius: r-xl; background: bg-surface} |
| `.iris-row__doc-label` | `.iris-doc__label` | .iris-field__label .iris-required {border-radius: r-full; background: text-danger} / {font: body-strong} |
| `.iris-row__doc-n` | `.iris-doc__n` | {font: label-strong; color: text-disabled; font-variant-numeric: tabular-nums} |
| `.iris-row__doc-name` | `.iris-doc__name` | {font: label-strong} / .iris-row__doc-pend .iris-row__doc-name {font-weight: medium; color: text-disabled} |
| `.iris-row__doc-pend` | `.iris-doc__pend` | .iris-row__doc-pend .iris-row__doc-name {font-weight: medium; color: text-disabled} |
| `.iris-row__doc-pill` | `.iris-doc__pill` | {border-radius: r-md; box-shadow: var(--border-control); font: body} |
| `.iris-row__nc-more` | `.iris-nc__more` | .iris-row__nc-person {font: label} |
| `.iris-row__nc-person` | `.iris-nc__person` | {font: label} / {box-shadow: 선 -1px line-divider} |
| `.iris-row__nc-rows` | `.iris-nc__rows` | {box-shadow: 선 -1px line-divider} |
| `.iris-row__nc-smsbox` | `.iris-nc__smsbox` | {border-radius: r-lg; background: bg-subtle; font: label; line-height: 22px} |
| `.iris-row__nc-smsrow` | `.iris-nc__smsrow` | {box-shadow: 선 -1px line-default} |
| `.iris-row__ntf-dot` | `.iris-ntf__dot` | {border-radius: r-full; background: transparent} / .iris-row__ntf-dot.is-on {background: action-primary} |
| `.iris-row__ntf-foot` | `.iris-ntf__foot` | {box-shadow: 선 1px line-divider} |
| `.iris-row__ntf-ic` | `.iris-ntf__ic` | {border-radius: r-full; background: var(--iris-gray-100); color: text-secondary} |
| `.iris-row__ntf-row` | `.iris-ntf__row` | {border: 0; background: bg-surface; font-family: inherit} / .iris-row__ntf-row:hover {background: bg-row-hover} / .iris-row__ntf-row:focus-visible {outline: 2px solid line-focus; outline-offset: -2px} |
| `.iris-row__ntf-t` | `.iris-ntf__t` | {font: label-strong; color: text-secondary} / .iris-row__ntf-t.is-unread {color: text-primary} |
| `.iris-row__perm-body` | `.iris-perm__body` | {box-shadow: 선 -1px line-default} / .iris-row__perm-body:last-child {box-shadow: none}(v1.0.19m: 조직 표 바로 안 마지막 줄 — 줄 자기 변형) |
| `.iris-row__perm-who` | `.iris-perm__who` | .iris-row__perm-who > b {font: body-strong} / .iris-row__perm-who > span {font: label; color: text-secondary} |
| `.iris-row__rbx-sec` | `.iris-rbx__sec` | .iris-row__rbx-sec + .iris-row__rbx-sec {box-shadow: 선 1px line-divider} |
| `.iris-row__rcp-pick` | `.iris-rcp__pick` | {box-shadow: 선 -1px line-divider} |
| `.iris-row__rcp-pname` | `.iris-rcp__pname` | {font-weight: medium; color: text-primary} / {font: nav} |
| `.iris-row__rps-bar` | `.iris-rps__bar` | {border-radius: 2px; background: line-subtle} |
| `.iris-row__rps-fill` | `.iris-rps__fill` | {border-radius: 2px; background: action-primary} |
| `.iris-row__rps-ic` | `.iris-rps__ic` | {background: center / contain no-repeat} |
| `.iris-row__rps-ic--1` | `.iris-rps__ic--1` | {background-image: url('../assets/iris/iris-docs.png')} |
| `.iris-row__rps-ic--2` | `.iris-rps__ic--2` | {background-image: url('../assets/iris/iris-doc-check.png')} |
| `.iris-row__rps-ic--3` | `.iris-rps__ic--3` | {background-image: url('../assets/iris/iris-calendar.png')} |
| `.iris-row__rps-ok` | `.iris-rps__ok` | {color: status-success-text} |
| `.iris-row__rps-row` | `.iris-rps__row` | {border: none; background: transparent; box-shadow: 선 -1px line-default; font-family: inherit; color: text-prim} / .iris-row__rps-row:focus-visible {outline: 2px solid line-focus; outline-offset: 2px} |
| `.iris-row__sd-frame` | `.iris-sd__frame` | {border-radius: r-2xl; box-shadow: 0 0 0 1px line-subtle} |
| `.iris-row__sd-list` | `.iris-sd__list` | .iris-table--org > .iris-table__org-row:last-child {box-shadow: none} / .iris-row__sd-list > .iris-row__sd-row:first-child {box-shadow: 선 1px line-default, 선 -1px line-default} / .iris-row__sd-list > .iris-row__sd-row:first-child:last-chil {box-shadow: 선 1px line-default} |
| `.iris-row__sd-list--under-tabs` | `.iris-sd__list--under-tabs` | .iris-row__sd-list.iris-row__sd-list--under-tabs > .iris-row {box-shadow: 선 -1px line-default} / .iris-row__sd-list.iris-row__sd-list--under-tabs > .iris-row {box-shadow: none} |
| `.iris-row__sd-pv` | `.iris-sd__pv` | {border-radius: r-sm; box-shadow: inset 0 0 0 1px line-default} |
| `.iris-row__sd-pvv` | `.iris-sd__pvv` | {font: body-strong; color: text-primary} / .iris-row__sd-pvv.is-off {color: text-disabled} |
| `.iris-row__sd-ribbon` | `.iris-sd__ribbon` | {background: bg-surface; font: 600 14px/20px var(--font-family-serif); box-shadow: inset 0 0 0 1px line-default} |
| `.iris-row__sd-ribimg` | `.iris-sd__ribimg` | {background: url('../assets/iris/iris-wreath-stand.png') center / contain no-repeat} |
| `.iris-row__sd-ribmap` | `.iris-sd__ribmap` | {border-radius: r-lg; background: bg-subtle} |
| `.iris-infobox--ribpv` (InfoBox 변형, v1.0.19m) | `.iris-sd__ribpv` | {border-radius: r-lg; background: bg-subtle} — 지금 화면 쓰임 0 |
| `.iris-row__sd-row` | `.iris-sd__row` | .iris-table--org > .iris-table__org-row:last-child {box-shadow: none} / {box-shadow: 선 -1px line-default} / .iris-row__sd-list > .iris-row__sd-row:first-child {box-shadow: 선 1px line-default, 선 -1px line-default} |
| `.iris-row__sd-wreath` | `.iris-sd__wreath` | {background: url('../assets/iris/iris-wreath-stand.png') center / contain no-repeat} |
| `.iris-row__send-item-desc` | `.iris-send-item__desc` | .iris-row__send-item-label {font: label; color: text-secondary} |
| `.iris-row__send-item-label` | `.iris-send-item__label` | {font: label; color: text-secondary} |
| `.iris-row__smsm-col--info` | `.iris-smsm__col--info` | {box-shadow: 선 1px line-default} |
| `.iris-row__smsm-prop` | `.iris-smsm__prop` | {box-shadow: 선 -1px line-divider} / .iris-row__smsm-prop.iris-row__smsm-prop--top {box-shadow: 선 1px line-divider} |
| `.iris-row__smsm-prop--top` | `.iris-smsm__prop--top` | .iris-row__smsm-prop.iris-row__smsm-prop--top {box-shadow: 선 1px line-divider} |
| `.iris-row__smsm-tabs` | `.iris-smsm__tabs` | {box-shadow: 선 -1px line-default} |

Table 변형 · 칸 (50개) · Card 변형

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-table--org` | `.iris-org` | .iris-table--org > .iris-table__org-row:last-child {box-shadow: none} |
| `.iris-table--set` | `.iris-set` | .iris-table--set .iris-table__org-row {border-radius: 0} / .iris-table--set .iris-table__org-row--head {background: transparent; font: label-strong; color: text-secondary; box-shadow: 선 -1px line-default} / .iris-table--set .iris-table__org-row--head .iris-table__org {font: label-strong} |
| `.iris-table__csv-box` | `.iris-csv__box` | {border-radius: r-xl; box-shadow: inset 0 0 0 1px line-default} |
| `.iris-table__csv-head` | `.iris-csv__head` | {background: bg-subtle; box-shadow: 선 -1px line-default} |
| `.iris-table__csv-list` | `.iris-csv__list` | {box-shadow: 선 -1px line-divider} |
| `.iris-table__csv-name` | `.iris-csv__name` | {font: body-strong} |
| `.iris-table__csv-row` | `.iris-csv__row` | .iris-table__csv-row + .iris-table__csv-row {box-shadow: 선 1px line-divider} |
| `.iris-table__csv-sect` | `.iris-csv__sect` | {font: body-strong} |
| `.iris-table__csv-sms` | `.iris-csv__sms` | {box-shadow: 선 1px line-default} |
| `.iris-table__csv-stat` | `.iris-csv__stat` | .iris-table__csv-stat + .iris-table__csv-stat {box-shadow: inset 1px 0 0 line-default} |
| `.iris-table__csv-v` | `.iris-csv__v` | {font: role-panel-title; font-variant-numeric: tabular-nums; color: text-primary} / .iris-table__csv-v.is-zero {color: text-secondary} / .iris-table__csv-v.is-red {color: text-danger} |
| `.iris-table__org-addb` | `.iris-org__addb` | .iris-table__org-addb > .iris-table__org-sms {font: role-body} |
| `.iris-table__org-cand` | `.iris-org__cand` | {border: none; background: transparent; font-family: inherit; box-shadow: 선 -1px line-default} — 체크 모양은 Checkbox 변형 `.iris-check--cand`(4-6) |
| `.iris-table__org-cands` | `.iris-org__cands` | .iris-table__org-cands > .iris-table__org-cand:last-child {box-shadow: none} |
| `.iris-table__org-chev` | `.iris-org__chev` | {color: text-secondary} |
| `.iris-table__org-ini` | `.iris-org__ini` | {border-radius: r-full; background: status-neutral-bg; font: label-strong; color: text-secondary} |
| `.iris-table__org-mgr` | `.iris-org__mgr` | {box-shadow: 선 -1px line-default} |
| `.iris-table__org-mgrs` | `.iris-org__mgrs` | {font: role-body} / .iris-table__org-mgrs.is-none {font: label; color: text-secondary} / .iris-table--set .iris-table__org-mgrs.is-none {font: body; color: text-primary} |
| `.iris-table__org-n` | `.iris-org__n` | {font: body} / .iris-table__org-row--head .iris-table__org-n {font: label} / .iris-table--set .iris-table__org-row--head .iris-table__org {font: label-strong} |
| `.iris-table__org-none` | `.iris-org__none` | {font: label; color: text-secondary; box-shadow: 선 -1px line-default} |
| `.iris-table__org-none--in` | `.iris-org__none--in` | {box-shadow: none} |
| `.iris-table__org-person` | `.iris-org__person` | {box-shadow: 선 -1px line-default} |
| `.iris-table__org-pick` | `.iris-org__pick` | {border-radius: r-xl; box-shadow: inset 0 0 0 1px line-subtle} |
| `.iris-table__org-pn` | `.iris-org__pn` | .iris-table__org-pn > b {font: body-strong; color: text-primary} / .iris-table__org-pn > span {font: label; color: text-secondary} |
| `.iris-table__org-pph` | `.iris-org__pph` | .iris-table__org-pn > span {font: label; color: text-secondary} |
| `.iris-table__org-prow` | `.iris-org__prow` | {box-shadow: 선 -1px line-default} / .iris-table__org-prow:last-child {box-shadow: none} / .iris-table__org-prow:hover {background: bg-row-hover} |
| `.iris-table__org-pteam` | `.iris-org__pteam` | .iris-table__org-pn > span {font: label; color: text-secondary} |
| `.iris-table__org-row` | `.iris-org__row` | {border-radius: r-md; box-shadow: 선 -1px line-default} / .iris-table__org-row.is-sel {background: fill-assistive} / .iris-table__org-row:not(.iris-table__org-row--head):hover {background: bg-row-hover} |
| `.iris-table__org-row--head` | `.iris-org__row--head` | {background: bg-subtle; box-shadow: none; font: label; color: text-secondary} / .iris-table__org-row:not(.iris-table__org-row--head):hover {background: bg-row-hover} / .iris-table__org-row--head .iris-table__org-n {font: label} |
| `.iris-table__org-sec` | `.iris-org__sec` | .iris-table__org-sec h3 {font: body-strong; font-weight: bold} |
| `.iris-table__org-sechead` | `.iris-org__sechead` | .iris-table__org-sec h3 {font: body-strong; font-weight: bold} |
| `.iris-table__org-sms` | `.iris-org__sms` | {font: label} / .iris-table__org-addb > .iris-table__org-sms {font: role-body} |
| `.iris-table__org-tbtn` | `.iris-org__tbtn` | {border: none; background: transparent; font-family: inherit} / .iris-table__org-tbtn > b {font: body-strong} |
| `.iris-table__org-team` | `.iris-org__team` | {box-shadow: 선 -1px line-default} |
| `.iris-table__org-teamlist` | `.iris-org__teamlist` | {box-shadow: 선 1px line-default} |
| `.iris-table__org-teams` | `.iris-org__teams` | {font: body; color: text-primary} / .iris-table--set .iris-table__org-teams {font: body; color: text-primary} |
| `.iris-table__org-warn` | `.iris-org__warn` | {border-radius: r-lg; background: status-warning-bg} / .iris-table__org-warn > span {font: label-strong; color: status-warning-text} |
| `.iris-table__org-who` | `.iris-org__who` | .iris-table__org-who > b {font: role-row-title} / .iris-table__org-who > span:last-child {font: label; color: text-secondary} / .iris-check.iris-table__org-cand:has(input:disabled:not(.is- {color: text-disabled} |
| `.iris-table__pol-row` | `.iris-pol__row` | .iris-table--set .iris-table__org-row.iris-table__pol-row:ho {background: transparent} |
| `.iris-table__rc-grp` | `.iris-rc__grp` | {font: label-strong; color: text-secondary; box-shadow: 선 -1px line-default} |
| `.iris-table__rc-head` | `.iris-rc__head` | {background: bg-surface; font: label-strong; color: text-secondary} |
| `.iris-table__rc-no` | `.iris-rc__no` | {color: text-disabled} |
| `.iris-table__rc-row` | `.iris-rc__row` | {box-shadow: 선 -1px line-default; font: body; color: text-primary} |
| `.iris-table__rp-amt` | `.iris-rp__amt` | {font-weight: semibold} / .iris-table__rp-tile .iris-table__rp-amt {font-weight: bold} |
| `.iris-table__rp-budhead` | `.iris-rp__budhead` | .iris-table__rp-budhead > span {font: body} |
| `.iris-table__rp-desc` | `.iris-rp__desc` | .iris-table__rp-tile em {font-style: normal} |
| `.iris-table__rp-head` | `.iris-rp__head` | .iris-table__rp-head p {color: text-secondary} / .iris-card__head.iris-table__rp-head p.iris-c-secondary {color: text-secondary} |
| `.iris-table__rp-tbl` | `.iris-rp__tbl` | .iris-table__rp-tbl td:first-child {font-weight: semibold} |
| `.iris-infobox--rp-tile` (InfoBox 변형, v1.0.19m) | `.iris-rp__tile` | {border-radius: r-lg; background: bg-page} / 안 금액 bold · em 400 회색 |
| `.iris-table__rp-tilehead` | `.iris-rp__tilehead` | .iris-card__head.iris-table__rp-head p.iris-c-secondary {color: text-secondary} |
| `.iris-card--org-pane` | `.iris-org__pane` | .iris-card.iris-card--org-pane {box-shadow: inset 0 0 0 1px line-subtle} |


### 4-36. 떠 있는 판 · 카드형 고르기 · 미리보기 · 상자 화면 변형 (v1.0.19n CMP3)
4-35와 같은 방법(규칙 자리 · 세기 그대로, 모양만 부품 클래스로, 화면 HTML에 함께 붙임 · `<부품>.Look`의 look 값). 이름 규칙 `<부품 뿌리>--<화면>-<변형>` · `__<화면>-<칸>`.
- 떠 있는 판: 프로필 판 `.iris-pf` → Popover · 옆 판 `.iris-ppane` · `.iris-pfull` → DetailPanel(`.iris-pfull__box` → InfoBox 변형 `pfull-box`) · 기간 판 `.iris-period` → Popover.
- 카드형 고르기: 상품 카드 `.iris-sfp`(바탕 · 모서리 · 선 · hover · 고름 outline) → RadioCard · 화환 보내기 요약 `.iris-sfd` · 보내기 확인 `.iris-scf` → Card.
- 그림 · 미리보기: 새 부품 **Preview**(`Preview.js`, 뿌리 `.iris-preview`) — 썸네일 `.iris-thumb` · 부고장 미리보기 `.iris-obit` · 리본 `.iris-ribbon` · 서류 미리보기 `.iris-pvdoc` · 사진 칸 `.iris-fl-photo` · 담당자 고르기 창 그림 `.iris-cm__img`. 사진 빈 칸 `.iris-fl-photoempty` → EmptyState.
- 상자: 문자 상자 `.iris-msgbox` → InfoBox · 상주 줄 `.iris-chief` · 회사 정보 `.iris-co` → KeyValueRow · 법인카드 `.iris-cd` → Card(`.iris-cd__warn` → Notice 변형 `cd-warn`) · 달력 일정 `.iris-calev` → CalendarPanel · 담당자 고르기 창 줄 `.iris-cm` → ListRow.
- 글자만 있던 화면 클래스 35개 → Text(4-34): `.iris-obit__key`(semibold) · `.iris-calev__time`(label) · `.iris-calev__t`(label-strong) · `.iris-calev__s`(label · secondary) · `.iris-msgbox__label`(label · secondary) · `.iris-msgbox__tpl`(label-strong) · `.iris-msgbox__text`(label) · `.iris-chief__label`(body-strong) · `.iris-period__mtitle`(body-strong) · `.iris-ppane__title`(title-2) · `.iris-ppane__sub`(label · secondary) · `.iris-ppane__h`(title-3) · `.iris-ppane__psub`(label · secondary) · `.iris-pfull__title`(title-1) · `.iris-pfull__k`(label · secondary) · `.iris-co__v`(body) · `.iris-cd__warntx`(label-strong · normal) · `.iris-cd__amt`(title-1) · `.iris-cd__pct`(label-strong · normal) · `.iris-cd__of`(body · secondary) · `.iris-cd__left`(label · secondary) · `.iris-cd__of1`(label · secondary) · `.iris-sfd__sumt`(heading) · `.iris-sfd__ribk`(label · secondary) · `.iris-sfd__ribv`(body) · `.iris-sfd__timeic`(secondary) · `.iris-fl-photoempty__t`(body-strong) · `.iris-fl-photoempty__s`(label · secondary) · `.iris-sfp__ok`(label · medium) · `.iris-sfp__name`(body-strong) · `.iris-sfp__price`(body-strong) · `.iris-pvdoc__kind`(label · secondary) · `.iris-pvdoc__title`(title-3 · normal) · `.iris-pvdoc__line`(label · secondary) · `.iris-scf__line`(label · secondary). 이미 다른 글자 단계가 붙은 칸(`.iris-fl-photo` · `.iris-chief__self` · `.iris-pf__ava`)과 창 글자 사이 규칙을 받는 `.iris-scf__who`는 부품 칸 클래스로.

Popover(떠 있는 판) (6개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-popover--pf` | `.iris-pf` | {border-radius: r-xl; background: bg-surface; box-shadow: var(--shadow-floating), inset 0 0 0 1px lin} |
| `.iris-popover__period-foot` | `.iris-period__foot` | {box-shadow: 선 1px line-default} |
| `.iris-popover__pf-ava` | `.iris-pf__ava` | {font: body-strong} |
| `.iris-popover__pf-item` | `.iris-pf__item` | {border: 0; border-radius: r-md; background: transparent; font: inherit; font-size: 14px; line-height} / .iris-popover__pf-item:hover {background: var(--color-fill-hover-layer, rgba(112,115,124,.05))} / .iris-popover__pf-item:focus-visible {outline: 2px solid line-focus; outline-offset: -2px} |
| `.iris-popover__pf-row` | `.iris-pf__row` | {font: label} / .iris-popover__pf-row dt {color: text-secondary} / .iris-popover__pf-row dd {color: text-primary} |
| `.iris-popover__pf-sep` | `.iris-pf__sep` | {background: line-default} |

DetailPanel(옆 판) (2개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-panel__pfull-v` | `.iris-pfull__v` | {font: label; color: text-primary} |
| `.iris-panel__ppane-prop` | `.iris-ppane__prop` | {box-shadow: 선 -1px line-divider; font: body} / .iris-panel__ppane-prop:last-child {box-shadow: none} / .iris-panel__ppane-prop > :first-child {font: label; color: text-secondary} |

RadioCard(카드형 고르기) (5개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-rcard__sfp-card` | `.iris-sfp__card` | {border-radius: r-xl; background: bg-surface; box-shadow: inset 0 0 0 1px line-control; outline: none} / .iris-rcard__sfp-card:hover {background: var(--color-bg-row-hover, #FAFAFB)} / .iris-rcard__sfp-card[aria-checked="true"] {box-shadow: inset 0 0 0 1.5px action-primary; background: fill-selected} |
| `.iris-rcard__sfp-grid` | `.iris-sfp__grid` | {outline: none} |
| `.iris-rcard__sfp-img` | `.iris-sfp__img` | {border-radius: r-md; background-color: fill-neutral} |
| `.iris-rcard__sfp-tag` | `.iris-sfp__tag` | {font: label; color: text-secondary} / .iris-rcard__sfp-tag.is-off {color: status-warning-text} |
| `.iris-rcard__sfp-zoom` | `.iris-sfp__zoom` | {border-radius: r-md; background: bg-surface; box-shadow: var(--shadow-floating)} |

Card (9개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-card__cd-name` | `.iris-cd__name` | .iris-card__cd-name > b {font: body-strong; font-variant-numeric: tabular-nums} |
| `.iris-card__cd-stat` | `.iris-cd__stat` | {font: label; color: text-secondary} / .iris-card__cd-stat.is-red {color: text-danger} |
| `.iris-card__cd-use--1` | `.iris-cd__use--1` | .iris-card__cd-use--1 > b {font: role-row-title} |
| `.iris-card__scf-big` | `.iris-scf__big` | .iris-card__scf-rows .iris-card__scf-big + .iris-card__scf-v {font: role-card-title; color: text-primary} |
| `.iris-card__scf-line--tot` | `.iris-scf__line--tot` | {color: text-primary} / .iris-card__scf-line--tot > b {font: role-card-title} |
| `.iris-card__scf-rows` | `.iris-scf__rows` | .iris-card__scf-rows .iris-card__scf-big + .iris-card__scf-v {font: role-card-title; color: text-primary} |
| `.iris-card__scf-v` | `.iris-scf__v` | {font: role-body} / .iris-card__scf-rows .iris-card__scf-big + .iris-card__scf-v {font: role-card-title; color: text-primary} |
| `.iris-card__scf-who` | `.iris-scf__who` | {font: role-row-title; color: text-primary} |
| `.iris-card__sfd-ribsum` | `.iris-sfd__ribsum` | {box-shadow: 선 -1px line-divider} |

Preview(새 부품 · 그림 · 미리보기) (17개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-preview--cm-img` | `.iris-cm__img` | {border-radius: r-lg; background: bg-subtle} |
| `.iris-preview--fl-photo` | `.iris-fl-photo` | {font: label; color: text-secondary} |
| `.iris-preview--obit` | `.iris-obit` | {background: bg-surface; color: text-primary; font-family: var(--font-family-serif)} |
| `.iris-preview--obit-dark` | `.iris-obit--dark` | {background: var(--iris-ink-900); color: text-on-primary} |
| `.iris-preview--pvdoc` | `.iris-pvdoc` | {border-radius: r-sm; background: bg-surface; box-shadow: inset 0 0 0 1px line-default, var(--shadow-} |
| `.iris-preview--ribbon` | `.iris-ribbon` | {font: body-strong; color: text-primary; background: bg-surface; box-shadow: var(--border-control)} |
| `.iris-preview--ribbon-celebrate` | `.iris-ribbon--celebrate` | {background: ribbon-celebrate; box-shadow: none} |
| `.iris-preview--thumb` | `.iris-thumb` | {border-radius: r-md; background: bg-subtle} / .iris-preview--thumb.iris-preview--thumb-msg {color: text-secondary} |
| `.iris-preview--thumb-dark` | `.iris-thumb--dark` | {background-color: var(--iris-ink-900)} |
| `.iris-preview--thumb-msg` | `.iris-thumb--msg` | .iris-preview--thumb.iris-preview--thumb-msg {color: text-secondary} |
| `.iris-preview__obit-lead` | `.iris-obit__lead` | {font: body; font-family: var(--font-family-serif)} |
| `.iris-preview__obit-mark` | `.iris-obit__mark` | {font: label-strong; font-family: var(--font-family-serif)} |
| `.iris-preview__obit-row` | `.iris-obit__row` | {font: label; font-family: var(--font-family-serif)} |
| `.iris-preview__obit-rows` | `.iris-obit__rows` | {box-shadow: 선 1px line-default} |
| `.iris-preview__obit-title` | `.iris-obit__title` | {font: var(--text-title-1); font-family: var(--font-family-serif)} |
| `.iris-preview__pvdoc-ph` | `.iris-pvdoc__ph` | .iris-preview__pvdoc-ph > i {border-radius: r-sm; background: fill-assistive} |
| `.iris-preview__pvdoc-rule` | `.iris-pvdoc__rule` | {background: line-control} |

ListRow (9개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-row__cm-allrow` | `.iris-cm__allrow` | {box-shadow: 선 -1px line-divider} / {background: bg-subtle} |
| `.iris-row__cm-cancel` | `.iris-cm__cancel` | .iris-row__cm-cancel .iris-row__cm-textbtn {color: text-danger} |
| `.iris-row__cm-extrow` | `.iris-cm__extrow` | {box-shadow: 선 -1px line-divider} |
| `.iris-row__cm-lines` | `.iris-cm__lines` | {border-radius: r-lg; background: bg-page; font: label; color: text-primary} / .iris-row__cm-lines > :first-child {font: body-strong} |
| `.iris-row__cm-list` | `.iris-cm__list` | {border-radius: r-lg; box-shadow: inset 0 0 0 1px line-default} |
| `.iris-row__cm-row` | `.iris-cm__row` | .iris-row__cm-allrow {box-shadow: 선 -1px line-divider} / .iris-row__cm-row.is-group .iris-row__cm-rowt {font-weight: bold} |
| `.iris-row__cm-rowt` | `.iris-cm__rowt` | .iris-row__cm-row.is-group .iris-row__cm-rowt {font-weight: bold} / {font: body; font-weight: medium} |
| `.iris-row__cm-textbtn` | `.iris-textbtn` | .iris-row__cm-cancel .iris-row__cm-textbtn {color: text-danger} |
| `.iris-row__cm-total` | `.iris-cm__total` | {box-shadow: 선 1px line-default} |

EmptyState (1개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-empty--fl-photoempty` | `.iris-fl-photoempty` | .iris-empty.iris-empty--fl-photoempty {border-radius: r-lg; background: bg-subtle} |

InfoBox (2개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-infobox--msgbox` | `.iris-msgbox` | {border-radius: r-lg; background: bg-subtle} |
| `.iris-infobox--pfull-box` | `.iris-pfull__box` | .iris-infobox.iris-infobox--pfull-box {border-radius: r-lg; background: bg-subtle} |

Notice (1개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-notice--cd-warn` | `.iris-cd__warn` | .iris-notice.iris-notice--cd-warn {border-radius: r-xl; background: status-danger-soft} |

KeyValueRow (5개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-kv--chief` | `.iris-chief` | .iris-kv--chief + .iris-kv--chief {box-shadow: 선 1px line-divider} |
| `.iris-kv__chief-help` | `.iris-chief__help` | {font: caption; font-weight: regular; line-height: 18px; color: text-placeholder} |
| `.iris-kv__chief-read` | `.iris-chief__read` | {border-radius: r-md; background: bg-subtle; font: label; font-weight: medium} |
| `.iris-kv__chief-self` | `.iris-chief__self` | {font: label} |
| `.iris-kv__co-hist` | `.iris-co__hist` | {border-radius: r-lg; box-shadow: inset 0 0 0 1px line-default} |

CalendarPanel (1개)

| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-calpanel--calev` | `.iris-calev` | {border: 0; border-radius: r-lg; background: bg-page; font-family: inherit; color: text-primary} / .iris-calpanel--calev:not([data-own="true"]):hover {background: var(--iris-gray-150)} / .iris-calpanel--calev:focus-visible {outline: 2px solid line-focus; outline-offset: 2px} |


### 4-37. 화면 틀 부품 · 남은 화면 변형 (v1.0.19o CMP4)
새 부품 7개 — 화면이 쓰던 클래스를 그대로 부품 클래스로 삼았습니다(모양 · 규칙 자리 그대로, 화면 HTML 그대로). 각 파일의 `<부품>.Look`에 칸 · 변형 클래스를 모두 적었습니다.

| 부품(파일) | 뿌리 클래스 | 칸 · 변형 | 모양 |
|---|---|---|---|
| AuthLayout(`AuthLayout.js`) · AuthLayout.Page | `.iris-auth` · `.iris-authpage` | `__art`(--flower) · `__shade` · `__pane` · `__form` · `__agree*` · `__co` 등 53 · `__top` · `__logo` · `__brand` | 로그인 · 인증 2단(그림 칸 · 그늘 · 폼) · 외부 입력 화면 위 줄 · 로고 |
| ErrorState(`ErrorState.js`) | `.iris-err` | `__head` · `__ic`(--danger/--warning) · `__box` · `__code` · `__desc` · `__acts` 등 11 | 오류 화면(EmptyState 계열): 아이콘 상자 · 제목 · 코드 · 동작 |
| SetupCard(`SetupCard.js`) | `.iris-setup` | `__banner`(--1/2/3) · `__card` · `__step` · `__check` 등 12 · Card 변형 `.iris-card--setup` | 처음 설정 카드 |
| ResultCard(`ResultCard.js`) · ResultCard.Mark | `.iris-done` · `.iris-done-mark` | `__icon` · `__item(s)` · `__name` · `__sub` · `__text` · `__title` · `__actions` | 완료 결과 · 완료 표시(48 파랑 원 + 흰 체크) |
| Tutorial(`Tutorial.js`) | `.iris-tut` | `__ill` · `__scr` · `__bar`(--40/60/80) · `__focus` · `__dots` 등 18 · Modal 변형 `.iris-modal--tut` | 튜토리얼 카드(4-22 · v1.0.19i) |
| GuidePanel(`GuidePanel.js`) · GuidePanel.Search | `.iris-gd` · `.iris-gq` | `__h` · `__sec` · `__ask` · `__tile` 등 7 · `__pop` · `__row` · `__clear` 등 7 | 사용 가이드 판 · 가이드 찾기 |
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

## 5. 화면 패턴

| 패턴 | 구성 | 적용 |
|---|---|---|
| 경조사 등록 발인 일시(v1.0.9c) | '발인 후' 없음 — 경조금(돈)을 보내려고 있던 선택이라 돈 기능을 빼면서 없앰. 보낼 것이 없으면 등록하지 않습니다. 장례식 카드 = 장례식장 · 고인 · 발인 일시 · 더 입력하기. 발인 · 예식 일시는 지금 이후만: 지난 날짜(DatePicker.Day disabled · 흐림 .28) · 오늘 지난 시각(option disabled)은 누를 수 없고, 빠른 칩은 오늘 · 내일 · 모레. 오늘을 고를 때 이미 지난 시각이면 시각을 비움. 서류 없이 등록 = 서류 대기(메뉴 배지 +1) | 경조사 등록 · 임직원 신청 |
| 부고장 보내기(v1.0.4) | 입력 화면 틀. 단계 = 경조사 · 부고 정보 · 상주 · 부고장 테마 · 받는 사람 → 완료 '부고장을 보냈어요'. 받는 사람 = 탭(사내 · 거래처 · 직접 입력) + Checkbox 표(전체 선택 mixed) + 찾기 + 고른 수 칩 + 제외 줄, 많으면 Modal L. 테마 = RadioCard 그림형 2장(라이트 · 다크) + 미리보기 창(`.iris-m-frame` 안 `.iris-obit`, 내용 글자 명조만). 요약 '부고장 요약'(결제 없음). 발인 후 = 먼저 안내 창 '발인이 지났어요' → 다시 보내기만. 들어오는 곳 = 경조사 상세 부고장 줄 · 홈 처리할 일 | 경조사 상세 |
| 화환 문의(v1.0.9b) | 신청이 끝난 화환은 고칠 버튼이 없습니다. 화환 줄(접수 · 배송 중 · 배송 완료)에 TextButton [문의하기] → '문의하기' 창(480 · 안내 info '담당 매니저가 영업일 기준 1일 안에 연락드립니다' · 문의 종류 = 화환 배송 · 법인카드 한도 · 사용 중지 · 기타, 화환 줄에서 열면 '화환 배송' · 문의 내용 안내 '예: 빈소 호실이 바뀌었어요' · [문의 보내기]) | 경조사 상세 · 크게 보기 · 화환 상세 |
| 거래처 화환 발송(v1.0.3) | 결정 화면 + 위쪽 줄 끝 [+ 화환 보내기] Solid Primary L 48(늘 파랑, 이 화면 파랑 3개까지). 표: 상태(내용 폭) · 받는 분 · 경조사 · 상품 · 금액 · 도착(내용 폭) · 주문. 상세 = 결정 쌍(승인 대기) · 상품(그림 + 리본 2장) · 배송지 · 주문 정보 · 기록. 입력 화면 = 받는 곳 · 배송 → 상품 · 결제(그림형 RadioCard 3열 · 처음 6개 + [더 보기 · n] Outlined M) → 완료 '주문했어요'. 거래처 경조금 없음 | 거래처 화환 발송 |
| 결정 화면 | 흰 카드: 밑줄 탭 [진행 중 n][완료 n] → 위쪽 줄(찾기 · [기간](완료만) · [필터]) → 상태 칩 줄 → 표(상태 맨 앞) → TableFooter. 줄 누르면 4:6 상세. 메뉴로 들어오면 가장 급한 건 자동 선택 | 임직원 경조사 · 거래처 화환 발송 |
| 확인 화면 | 표 카드 + 440 DetailPanel(✕로 닫힘), 처음엔 닫힘. v1.0.5: 패널 = 상자형 `.iris-panel--fixed.iris-panel--boxes`(바탕 page) 안 흰 상자 `.iris-panel__box`(r12 · 안쪽 20 · 사이 12) — ① 머리 + 버튼 줄 `.iris-panel__actions` ② 기본 정보(KeyValue compact) ③ 최근 내역(ListRow). 패널이 열리면 캘린더 접힘 · 표는 중요 칸만. 여러 줄 선택 = 떠 있는 막대 없이 위쪽 줄 `.iris-toolbar`가 'n명 선택' 16/600 + Assistive S 버튼 + [선택 해제] Text로 바뀜. 체크 칸 `.iris-table__check` 48. 표 영역 960 이하면 `.iris-table__wide` 칸 숨김(`.iris-table-wrap` 컨테이너 기준) | 임직원 · 거래처 · 결제 내역 · 활동 로그 · 조직 |
| 입력 화면 | SubBar Stepper → 폼 720 + 요약 400 → BottomBar 결제형 → 완료 카드(체크 48 + 24/700 + 진행 목록 + [상세 보기] Primary L + [홈으로] Assistive L) | 경조사 등록 · 화환 보내기 · 부고장 보내기 · 일반 신청 |
| 설정 | SubBar 탭 → 탭마다 흰 카드 여러 장(제목 18/700 + 버튼 S) → 수정 모드면 BottomBar 저장형 | 설정 6탭 |
| 홈 | 인사말(위쪽 줄) → 요약 타일 3 → 처리할 일(ListRow press — 한 줄 [상태 배지] 제목 ····· D-day ›, v1.0.19p) → 최근 처리 내역. 상태 3가지(데이터 · 빈 화면 · 첫 로그인) | 홈 |
| 일반(임직원) 데스크톱 | 같은 앱 틀 · 메뉴 홈 · 거래처 화환 발송 · 설정(읽기) · CTA [+ 경조사 신청] → 홈(요약 3 + 내 신청 ListRow) · 경조사 신청(입력 화면, 결제 없음 · 마지막 버튼 '신청하기') · 내 신청 상세(DetailPanel 머리 같음, 승인 전 [신청 취소]만) | 일반 계정 |
| 로그인 | 왼쪽 `layout-auth-column` 480 칸(위에서 `layout-auth-top` 120 시작, 제목 y 고정) + 오른쪽 그림. 모바일(≤768) = 한 칸(그림 숨김 `.iris-auth__art`), 칸 폭 100% · 좌우 20 · 위에서 `layout-auth-top-mobile` 40 시작(v1.0.2). 뒤로 Text → Stepper narrow → 제목 28/700 → 설명 14 → 칸들 → 주 버튼 L 48 꽉 | 로그인 · 처음 로그인 3단계 · 재설정 · 새 기기 · 회사 고르기 · 임직원 안내 |

---

## 6. 글쓰기 · 숫자 · 정렬

- 상태 이름(이것만): 송금 실패(빨강) / 승인 대기(주황) / 서류 대기 · 진행 중 · 완료 · 반려 · 취소 · 재직 · 휴직 · 퇴사 처리 중 등(회색). '막힘' · '끝난 건'은 쓰지 않습니다.
- 메뉴 이름: 홈 · 임직원 경조사 · 거래처 화환 발송 · 리포트 · 내역 · 임직원 · 거래처 · 설정(모바일 탭은 '경조사' · '화환'으로 줄임).
- 금액 '₩120,000'(오른쪽 정렬 · tabular). 날짜 '5/21 (수) 06:00' · 기간 '2025.05.01 – 05.31' · D-day 'D-2 발인'(7일 안 14/600 검정 · 그 밖 '6/7 예식' 14/600 회색, 빨강 금지).
- 알림 말투 '…했어요' + [되돌리기]. 버튼은 동작 이름('승인하기' · '3건 한 번에 보내기 · ₩120,000 결제').
- 숨김 기능: 임직원 · 거래처 경조금(부의금 · 축의금 · 송금 · 계좌)은 v1.0 범위 밖. 화면 · 글자 0개(서류 · 약관 제외).

**용어(v1.0.18g 정리)**

| 말 | 뜻 | 쓰지 않는 말 | 근거 |
|---|---|---|---|
| 리본 인사말 | 화환 리본에 적는 인사말(근조 · 축하마다 기본 하나 · 12자까지) | 리본 문구 · 오른쪽 리본 | v1.0.18 · v1.0.18b |
| 보내는 사람 이름 | 부고장 · 문자 · 화환 리본에 적는 회사 · 보내는 사람 이름 | 왼쪽 리본 | v1.0.18 |
| 월 사용 한도 | 회사가 콘솔에서 카드마다 정한 한 달 한도(카드사 한도와 다름) | 월 한도 · 한도 문의 | v1.0.17o |
| 권한 | 대표 = 관리자(같은 권한 · 범위 전 본부). 일반 = 내 경조사 신청 · 거래처 화환 보내기 '승인 후' · 조직 · 복지 정책 · 회사 정보 보기. '대표만' 글 없음 | 대표 전용 · 담당 본부만 처리 | v1.0.18d |
| 담당 본부 | 관리자가 알림을 먼저 받는 본부(처리 범위를 막지 않음) | — | v1.0.18d |
| 다시 받기 | 인증번호 다시 보내기 버튼 | 재전송 | v1.0.17q |

---

## 7. 모바일 (≤768, 기준 390×844)

- 대표 · 관리자도 모바일에서는 임직원 화면(내 신청) + '관리 화면은 PC에서 써 주세요'.
- v1.0.19b 모바일 경조사 신청(v3.9 390): 위 줄 뒤로 있음 = `TopBar.Mobile` 변형 `.iris-m-topbar--back`(뒤로 x 0 · 제목 x 52) · 진행 표시 띠 안쪽 위아래 20(글 y 76 · 막대 y 108 · 첫 카드 y 144) · 경조사 구분 고르기 카드 위아래 2줄(`.iris-kinds`, 각 56 · 사이 8) · 일시 = 날짜 칸 꽉 → 8 → 빠른 날짜 칩 한 줄 → 12 → 시각 칸 꽉(`.iris-dt--stack`, 부고 · 결혼 같음) · 장례식장 [검색] 좌우 16(`--btn-px`) · 비어 있을 때 칸 오른쪽 16 · '더 입력하기' 글 뒤 아래 꺾쇠 16(펼치면 위) · 아래 띠 [이전] 96 + 오른쪽 버튼 나머지 폭(없으면 꽉).
- v1.0.19e 모바일 설정(v3.9 390): 모든 역할 보기만 · 탭 '조직 · 복지 정책 · 회사 정보'(v3.9 일반 탭과 같음, 권한 · 발송 설정 · 법인카드는 없음). 대표 · 관리자는 맨 위 '관리 설정은 PC에서 써 주세요 · 모바일에서는 보기만 할 수 있어요'(Notice rule). 조직 = 본부 줄(이름 · 팀 · 담당자 · 인원), 복지 정책 = 장례 · 결혼 지원 카드(관계 · 지원 · 경조 휴가 · 기본 화환), 회사 정보 = 사업자 정보 · 주소 · 연락처. 버튼(추가 · 수정 · 요청)은 없음. 맨 아래 '도움' 카드 = 튜토리얼 다시 보기(아래 시트) · 사용 가이드(아래 시트: [튜토리얼 다시 보기] + 자주 묻는 질문).
- v1.0.19d 모바일 거래처 발송(v3.9 390): 목록 카드 = 밑줄 탭 '처리 중 n · 완료 n' → 찾기 + 필터 아이콘(필터 = 아래 시트 '상태 · 화환 구분' + [적용]) → [화환 보내기] 카드 폭 꽉 → 줄(배지 · 받는 분 · 경조사 · 상품 금액 · 승인 기다리는 중(주황) · 오른쪽 날짜) → '총 n건'. 빈 목록 '아직 보낸 화환이 없어요' + [화환 보내기]. 줄을 누르면 상세(위 줄 ‹ · DetailPanel 변형 `--m` 한 칸, 승인 대기 띠 · 진행 3단계 · 주문 정보 · 배송 사진 · 기록). 화환 보내기 = 진행 표시 1/2 받는 분 · 배송 → 2/2 상품 · 결제(상품 2열) · 아래 띠 '주문 요약 ₩ ⌃'(요약 시트, 합계 '결제 예정 금액' 한 줄 + 승인 마감 '…17:00까지 승인돼야 …에 도착해요') + [이전] [다음 · 상품 확인 / 승인 요청하기 · ₩] → 확인 시트 → 완료. 일반(모바일 = 모든 역할)은 결제 수단 칸 없음 · '승인되면 회사가 결제해요'. 하위 화면(상세 · 보내기)은 아래 탭 줄 없음. 아래 탭 줄은 본문이 짧아도 폰 틀 맨 아래.
- v1.0.19c 모바일 내 신청 상세(v3.9 390 큰 상세 한 칸): 홈 '내 신청' 줄 · 홈 [서류 올리기] → 상세. 위 줄 ‹ + '내 신청' · 아래 탭 줄 없음. 순서 = 머리 카드(배지 · 제목 24/700 · 메타 · 진행 단계 '신청 · 승인 · 진행 · 완료' · 승인 대기 띠 / 반려 사유 띠 · 서류 띠) → 받게 될 지원 → 보낼 것 → 서류 → 기록 · 메모 → 승인 → 경조 정보(`.iris-cf--m`, 카드 사이 12 · 안쪽 20). 서류 줄 = 그림 · 이름 · 배지 한 줄, 버튼은 아래 줄 꽉. 승인 전만 아래 띠 [신청 취소](위험 글 버튼) : [수정](테두리) = 1 : 2, 신청 취소 확인은 아래 시트.
- v1.0.19a 모바일의 '나' = 로그인한 사람 한 명: 홈 내 신청 · 요약 칸 · 서류 띠 · 알림 · 경조사 신청 '신청하는 사람'이 모두 같은 사람. 견본에 본인 신청이 없으면(대표 한서연 · 관리자 김도현) 빈 상태 '아직 신청한 경조사가 없어요' + [경조사 신청] · 요약 칸 0 · 서류 띠 없음 · 알림 없음.
- 위 줄 56(`.iris-m-topbar`, 제목 18/700 또는 ‹ + 제목, 알림 44) · 아래 탭 줄 56 + 안전 여백(`.iris-m-tabbar`, 아이콘 24 + 12/600, 고름 검정 · 나머지 .74) · 데스크톱에서 device=모바일로 볼 때는 `.iris-m-frame` 390×844 틀(페이지 바탕 위 가운데) · 본문 좌우 20 · 카드 r12 [D1] · 카드 사이 12 · 카드 안쪽 20.
- 목록 = 카드형 줄 · 창 = BottomSheet · 누르는 영역 44 이상 · 글자 단계는 데스크톱과 같음.

---

## 8. 접근성

- 대비: 본문 4.5:1 이상(`text-secondary` .74 = 5.3:1), 주황 글자 #A85000 = 4.6:1.
- 키보드: 모든 동작 Tab으로 닿음 · 초점은 `:focus-visible`에서만 2px 파랑 · 창 · 층 Esc로 닫힘 · 창 안 초점 가둠.
- 이름표: 아이콘 버튼 aria-label · 체크 일부 = aria-checked="mixed" · 꺼진 버튼 = disabled + aria-disabled · 고르기 카드 = role radio · 탭 = role tab.

---

## 9. 운영 규칙

1. 바꾸는 순서: 이 문서 → 토큰 파일 → 부품 → 시트 → 화면. 화면만 고치는 일은 없습니다.
2. 새 모양이 필요하면 먼저 기존 부품 속성으로 되는지 보고, 안 되면 부품을 늘리고 이 문서에 적습니다.
3. 덧씌우기(!important · 화면별 예외 CSS · 화면 직전 글자 바꾸기) 금지.
4. 점검(바꿀 때마다): 토큰 밖 값 0 · 부품 아닌 같은 모양 0 · 덧씌우기 0 · 12 미만 글자 0 · 가로 스크롤 0 · 파랑 개수 규칙 · 1600×1000 / 1280 / 390 확인.
5. 판 번호: 토큰 · 부품 값이 바뀌면 v1.x, 구조가 바뀌면 v2.0. 변경 기록에 날짜 · 무엇 · 왜.

---

## 10. 지금 화면과 다른 곳 (1644 폭 21개 화면 측정, ?v=471)

| 무엇 | 지금 | v1.0 |
|---|---|---|
| 글자 조합 | 21가지(14/24 · 16/22 · 16/20 · 12/20 · 12/18 …) | 11가지 |
| 16/500 | 111곳(메뉴 이름) | 메뉴만 허용([D6]) |
| 배지 줄 높이 | 16 · 18 · 20 섞임(51곳 20) | 16 |
| 모서리 6 @ 32~40 높이 | 300곳 넘음(메뉴 줄 · 회사 전환 · 아이콘 버튼) | 사다리(32 = 8, 40 = 10) |
| 바탕색 | 27가지 | 토큰 바탕 · 채움만 |
| 고름 연파랑 | .06 · .08 · .10 | .08 |
| 카드 모서리 | 12 · 16 | 12 |
| 창 폭 | 480 · 560 · 640 | 480 · 640 |
| 아이콘 버튼 | 32 · 36 · 40 | 32 · 40 |
| 덧씌우기 | 확장 파일 !important 5,280개 · 우선순위 끌어올리기(':not(#_z)' 3,500번 반복) | 0 |
| 따로 만든 같은 모양 | 이름 · 값 줄 8곳 · 로그인 '등록된 정보' 상자 | 부품 |
| 오류 | 홈 → 임직원 경조사 → [완료] → 거래처 화환 발송 → 임직원에서 'h is not a function'(3번 중 2번) | 0 |

---

## 11. 적용 순서 (Claude Design, 한 번에 한 묶음 · 전후 측정)

1. **토큰 파일 넣기**: `iris-ds/iris-tokens.css`를 프로젝트에 넣고 콘솔 · 시트가 읽게 함. 화면 변화 0 확인.
2. **부품을 토큰으로**: Button → IconButton → 입력칸류 → 체크 · 라디오 · 고르기 → 칩 · 탭 · 세그먼트 → 배지 → 표 · 목록 · 이름 · 값 줄 → 카드 · 상자 → 창 · 시트 · 층 → 띠 · 진행 표시 → 틀(SNB · TopBar · Rail). 부품마다 숫자 대신 토큰.
3. **시트 다시 만들기**: 컴포넌트 시트를 이 문서 순서 하나로(지금의 '11/27 · 11/20 · 기본 부품' 겹친 구역 정리).
4. **화면 옮기기**: 화면마다 따로 그린 모양 → 부품. 결정 항목(D1~D7) 반영.
5. **덧씌우기 지우기**: 묶음 하나씩 지우고 21개 화면 전후 비교(달라진 것 = 의도한 것만).
6. **넘겨주기 묶음**: 이 문서 + `iris-tokens.css` · `iris-tokens.json` + 시트 화면 사진 + (원하면) 피그마 변수 · 부품.


---

## 12. IRIS 부품 · 출처 표기 (v1.0.7)

IRIS 부품은 `iris-ds/components/`에 있는 IRIS 자체 부품입니다. 바깥 연결 없이 이 폴더만으로 돌아갑니다. 출처 표기: 아래 표의 부품은 Wanted Montage(montage-web, MIT License) 기반이라 각 파일 머리에 출처 · MIT 표기를 두고, 원문은 `iris-ds/LICENSE-montage.txt`에 둡니다.

- IRIS 부품이 맡는 것: 동작 · 상태 관리 · 접근성(role · aria-*) · 키보드(Esc · 방향키 · Enter · 포커스 가둠/되돌리기) · 속성 이름(variant · color · size …). size에는 `xsmall`이 있습니다.
- 모양: 부품은 `iris-components.css` 클래스와 IRIS 토큰만 그립니다. 바깥 스타일(Emotion · theme · sx) · 값은 없습니다.
- 출처 경로(표기용) 앞부분은 모두 `packages/core/src/components/`입니다.

| IRIS 부품 | 출처 표기(montage-web 경로) | 동작 · 접근성 · 키보드 | 모양(IRIS 클래스) | 라이선스 |
|---|---|---|---|---|
| Button | button/ | variant · size · fullWidth · disabled + aria-disabled · loading(누름 막기 · aria-busy) · type="button" | `.iris-btn` --l/m/s/xs · --primary/assistive/negative/outlined · --block | MIT |
| TextButton | text-button/ | size · disabled · type="button" | `.iris-btn--text` | MIT |
| IconButton | icon-button/ | variant · size · disabled · aria-label 필수 | `.iris-icon-btn` --m/s · --primary/assistive | MIT |
| TextField | text-field/ | 왼쪽 아이콘 · 뒤 내용 · invalid → aria-invalid · 제어/비제어 값 | `.iris-input` · --picker · `.iris-input-wrap` | MIT |
| Select | select/ | 값 · onChange · 왼쪽 아이콘 · 기본 select 키보드 | `.iris-select` | MIT |
| TextArea | text-area/ | 값 · invalid → aria-invalid | `.iris-textarea` | MIT |
| SearchField | search-field/ | 돋보기 · 값 · Esc = onClear | `.iris-search` | MIT |
| Checkbox | checkbox/ | checked · onCheckedChange · indeterminate(aria-checked="mixed") · locked | `.iris-check` · `input.is-locked` | MIT |
| Radio | radio/ · radio-group/ | checked · name 묶음 · 방향키(기본 radio) | `.iris-radio` | MIT |
| Switch | switch/ | role="switch" · aria-checked · onCheckedChange | `.iris-switch` | MIT |
| Chip | chip/ | active → aria-pressed · 적용 칩 | `.iris-chip` · --applied · `.iris-chips` | MIT |
| SegmentedControl | segmented-control/ | role="group" · aria-pressed · 방향키 · Home · End로 옮기며 고름 | `.iris-seg` | MIT |
| Tabs | tab/ | role="tablist" · tab · aria-selected · 고른 탭만 Tab 순서 · 방향키 · Home · End | `.iris-tabs` · `.iris-tab` | MIT |
| Badge | content-badge/ | color · Dot(aria-hidden) | `.iris-badge` --danger/warning/neutral · `.iris-dot` | MIT |
| CountBadge | push-badge/ | maxCount(99+) · color | `.iris-count` · --danger | MIT |
| Notice | section-message/ | variant · role(막힘 · 주의 = alert, 그 밖 = status) | `.iris-notice` 4색 | MIT |
| Modal | modal/ · focus-scope/ | role="dialog" · aria-modal · 열면 창으로 포커스 · Tab 가둠 · 닫으면 연 버튼으로 되돌림 · Esc = onClose · Dim 누르면 닫힘 | `.iris-modal` · --l · `.iris-dim` | MIT |
| BottomSheet | modal/(바닥 시트) · focus-scope/ | Modal과 같음 | `.iris-sheet` | MIT |
| Popover | popover/ · dismissable-layer/ | Esc = onClose · 바깥 누르면 닫힘(data-pop 규칙) | `.iris-popover` --filter/period/notice/profile | MIT |
| Menu | menu/ | role="menuitem" · 위아래 · Home · End · Esc = onClose · 위험 항목 | `.iris-menu` · `.is-danger` | MIT |
| Toast | toast/ | role="status" · aria-live="polite" · 되돌리기 자리 | `.iris-toast` | MIT |
| Tooltip | tooltip/ | role="tooltip" · 대상 aria-describedby 연결 · 올림/포커스 때 보임 · 아래로 | `.iris-tooltip` · `.iris-tip-host` · `.is-below` | MIT |
| Table | table/ | table 구조 그대로 · 줄 고름(aria-selected) · 칸 폭(colWidths) | `.iris-table` · --auto · `.iris-table-wrap` · `.iris-table-footer` | MIT |
| ListRow | list/(ListCell) | 고를 수 있는 줄(role="option")은 Enter · Space로 누름 | `.iris-row` · `.iris-list` | MIT |
| Pagination | pagination/ | aria-current="page" · 이전 · 다음 aria-label · 끝이면 disabled · 좌우 방향키 | `.iris-pager` | MIT |

IRIS 전용 부품(출처 표기 없음 · 같은 폴더 · 같은 방식, 공통 동작은 `_core.js`): Icon(v1.0.8 · 이름이 비면 그리지 않음) · StatTile · ProgressSteps · TodoBox · Timeline · BottomBar · Stepper · KeyValueRow · SummaryPanel · DetailPanel · FileDropzone · DatePicker(날짜 칸 방향키) · CalendarPanel · SideNav · TopBar · Rail · EmptyState · ProgressBar(role="progressbar") · RadioCard · Avatar · IconTile · Card · Section · Text(v1.0.19k) · InfoBox(v1.0.19l) · Preview(v1.0.19n) · AuthLayout · ErrorState · SetupCard · ResultCard · Tutorial · GuidePanel · AppShell(v1.0.19o).

쓰는 규칙
1. 화면(콘솔 · 시트)은 `iris-ds/components/` 부품만 씁니다. 화면 HTML에 `.iris-btn` 같은 부품 클래스를 직접 쓰지 않습니다(부품 안쪽 칸 `__` · 칸 배치 클래스, 그리고 클래스 계약 부품 Card · Section · Text(`iris-card*` · `iris-section*` · `iris-t-*` · `iris-c-*` · `iris-w-*`)는 클래스를 바로 써도 됩니다).
2. 불러오기: `_core.js` 다음에 부품 파일을 `<script src>`로 넣고 `IRIS.<이름>`으로 씁니다. 순서는 상관없습니다.
3. 화면 틀이 부품을 감싸는 칸(`.sc-host-x`, display:contents)을 만들어도 모양이 같도록, 자식 · 형제 선택자에는 `:where(.sc-host-x)` 짝을 둡니다(선택자 세기 그대로).
4. 바깥 디자인 시스템(WDS · montage-web) 연결 · 불러오기는 0입니다. 출처 표기(부품 파일 머리 · `LICENSE-montage.txt`)는 지우지 않습니다.

---

## 변경 기록

- v1.0.20j (2026-12-07) 정리(FIX12, 사용자 12/7 "인물 프로필 누르면 '내 계정 설정' 필요 없고, 로그인 방식은 카카오가 아니고 휴대폰 인증 방식인 거고. 계정 설정 지우고 로그아웃만 있도록 해 줘."): 왼쪽 아래 [내 계정] 프로필 창 = 머리(아바타 · 이름 직함 · 역할 · 본부) → 휴대폰 · 로그인 방식 '휴대폰 인증'(카카오 뺌) → [로그아웃] 하나. [내 계정 설정] 버튼 · 연결 코드(pfSettings) 지움. 콘솔 '카카오' · '계정 설정' 0. 일반 · 관리자 같은 창 · 모바일에는 프로필 창 없음. [로그아웃] → '로그아웃할까요?' 확인 → 로그인 화면 그대로.
- v1.0.20j (2026-12-07) 부품 시트(DS1, 사용자 12/7 "디자인 시스템만 따로 — 시트를 지금 판으로"): `iris-ds-sheet.html` 다시 만듦 — 제목 · 날짜 v1.0.20j · 2026-12-07. 부르는 부품 49 → 62개(빠졌던 AppShell · AuthLayout · Card · ErrorState · GuidePanel · InfoBox · PeriodFilter · Preview · ResultCard · Section · SetupCard · Text · Tutorial 더함, 각 기본 + 변형 · 쓰는 곳 한 줄). 12/7 바뀐 것 반영: 글자 버튼 검정 · Select 빈 값 자리표시 색 · 필수 점 가운데 · 펼치기/접기 꺾쇠 ⌄/⌃ · 주소 칸 + [검색] · ListRow split/press · 법인카드 표 금액 두 줄 · Menu below-end · Section apart · ResultCard 여백 40. 토큰 칸 = iris-tokens.css를 그대로 읽은 216개(예: --color-text-warning #A85000). 시트 배치 클래스(.sheet-*)는 부품 클래스를 고르지 않음 · 인라인 style 0 · box-style 0 · 떠 있는 층(Modal · Popover · 오류 · 로그인)은 견본 칸(.sheet-stage, transform으로 층을 칸 안에 가둠) 안에서 보임. 아이콘 묶음(iris-v4/sprite.js 내용)을 시트 안에 넣어 콘솔 파일 없이 열림. 부품 · 토큰 · css 변경 없음.
- v1.0.20i (2026-12-07) 고침(FIX11b, 급함): 줄 중간 // 주석이 뒤 코드를 먹은 2곳 — 홈 처리할 일 `toggleMore`(v1.0.20h에 생김 → [더 보기 · 접기] 안 눌림) · 설정 › 복지 정책 카드 `showEdit` · `editOff`(v1.0.19z에 생김 → 장례 · 결혼 [수정] 사라짐) → /* */로 바꿔 코드 살림. 콘솔 · 부품 JS 전체 검사 결과 이 2곳뿐. 규칙: 주석은 /* */, // 주석은 줄 맨 끝에만. `tools/check-overrides.py` 새로(검사 1~5 = 덮어쓰기 A~E + 검사 6 '주석에 묻힌 코드': // 뒤 같은 줄에 '이름: (' · '이름: this' · '이름: String(' · '이름: !!' → 실패).
- v1.0.20h (2026-12-07) 맞춤(FIX11, 사용자 12/7 "홈에 접기 부분이 왜 버튼이 이상하지? 확실히 맞춰 줘."): 펼치기 · 접기 버튼 한 규칙(4-1 TextButton 아래). 홈 처리할 일 [접기] 아이콘 #i-up(올리기 화살표) → #i-chev-up + aria-expanded. 임직원 상세 '최근 경조사' · 거래처 상세 '최근 발송 내역' [n건 더 보기 / 접기]에 꺾쇠 · aria-expanded 더함. 로그인 견본 계정 [펼치기 / 접기]에 꺾쇠 · aria-expanded. 알림 상세 [받는 사람 보기 / 접기]의 돌리는 꺾쇠(.iris-nc__chev · is-open, 스타일 지움) → #i-chev-down / #i-chev-up. 접는 줄 버튼 12곳(더 입력하기 · 예식 더 입력하기 · 서류 올리기 · 메모 쓰기 · 장례케어 자세히 · 보낼 것 접는 칸, PC · 모바일) 회색 → 기본 검정. `.iris-card__more` 글 ↔ 꺾쇠 사이 2 → 4. #i-up 8곳 중 7곳 = 파일 올리기 칸(FileDropzone) 그대로, 1곳(홈 접기)만 꺾쇠로.
- v1.0.20g (2026-12-07) 맞춤 · 개선(FIX10, 사용자 12/7 "경조사 등록 필수 값이 잘 표현이 안 되는 것 같은데 빨간 점이 기준이 다 달라, 가운데 정렬로 맞춰 줘. 부고장 변경에서 '부고장은 등록 뒤 상세에서 고칠 수 있어요' 이러는데 여기서 바로 할 수 있게 해 줘야지. 그리고 '등록하고 발송했어요' 이 부분의 위 · 아래 패딩이 좁은 것 같아, 늘려 줘."): ① 필수 점 — 보조 글 이름표 `--hint`가 baseline이라 점이 3.5 처지고 사이 8이던 것 → center · 사이 4 · 보조 글 점 뒤 8, 서류 줄 이름표 사이 6 → 4, `.iris-required` flex none. ② 2단계 '보낼 것' 부고장 [변경] = 토스트 대신 상세와 같은 '부고장 초안 수정' 창(상주 임직원 · 고인 · 빈소 · 발인 · 보내는 사람 이름 · 안내 문구 · 개별 수신인)을 그 자리에서 — 값은 등록 양식 r.ntDraft에 담아 카드 '받는 사람'(추가 n명) · '보내는 사람' · 확인 창 '부고 문자' · 만든 경조사(ntDraft → 상세 창 기본값)로 이어짐. '등록 뒤 · 상세에서' 안내 토스트 0. ③ ResultCard 변형 `card`(.iris-done--card): 완료 카드 위 · 아래 40(모바일 32) — `--done-pt` · `--done-pb` 토큰, 좌우 그대로. 등록 완료 · 모바일 신청 완료 · 모바일 화환 주문 완료 3곳.
- v1.0.20f (2026-12-07) 고침(FIX9b, 사용자 12/7 모바일 390 배송 주소 자리표시 잘림): 모든 주소 칸 자리표시 '도로명 · 건물명 · 지번으로 검색' → '도로명 · 건물명 · 지번'(PC · 모바일 통일, 사용자 추천). 주소 검색 창 검색 칸 자리표시와도 같은 말.
- v1.0.20e (2026-12-07) 맞춤(FIX9, 사용자 12/7 "다 통일해 줘."): 주소 · 장소 찾는 버튼 = 모두 [검색] — [주소 찾기] 5곳(화환 보내기 배송 주소 PC · 모바일, 회사 정보 본사 주소, 거래처 추가 · 정보 수정 기본 배송지, 일정 추가 장소) → 장례식장 [검색]과 같은 Button L primary + `.iris-place__btn` · 칸과 사이 8 · 모바일 좌우 16(`.iris-field-row--search` 새 변형) · 화면 읽기 이름 '<칸 이름> 검색'. 화환 보내기 배송 주소 칸도 돋보기 · 칸 눌러도 열림 · 자리표시 '도로명 · 건물명 · 지번으로 검색'. 모바일 '주소 찾기' 시트 제목 → '주소 검색'. PlaceSearchField [주소로 찾기] → [주소로 검색]. 콘솔 · 부품 '주소 찾기' 글자 0.
- v1.0.20d (2026-12-07) 개선(FIX8, 사용자 12/7 "거래처 정보 수정에서 주소 부분은 검색 버튼이 있도록 해 줘야지. 주소 관련은 검색 이런 게 있어야 해. 전부 찾아서 변경."): 주소 · 장소 칸 규칙(4-3)을 정하고 버튼 없던 칸을 모두 바꿈 — ① 거래처 정보 수정 '기본 배송지'(글 칸 → 읽기 전용 칸 + [주소 찾기] → 주소 검색 창) + '상세 주소' ② 거래처 추가 '주소' → '기본 배송지'(같은 칸 · 전에는 칸 아래 목록이 펼쳐지던 방식) + '상세 주소' ③ 캘린더 일정 추가 '장소'(글 칸 → 같은 칸 + [주소 찾기], '상세 장소' 그대로) ④ 경조사 등록 · 신청 '예식장'(PC 글자 후보 칸 · 모바일 예식장 찾기 시트 → 장례식장과 같은 PlaceSearchField + [검색] · 못 찾으면 [주소로 찾기] · [문의하기]). 주소 검색 창은 같은 하나(새 대상 'ef' · 'ca'), 다른 창 위에 뜨도록 Dim `iris-dim--top`. PlaceSearchField 빈 결과 · 오류 글이 aria-label 이름(장례식장/예식장)을 따름. 쓰지 않게 된 모바일 '예식장 찾기' 시트 지움.
- v1.0.20c (2026-12-07) 개선(FIX7, 사용자 12/7 "거래처 화환 발송에서 중요한 건 화환 보내기 버튼이니까 이것도 primary 컬러로 해 줘. 괜찮음."): 거래처 화환 발송 목록 머리 [+ 화환 보내기] = 늘 Button Solid Primary(L 48 · + 아이콘 · 위치 그대로). U07 '상세가 열리면 테두리' 전환 뺌 — 상세 [승인하기]와 같이 보이는 것은 사용자 승인 예외로 Button 절에 적음. 빈 상태 PC 버튼은 쓰지 않는 상태(emptyFlowerCta 늘 꺼짐)라 그대로 · 모바일 머리 [화환 보내기]는 이미 Primary.
- v1.0.20b (2026-12-07) 고침(FIX6b, 사용자 12/7 법인카드 ⋯ '카드 삭제'가 아무것도 안 열림): 원인 = 확인 창(pcf) 값이 임직원 · 거래처 화면 계산 안에서만 나와 설정 화면에서는 창이 안 뜸(권한 해제 · 기본 카드로 쓰기도 같음) → 콘솔 전체에서 `pcfVals()`. 카드 삭제 = 확인 창 '[카드] 카드를 삭제할까요?' + v3.9 문구(~요) '지난 결제 내역은 남고, 앞으로 이 카드로는 화환을 결제할 수 없어요. 되돌릴 수 없어요.' + [취소] [삭제](Negative) → 줄 빠짐 · 요약 3칸 다시 셈 · 토스트 '카드를 삭제했어요'(되돌릴 수 없어 되돌리기 없음) · 활동 로그 한 줄. 기본 카드 삭제 = 설명 앞에 '기본 카드예요. 삭제하면 [남은 카드]이/가 기본 카드가 돼요.' + 기본 배지 옮김. 카드가 한 장이면 '카드 삭제' 꺼짐 + 보조 글 '카드가 한 장뿐이라 삭제할 수 없어요'(Menu.Item 새 변형 `stack` · `.iris-menu__sub` · 꺼진 항목 흐린 글). 기본 카드로 쓰기 = 확인 창(바꾸기 = Primary) → 기본 배지 옮김 · 토스트 '기본 카드를 바꿨어요' · 활동 로그.
- v1.0.20a (2026-12-07) 고침(FIX6, 사용자 12/7 "법인카드 부분에 이번 달 사용 금액이 계속 있으니까 간격이 계속 깨져, 개선해 줘. 여기서 더보기 눌렀을 땐 아예 작동 안 하네."): ① 설정 › 법인카드 표 '이번 달 사용' = 두 줄 고정 — 윗줄 사용 금액 14/600 검정 · 아랫줄 '한도 ₩…' 14/400 회색(13 글자 토큰이 없어 14), 둘 다 줄바꿈 금지 · 숫자 고정폭 · 사이 2 → 두 카드 줄 높이 같음(64). 옛 '금액 / 한도' 한 줄 규칙(`--1` · `iris-num--use` · `cd__of1` · Card.Look `__cd-use--1`) 지움. ② 용도 칸 = 말줄임 + 잘릴 때만 Tooltip(Tooltip.Host truncated). 자르는 칸은 카드 · 상태만. ③ ⋯ 메뉴가 잘리던 원인 = 행동 칸까지 `overflow: hidden`이던 셀 규칙 → 행동 · 용도 칸은 자르지 않음. Menu 새 변형 `place="below-end"`(버튼 아래 4 · 오른쪽 끝 맞춤, 아래 보이는 칸이 모자라고 위에 들어가면 `is-up`으로 위로) — 화면의 ⋯ 메뉴 7곳(권한 · 관리자 · 발송 설정 · 임직원 · 법인카드 등) 인라인 위치 값을 이 변형으로 바꿈. 법인카드 ⋯ = aria-haspopup="menu" · aria-expanded. ④ 메뉴 항목: 카드 이름 · 용도 수정 → '법인카드 수정' 창(안내 글의 카드 이름 · 이번 달 사용을 그 카드 값으로 — 전에는 '신한' · ₩2,940,000 고정), 월 사용 한도 바꾸기 → 한도 창, 기본 카드로 쓰기(기본 아닌 카드만) → 확인 창, 카드 삭제(빨강) → 확인 창(삭제 · Negative).
- v1.0.19z (2026-12-07) 고침(FIX5, 사용자 12/7 "기본 화환 변경 이 부분 사진 이상해, 넣지 마. 같은 표에 있으니까 구분이 딱히 안 되네. 경조 휴가도 있는데 같은 표 줄에 들어가면 안 되는 거 아니냐."): 설정 › 복지 정책 기본 화환을 관계 표에서 뺌(표 = 관계마다 다른 값, 기본 화환 = 카드 단위 설정). 표는 관계 줄만 · 맨 아래 줄 아래 선 없음. 썸네일 뺌(Preview `__flthumb` · 스타일 지움). 표 아래 Section 변형 새 `apart`(앞 칸과 간격 32로만 나눔 · 위 선 없음): 머리 = Section 제목 '기본 화환' 16/700 · 오른쪽 끝 Button S 테두리 [변경](대표만, 일반은 값만) → 기존 화환 바꾸기 창 / 값 줄 = '근조 3단 화환 · ₩120,000'(결혼 '축하 3단 화환') 14/400 검정 + '모든 관계에 같은 화환을 보내요' 14 회색(좁으면 아래 줄). 표 + 기본 화환은 한 묶음(`.iris-pol__body`, 카드 사이 16 대신 간격 32만).
- v1.0.19y (2026-12-07) 고침(TIME1, 사용자 12/7 "경조사 등록에 '시각 선택'이 아니라 '시간 선택'인데, 이것만 플레이스홀더 느낌으로 안 되어 있네."): ① 콘솔 '시각' 30곳 → '시간' — 안내 글 '시간 선택'(Select 5 · 모바일 고르기 칸 3) · 화면 읽기 이름('도착 시간' · '발인 시간' · '시간') · 설명 글('발인 시간을 기준으로 …' · '발인/예식 시간 기준으로 …') · 모바일 시트 '시간 고르기' · 활동 기록 표 머리 · 상세 '시간' · 화환 늦음 안내 '도착 시간을 바꾸거나 …'. ② Select: 값이 빌 때 안내 글 = `.iris-sel__val--ph`(자리표시 색 rgba(55,56,60,.61)), 고르면 검정 — 전에는 고른 값처럼 검정이었음. 빈 값 안내 줄 쓰는 곳: 시간 선택 5 · 관계 선택 2 · 사유 선택 2 · 고르기 1 · 화환 칸 안내 1.
- v1.0.19x (2026-12-07) 고침(FIX4b, 사용자 12/7 "1번(처리할 일 올림)은 실제 콘솔에서 아직 그대로"): 실제 콘솔에서 올림 바탕(`::before` z 0 · 불투명 rgb(250,250,251))이 위치 없는(static) 제목 BUTTON(배지 · 제목)을 덮음 — v1.0.19w의 split 전용 규칙이 실제 화면에 안 먹었음. 누를 수 있는 줄 모두(`.iris-row:where(.iris-row--press, .iris-row--split, [role=button], [role=option])`)에 `isolation: isolate` + `::before` z −1 → 칸 위치와 상관없이 글 · 배지가 언제나 올림 바탕 위. split 전용 isolation · z 규칙은 뺌. 누를 수 있는 줄 20곳 안에 떠 있는 판(메뉴 · 팝오버)이 없음을 확인. 쓰지 않는 옛 튜토리얼 상자 스타일 `.iris-gd__foot` · `__tut` · `__tutic` · `__tutt` · `__tuts` · `__auto`(규칙 13줄)와 GuidePanel.Look 6개 뺌.
- v1.0.19w (2026-12-07) 고침 · 개선(FIX4, 사용자 12/7 "설정-복지 정책 기본 화환 [변경]이 눈에 안 띄어 개선, 홈 처리할 일 마우스 올리면 아예 사라지는 현상 개선, 임직원 경조사 D-3 말고 6/14 같은 건 볼드가 아니라 눈에 안 띔 개선, 튜토리얼 다시 보기 개선"): ① 홈 처리할 일(split 줄) 올림 바탕이 배지 · 제목을 덮던 것 — 제목 칸이 쌓임 맥락이 없어 `::before`(z 0)가 글 위에 그려졌음 → `.iris-row--split { isolation: isolate }` · `::before` z −1(바탕 · 초점 링 = 글 뒤). 다른 press 줄은 칸이 모두 z 1이라 그대로. ② 날짜 값 굵기 하나로(700): 임직원 경조사 표 일정(`--plain` 굵기 빼고 색만) · 좁은 목록 · 거래처 화환 발송(도착 · 목록 날짜 · 끝난 건 16/400 → 14/700 회색) · 홈 D-day(`.iris-row__meta--date` 14/700 검정, 하루 이내 빨강) · 일반 홈 · 모바일 내 신청 · 모바일 목록. 지난 날 · 끝난 건 · 서류 대기 = 회색. ③ 설정 › 복지 정책 기본 화환 = 표의 한 줄: 첫 칸 '기본 화환'(관계 칸과 같은 자리 · 같은 글) · 값 = 작은 상품 썸네일 40(Preview `__flthumb`) + '근조 3단 화환 · ₩120,000' · 오른쪽 끝 Button S 테두리 [변경](대표만 · 일반은 보기만) — 장례 · 결혼 카드 모두. 표 아래 따로 있던 줄 · TextButton [변경] 뺌. ④ 가이드 판 튜토리얼 = 회색 상자 대신 ListRow 목록 두 줄: [IconTile ↺] '튜토리얼 다시 보기' 16/600 + '화면 3장 · 1분' 14 회색 + › (줄 전체 누름) / '들어올 때마다 튜토리얼 보기' 14/400 검정 + 스위치. 모바일 설정 › 도움 '튜토리얼 다시 보기'도 같은 줄(IconTile + 보조 글).
- v1.0.19v (2026-12-06) 맞춤(BTN1, 사용자 12/6 "전체 보기 이런 게 다 파란색이 많아서 오히려 이게 더 위계가 커 보이네. 그냥 블랙으로 가자."): ① TextButton 기본 색 = 검정 14/600(v3.9) · 꺾쇠 같은 색 · 올림/누름 = 회색(`fill-neutral` · `fill-assistive`) — 12/2 P11(파랑 + ›)을 바꿈. 콘솔 `color="primary"` 2곳(자주 묻는 질문 이동 · 기본으로 지정)도 기본(검정)으로 → 콘솔 파랑 글자 버튼 0. 빨강(danger) · 회색(assistive) 그대로. ② 대표 홈 처리할 일 줄 = [상태 배지] 제목 ······ D-day [행동 버튼] — 끝 › 없앰, 행동 버튼 = Button S 테두리: 승인 대기 · 화환 승인 요청 → [승인하기](승인 확인 창 '승인할까요?' = 상세 [승인하기]와 같은 창 · 같은 함수 `askApproveCase` · `askApproveFlower` → 승인), 서류 대기 → [서류 요청](서류 요청 창 `cmOpen('req')`). 줄 나머지(배지 · 제목 · D-day)는 상세. 새 ListRow 변형 `split`(줄 role 없음 · 제목 칸 버튼이 줄 전체 누름 칸 · 행동 버튼은 위 칸) · 칸 `.iris-row__link` · `.iris-row__act`. 줄 높이 56 그대로.
- v1.0.19u (2026-12-06) 고침(REC1c v1.0.19t 화면 바뀜, 사용자 12/6): 실제 콘솔은 줄마다 감싸는 칸(.sc-host-x)이 있어 `.iris-row:last-child`가 모든 줄에 맞음 → 최근 처리 내역 줄 3개가 모두 64 · 카드 288이 됐던 것. 읽는 쪽 = `.iris-row:last-child:where(:not(.sc-host-x > *))` · `:where(.sc-host-x):last-child > .iris-row`(목록의 진짜 마지막 줄만, `--row-line` 규칙과 같은 방식), 토큰은 `.iris-list--end > :last-child`(감싸는 칸이든 줄이든 목록의 마지막 아이)에만 `--row-last-pb: 0`. 감싸는 칸 구조에서 줄 80 · 80 · 64 · 카드 320(v1.0.19s와 같음).
- v1.0.19t (2026-12-06) 맞춤(REC1b 덮어쓰기 검사 1번 2곳, 사용자 12/6): ListRow.List `end`가 줄 안쪽 여백을 직접 정하던 규칙을 변형 토큰으로. `.iris-list--end`는 `--row-last-pb: 0`만 정하고, 마지막 줄(`.iris-row:last-child` · sc-host 마지막 줄)이 `padding-bottom: var(--row-last-pb, var(--row-pb))`로 읽음. 기본값 `--row-pb` = `--row-pad` 아래와 같은 값(줄 16 · `.iris-section--h` 줄 0) — 화면 값 그대로.
- v1.0.19s (2026-12-06) 맞춤(REC1 홈 최근 처리 내역 = v3.9 값, 사용자 12/6 "초반 3.9 버전이랑 최근 처리 내역 이런 게 갑자기 다르네?"): 원인 = 카드 맨 끝 목록의 마지막 줄 아래 안쪽 16이 카드 안쪽 24에 더해짐(v3.9는 마지막 줄 아래 0). ListRow.List 새 변형 `end`(`.iris-list--end`) — 마지막 줄 아래 안쪽 0, 카드 안쪽 24 그대로. 콘솔 v4.0 대표 홈 최근 처리 내역 목록에 씀 → 카드 높이 336 → 320 · 마지막 글 아래 56 → 40. 줄 안 제목 · 보조 글 · 시각 위치와 줄 높이 80은 v3.9와 이미 같아 그대로(같은 글꼴로 재면 v3.9 · v4.0 모두 제목 줄 위 88 · 보조 116 · 선 152 · 232). 처리할 일 · 내 신청(누를 수 있는 줄)은 줄 안쪽이 누르는 칸이라 그대로, 처리할 일 아래는 "더 보기"가 끝이라 원인이 다름.
- v1.0.19r (2026-12-06) 맞춤(PAD1b 누를 수 없는 줄 올림 바탕 없앰, 사용자 12/6): 올림 바탕 · 손가락 커서 · 포커스 링은 누를 수 있는 줄에만. ListRow 올림 바탕 = `press` · role button · option 줄만(`:where`로 세기 그대로) · 커서도 같은 줄만(화면 인라인 `box-style="cursor:pointer"` 8곳 지움). Table: 줄 기본 커서 default · 올림 바탕 없음, 누를 수 있는 `tr`에 새 칸 변형 `.iris-table__row--press`(손가락 · 올림 바탕) — 콘솔 v4.0 표 8곳(목록 · 거래처 · 결제 · 최근 경조사 등, 임직원 크게 보기 최근 경조사는 열리는 건만), 화면 인라인 `style="cursor:…"` 지움. 설정 표 줄 올림 바탕 = tabindex 있는 줄(조직 본부 줄)만 — 법인카드 · 정책 줄은 없음.

- v1.0.19q (2026-12-06) 맞춤(PAD1 목록 줄 좌우 안쪽 하나로, 사용자 12/6 "어떤 건 패딩이 있고 어떤 건 없어"): 카드 안 목록 줄 = 안쪽 0 · 글은 카드 기준선. `.iris-row--inset`을 뺀 곳: 대표 홈 처리할 일 · 일반 홈 내 신청 · 모바일 내 신청 · 모바일 설정 가이드 줄 2개(튜토리얼 다시 보기 · 사용 가이드) · 모바일 거래처 발송 목록. 이 줄들은 모두 ListRow `press`(완료된 거래처 발송 줄은 누를 수 없어 press 아님) — 올림 바탕 · 포커스 링 = 줄 칸 그대로(`::before` inset 0 · 모서리 0, 설정 표 줄과 같은 방식). `--inset`은 아래 시트 고르기 목록 5곳(시각 2 · 예식장 · 거래처 · 주소)만 — 같은 종류 안에서 하나. 떠 있는 고르기 목록(Popover 안 ListRow option · Menu)은 그대로.

- v1.0.19p (2026-12-06) 바꿈(HOME1 홈 '처리할 일' 줄 단순하게, 사용자 12/6 "[보기]가 너무 남발" · "D-day만"): 대표 · 관리자 홈 처리할 일 줄 = ListRow 새 변형 `press`(줄 전체가 버튼 · 누르면 예전 [보기]와 같은 상세 · hover 바탕 · 포커스 링 · Enter/Space) + `--nav`(끝 › 20 회색). 한 줄만: [상태 배지] 제목(`.iris-row__text`, 길면 …) ····· D-day(`.iris-row__meta`, 숫자 폭 같게 · 회색, D-day · D-1만 `--danger` 빨강) ›. 파란 [보기] · 두 번째 줄 설명 · 제목 옆 'D-3 발인' · '5/21 17:00 마감' 지움. D-day 기준 = 경조사 발인 · 예식 날 · 화환 승인 요청은 승인 마감 날(경사 = 도착 전날 17:00, 근조 = 도착 날 · `dueDays`) · 날이 지난 건(서류 대기 등) 빈칸. 순서 = D-day 가까운 순(빈칸 맨 뒤 · 같으면 예전 순서). 화환 요청 제목 끝에 ' · 화환'. 줄 높이 56 · 줄 사이 선은 줄이 그림 · 'n건 더 보기' · '전체 보기 ›' 그대로. 일반 홈 · 모바일 · 다른 목록은 그대로.

- v1.0.19o (2026-12-06) 부품화 CMP4(마지막 묶음, 화면 모양 그대로): ① 새 부품 7개 AuthLayout · ErrorState · SetupCard · ResultCard · Tutorial · GuidePanel · AppShell(4-37) — 화면이 쓰던 클래스를 그대로 부품 클래스로, 다른 부품과 한 칸에 붙던 4곳은 그 부품 변형(Card setup · Notice --auth · RadioCard --auth-co · Modal --tut). ② 남은 화면 클래스 28개 뿌리의 모양 규칙 86개 → 부품 변형 · 칸 40개 + Text 36개(4-37 표), Text `srOnly`. ③ Section 이웃 규칙 3개 → Section 변형 토큰 `--section-mt/-pt/-line`(머리 쪽은 토큰만 정함, `@property` inherits:false) · 패널 안 h 구역 선택자 하나로. ④ Text 글자 사이 `inherit` 4곳은 뒤 규칙과 겹쳐 지움(같은 선택자 · 같은 속성 0). 결과: 화면 클래스 모양 규칙 0 · 덮어쓰기 0. 콘솔 v4.0 화면 그대로(부품 클래스 그대로 둠 — IRIS.Card · IRIS.Section x-import는 하지 않음, 사용자 결정). 부품 62개(JS 파일 62).

- v1.0.19n (2026-12-06) 덮어쓰기 남은 7곳 0으로 + 부품화 CMP3(화면 모양 그대로): ① 덮어쓰기 — `.iris-infobox--rp-tile .iris-table__rp-amt`(굵기) → 변형 토큰 `--rp-amt-fw`(InfoBox rp-tile이 정하고 Table 칸이 읽음) · `.iris-sel.iris-input-wrap` → Select `.iris-sel--icon`(Select.js가 붙임) · `.iris-btn--text.iris-c-primary` → 화면이 TextButton `color="primary"`로(문자 창 '기본으로 지정'), `.iris-c-primary`는 Text accent 하나로 · `.iris-table--people td .iris-table__sub.iris-num` → 임직원 표 아래 줄 글에서 `iris-num`을 빼고 규칙 지움 · `.iris-place__pop.iris-popover` → Popover 변형 `place`(PlaceSearchField가 붙임) · `.iris-card__head.iris-table__rp-head p.iris-c-secondary` 묶음 → 그 칸에 Text `iris-c-secondary`를 붙이고 규칙 지움 · `.iris-sfd__time .iris-select` → Select `plain`(`.iris-select--plain`, 화살표 없음, 시각 고르기 4곳) · `.iris-field__label .iris-required` 묶음 → `.iris-required` 하나로(이름표 안에서만 씀). ② CMP3 — 떠 있는 판 · 카드형 고르기 · 미리보기 · 상자 모양 규칙 108개를 부품으로(4-36): Popover · DetailPanel · RadioCard · Card · ListRow · EmptyState · InfoBox · Notice · KeyValueRow · CalendarPanel 변형 · 칸 41개 + 새 부품 Preview(17개). 글자만 있던 클래스 35개 → Text. 콘솔 v4.0에 Preview 스크립트 한 줄. 전후 비교(헤드리스 크롬, 1600 · 390) 바뀐 칸 1,228곳 × 32값 차이 0.

- v1.0.19m (2026-12-06) 덮어쓰기 0으로(CMP2 뒤 7곳, 화면 모양 그대로): ① 부품 둘이 붙은 선택자 6곳 → 한 부품 변형으로 — `.iris-infobox.iris-table__rp-tile` → InfoBox 변형 `.iris-infobox--rp-tile`, `.iris-infobox.iris-row__sd-ribpv` → `.iris-infobox--ribpv`, `.iris-check.iris-table__org-cand`(+ 꺼짐 :has · 안쪽 소속 글) → Checkbox 변형 `.iris-check--cand` + 변형 토큰 `--org-who-sub`(Table 칸 `.iris-table__org-who > span`이 읽음, 안쪽을 칠하던 규칙 지움), `.iris-table--org > .iris-row__perm-body:last-child` → ListRow 자기 변형 `.iris-row__perm-body:last-child`. ② 같은 선택자 · 같은 속성 두 번: `.iris-send-item__title`의 `--iris-ls`(inherit 줄 지우고 `.iris-panel__title` 묶음 규칙 하나만). Checkbox.js · InfoBox.js 변형 더함, Table.Look · ListRow.Look에서 옮긴 2개 뺌. 콘솔 v4.0: rp 요약 칸 2곳 · 후보 체크 1곳 클래스.

- v1.0.19l (2026-12-06) 부품화(CMP2 줄 · 표, 화면 모양 그대로): 조직 표(`.iris-org*`) · 발송 설정 줄(`.iris-sd*`) · 알림(`.iris-ntf*`) · 이름 · 값 줄(`.iris-nc*`) · 불러오기 표(`.iris-csv*`) · 보낼 것 줄(`.iris-send-item*`) · 문자 창(`.iris-smsm*`) · 리본 상자(`.iris-rbx*`) · 서류 줄(`.iris-doc*`) · 리포트(`.iris-rps*` · `.iris-rp*` · `.iris-rc*` · `.iris-rcp*`) · 권한(`.iris-perm*`)의 모양 규칙 172개(설정 칸 `.iris-set` 안 표 규칙 · `.iris-infobox.iris-rp__tile` · `.iris-doc__label .iris-required` 포함)를 부품으로. ① 줄 선 · hover · 고름 · 머리 줄 · 상자 모양 → ListRow 변형 · 칸 50개 · Table 변형 · 칸 50개 · Card 변형 org-pane(4-35 표) — 규칙을 배치(화면 클래스)와 모양(부품 클래스) 둘로 나누고 모양 규칙은 같은 자리 · 같은 세기, 화면 HTML · 스크립트 클래스 글자에 부품 클래스를 함께 붙임(`setCls` · `cls` · `headCls` · `tCls` · `dotCls` · `icCls` 등). ② 글자만 있던 클래스 39개 → Text(4-34), Text weight bold · medium · regular 더함. ③ 새 정식 부품 InfoBox · TextField.Required. 콘솔 v4.0에 InfoBox 스크립트 한 줄. 전후 비교(헤드리스 크롬, 1600 · 390, 바뀐 칸 347곳 × 21값) 차이 0.

- v1.0.19k (2026-12-06) 정리 · 부품화(WDS1 · WDS2 · 옛 토큰 2개 · CMP1, 화면 모양 그대로): ① WDS1 — WDS 시스템 폴더 · Wanted Sans 글꼴 파일 · uploads의 Montage 참고 파일 · `scraps/` · `_tmp/` · 옛 · 초안 화면 · 옛 DS 화면 2개 = 355개 지움(v1.0.19j에 적은 것과 같음), 문서 화면 6개를 IRIS 토큰 · 부품으로. ② WDS2 — WDS를 파일 안에 담은 옛 내보내기 14개 지움: `IRIS 콘솔 v3.9 (오프라인).html` · `IRIS 콘솔 리디자인 (오프라인).html` · `export/` .html 7개(v3 · v3 (오프라인) · v3.1 · v3.1 (오프라인) · 프로토타입 v0.1.0 · v0.3.0 · v0.3.12, 양식 csv · xml은 남김) · `iris-console-repo/prototype/` .html 5개. 페이지 목록에서도 뺌. v3.9 기준은 `IRIS 콘솔 v3.9.dc.html`(+ `iris-ds/`). ③ 아무 화면도 안 부르는 옛 토큰 파일 2개 지움: 맨 위 `iris-tokens.css` · `iris-console-repo/design_handoff_iris_console/iris-tokens.css`(옛 WDS 체계 · Wanted Sans 글꼴 토큰). ④ CMP1 — 새 부품 Card(4-32) · Section(4-33) · Text(4-34, 글자 유틸) JS + 계약 절. 카드 · 구역 클래스는 그대로 두고 부품이 가짐. 완료 카드 `.iris-card.iris-done` → 변형 `.iris-card--done`(같은 값 · 같은 자리). 회색 카드 `.iris-cf__card--subtle`(쓰임 0) → `.iris-card--subtle`. Text에 `.iris-c-normal`(검정) · `.iris-w-semibold` 더함, 예전 `.iris-c-primary`(파랑)는 tone="accent"로 묶음. 화면 글자 10개를 Text로: `.iris-cf__title` · `__meta` · `__h` · `.iris-gd__h` · `.iris-cm__t` · `__s` · `.iris-pf__name` · `__sub` · `.iris-ntf__h` · `.iris-csv__title` — 화면 클래스에서 font · color · font-weight를 빼고 HTML에 Text 클래스를 붙임. 글자 사이는 예전 값 그대로(화면 클래스 `--iris-ls` 유지 · 새로 받게 되는 칸은 `inherit`, 창 안 `.iris-cm__t`는 `.iris-cm .iris-cm__t`). 콘솔 v4.0에 Card · Section · Text 스크립트 3줄.

- v1.0.19j (2026-12-06) 정리(WDS1 WDS 지우고 IRIS로 · 콘솔 v4.0 화면 그대로): ① 지움 355개 — WDS 시스템 폴더(`_ds/` 아래 WDS 묶음) · Wanted Sans 글꼴 파일(`fonts/`) · uploads의 Montage 참고 파일(`uploads/figma/**` · `figma.config*.json`) · `scraps/` · `_tmp/` · 옛 · 초안 화면(IRIS 콘솔 v2 · 리디자인 · 리디자인 (토큰) · 리디자인 A안 · iris-offline-src · iris-standalone-src · `design_handoff_iris_console/archive/*`) · 옛 DS 화면 2개(IRIS 디자인 시스템 가이드 · IRIS 컴포넌트 시트). 페이지 목록(compat)에서도 뺌. ② 문서 화면 6개(IRIS 기능 명세서 · 개발자 온보딩 · IA 컨설팅 · UX 정리 · UX 진단 리포트 · SNB 분류 비교)를 IRIS로 — WDS 스타일 · 토큰 · 글꼴(Wanted Sans) 불러오기를 빼고 `iris-tokens.css` · `iris-components.css` + Pretendard. 글자 = `iris-t-*` 클래스(크기 · 굵기 → IRIS 글자 단계), 색 · 선 · 바탕 · 모서리 · 간격 = IRIS 토큰, WDS 부품 → IRIS.Badge(파랑 → neutral) · IRIS.Notice(cautionary → warning) · IRIS.Table(thead + 줄). 내용 그대로. ③ 이 문서 맨 위 '바탕' · 12절 · `iris-tokens.css` 머리말을 'IRIS 자체 토큰 · 부품'으로 고쳐 씀 — Wanted Montage는 출처 표기로만 남김. 부품 JS 머리 'Based on Wanted Montage (montage-web) · MIT License' 줄과 `LICENSE-montage.txt`는 그대로. v3.9 세 화면(콘솔 v3.9 · v3.9 (오프라인) · 컴포넌트 시트 v3.9)은 기준 비교용이라 손대지 않음.

- v1.0.19i (2026-12-06) 바꿈(TUT1 튜토리얼 간단명료 · PC · 모바일): ① 3장 · 역할별 — 대표 · 관리자(PC) '할 일은 홈에 모여요' · '경조사는 한 번만 등록해요' · '확인하고 승인해요' / 일반(PC) · 모바일(모든 역할) '경조사는 여기서 신청해요' · '진행 상황은 홈에서 봐요' · '서류는 나중에 올려도 돼요'. ② 글 = 제목 한 줄 20/700 + 설명 한 줄 16/400 보조(줄바꿈 없음). ③ 그림 = 단순 화면(회색 막대) + 실제 부품 하나(Button primary · TopBar.Bell · SideNav.MobileItem · 처리할 일 카드) + 강조 링 `.iris-tut__focus`(브랜드 2px + 바깥 4px 연한 링), 그림 칸 회색 r12 · PC 200 / 모바일 180(모든 장 같음). 깨알 가짜 화면 · 옛 견본(`tutMini`) 지움. ④ 진행 = 점 3개만('1 / 4' 글자 없음) · 버튼 왼쪽 [건너뛰기](글 버튼) · 오른쪽 [이전](2 · 3장, 테두리) + [다음] / [시작하기]. 창 안 '다음부터 보지 않기' · 4장째 팁 상자 없앰 → 모든 장 높이 같음. ⑤ PC = 창 480 · 좌우 24, 모바일 = 폰 틀 아래 시트(Q44 모양, 머리 오른쪽 [건너뛰기]) · 어느 탭에서든. ⑥ 뜨는 규칙 = 처음 한 번 자동(끝까지 보거나 건너뛰면 `iris40-tut-done`) · 다시 보기 = 가이드(PC) · 설정 › 도움(모바일) · 가이드 '들어올 때마다 튜토리얼 보기' 기본 꺼짐(켜면 매번, `iris40-tut-auto`).

- v1.0.19h (2026-12-06) 고침(QM4 모바일 목록 줄 날짜 · PC 그대로): 원래 있던 ListRow 칸 `.iris-row__meta`(flex none · 14/400 회색 · 숫자 폭 같게)에 한 줄 `white-space: nowrap`을 더함(줄바꿈 없음 · 글 길이만큼 폭 — 줄어드는 쪽은 `.iris-row__main`). 모바일 거래처 발송 줄 오른쪽 날짜('D-3'이 'D-' / '3'으로 꺾이던 것) · 홈 내 신청 줄 제목 옆 D-day · 설정 조직 줄 인원을 이 칸으로 감쌈. 처음에 같은 이름 규칙을 하나 더 만들었던 것은 지우고 원래 규칙 하나로 합침.

- v1.0.19g (2026-12-06) 고침(QM3 PC 화환 보내기 끝까지 · 이번만 PC): ① PC 화환 보내기 1단계 '화환 구분' 아래 '경조사' 칩 줄(필수 · 모바일과 같은 목록 · 이름 · id `sf-kind`) — 2단계 [결제하고 주문] / 일반 [승인 요청하기]가 켜지는 조건 그대로. 아래 띠 '경조사' 바로가기는 2단계에서 누르면 1단계로 가서 그 칸(`jumpTo`). ② PC 받는 분 찾기 = 거래처 화면과 같은 목록(`ptAll`) · 이름 · 담당자 · 직함('서울' → 서울철강). ③ 왼쪽 리본 = 설정 '보내는 사람 이름'(화환 왼쪽 리본 쓰는 이름, 설정 기본이 먼저 · '선진건설 임직원 일동') — 화환 보내기(2단계 · 확인 창 · 기록 · 상세)와 경조사 등록(화환 바꾸기 창)이 같은 목록(`sigRibbonNames`). 데이터 `fromNames`('E2E콘솔A …')는 더 쓰지 않음. ④ 알림만: v3.9 사이드바 회사 이름 = `coName` 'E2E콘솔A'(sunjin) · 'E2E콘솔B'(hanbit) — 바꾸지 않음.

- v1.0.19f (2026-12-06) 고침(QM2 모바일 확인 11가지 · PC는 8번만): ① 화환 보내기 1단계에 '경조사' 칩 줄(필수, PC와 같은 조건 — 2/2 [승인 요청하기]는 경조사가 있어야 켜짐) · 아래 띠에 '필수 n개 남았어요' + 이름(누르면 그 칸, 2/2면 1단계로). ② 받는 분 찾기 = 거래처 화면과 같은 목록(`ptAll`) · 이름 · 담당자 · 직함으로 찾기('서울' → 서울철강). ③ 왼쪽 리본 = 설정 '보내는 사람 이름'(화환 왼쪽 리본 쓰는 이름, 기본 먼저 · '선진건설 임직원 일동'). ④ 위 줄 뒤로 이름 = 돌아가는 곳('거래처 발송' · '뒤로' · '홈으로'). ⑤ 토스트 = 같은 Toast 부품을 폰 틀 안 아래 탭 줄 위 16(`.iris-mtoast`). ⑥ 알림 = 아래 시트(PC와 같은 목록 · 탭 · 모두 읽음), 누르면 그 건 상세(내 신청 · 화환 상세) · 읽음. ⑦ 화환 보내기 중 뒤로 = '작성 중인 내용' 나가기 확인 시트 · 상품 '사진 크게 보기' 시트 · 완료 탭 [기간] + 기간 시트. ⑧ 내 신청 상세 반려 · 취소 = 서류 버튼 없음(끝난 건), 반려 = 아래 띠 [다시 신청하기](값이 채워진 새 신청) — PC 내 신청 상세도 같은 규칙으로 맞춤(서류 버튼 · 반려 띠). ⑨ 필터 시트 '초기화' = v3.9 모바일 필터 시트(FilterBar 머리)에 있어 그대로. ⑩ 날짜(발인 · 예식 · 도착) = 날짜 고르기 시트(달 넘기기 · 지난 날 흐림). ⑪ 장례식장 결과 없음 [주소로 찾기] = 주소 검색 시트 · [문의하기] = 문의 시트(PC 창과 같은 내용). 레이아웃 클래스 `.iris-mtoast` · `.iris-mdate__nav` · `.iris-mdate__sum` · `.iris-ntf__list--m`.

- v1.0.19e+ (2026-12-06) 고침(Q44 모바일 아래 시트 공통 + Q43c 덮어쓰기 1곳 · PC 그대로): ① BottomSheet 부품 = 손잡이를 부품이 그림 · 끌어 내리면 닫힘(`--sheet-drag`) · `__head` · `__body` · `__foot` 표준(4-22). 모바일 시트 12개를 모두 이 모양으로(모양 다르던 `--msum` 자리 · `.iris-m-sheethost` · `.iris-msheet*` 지움). ② 시각 = 칸을 누르면 '시각 고르기' 시트(부고 · 결혼 · 화환 도착) · 예식장 · 받는 분(거래처) = 칸을 누르면 찾기 시트(찾기 칸 + 결과) · 주소 찾기 · 장례식장 결과 = 시트(PlaceSearchField 새 속성 `sheet`, 모바일이면 켬). 빈 결과 = '찾는 결과가 없어요'(v3.9 최신). ③ 폰 틀은 고정 · 앱 칸이 스크롤(시트 기준 = 틀). ④ Q43c 덮어쓰기 1곳 0으로: `.iris-mset__help .iris-row svg` → ListRow 새 변형 `.iris-row--nav`(줄 끝 › 20).

- v1.0.19e (2026-12-06) 새로(Q43c 모바일 설정 · PC 그대로): 아래 탭 '설정'이 빈 본문이던 것 → v3.9 모바일 설정(보기만 탭 3개 + 도움). 설정 값 `setVals`는 모바일이면 역할과 상관없이 일반 규칙(탭 3개 · 고치기 없음) — PC는 그대로 역할 규칙. 대표 · 관리자 = 관리 설정 PC 안내. 튜토리얼 · 사용 가이드는 폰 틀 안 아래 시트(`.iris-m-sheethost`), 튜토리얼 [시작하기] = 홈 탭. 레이아웃 클래스 `.iris-mset` · `__tabs` · `__card` · `__help` · `__helph` · 시트 버튼 꽉 `.iris-msheet__full`.

- v1.0.19d (2026-12-06) 새로(Q43b 모바일 거래처 발송 · PC 그대로): 아래 탭 '거래처 발송'이 빈 본문이던 것 → 목록 · 필터 시트 · 상세 · 화환 보내기(1 → 2 → 확인 시트 → 완료). 값은 PC 거래처 발송과 같은 곳(목록 · 상세 `f` · 보내기 `sf` · 확인 `scf`)에서 그대로 — '받는 분' · 화환 구분 근조 · 축하(결혼) · '오른쪽 리본 = 인사말 · 왼쪽 리본 = 보내는 사람 이름' · 일반 '승인 요청'(승인 후 회사 결제 · '승인 기다리는 중'). 모바일 요약 시트 합계 = '결제 예정 금액' 한 줄, 마감 = `dueOf` 일반 문구. 레이아웃 클래스 `.iris-flm`(목록 카드) · `.iris-flm__tools` · `.iris-flm__foot` · `.iris-m-sheethost`(아래 띠 없는 화면의 시트 자리) · 화환 구분 `.iris-kinds` · 일시 `.iris-dt--stack` · 상품 2열(`.iris-order--m .iris-sfp__grid`), 부품 변형 DetailPanel `.iris-panel--m`(안쪽 20). 아래 탭 줄 y 96 고침: 폰 틀이 세로 flex · 앱 칸 `flex: 1 0 auto` → 본문이 짧아도 탭 줄이 틀 맨 아래. `scrollMain`은 콘솔 스크롤 칸이 없으면 폰 틀을 위로.

- v1.0.19c (2026-12-06) 새로(Q43a 모바일 내 신청 상세 · PC 그대로): 모바일 홈 '내 신청' 줄(ListRow role=button · Enter/Space)과 홈 띠 [서류 올리기]가 상세를 엶(`mOpenMy`, 폰 틀 맨 위로). 내용은 PC 내 신청 상세와 같은 값(`mcVals` 하나): 진행 단계 신청 · 승인 · 진행 · 완료(서류 대기는 배지) · 승인 대기 띠(결혼 = 전날 17:00 마감 · 부고 = 승인되면 3시간 안 빈소 도착) · 받게 될 지원(정책 화환 · 회사가 보내요 · 경조 휴가) · 서류('청첩장 올리기' · '청첩장 · 사진이나 PDF' · 낸 뒤 '추가 제출') · 기록 · 승인 · 경조 정보. 배치는 v3.9 모바일 큰 상세 한 칸 순서(레이아웃 클래스 `.iris-cf--m`). 위 줄 = 뒤로 + '내 신청'(TopBar.Mobile `--back` 변형 같이 씀) · 아래 탭 줄 숨김. 아래 띠 = 승인 전에만 BottomBar `--m` + 레이아웃 `.iris-bottombar--mcase`([신청 취소] 위험 글 버튼 : [수정] 테두리 = 1 : 2), 승인 뒤 · 반려 · 완료는 띠 없음(반려는 머리 카드 반려 사유 띠). [신청 취소] 확인 = 아래 시트(요약 시트와 같은 `--msum` 자리 · Esc · 포커스 가둠, 레이아웃 `.iris-msheet`). [수정] = 신청 탭에 값이 채워진 채로. 뒤로 = 홈, 누른 줄로 포커스.

- v1.0.19b (2026-12-06) 고침(Q42b 모바일 경조사 신청 1~7 + QM1 마무리 · PC 그대로): ① 아래 띠 `.iris-bottombar--m` [이전] 96 + 오른쪽 버튼 `--btn-primary-flex: 1 1 0`(나머지 폭 전부 · 사이 8, 1단계 [다음 · 받을 것 확인]은 꽉). ② 경조사 구분 고르기 카드 위아래 2줄 — 화면 인라인 그리드를 레이아웃 클래스 `.iris-kinds`(1칸 · 사이 8)로, 카드 56(설명 한 줄). ③ 발인 · 예식 일시 = `.iris-dt--stack`: 날짜 칸 꽉 → 8 → 빠른 날짜 칩 3개 한 줄(32 · 사이 8 · 14) → 12 → 시각 칸 꽉. ④ 장례식장 [검색] 모바일 좌우 16 · 최소 폭 없음 — Button L 새 변형 토큰 `--btn-px`(기본 20), 칸이 비어 있을 때(✕ 없음) 칸 오른쪽 안쪽 16 → 안내 글 '장례식장 이름 · 지역'이 다 보임. 칸 높이 48 그대로. ⑤ 위 줄 뒤로 있음 = TopBar.Mobile 변형 `.iris-m-topbar--back`(왼쪽 안쪽 0 · 사이 8 → 뒤로 x 0 · 제목 x 52). ⑥ 진행 표시 `.iris-mstep` 안쪽 위아래 20(글 y 76 · 막대 y 108 · 첫 카드 y 144), 흰 띠 좌우 끝까지 · 막대 350 그대로. ⑦ '더 입력하기 (선택)' 꺾쇠 = Icon 하나(접힘 chevron-down · 펼침 chevron-up, 16, 글 뒤) — 부고 · 결혼 같음. QM1 마무리: 줄 앞 아이콘 상자 안 아이콘 24 → 20(v3.9) · 상자 ↔ 글 16(줄 사이 12 + 상자 오른쪽 4), 쓰지 않게 된 `.iris-ltile` 규칙 지움. v1.0.19a 기록의 원인 글 바로잡음.

- v1.0.19a (2026-12-06) 고침(QM1, 모바일 390 홈 2가지 · PC 그대로): ① 홈 '내 신청' 줄 왼쪽 아이콘이 크기 없는 svg라 300×150으로 그려져 줄 밖으로 넘침(`.iris-ltile > svg` 자식 선택자가 부품 자리 칸 `.sc-host-x` 때문에 svg에 닿지 않음) → IconTile 새 변형 `size="line"`(`.iris-icontile--line`: 40 · r12 · 회색 바탕 · .74, v3.9 lineTile) 안에 Icon(아이콘 크기는 v1.0.19b에서 20). 토큰 `--size-line-tile` 40 · `--color-fill-tile`(gray-100). 같은 줄을 쓰는 모바일 목록은 이 한 곳뿐. ② 모바일 '나' = 로그인한 사람: `vwList()` 견본 3건(본인 결혼 · 조모상 · 형제자매 결혼)은 일반(정재훈 사원)만, 직접 신청한 건(`myOwn`)은 신청한 사람 이름이 로그인한 사람과 같을 때만 → 대표 · 관리자 모바일 홈 = 요약 칸 0 · 서류 띠 없음 · 빈 상태 '아직 신청한 경조사가 없어요' + [경조사 신청](모바일 신청 탭으로). 모바일 알림도 같은 사람 기준(대표 · 관리자 = 견본 알림 없음 · 생긴 알림은 본인 신청 건만). 일반(정재훈) 3건 · PC 화면은 바뀌지 않음.

- v1.0.18ah (2026-12-06) 고침(UXB10): 일반 신청 1단계 오른쪽 칸 제목 = '받게 될 지원' 하나(남은 '신청' 글 지움) · '신청 내용'은 같은 칸 안 다음 구역(`.iris-section` 여백 24 + 선) · 같은 소제목 글자(`.iris-summary__title`). 줄 다음 구역 기본 16과 구분해 Section 새 변형 `iris-section--part`(SummaryPanel 안 제목 있는 다음 구역 = 위 24). 2단계는 제목 '신청 내용' 하나 그대로. 관리자 경조사 등록 오른쪽 칸(주문 요약)은 이번 변경과 무관해 그대로.

- v1.0.18ag (2026-12-06) 고침(UXB9, UXB1~8 확인 뒤 남은 것): ① 왼쪽 메뉴 홈 숫자 = 처리할 일 개수(경조사 승인 · 서류 대기 + 화환 승인 요청). ② 결제 수단 고르기 한 곳(`payPick`) — 고른(기본) 카드가 이번 달 월 사용 한도에 닿았으면 결제할 수 있는 다음 카드로 바꾸고 창 안 띠 '신한 ··1234 카드는 이번 달 한도에 닿았어요 · 국민 ··4321로 결제해요', 결제할 카드가 없으면 [승인하기] · [보내기] 꺼짐 — 승인 확인 창(경조사 · 화환) · 등록 · 화환 보내기 확인 창 같음. ③ 서울철강 5/19 14:02 근조 3단 화환 배송 완료 건을 발송 데이터에 넣음(홈 최근 처리 내역과 같음) → 거래처 상세 · 목록 최근 발송 2줄 · 올해 2건. ④ 일반 신청 1단계 오른쪽 = '받게 될 지원'(관계 고르면 정책 값 · 전에는 '관계를 고르면 회사 정책대로 채워져요') + '신청 내용'. ⑤ 2단계 서류 줄 '청첩장 · 나중에 올려도 돼요 · 5/31까지'(부고 = 부고장 · 부고 문자). ⑥ 받게 될 지원 화환 글 하나 '축하 3단 화환 · ₩120,000 · 회사가 보내요'(신청 요약 · 확인 창 · 내 신청 상세).

- v1.0.18af (2026-12-06) 고침(UXB8, 견본 데이터 한 번에): ① 정재훈 사원 본인 결혼(c2 ↔ vw1) = 두 역할 모두 승인 대기 · 청첩장 미제출 · 5/19 09:05 등록(목록 · 상세 · 크게 보기 · 홈 처리할 일). ② 일반 캘린더 = 내 신청 3건(5/24 본인 결혼 · 4/9 조모상 · 3/15 형제자매 결혼 반려) · 없는 '부친상' 뺌 · 일반 알림 '부친상 등록 승인' → '본인 결혼 · 청첩장을 5/31까지 올려 주세요'. ③ 반려된 화환 요청 1건(한빛물산 이수진 과장 결혼 · 사유 청첩장 첨부 누락)을 정재훈 요청으로 → 일반 화환 완료 탭 '반려' · 알림이 그 건으로. ④ 관리자 알림: '한서연 팀장 부친상' → 실제 승인 대기 '최민석 부장 모친상' · '정재훈 청첩장 제출' → '김하늘 대리 자녀 결혼 · 청첩장 제출'(실제 제출 건) · 퇴사 예정 = 오세훈 과장(관리자 배지) — 임직원 목록 '퇴사 처리 중 10/31'도 오세훈으로(최민석 재직) · 카드 알림 '신한 ··1234 한도 도달'은 카드 표 줄(100%)과 같음(요약 56%는 전체 합). ⑤ 서울철강은 UXB5에서 맞춤. ⑦ 시연 중 새로 생긴 건(`caseFallback`)도 견본 건과 같은 칸 · 말: 담당 한서연 · 승인 대기 띠 '승인하면 1건 · ₩120,000이 나가요' · 보낼 것 '축하 3단 화환 · ₩120,000 · 승인하면 바로 주문해요 / 승인 후 주문' · 서류 '청첩장 · 아직 제출되지 않았어요 · 미제출' · 신청 정보 '경조 휴가 · 화환 기본 상품'. ⑧ 신청 · 등록 1단계: 같은 사람 · 같은 종류가 진행 중이면 '이미 신청한 경조사가 있어요 · 5/24 본인 결혼 (승인 대기) 보기 ›'(UXB5 띠와 같은 Notice). + 정재훈 조모상 · 반려 건을 관리자 데이터(D.done d41 · d42)로 — 임직원 상세에서 열림.

- v1.0.18ae (2026-12-06) 고침(UXB7 말투 · 대비): ① 받침 ㅂ 꼴 '~ㅂ니다' 남은 것 → '~요'(콘솔 13곳: 써요 · 보내요 · 바꿔요 · 연락드려요 · 봐요 · 달라요 · 불러와요 / data.js 13곳: 준비돼 있어요 · 보냈어요 · 넘어가요 · 제출되지 않았어요). 그대로 둔 곳: 받는 사람 글(부고 문자 · 부고장 · 감사 문자 · 관리자 지정 문자 · 장례케어 안내 문자 · 리본 인사말 견본 · 서류 요청 덧붙일 말 예시) · 약관 · 부품 JS 주석. 남은 개수 0. ② 대비: 왼쪽 메뉴 묶음 이름 `.iris-nav-section` 글자 --color-text-placeholder(.61 · 3.66) → --color-text-secondary(.74 · 흰 바탕 5.27) · 주황 배지 `--color-status-warning-badge` #B85C00(4.16) → --iris-orange-700 #A85000(연주황 위 4.99). 같이(UXB6 후속): 내 신청 [수정]으로 열면 부고 장례식장이 고른 상태(이름 · 주소 · 호실)로 채워짐.

- v1.0.18ad (2026-12-06) 개선(UXB6, 말 · 흐름 8곳): ① 화환 보내기 '받는 사람' · '받는 곳' → '받는 분'(칸 제목 · 입력 · 진행 표시 · 요약 · 아래 띠 · 가이드), 아래 띠 '배송지' → 칸 이름('장례식장' / '배송 주소'). ② 임직원 경조사 · 거래처 화환 탭 '진행 중 n' → '처리 중 n'(상태 칩 '진행 중'과 구분) · 진행 단계 한 가지 '신청 · 승인 · 진행 · 완료'(관리자 상세 · 크게 보기 · 일반 내 신청 같음, 서류 대기는 배지만). ③ 안 낸 서류 버튼 = '청첩장 올리기'(서류 이름) · 낸 뒤에만 '추가 제출' · 처음 올리면 토스트 · 기록 '청첩장을 냈어요' · 띠에 '청첩장 · 사진이나 PDF'. ④ 일반 내 신청 상세 승인 전 아래 띠 = [수정](신청 화면을 관계 · 장소 · 일시가 채워진 채로) + '신청 취소'(TextButton 새 변형 `color="danger"`, 확인 창 그대로). ⑤ 일반 신청 1단계 '등록하는 사람' 읽기 전용 입력칸 · 별표 → KeyValueRow '신청하는 사람 · 정재훈 사원 (본인) · 건축사업본부 건축1팀'. ⑥ 서류 요청 창 '요청 서류' 줄 · 제출 기한 = IRIS DatePicker(등록 화면과 같은 층, target 'cm') · 기본 오늘 + 14일. ⑦ 상세 '보낼 것 n건' = 실제 보낼 것만(0이면 '없음') · 위 띠 '승인하면 n건 · ₩…이 나가요'도 같은 숫자. ⑧ 일반 신청 오른쪽 '신청 요약'(왼쪽과 같은 세 줄) → '신청 내용'(신청하는 사람 · 관계 · 일시 · 장소).

- v1.0.18ac (2026-12-06) 개선(UXB5, 사용자 12/6 "확인할 수 있도록") + 바로잡기(UXB4 마감 규칙): 마감 계산 한 곳(`dueOf(at, obit)`) — 결혼 = 도착(예식 1시간 전) 전날 17:00 마감 · 부고 = '승인되면 3시간 안에 빈소에 도착해요'(전날 17:00 마감 안 씀), 발인까지 3시간 미만이면 '발인 전에 도착이 어려워요 · 문의하기 ›'; 상세 띠 · 처리할 일 줄 · 알림이 같이 씀. ① 임직원 상세 '최근 경조사 n' = 그 사람의 모든 경조사(진행 · 완료 · 반려 · 취소, `casesOf`), 줄마다 날짜 · 종류 · 상태 배지, 누르면 그 건 상세, 5건 넘으면 'n건 더 보기'. ② 관리자 경조사 상세 '신청 정보' 아래 '이 임직원 경조사 n건 ›'(임직원 상세로) · 같은 사람 · 같은 종류 건이 진행/완료로 있으면 위쪽 띠 '같은 경조사가 이미 있어요 · 5/10 본인 결혼 (완료) 보기 ›'(견본: 한지훈 과장). ③ 거래처 상세 '최근 발송 내역' = 거래처 화환 발송과 같은 데이터(줄 누르면 그 발송 상세) · 올해 발송 n건 · 거래처 목록 줄 최근 발송 · 올해 n건도 같은 데이터. ④ 일반 홈 '내 신청'과 임직원 상세가 같은 목록.

- v1.0.18ab (2026-12-06) 개선(UXB4, 사용자 12/6 "안내 만들어"): ① 대표 · 관리자 홈 처리할 일에 일반이 요청한 거래처 화환(승인 대기) 줄 — '대성이엔지 이정민 부장 자녀 결혼 · 정재훈 사원 요청 · 5/21 17:00까지 승인해야 제때 도착해요', 홈 제목 n건 · 승인 대기 칸 숫자에 셈. ② 처리할 일 줄 버튼 [승인하기](실제로는 상세 열기) → 텍스트 버튼 '보기 ›' · 펼치기 이름 '더 입력하기 (선택)'(등록 화면 값과 이름이 겹쳤음) → 'n건 더 보기'(`todoMoreLabel`). ③ 승인 확인 창(기존 보내기 확인 창 480 재사용): '승인할까요?' + 화환(상품 · 금액 · 배송지) · 부고 문자 받는 사람 · 장례케어 + 결제 수단 · 결제 예정 금액 + [취소] [승인하기] — 경조사 · 거래처 화환 둘 다, 결제 · 발송이 없으면 확인 창 없이 바로. 일반 신청 건도 승인하면 정책 기본 화환이 나가는 것으로 보이게. ④ 일반 쪽: 화환 요청 목록 줄 '승인 기다리는 중'(관리자만 '승인해 주세요') · 화환 요청 상세 · 내 경조사 상세 띠 '관리자 승인을 기다리고 있어요 · 5/21 17:00까지 승인돼야 5/22 09:00에 도착해요'(마감 = 도착 전날 17:00 `dueOf`), 마감이 지나면 '주문 마감이 지나 제때 도착이 어려워요' + 문의하기 › · 신청 완료 화면 '승인되면 알림으로 알려 드려요' + 서류가 없으면 '청첩장은 5/31까지 올려 주세요'.

- v1.0.18aa (2026-12-06) 개선(UXB3, 사용자 12/6 "알림 생성"): ① 알림을 누르면 그 건 상세가 열린 채로 이동(관리자 = 임직원 경조사/거래처 화환 + 상세 패널 · 일반 = 내 신청 상세/내 화환 요청 상세 · 설정 알림은 그 탭), 누르면 읽음 · 종 숫자 줄어듦. ② 일이 생기면 알림(`pushNtf` · 시연 상태 `ntfGen`을 역할 사이 공유): 일반 신청 → 대표 · 관리자 'OOO 사원이 ○○을 신청했어요' · 일반 화환 요청 → '…거래처 화환 승인을 요청했어요 · m/d 17:00까지 승인해야 제때 도착해요' · 승인/반려 → 신청자 '○○ 신청이 승인됐어요 / 반려됐어요 · 사유: …'(화환도 같음) · 서류 요청 → 신청자 '청첩장을 5/31까지 올려 주세요' · 서류 올림 → 대표 · 관리자 'OOO 사원이 청첩장을 냈어요 · 확인해 주세요' · 주문 마감(도착 전날 17:00) 2시간 전 승인 대기 → '주문 마감 2시간 전이에요 · 승인 대기 n건'. [되돌리기]하면 만든 알림도 같이 되돌림. 아이콘은 U06 규칙 그대로. [모두 읽음]은 새 알림까지 읽음.

- v1.0.18z (2026-12-06) 고침(UXB2, 사용자 12/6 "회사 전체 기록 못 보게"): 일반 계정 — ① 알림 창 아래 '최근 30일만 보관해요'만(활동 로그 링크는 대표 · 관리자만). ② 리포트 · 내역 · 임직원 · 임직원 경조사(목록 · 크게 보기) · 거래처 화면은 어떤 길(알림 · 찾기 · 바로가기 · 캘린더 · 직접 이동)로 와도 화면 한 곳에서 403 '이 화면을 볼 권한이 없어요'([홈으로]). ③ 전체 찾기 범위 = 내 신청 · 내가 요청한 화환 · 거래처(누르면 화환 보내기, 거래처 칸에 이름), 자리표시 '내 신청 · 거래처 찾기', 전화번호 찾기 없음. ④ 캘린더 = 내 신청 + 내가 요청한 화환 도착 일정. 가이드 바로가기 · 홈 카드는 이미 권한 안 화면만이라 그대로.

- v1.0.18y (2026-12-06) 개선(UXB1, 사용자 12/6 "MVP라 결혼만"): 경사 = 결혼만. 구분 '부고 · 장례 · 조의' / '결혼 · 본인 · 자녀 · 형제자매'. 보이는 말 '경사' → '결혼'(구분 · 필터 칩 · 캘린더 범례 · 리포트 줄 · 안내 글). 회갑 · 출산 · 근속 견본 건 → 결혼 건(오세훈 과장 → 형제자매 결혼 · 출산 3건 → 본인 결혼 · 일반 홈 반려 건 → '형제자매 결혼 · 반려 사유: 서류 미비'), 리본 견본 '축 회갑' · '축 출산' 뺌, 임직원 상세 근속 감사 기록 뺌. 관계 칩 한 목록(일반 · 관리자 같음, `D.rels`): 부고 = 부친 · 모친 · 배우자 · 자녀 · 배우자 부친 · 배우자 모친 · 조부모 · 형제자매('기타' 없음) / 결혼 = 본인 · 자녀 · 형제자매, 이름표 '누구의 결혼인가요'. 복지 정책 표 한 곳(`polTable` · `polOf`) — 설정 › 복지 정책과 신청 · 등록이 같은 값을 읽음: 신청 요약 · 확인 창 '받게 될 지원' = 정책 기본 화환 · 금액 · 경조 휴가 n일(고르기 전 '관계를 고르면 회사 정책대로 채워져요'), 지원 안 함 관계 = 칩 아래 '회사 정책상 지원하지 않는 관계예요 · 문의하기 ›' + [다음] 막음. 결혼 기본 화환 '2단 축하 화환 ₩150,000' → '축하 3단 화환 ₩120,000'. 결혼 건 확인 창 · 요약에서 장례케어 · 부고장 줄 숨김. 입사일 '근속 n년'(재직 기간)은 경조 종류가 아니라 그대로.

- v1.0.18x (2026-12-04) 고침(PC4, 화환): ① 주문 정보 줄 하나(상세 패널 = 크게 보기) 결제 금액 · 받는 분 · 배송지 · 도착 예정 · 오른쪽 리본 · 왼쪽 리본 · 결제 — 도착 글('5/22 09:00 도착')은 '도착 예정 · 5/22 09:00', 특이사항은 메모가 있을 때만. ② 크게 보기 안내 글('접수 상태에서는…')을 주문 카드 안 맨 아래로(카드 밖 44 → 카드 사이 24 하나) · 승인 대기 건 위에 상세 패널과 같은 주황 Notice. ③ 승인 대기 처리 기록 = '정재훈 사원이 승인을 요청했어요' 한 줄(주문 줄은 승인 뒤에만, 승인/반려 뒤 '한서연 팀장이 승인했어요/반려했어요'), 상세 패널 · 크게 보기 둘 다. ④ 화환 보내기 요약 '보낼 것 합계' 줄 없앰 → '결제 예정 금액' 한 줄 · 확인 창(화환 보내기 · 경조사 등록) 합계 줄 이름도 '결제 예정 금액'.

- v1.0.18w (2026-12-04) 고침(PC3, 말 규칙 '~요'): 콘솔이 사람에게 하는 글(창 제목 · 본문 · 칸 설명 · 오류 · 빈 상태 · 띠 · 처리 기록 · 설정 설명 · 로그인 · 인증 · 오류 화면)의 '~습니다 · ~됩니다 · ~합니다 · ~입니다' 174곳 → '~요'(됩니다 → 돼요 · 합니다 → 해요 · 입니다 → 예요/이에요 · 있습니다/없습니다 → 있어요/없어요 · 되었습니다 → 됐어요 · '필수 항목입니다' → '꼭 넣어 주세요'). 그대로 둔 곳 10: 받는 사람 문자 · 부고장 본문(별세하셨습니다 2 · 관리자 지정 문자 1 · 장례케어 안내 문자 1) · 견본 인사말 '깊은 애도를 표합니다' 2 · 약관 · 개인정보 처리방침 4.

- v1.0.18v (2026-12-04) 고침(PC2, PC 전체 점검): ① 줄 높이 단계 밖 — 조직 담당자 줄 · 법인카드 '용도' 칸(`.iris-org__mgrs`) 16/400/20 → `--text-role-body` 16/400/24 · KeyValueRow 이름표 기본 14/400/24 → `--text-role-label` 14/400/20 + 위 2(`--kv-key-pt` 기본, 값 첫 줄과 맞춤 — 경조사 · 화환 상세 패널 · 회사 정보 같은 값이라 회사 정보 따로 정한 줄 지움). ② 법인카드 요약 칸 아래 글의 브라우저 기본 말풍선(title) 3곳 → IRIS Tooltip.Host `truncated` + 새 변형 `block`(줄 전체 칸 감쌈, `.iris-tip-host--block`) — 잘렸을 때만 보임. ③ 경조사 등록 1단계 주문 요약 화환 줄 값 '대상자 고르면 계산' → '—'(안내는 결제 예정 금액에만). ④ 콘솔 HTML title 속성 = 0(위 3곳이 전부, TodoBox title은 부품 제목 prop).

- v1.0.18u (2026-12-04) 개선(PC1, 사용자 12/4 "다 맞춰 줘 · PC부터"): 페이지 카드 사이 = `--layout-card-gap` 24 하나(P07). 카드 margin으로 정하던 규칙(`.iris-card + .iris-card` 기본 16 · 경조사 등록/신청 2단계 카드마다 따로 준 14~46 · 화환 보내기 16 · 화환 크게 보기 40/16 · 완료 카드 · 이어 쓰기 띠 아래 16 · 부고장 안내 띠 아래)을 지우고 쌓는 칸 gap으로: 새 `.iris-stack`(리포트 · 결제 내역) · `.iris-order__col`(입력 폼 왼쪽 열) · `.iris-fd__stack`(화환 크게 보기) · 기존 `.iris-home` · `.iris-set__stack` · `.iris-cf` · `.iris-cf__col` · `.iris-cf__body`. 설정 40(gap 24 + margin 16 겹침) → 24. 카드 안쪽 · 첫 카드 y 그대로. 가로 사이(목록 ↔ 상세 `.iris-split` · 사람 화면)는 카드 쌓기가 아니라 16 그대로. 모바일(`--layout-m-card-gap`)은 그대로.

- v1.0.18t (2026-12-04) 개선(RB3): 발송 설정 '화환 리본' 카드 정돈 — 카드 안 칸 클래스(.iris-rbx*)에 모양이 없어 보조 글이 16/400 검정 · 버튼이 따로 한 줄이던 것. 칸 머리 = 제목 16/700 + 4 + 보조 14/400 회색 · 오른쪽 끝 [+ 인사말 추가](테두리 S, 오른쪽 칸만) · 머리 → 내용 16 · 칸 사이 선 1개(위아래 24) · 탭 아래 선 하나만(목록 변형 `.iris-sd__list--under-tabs` = 첫 줄 위 선 없음) · 왼쪽 칸 값 줄 56 = 이름 16/400 + '기본' 배지 · 오른쪽 끝 '보내는 사람 이름에서 바꾸기' + chev.

- v1.0.18s (2026-12-04) 개선(RB2, 사용자 12/4 "리본 문구 여전히 이상한데? 똑바로"): 화환 리본은 두 줄 = 오른쪽 리본(인사말) · 왼쪽 리본(보내는 사람 이름), 그림 없이 글로만, 콘솔 전체 같은 말. 발송 설정 카드 '화환 리본'(두 칸 · 오른쪽 = Tabs [근조 n] [축하 n] + 인사말 목록 · 왼쪽 = 기본 이름 + '보내는 사람 이름에서 바꾸기 ›') · '쓰는 곳 · 화환 왼쪽 리본' · 인사말 추가/수정 창 제목 '인사말 추가/수정' · 이름표 '오른쪽 리본 · 인사말'(n/12) · 오류 '오른쪽 리본에는 12자까지 들어가요'. 화환 바꾸기 창 이름표 '오른쪽 리본 · 인사말' / '왼쪽 리본 · 보내는 사람 이름'. 경조사 등록 · 신청 2단계 요약 · 화환 상세 · 크게 보기 · 확인 창 2곳(경조사 등록 · 화환 보내기) 줄 이름 '오른쪽 리본' · '왼쪽 리본'(이 순서). 화환 상세 견본 보내는 사람 = '선진건설 임직원 일동'(보내는 사람 이름 목록), 크게 보기의 겹친 '보내는 사람 이름' 줄 뺌. 가이드 · 처리 기록 글도 같은 말. '리본 인사말'(단독) · '리본 문구' 남은 글 0(‘오른쪽 리본 인사말’ 입력 안내 1곳 · 코드 주석 1곳만).

- v1.0.18r (2026-12-04) 개선(K03, 사용자 12/4 "설정 화면에서 캘린더를 닫을 수 있게"): 설정(6탭 · 일반 3탭)만 캘린더가 항상 열리던 것(v1.0.9f) 없앰 — 오른쪽 줄 [캘린더 접기] · [캘린더] · [가이드] · [처음 설정하기]가 다른 화면과 같은 규칙(누르면 닫기 · 다시 누르면 열기). 열림/닫힘은 다른 화면과 같은 상태 하나(calOpen). 닫으면 설정 카드 · 아래 고정 띠는 본문 폭을 따라 넓어짐(부품 · CSS 변경 없음). 코드의 설정 고정(fixed · calCanClose 조건) 지움.

- v1.0.18q (2026-12-04) 정리(OVR9): 화면 파일 인라인 모양 값 → 부품 변형 · 레이아웃 클래스. Menu prop `width="s|m|l|xl"`(160 · 180 · 200 · 240, `.iris-menu--s/m/l/xl`) · SegmentedControl `block`(꽉) · `fill`(글 폭 + 최소 꽉) · Popover `padded`(안쪽 16) · 표 칸 폭 `.iris-table__col--120/140` · 완료 카드 폭 = `--layout-modal-m`(560) · 시작하기 그림 바탕 = `--color-bg-surface`(기본 색 직접 쓰기 없앰) · 반려 창 설명 칸 높이 = `--textarea-min` · 앱 틀 `.iris-console` · `__col` · `__body` · `__scroll` · 모바일 `.iris-console--m`(이미 있던 `.iris-app` 규칙과 겹치지 않게 새 이름) · 폼 폭 `.iris-wrap--form` · 시연 설정 `.iris-demo__k/__v`. 인라인에 남은 것: 위치 · 배치(min-width:0 · flex · margin · position) · 실시간 값 2(모바일 진행 막대 폭 · 프로필 층 위치).

- v1.0.18p (2026-12-04) 정리(OVR8): 같은 선택자에 같은 속성을 두 번 이상 쓴 곳을 합침 — 같은 문맥(맨 위 · 같은 @media · @container) 안에서 뒤 줄(이기는 값)만 남기고 앞 줄 48개 지움(선택자 묶음은 나눠서 그 선택자만 뺌). 부품 읽는 줄은 이기는 쪽이라 그대로. 문맥이 다른 짝 11곳(모바일 @media 7 · 표 좁을 때 @container 3 · 움직임 줄임 1)은 조건부 값이라 겹침이 아님 → 그대로. 다시 센 결과 같은 문맥 두 번 0.

- v1.0.18o (2026-12-04) 정리(OVR7, 사용자 12/4 "덮어쓰는 것 없이"): ProgressBar · 진행 단계 · Stepper · 날짜 칸 · 캨린더 점 · 메뉴 줄 · 숫자 배지 · 종 숫자를 바깥에서 칠하던 27곳 → 변형 토큰(4-20 · 4-26, `inherits: false`, 같은 부품 · 속성 규칙은 모두 같은 토큰 — 우선순위 그대로. 글자 단축형을 정하는 규칙은 굵기 · 줄 높이 토큰도 같이 정함) · 날짜 칸은 칸 변형 클래스(4-29, 선택자 세기 같음). 부품 읽는 줄 건너뜀 · 자기 참조 0곳.

- v1.0.18n (2026-12-04) 정리(OVR6, 사용자 12/4 "덮어쓰는 것 없이"): Badge · Tabs · Notice · 숫자를 바깥에서 칠하던 29곳 → Badge · Tabs · Notice는 변형 토큰(4-12 · 4-13, `inherits: false`, 같은 부품 · 속성 규칙은 모두 같은 토큰 — 우선순위 그대로, Notice `margin` 단축형은 네 방향 토큰으로 펼침). 숫자는 읽는 줄이 글자 단축형을 리셋하면 다른 글자 클래스(.iris-t-label · .iris-table__sub)와 섞여 바뀔 수 있어 변형 클래스로(`.iris-num--bar` · `.iris-num--use`, 선택자 세기 같음). 쓰지 않던 `.iris-cf__out--total .iris-num` 지움 · 리포트 표 `td.iris-table__num .iris-num` 400(막대 숫자가 이미 400)은 줄에서 뺌. 변환 때 부품 읽는 줄은 건너뛰고 자기 참조 토큰 0곳 확인.

- v1.0.18m2 (2026-12-04) 고침(OVR5 되돌리기): OVR5 변환이 OVR4에서 둔 Card 읽는 줄(`.iris-card { margin-top: var(--card-mt, 0) }`)까지 토큰 줄로 바꿔(`--card-mt: var(--card-mt, 0)` 자기 참조) 카드 사이 여백이 모두 0이 됐던 것 → 읽는 줄 되살림. 자기 참조 토큰 0곳. 나머지 OVR5 변경 그대로.

- v1.0.18m (2026-12-04) 정리(OVR5, 사용자 12/4 "덮어쓰는 것 없이"): Field · KeyValueRow · TextField · Select · Checkbox · Radio · SegmentedControl · Chip을 바깥에서 칠하던 40곳 → 부품이 읽는 변형 토큰(4-3 · 4-6 · 4-10 · 4-11 · 4-17, OVR4와 같이 `inherits: false`). 같은 부품 · 같은 속성을 정하던 규칙은 모두 같은 토큰으로(우선순위 그대로). Select 목록 = `.iris-menu--select`. 함께: OVR4에서 빠진 줄 마지막 선 규칙 2곳(ListRow · KeyValueRow lined, 괄호 안 선택자라 못 잡았던 것)도 토큰으로.

- v1.0.18l (2026-12-04) 정리(OVR4, 사용자 12/4 "덮어쓰는 것 없이"): Card · ListRow · DetailPanel · RadioRow · Table · Timeline · EmptyState를 바깥에서 칠하던 44곳 → 부품이 읽는 변형 토큰(4-16 · 4-18 · 4-19 · 4-27). 토큰은 `@property … inherits: false`라 그 요소에만 적용되고, 같은 속성을 정하던 규칙을 모두 같은 토큰으로 바꿔 우선순위가 예전 그대로. 변형 클래스: `.iris-rlist--boxed`(예전 `.iris-as__box`) · `.iris-table--num-regular`(리포트 표). 쓰지 않던 규칙(`.iris-pt__name .iris-table__title`) · 기본값과 같은 줄(가이드 튜토리얼 줄 본문 display · flex) 지움. 함께: OVR3 뒤 복지 정책 [변경] 자리 되돌림(`.iris-pol__fl` 토큰 지움 — 예전 규칙은 감싼 칸 때문에 실제로 안 먹던 것).

- v1.0.18k (2026-12-04) 정리(OVR3, 사용자 12/4 "덮어쓰는 것 없이"): 바깥 클래스가 Button · IconButton · Tooltip 모양을 직접 바꾸던 37곳 + 목록 밖 같은 모양 10곳 → 부품 변형 토큰 · 변형 클래스(4-1 · 4-2 · 4-24 표). 화면은 토큰 값만 정함. 변형 클래스: `.iris-btn--off-outlined` · `.iris-toast--action`(Toast.js가 붙임) · `.iris-rail__item`(Rail.Item). `.iris-btn--fit`은 `--btn-size-min: 0`. 값 그대로 — 모바일 아래 띠 [보내기] flex는 뒤 규칙(0 0 96)이 1 1 0을 덮던 지금 값을 그대로 남김.

- v1.0.18j (2026-12-04) 정리(OVR2, 사용자 12/4 "덮어쓰는 것 없이"): 화면 클래스가 입력 · 이름표 부품(kv · field · input · textarea · search · drop)을 다시 칠하던 41곳 + 찾기 칸 오른쪽 여백 1곳(.iris-gq .iris-search > input) → 부품 CSS의 변형 토큰으로(4-30b 표). 화면은 자기 클래스에서 토큰 값만 정함 · 값 그대로라 1600 모양 변화 없음. 남은 화면 + 입력 부품 규칙 17곳(.iris-order .iris-field__label/__help · .iris-pm__body--form/--phone .iris-field · .iris-rib2 > .iris-field · .iris-topbar/.iris-list-toolbar--fl .iris-search · .iris-modal/.iris-popover--filter .iris-field__label · .iris-sfd__time--date .iris-input 등)은 이번 목록 밖이라 다음 묶음.

- v1.0.18i (2026-12-04) 정리(OVR1, 사용자 12/4 "덮어쓰는 것 없이"): 같은 부품 선택자 · 같은 속성을 뒤에서 다시 쓴 19곳을 앞 규칙 하나로 합침(뒤 값 = 지금 화면 값을 남김 → 1600 모양 그대로). 변형은 토큰으로: TextField · Select · Textarea `--field-h` · `--field-pad`(Textarea = auto · 12 16) · Checkbox · Radio `--check-row-min`(모바일 44) · Card `--card-pad`(모바일 20, @media는 :root 토큰만 바꿈) · 필터 버튼 `--pop-btn-gap`(filter 4 · period 6). 합친 값: Tabs 아래 선 `line-default` · Stepper 글 `role-row-title` · SNB 묶음 이름 flex-end · 12 8 4 · 요약 줄 설명 `role-label` · 합계 금액 b `title-2` · Chip L 좌우 15 · 진행 표시 단계 사이 12 · 쪽 번호 … `label-strong` · field help 두 번째 줄 지움. 남은 같은 선택자 두 번(화면 클래스) 35곳은 다음 묶음.

- v1.0.18h (2026-12-04) 정리(DSFIX1): 1) Chip L 뒤쪽 규칙의 `font: --text-nav`(16/500) 덮어쓰기 지움 → `--text-role-chip` 14/500 하나 · 고름 600. 2) StatTile: 태그가 button일 때만 type(정보형 div에는 없음). 3) 역할 토큰 실제 사용: 칸 제목(.iris-section__title) `role-section` · Button L `role-btn-l` · M · S `role-btn-m` · EmptyState 제목/설명 `role-empty-*` · Toast `role-toast`(값 같음). 4) RadioRow 썸네일 변형(thumb · label · sub · actionLabel/onAction, 줄 div role=radio · Enter/Space) — 부고장 테마가 이 부품을 씀 · 화면 전용 `.iris-sd__trow` 등 지움(모양 그대로).

- v1.0.18g (2026-12-04) 문서 맞춤(DSYNC, 사용자 12/4): 오늘(v1.0.16u ~ v1.0.18f) 바뀐 규칙을 본문에 채움 — 4-0 상태 색 공통 표 · 4-14 표 칸 규칙 · 4-19 EmptyState 세 크기(한 줄 크기 본문 반영) · 4-21 창 여백 표 · 보내기 전 확인 창 · 4-25 BottomBar 표 · 4-31 오늘 더한 부품(Toast · ProgressSteps · FaqItem · 튜토리얼 묶음 · StatTile · RadioRow · Timeline · SegmentedControl) · 6 용어 표. 화면 · CSS 변화 없음.

- v1.0.17w4 (2026-12-04) 고침(C04b 검토, 변경 기록 빠졌던 것): 법인카드 표 '이번 달 사용' 금액(`.iris-cd__use--1 > b`) 줄바꿈 금지 — 칸 184에서 꺾일 수 있던 것.

- v1.0.18f (2026-12-04) 개선(E02, 사용자 12/4): 입력 화면 아래 띠(BottomBar 한 곳 · 경조사 등록 · 경조사 신청 · 화환 보내기 · 부고장 보내기) '필수 n개 남았어요'(14/600 검정) + 빈 칸 이름 = 밑줄 바로가기(14/400 회색 · 밑줄 1px · 띄움 3 · 올림 검정 · 누르면 그 칸으로 이동 + 포커스) · 3개까지 + ' 외 n개'. 파랑 [입력 ›] 버튼 모두 없앰. '더 입력하기 (선택) ⌄ / 접기 ⌃' · 2단계 접힌 줄 [변경 ⌄] [올리기 ⌄] [쓰기 ⌄] [문구 보기 ⌄] = 회색 텍스트 버튼(assistive). 띠 높이 80 그대로.

- v1.0.18e (2026-12-04) 개선(G02, 사용자 12/4): 가이드 아래 묶음 위계. 목록 아래 24 소제목 '튜토리얼'(14/600 회색) → 회색 상자(r12 · 좌우 16)에 튜토리얼만: 주 줄 ↻ 20 + '튜토리얼 다시 보기' 16/600 + › (56, 줄 전체 누름) / 딸린 줄 '들어올 때마다 보기' 14/400 회색 + 스위치 40×24 (44, 글 시작 = 위 줄 글자 x) · 사이 선 1개. '찾는 답이 없나요? 문의하기 ›'는 상자 밖 패널 맨 아래 한 줄(상자 아래 32 · 상자 · 선 없음). 대표 · 일반 같은 패널.

- v1.0.18d (2026-12-04) 바로잡기(PM1, 사용자 12/4): 권한을 정책대로(기능 명세 4장 · D25 · D30 · v3.9 권한 창) — 대표 = 관리자 같은 권한, 범위 전 본부. 역할별 권한 비교: 대표 · 관리자 모든 줄 ✓(법인카드 월 사용 한도 바꾸기 관리자 — → ✓) · 일반 '내 경조사 신청' · '거래처 화환 보내기' = '승인 후'(회색) · '조직 · 복지 정책 · 회사 정보 보기' = ✓ · 표 위 안내 '대표와 관리자는 할 수 있는 일이 같아요 · 범위는 전 본부예요'. 관리자 지정 · 담당 본부 수정 창 '역할' 고르기 없앰 → 회색 안내 한 줄. 권한 탭 부제 · 법인카드 부제(C01에서 '대표만'으로 잘못 적은 글) 고침. '대표만' · '대표 전용' 글 콘솔에 0곳(법인카드 부제 1곳이 전부였음).

- v1.0.18c (2026-12-04) 개선(T01, 사용자 12/4): 발송 설정 › 부고장 테마 줄 = 왼쪽 Radio 20(줄 가운데) · 썸네일 72×96 · 이름 16/600 · 설명 14/400 회색 · 설명 아래 4 '크게 보기 ›' 텍스트 버튼. 오른쪽 ✓ 없앰. 고른 줄 = 라디오 켜짐 + `selected-bg` + 썸네일 테두리 파랑 1.5. 줄 = 썸네일 + 위아래 16(128) · 줄 사이 선만. 줄 아무 데나 누름 = 고름('크게 보기 ›'만 예외). radiogroup · ↑↓ 고름 · '크게 보기'는 Tab. 썸네일 aria-hidden · 줄 이름 '이름, 설명'. 부고장 보내기 테마는 SegmentedControl(다른 모양)이라 그대로.

- v1.0.18b (2026-12-04) 고침(R01b): 리본 인사말 최대 글자 수 20 → 12로 되돌림(보내는 사람 이름 안내 '화환 리본에는 12자까지 들어가요'와 같게). 추가/수정 창 n/12 · 12자 넘으면 [추가]/[저장] 꺼짐 + 칸 아래 '리본에는 12자까지 들어가요'.

- v1.0.18 (2026-12-04) 개선(R01, 사용자 12/4): 말 나눔 — 화환 리본에 적는 말 = '리본 인사말', 회사 · 보내는 사람 = '보내는 사람 이름'. 발송 설정 '리본 문구' 카드 → '리본 인사말'(부제 새 글 · 회색 리본 그림 상자 없앰 · [+ 인사말 추가] · 탭 → SegmentedControl [근조 화환 n | 축하 화환 n] 왼쪽 · [⋯] = 기본으로 쓰기 · 수정 · 삭제). 추가/수정 창 '리본 인사말 추가/수정' · 리본 그림 없앰 · '인사말' n/20 · '기본 인사말로 쓰기'. 보내는 사람 이름 카드 부제 · 줄 아래 '쓰는 곳 · …'. 화환 보내기 · 경조사 등록 2단계 화환 칸 · 화환 바꾸기 창 · 화환 상세 · 가이드 · 기록 글도 같은 말, 리본 값 = '리본 인사말 · …' / '보내는 사람 · …' 두 줄.

- v1.0.17z (2026-12-04) 버그 · 개선(K02, 사용자 12/4): IconButton 투명 올림 `fill-hover-layer` .05(흰 바탕에서 안 보임) → `fill-assistive` .12 · 누름 `line-default` .16 · Primary · Assistive 누름 겹 .12. M(40) 모서리 6 → 10(사다리). 텍스트 버튼 회색 올림 .05 → `fill-neutral` .08 · 누름 .08 → .12. 알림 종 올림도 같게. 4-2 상태 표.

- v1.0.17y (2026-12-04) 개선(K01, 사용자 12/4): 캘린더 그날 빈 날 = EmptyState 작은 크기(아이콘 24 · 제목 16/600 · 설명, 280×128) → 새 크기 '한 줄'(.iris-empty--inline) 회색 글 '일정이 없어요' 14/400 · 왼쪽 정렬(일정 줄 시작 x) · 날짜 제목 아래 12 · 높이 = 글 한 줄 20. 대표 · 일반 캘린더 같은 패널.

- v1.0.17w3 (2026-12-04) 고침(C04b 검토): 좁은 표(720 미만) 칸도 fr · 고정 폭만(카드 1fr · 이번 달 사용 1.2fr · 상태 120 · 끝 136, 용도 칸 숨김) — 줄마다 x 같음. '한도 늘리기 ›' 띄우던 규칙 · 그 줄 아래 24 지움(끝 칸 같은 줄). 넓은 표 이번 달 사용 200 → 184 · 상태 168 → 160(캘린더 열림 카드 · 용도 칸 약 138).

- v1.0.17w2 (2026-12-04) 고침(C04b): 법인카드 표 칸이 줄마다 어긋남(줄마다 따로인 grid에 글 폭 칸 max-content) → 칸 = 카드 1fr · 용도 1fr · 이번 달 사용 200 · 상태 168 · 끝 152(머리 · 모든 줄 같은 칸, 모두 왼쪽 정렬). 금액 '₩3,000,000 / ₩3,000,000' 띄어쓰기(사이 4 + '/ ').

- v1.0.17x (2026-12-04) 개선(M02, 사용자 12/4): Modal 좌우 기준선 하나 = 토큰 `--modal-pad-x` 24. 본문 좌우 20 → 24(제목 24 · 버튼 줄 24와 같음) · 본문 아래 20 → 24 · 머리 오른쪽 16 → 18(닫기 칸 32 안 아이콘 20 → ✕ 아이콘 끝 24). 창마다 덮어쓴 본문 여백 지움: 담당자 추가(.iris-org__addb) · 월 사용 한도 바꾸기(.iris-cdlm) · 확인 창(.iris-alert, 위 24만 남김) · 휴대폰 번호 변경(아래 24). 640 창 버튼 줄 24는 예외로 두고 4-21에 적음. 튜토리얼 창(그림 창 32)은 다른 틀이라 그대로.

- v1.0.17w (2026-12-04) 개선(C04, 사용자 12/4): 설정 › 법인카드 표 '이번 달 사용' = 한 줄 '₩3,000,000'(16/600) + ' / ₩3,000,000'(14/400 회색) · 표 막대 뺌(전체는 위 요약 칸). 퍼센트 = 상태 배지 '사용 중 · 12%'(회색) / '한도 도달 · 결제 멈춤'(빨강). 줄 72 → 64 · 모든 칸 한 줄(줄바꿈 금지 · 넘치면 말줄임) · 칸 = 카드 1fr · 용도 1fr · 사용 · 상태 = 글 폭 · 끝 152(한도 늘리기 › + ⋯ 그대로) · 칸 사이 16.

- v1.0.17v (2026-12-04) 고침(F7): 법인카드 요약 칸 '남은 한도' 아래 글 '전체 월 사용 한도 ₩… · n% 사용'(1600 폭 271에서 꺾임) → '월 사용 한도 ₩… · n%'. 요약 칸 아래 글(.iris-stat__sub) = 한 줄 · 넘치면 말줄임 + 전체 글 title → 세 칸 높이 같음.

- v1.0.17u2 (2026-12-04) 고침(F6b): 장례케어 · 상주 카드 설명 줄이 두 번(UX08 hint 줄 + F6 help 줄) → help 줄 하나만(제목 아래 8). hint 줄 템플릿(데스크톱 · 모바일) · HINT 목록 지움. 경조사 신청(일반) 장례케어 카드는 원래 한 줄.

- v1.0.17u (2026-12-04) 고침(F6, 사용자 12/4): 경조사 등록 2단계 '고운마음 장례케어' 카드 머리 = 화환 · 부고장과 같은 모양 — 체크 + 제목 한 줄(줄바꿈 금지) + 오른쪽 배지 '무료' 하나('기업 제휴가' 뺌). 설명 '장례 절차 상담을 무료로 안내하는 문자예요'는 제목 아래 한 번만(.iris-send__hint 14 회색 · 제목 → 8 · → 내용 16, 머리 안 .iris-card__help 자리 없앰 — 같은 문장 두 번 고침). 접힌 줄 '장례케어 안내 문자 · 상담 안내 문자 [문구 보기 ⌄]'. '상주 · 안내' 설명도 같은 자리(제목 아래). 경조사 신청(일반) 장례케어 카드도 같게.

- v1.0.17t (2026-12-04) 고침(F5, 사용자 12/4 "다 고쳐"): 고정 글 숫자를 견본 데이터에서 계산. 부고 받는 사람 = 임직원 견본 수 · 거래처 견본 수(console `noticeTo()`): 2단계 부고장 '사내 전체 n명 · 거래처 n곳' · 보내기 확인 창 '사내 n명 · 거래처 n곳'(전 '거래처 12곳' 고정). 0이면 '사내 임직원 없음' · '거래처 없음'. 법인카드 기간 = 시연 '오늘'(D.now)이 있는 달 1일 ~ 말일(`monthRange()`, 전 '5/1 ~ 5/31' 고정). 화면 모양 그대로.

- v1.0.17s (2026-12-04) 개선(F4 · UX06, 사용자 12/4 "다 고쳐"): 경조사 등록 2단계 = 꼭 볼 것만 펼침(화환 상품 · 배송지 · 반입 제한 배지, 부고장 받는 사람). 나머지는 접는 줄(.iris-fold: 이름 16/600 · '· 요약' 14 회색 · [⌄] TextButton 파랑, aria-expanded, 펼치면 '접기 ⌃'): 부고 문자 · 장례케어 안내 문자 [문구 보기 ⌄](문자 미리보기는 접힌 줄 안) · 상주 · 대상자와 같음 [변경 ⌄](펼치면 상주 입력) · 서류 · 나중에 올려도 돼요 / n개 올렸어요 [올리기 ⌄] · 메모 · 없음 / 앞 24자 [쓰기 ⌄]. 올린 파일 · 쓴 메모가 있으면 처음부터 펼침. 경조사 신청(일반) 2단계도 같음(장례케어 안내 [자세히 ⌄] · 서류 · 메모). 카드 · 간격 · 선 그대로.

- v1.0.17r (2026-12-04) 고침(F3, 사용자 12/4 "다 고쳐"): 복지 정책 수정 아래 고정 띠 — 화면에서 직접 넣은 안쪽 24(띠 0 · 안 24) 지움 → BottomBar 카드형 `.iris-bottombar--card` = 안쪽 좌우 토큰 `--layout-bottombar-inset`(본문 여백 24 + 설정 카드 안쪽 32 = 56). 띠 왼쪽 글 · 오른쪽 버튼 끝 = 위 카드 안 글 끝(캘린더 열림 · 닫힘 같음). 경조사 등록 · 화환 보내기 · 부고장 보내기 결제형 띠(--pay · 주문서 틀 1144)는 그대로.

- v1.0.17q (2026-12-04) 고침(F2, 사용자 12/4 "다 고쳐"): 인증번호 다시 보내는 버튼 '재전송' → '다시 받기'(로그인 · 처음 시작 · 비밀번호 재설정 칸 오른쪽 버튼 + 새 기기 확인 텍스트 버튼, 모양 · 자리 그대로). 안내 '…로 인증번호를 보냈습니다 · 3분 안에 입력하세요' → '보냈어요 · 3분 안에 넣어 주세요' · 틀림 안내 해요체 · 새 기기 [다시 받기] 누르면 토스트 '인증번호를 다시 보냈어요'.

- v1.0.17p (2026-12-04) 고침(F1, 사용자 12/4 "다 고쳐"): 법인카드 견본 숫자를 한 곳(iris-v4/data.js `corpCards`)에서 계산 — 신한 ··1234 이번 달 사용 ₩2,940,000(98%) → ₩3,000,000(100%, '한도 도달'과 맞음) · 국민 ··4321 ₩360,000 그대로. 설정 › 법인카드 요약 칸 · 표 막대 · %, 화환 결제 카드 고르기 창, 월 사용 한도 바꾸기 창, 알림이 모두 이 값(console `corpCards()`). 한도 도달 = 사용 ≥ 한도(전: 98% 이상). 알림 '신한 ··5678 … 80%'(표에 없는 카드) → '신한 ··1234 월 사용 한도 도달 · 결제 멈춤'. 표 '이번 달 사용' 금액 줄바꿈 금지 · 칸 = 금액 한 줄 폭 이상(카드 · 용도 칸 줄임) · 두 줄 72 같게.

- v1.0.17o (2026-12-04) 개선(L01, 사용자 12/4): 법인카드 한도 말 · 자리 정리. 1) 회사가 콘솔에서 카드마다 정한 한도 = '월 사용 한도'(탭 · 요약 '전체 월 사용 한도' · 표 · 창 · 알림 · 튜토리얼 · 권한 비교 · 카드 등록 창). 2) 상태 칸 = 배지만('한도 도달 · 결제 멈춤' 빨강 / '사용 중' 회색) · 행동 = 줄 끝 [⋯] 앞 [한도 늘리기 ›](한도에 닿은 줄만). 3) 창 '월 사용 한도 바꾸기'(480): 회색 설명 '회사가 이 카드에 정한 한 달 사용 한도예요. 카드사 한도와는 달라요.' · 카드 · 지금 한도 · 이번 달 사용(%) · '새 월 사용 한도 (원)'(천 단위 쉼표) + 칩 [+₩1,000,000] [+₩2,000,000] · 결과 한 줄 '바꾸면 남은 한도 ₩… · 결제가 바로 다시 돼요' · 사용액 이하면 오류 · 아래 왼쪽 [대신 다른 카드로 결제하기 ›](기본 카드 바꾸기) · [취소] [바꾸기] → 토스트 + 되돌리기. 4) [⋯] = 카드 이름 · 용도 수정 · 기본 카드로 쓰기(기본 아닐 때) · 월 사용 한도 바꾸기 · 카드 삭제('한도 문의하기' 뺌). 5) 기본 카드 바꾸기 확인 창 → '기본' 배지 이동 · 토스트.

- v1.0.17n (2026-12-04) 개선(C03, 사용자 12/4): 설정 › 법인카드 '이번 달 사용' 카드(숫자 한 줄 + 막대 하나) 없앰 → '등록된 카드'와 합쳐 카드 하나 '법인카드'(18/700 · 부제 그대로 · 머리 [사용 내역 ›] + [카드 등록 신청]). 머리 아래 24 요약 칸 3개(StatTile 정보형 iris-stat--info: 회색 상자 r12 · 3등분 · 사이 12 · 이름 14/600 회색 · 숫자 24/700 · 아래 회색 14) — 이번 달 사용 / 남은 한도(전체 한도 · n% 사용) / 한도 도달 n장(1장 이상 빨강, iris-stat--danger · 카드 n장 중). 합계 막대 뺌(같은 정보 = 표 카드별 막대). 요약 아래 24 표 그대로. 카드 없으면 요약 칸 · 사용 내역 없이 빈 상태 그대로.

- v1.0.17m (2026-12-04) 개선(C02, 사용자 12/4): 설정 › 법인카드. 탭 맨 위 위험 안내 띠(64 · 분홍) 뺌 — 같은 말이 표 신한 줄 '한도 도달'과 두 번이었음. 문제는 그 줄 상태 칸만: Badge '한도 도달'(빨강) 아래 4 + [월 한도 변경 ›](TextButton) · 다른 줄은 배지만 · 문의하기는 [⋯] 그대로. 첫 카드 = 다른 설정 탭과 같은 자리, 카드 사이 = 설정 공통 값(.iris-set__stack) 하나. '이번 달 사용' 카드 = 합계만(경고 없음) · 제목 18/700 · 보조 14 회색 · 큰 금액 24/700 · '/ 한도' 16 회색 · 아래 줄 14 회색 · 제목 묶음 → 내용 24 · 금액 → 막대 12 · 막대 → 아래 줄 8. 탭 이름 옆 주황 점 그대로.

- v1.0.17l (2026-12-04) 개선(C01, 사용자 12/4): 설정 › 법인카드. 1) 위 카드 '이번 달 한도' → '이번 달 사용'(보조 '5/1 ~ 5/31' · 탭 설명 부제 뺌): 큰 금액 20/700 + 회색 '/ 한도 ₩…' · 막대 꽉 · 아래 '55% 사용 · 남은 한도 ₩…' · 머리 [사용 내역 ›](TextButton). 2) 한도 도달 = 탭 맨 위 Notice danger 한 줄 '신한 ··1234 카드가 이번 달 한도에 닿아 결제가 멈췄어요' + [월 한도 변경 ›] 하나 · 문의하기는 그 카드 [⋯] 메뉴 '한도 문의하기'. 3) 등록된 카드 표 = 카드 · 용도 · 이번 달 사용 · 상태 · ⋯(머리 글 없음) · '기본' 배지 카드 이름 옆 같은 줄 · 막대 200 고정 + 오른쪽 % 회색 · 상태 Badge('사용 중' 회색 · '한도 도달' 빨강) · 줄 72. 4) 부제 '카드 등록 · 변경은 대표만 할 수 있어요 · 권한 안내 ›'. 5) 이 탭 글 해요체.

- v1.0.17k (2026-12-04) 개선(M01, 사용자 12/4): 설정 › 조직 › 본부 상세 '담당자 추가' 창 = 다른 창과 같은 모양. Modal 480(창을 칸 제목 규칙 밖으로 옮겨 제목 16 → 20/700) + 보조 '본부 · 담당자는 최대 3명이에요 (지금 n명)' · 안 테두리 상자(.iris-org__pick) 없앰 · 본문 좌우 24 · 찾기 꽉 폭 48(열면 바로 입력). 사람 줄 = Checkbox(label) 64 · 이름 16/600 · 소속 14 회색 · 오른쪽 Badge '관리자' / 이미 담당자 = 체크된 채 꺼짐 + '담당자'(맨 위) · 줄 사이 선만 · 최대 352 스크롤 · 남은 자리 다 고르면 나머지 꺼짐 + '최대 3명까지 지정할 수 있어요'. 없으면 작은 빈 상태. 관리자 아닌 사람을 고르면 'n명은 … 관리자 권한이 함께 생겨요'. 스위치 줄(목록과 24) → 버튼 줄 [취소] [n명 추가](고르기 전 꺼짐 '추가') → 토스트 'n명을 담당자로 지정했어요' + 되돌리기. 키보드 ↑↓ · Space · Enter · Esc, 닫으면 [+ 담당자 추가]로 포커스(Modal 기본).

- v1.0.17j (2026-12-04) 버그(H01, 사용자 12/4): 발송 설정 목록(.iris-sd__list) 맨 위 선을 부모 안쪽 그림자 → 첫 줄(.iris-sd__row:first-child)이 위 · 아래 선을 같이 그림(한 줄만이면 위 선만). 줄 올림 바탕이 선을 덮지 않음 — 보내는 사람 이름 · 문자 문구 · 리본 문구 · 부고장 테마 첫 줄. 같은 모양(부모 위 선 + 자식 올림 바탕) 콘솔 전체 점검 = 발송 설정뿐(주소 검색 · 장례케어 고르기 · 조직 팀 목록은 줄 바탕 투명). 4-16에 '선은 줄이 그린다' 한 줄.

- v1.0.17i (2026-12-04) 개선(E01, 사용자 12/4): 빈 상태 아이콘 = 메뉴 · 기능 아이콘(4-19 규칙 한 줄). cal → cal-heart: 홈 · 일반 홈 · 임직원 경조사 진행 중/완료 · 임직원 상세 최근 경조사(패널 · 크게 보기). cal → clock: 홈 처리한 내역. file → chart: 리포트. file → tag: 결제 내역 · 법인카드 목록. file → clock: 활동 로그. users → org: 설정 조직. users → lock: 설정 권한. file → send: 보내는 사람 이름 · 리본 문구. gift → file: 화환 상세 배송 사진(패널 · 크게 보기). 일반 홈 설명 '+ 경조사 신청을' → '[경조사 신청]을'.

- v1.0.17h (2026-12-04) 개선(G01, 사용자 12/4): 가이드 패널. 1) FaqItem(부품 한 곳): 질문 줄 56(16/600 · 위아래 16) · 줄 사이 선 line-divider(펼친 줄도 같음 · 마지막 아래 없음) · 답 안쪽 0 0 16 · 답 14/400/20 회색 · 링크 답 아래 8. U03에서 가이드 안에만 걸었던 선 지움 · 간격 덮기 삭제. 2) 아래 묶음 = 회색 상자 하나(bg-subtle · r12 · 좌우 16 · 자주 묻는 질문과 사이 24) 안 줄 3개 56 · 줄 사이 선 1개씩: [↻ 20 · '튜토리얼 다시 보기' 16/600 왼쪽 · ›] 줄 전체 버튼(button 리셋 — 기본 회색 바탕 · outset 테두리 · 가운데 정렬 0, iris-row 클래스 뗌) · '들어올 때마다 튜토리얼 보기' 16/400 + 스위치 · '찾는 답이 없나요?' 회색 + [문의하기 ›] 파랑. 3) 바로가기 탭 · 타일 그대로.

- v1.0.17g (2026-12-04) 개선(UX08, 사용자 12/4 UX 점검): 처음 보는 말 한 줄 설명(14/400 회색 · Tooltip 없음). 경조사 등록 2단계 '상주 · 안내' 아래 '부고장 · 문자에 상주로 나오는 사람이에요', '고운마음 장례케어' 아래 '장례 절차 상담을 무료로 안내하는 문자예요'(.iris-card__help). '고인과의 관계' 옆 '임직원 기준 (예: 어머니 → 모친)'은 이미 있음(확인만). 마지막 버튼 'n건 한 번에 보내기 · ₩… 결제' → 고른 것만 '화환 · 부고 · 안내 보내기 · ₩…'(결제 없으면 금액 뺌). 진행 표시 '보낼 것 · 결제' 그대로.

- v1.0.17g (2026-12-04) 개선(UX08, 사용자 12/4 UX 점검): 처음 보는 말 한 줄 설명(보조 글 14/400 회색 · 새 Tooltip 없음). 경조사 등록(대표 · 관리자) 1단계 '고인과의 관계' 옆 '임직원 기준 (예: 어머니 → 모친)' · 2단계 '상주 · 안내' 제목 아래 '부고장 · 문자에 상주로 나오는 사람이에요' · '고운마음 장례케어' 아래 '장례 절차 상담을 무료로 안내하는 문자예요'. 마지막 버튼 'n건 한 번에 보내기 · ₩…' → 고른 것만 '화환 · 부고 · 안내 보내기 · ₩…'(화환 없으면 금액 없음). 진행 표시 '보낼 것 · 결제' 그대로.

- v1.0.17f (2026-12-04) 개선(UX07, 사용자 12/4 UX 점검): 반입 제한으로 자동으로 바뀐 화환 표시. 경조사 등록 2단계 화환 카드 '상품' 값 옆 + 주문 요약 화환 줄에 Badge warning '반입 제한으로 바뀜', 상품 아래 회색 14 '3단 근조(₩120,000) 대신 보내요 · [화환 바꾸기]에서 다시 고를 수 있어요'. 화환 보내기(근조) 주문 요약도 같게. 바뀐 상품 그대로일 때만 보임(다시 고르면 사라짐 · 안 바뀌면 없음).

- v1.0.17e (2026-12-04) 개선(UX04, 사용자 12/4 UX 점검): PlaceSearchField 결과 없음 = '찾는 장례식장이 없어요' 아래 '목록에 없나요?' 줄 + [주소로 찾기](테두리 S → 기존 '주소 검색' 창, 고른 주소 + 넣은 이름이 장례식장 칸에 · 칸 아래 회색 '반입 제한 확인 안 됨 · 고운마음이 확인 후 연락드려요') · [문의하기 ›](기존 문의하기 창 · 종류 '장례식장 추가' 새로 · 넣은 이름이 내용에). 부품 한 곳(onAddr · onAsk · note) → 경조사 등록 · 경조사 신청 · 부고장 보내기 · 화환 보내기(근조) 같이. 칸 + [검색] · 버튼/Enter 검색 그대로.

- v1.0.17d (2026-12-04) 개선(UX03, 사용자 12/4 UX 점검): 경조사 등록 '대상 임직원' — 결과 없음 빈 상태에 설명 '불러온 임직원 명단에서만 찾을 수 있어요' + [임직원 불러오기 ›](TextButton 파랑) → 기존 '임직원 엑셀로 등록' 창(새 창 없음). 창을 닫거나 등록하면 경조사 등록으로 돌아오고 입력값 그대로 · 막 불러온 사람도 바로 후보에 나옴. 임직원 0명(첫 로그인)이면 칸 아래에 같은 안내를 미리 보임. 직접 추가 길은 두지 않음(명단은 CSV로만). 장례식장 검색은 그대로.

- v1.0.17c (2026-12-04) 개선(UX01, 사용자 12/4 UX 점검): 보내기 전 확인 창(Modal 480). 경조사 등록 2단계 [n건 한 번에 보내기] · 화환 보내기 마지막 버튼 → '이대로 보낼까요?' — 누구 경조사(이름 · 경조 · 발인/예식 일시) / 보내는 것 줄(화환 = 상품 · 금액 · 배송지, 부고 문자 = 받는 사람 '사내 n명 · 거래처 n곳' 18/700, 장례케어 안내) / 결제 수단 · 합계(회색 상자 r10) / 안내 한 줄 / [취소](테두리) [보내기](파랑). Esc · 바깥 누름 = 취소. 일반 계정 경조사 신청 = '신청할까요?'(받을 것 · 승인 후 진행 안내 · [신청하기]), 일반 화환 = '승인을 요청할까요?'.

- v1.0.17b (2026-12-04) v3.9 맞춤(X09): 화환 [크게 보기] '처리 기록' 줄 설명 12/400/16 → 14/400/20(role-label · 회색 .74) · 제목 ↔ 설명 사이 6 → 2(X08d 되돌림) = 줄 78(위아래 16 + 24 + 2 + 20). 마지막 줄 아래 선 없음 = P06 그대로(확인만). Timeline 부품 = 점 사이 세로 이음선 1px line-default(.16) · 점 가운데 x · 길이 42(점 아래 6 ~ 다음 점 위 6) · 마지막 점 아래 없음 — 임직원 경조사 상세 · 거래처 화환 상세 '기록'에 같이 적용.

- v1.0.17a (2026-12-04) 개선(A2-2, 사용자 지적 12/1 밤 · A1 14번): 역할별 글자 토큰 `--text-role-*` 16개(iris-tokens · 값 = 기존 단계) + 2-2 표. 고침: 조직 사람 · 담당자 이름 = row-title · 후보 이름 16/400/24 · 법인카드 · CSV 큰 숫자 20/600 → 700 · 회사 정보 이름표 14/400/24 → 20 · 캘린더 날짜 카드 배지 = 12/600/16 · 진행 표시 16/600/22 → 24 · 요약 항목 설명 14/400/18 → 20 · 경조사 등록 단계 카드 제목 16 → 18 · 보내는 사람 · 권한 창 이름표 16 → 14 · 알림 탭 700/500 → 16/600 · 관계 칩(큰 칩) 16/500 → 14/500 · 일반 홈 서류 띠 설명 16/600 → 14/400 · 아래 띠 '필수 n개 남았어요' 검정 텍스트 버튼 → 이름표(회색) + 파랑 [입력 ›](경조사 등록 · 화환 보내기 · 부고장 보내기).

- v1.0.16z9 (2026-12-04) 개선(P18, 사용자 지적 12/1 저녁 · 12/3, A안): 설정 › 조직 본부 상세 패널. 0) 담당자 칸 머리 [+ 담당자 추가] → 창 '담당자 추가'(이름 · 직급 · 팀 검색 · 안내 문자 스위치, 최대 3명) · 줄마다 [⋯] › 담당자 해제 → 확인 창('…담당자를 해제할까요?' · [해제하기]) → 알림 + 되돌리기. 2) '팀' 펼침 목록 → '팀 · 사람': 팀 칩 [전체 n · 팀 n …](Chip) + 이름 검색(SearchField S). 3) 사람 = 표 모양 줄 52(이름 16/600 + 직급 14 회색 · 팀 · 연락처 · '담당자' 배지), 줄 사이 선 · 마지막 아래 없음, 처음 10명 + [n명 더 보기](10명씩). 없으면 작은 빈 상태 '찾는 사람이 없어요'. 4) 줄 누름(Enter · Space) → 임직원 메뉴의 그 사람 상세. 패널 닫으면 칩 · 검색 처음으로.

- v1.0.16z8 (2026-12-04) 개선(U07, 사용자 지적 12/3 · A1): 빈 상태 2차. 글만 있던 곳 → EmptyState(아이콘 · 제목 16/600 · 설명 14): 캘린더 그날 · 알림 창 · 전체 찾기 결과 없음 · 임직원/거래처 패널 최근 경조사 · 보낸 화환 · 화환 배송 사진(2곳) · 화환 처리 기록 자리 · 설정 › 법인카드 '이번 달 한도'(카드 없을 때). 작은 크기 .iris-empty--s(위아래 24 · 아이콘 24). 말투 '…없습니다' → '…없어요'. 일반 계정 조직 빈 상태 설명 = '회사에서 조직을 등록하면 여기에 보여요'. 복지 정책 부제 = 첫 카드에만 한 번. 파랑 채움 1개: 화환 상세 패널이 열리면 머리 [화환 보내기] = 테두리 · 일반 빈 홈 [경조사 신청] = 테두리.

- v1.0.16z7 (2026-12-04) 개선(U02, 사용자 지적 12/3): 설정 › 권한. 1) 관리자 표 권한 = 배지 '대표' · '관리자'(neutral)만, 담당 본부 = 본부 이름만(대표 '전 본부' · 없으면 '—'). 2) 관리자가 없으면 표 머리 · 대표 줄 없이 카드 안 EmptyState 하나(제목 + 설명 한 줄, 버튼은 카드 머리 [+ 관리자 지정]만). 3) [역할별 권한 비교 ›] 창 = 640(Modal large) 표 — 왼쪽 할 수 있는 일(묶음 경조사 · 화환 · 리포트 · 설정) · 열 대표 · 관리자 · 일반 · 칸 = 체크(i-check 파랑 20) 또는 '—', 머리 sticky, 줄 48, 아래 한 줄 '관리자는 담당 본부의 건만 처리해요'. 돈 줄 없음.

- v1.0.16z6 (2026-12-04) 개선(U03, 사용자 지적 12/3 — P10에서 뺀 바로가기 되돌림): 가이드 패널 = 제목 '가이드' + 탭 [자주 묻는 질문 | 바로가기](Tabs). 바로가기 2열 타일(회색 상자 r10 · 56 · 아이콘 20 회색 + 14/600) — 대표 · 관리자 12개(경조사 등록 plus · 승인 대기 check · 서류 대기 file · 부고장 보내기 send · 화환 보내기 gift · 리포트 chart · 처리 기록 보기 clock · 임직원 users · 거래처 building · 복지 정책 · 발송 설정 gear · 법인카드 tag), 일반 6개(경조사 신청 · 내 신청 home · 화환 보내기 · 거래처 화환 발송 · 복지 정책 · 회사 정보). 아래 묶음 = [↻ 튜토리얼 다시 보기 ›](1장부터) · '들어올 때마다 튜토리얼 보기' 스위치 줄 · '찾는 답이 없나요? 문의하기 ›'. 선: 질문 줄마다 선 지움(사이 16) · 가로선은 탭 아래 · 아래 묶음 위 1개씩만.

- v1.0.16z5 (2026-12-04) 개선(P14b): 리본 문구 추가 · 수정 창 미리보기 좌우 = 카드 그림과 같게(왼쪽 리본 = 보내는 사람 이름 · 화환 · 오른쪽 리본 = 문구). 전: 문구가 왼쪽.

- v1.0.16z4 (2026-12-04) 개선(U06, 사용자 지적 12/3): 알림 창 줄 아이콘 = 알림 종류마다 콘솔에서 이미 쓰는 아이콘 하나(같은 칸 .iris-ntf__ic 32 동그라미 · 아이콘 16 · 회색). 승인 요청 · 승인됨 = check · 부고 · 경사 = cal-heart(왼쪽 메뉴 '임직원 경조사') · 서류 = file · 화환 = gift(왼쪽 메뉴 '거래처 화환 발송') · 반려 · 문제(화환 요청 반려 · 카드 한도 80%) = warn-fill(경고 삼각형) · 시스템(관리자 퇴사 예정) = bell. 전: mail · doc-text · tag · lock · send · 반려도 check.

- v1.0.16z3 (2026-12-04) 개선(P14, 사용자 지적 12/1 저녁 · 12/3): 설정 › 발송 설정. 1) 리본 문구 = 탭 [근조 n | 축하 n](Tabs)으로 목록 바꿔 보기('기본' 배지 그대로, [+ 추가]는 고른 탭 종류로 열림). 2) 부제 '화환 오른쪽 리본에 들어가는 문구예요. 왼쪽 리본에는 위 보내는 사람 이름이 들어가요.' + 회색 상자 r10 리본 자리 그림(왼쪽 리본 · 보내는 사람 이름 | 화환 그림 | 오른쪽 리본 · 문구, 지금 기본값). 추가 · 수정 창 이름표 '오른쪽 리본 문구'. 3) 부고장 테마 = 큰 RadioCard 2개 → 가벼운 목록(role=radio 줄 · 썸네일 72×96(3:4, 실제 부고장 ObitLive 0.2배) · 이름 16/600 · 설명 14 · [크게 보기] · 고른 줄 오른쪽 파랑 체크 20).

- v1.0.16z2 (2026-12-04) 개선(P15, 사용자 지적 12/1 저녁 · 12/3): 설정 › 복지 정책 수정 상태 = 보기 상태. 내용 줄에 붙어 있던 화면 쪽 덮기(style gap 0 · 위아래 6) 지움 — 머리 줄과 같은 격자(칸 1.2fr · 160 · 160 · 1fr, 칸 사이 16)라 칸 이름과 값 · 스위치 · 입력 칸 왼쪽 끝이 같은 x. 줄 56 이상(보기 · 수정 같음, 입력 칸 48이 들어가도 높이 그대로) · 카드 안쪽 32 · 카드 사이 24(P07).

- v1.0.16z (2026-12-04) 개선(U01, 사용자 지적 12/3): 설정 › 회사 정보 '주소 · 연락처' — 둘 다 비면 줄마다 [입력] 2개 대신 카드 안 EmptyState 하나('본사 주소와 대표 연락처를 등록해 주세요' · 설명 한 줄 · [등록하기] primary M, 이 화면에 다른 primary 없음) → 같은 창('주소 · 연락처 등록'). 하나라도 있으면 줄 + 머리 [수정] 하나, 빈 줄 값 = 회색 '등록 전'. 줄 안 [입력] 버튼 없앰.

- v1.0.16y (2026-12-04) 개선(U05, 사용자 지적 12/3): 1) 경조사 등록(대표) · 경조사 신청(일반)의 '더 입력하기 (선택)' = 접고 펴는 줄 — 닫힘 '더 입력하기 (선택) ⌄'(chev-down) · 열림 '접기 ⌃'(chev-up), 같은 TextButton(파랑)으로 다시 닫힘, aria-expanded. 결혼 '홀' 더 입력하기도 같은 아이콘. 2) 주문 요약(경조사 등록 · 화환 보내기) 화환 줄 아래 회색 설명 줄(상품 · 정책 상품 · 리본 / 반입 가능 · 오늘 출발) 뺌 — 이름 16/600/24 · 오른쪽 값만. 경조사 신청(일반) 요약에는 설명 줄이 원래 없음.

- v1.0.16x (2026-12-04) 개선(A2-1, 사용자 지적 12/1 밤): Toast 부품 — padding 0 8 0 20 고정 → 12 20(버튼 있으면 오른쪽 12, :has) · max-width 560 · 글 = .iris-toast__msg(Toast.js가 끝 동작 자리를 뺨 나머지 자식을 감쌓) 두 줄까지. 콘솔 토스트 글 '…했습니다' → '…했어요'(39줄 · '됩니다' '드립니다' '막힙니다' '없습니다'도 해요체). 창 · 도움말 글은 이번 범위 밖. 4-24에 규칙 한 단락.

- v1.0.16w (2026-12-04) 개선(P16, 사용자 지적 12/1 저녁): 일반 계정 내 신청 상세 — 회색 바탕에 바로 놓였던 반려 사유 띠(.iris-cf__stop)와 서류 안내(.iris-vwdoc)를 머리 흰 카드 안(진행 막대 아래 16)으로 옮김. 나머지 구역은 이미 흰 카드(.iris-card · 안쪽 24 · r12) · 폭 = 대표 · 관리자 크게 보기(.iris-cf)와 같은 틀.

- v1.0.16v (2026-12-04) 개선(U04, 사용자 지적 12/3): 경조사 등록(대표 · 관리자) · 경조사 신청(일반) · 화환 보내기의 위 진행 표시 = 부고장 보내기(X07)와 같은 모양. 단계 사이 › (chev, 회색 · 16) · 사이 12 · 단계 글 16/600/24(전 22). Stepper를 쓰는 진행 띠(.iris-subbar--stepper) 한 곳에서 바꿈 — iris-stepper--sep 구분 없이 모두 같음.

- v1.0.16u (2026-12-04) 개선(P17, 사용자 지적 12/1 저녁): 로그인 · 처음 시작 · 비밀번호 재설정 · 새 기기 확인의 [인증번호 받기] · [재전송] = 장례식장 [검색]과 같은 규칙. 번호가 비었거나 틀리면 꺼짐(회색) · 맞으면 primary 채움 · 보내는 중 = primary + 흰 도는 표시(누름 막힘 · aria-busy). 클래스 .iris-place__btn · .iris-place__spin 재사용, 칸 오른쪽 자리 · 높이 48 · 최소 폭 112 그대로.

- v1.0.16t (2026-12-01) 개선(P13, 사용자 지적 12/1 저녁): 보내는 사람 이름 창 미리보기 = 높이 200 고정(.iris-sd__pv, 부고장 테마 그림용 틀을 잘못 씀) → 내용 높이 상자(.iris-sd__sigpv, KeyValueRow 이름표 104 · 사이 16 · 줄 48 · 줄 사이 선 · 안쪽 16, 3줄 = 144). 문자 문구 줄 = 제목 + 언제 보내는지(회색 한 줄) · 잘리던 문구 미리보기 줄 뺌(전체 문구는 [⋯] › 문구 관리).

- v1.0.16s (2026-12-01) 개선(P12, 사용자 지적 12/1 저녁): 빈 상태 정리(4-19 규칙 한 단락). 데이터 없음이면 거르기 조건 무시(경조사 · 화환 · 결제 · 로그 · 임직원 · 거래처 hasCond = !empty && …) → '찾는 결과가 없어요' · [조건 지우기] · [기간 초기화] 안 나옴. 화환 목록이 경조사 '기간 초기화'를 물려받던 버그 고침 · 빈 상태 안 [화환 보내기] · [임직원 등록] · [거래처 추가] · [+ 관리자 지정] 뻘(머리에 있음). 설정 › 조직 빈 페이지 새로('아직 본부가 없어요' + 머리 [+ 본부 추가]). 리포트 빈 = 카드 머리 + '아직 리포트에 나올 기록이 없어요'(합계 · 조각 · 예산 · 안내 · 표 2개 숨김), 결제 내역 빈 = 집계 카드 숨김. 빈 경조사 · 화환 목록 표 머리 숨김. 글 해요체(진행 중인 경조사가 · 처리한 내역이 · 관리자가 · 법인카드가 …없어요).

- v1.0.16r (2026-12-01) 개선(P11, 사용자 지적 12/1 저녁): TextButton 기본 = 파랑 14/600 · 높이 32 · 안쪽 8 · r6 · 올림 연파랑(selected-bg) · 누름 selected-bg-strong(어두운 겹 없음). 약한 동작만 color="assistive"(회색 · 올림 회색): 모두 지우기 ×3 · 담당자 해제 · 처음 문구로 되돌리기. 이동 버튼에 › : 역할별 권한 보기 · 변경 이력(권한 안내 · 가이드 링크는 원래 있음). 고치는 동작 = Button small outlined: 회사 정보 '입력' ×2 · 임직원 크게 보기 칸 '수정'. flush 당김 4 → 8. 빨강(iris-c-danger) · 토스트 흰 글은 그대로.

- v1.0.16q (2026-12-01) 개선(P10, 사용자 지적 12/1 저녁): 사용 가이드 → '가이드'(오른쪽 줄 버튼 · 패널 제목 · aria · 튜토리얼 마지막 장 안내 글). [자주 묻는 질문 | 바로가기] 탭 뺌 → 자주 묻는 질문(관리자 4 · 일반 3)만 바로 보임. 바로가기 타일 · gdTabs · gdTab(sessionStorage 'iris-gd-tab') · .iris-gd__seg · .iris-gd__tile* 지움. 오른쪽 줄 버튼 56 안에 글 다 들어감(캘린더 · 가이드, 잘림 없음). 아래 묶음(.iris-gd__foot: 튜토리얼 다시 보기 · 들어올 때마다 튜토리얼 보기 스위치 · 찾는 답이 없나요? 문의하기 ›)이 화면에서 빠져 있던 것을 원래 부품 · 값으로 되살림.

- v1.0.16p (2026-12-01) 개선(P09, 사용자 지적 12/1 저녁): 처음 설정(첫 로그인) [나중에 하기] 뺌 — 홈 '시작하기 · 함께 설정해요' 칸 버튼 · setupLater(누르면 빈 화면으로 숨기던 동작) 지움. 오른쪽 '처음 설정하기' 패널엔 원래 없음. 세 단계를 다 마쳐야 시작하기 칸 · Rail '처음 설정'이 사라지는 규칙 그대로. 안내 글 '세 단계만 설정하면 바로 쓸 수 있어요'는 '나중에'를 말하지 않아 그대로.

- v1.0.16o (2026-12-01) 창 통일: 문자 문구 관리 창 버튼 줄 선 안쪽(.iris-smsm__foot) 되돌림 → 모든 창 끝에서 끝(Modal 기본값, 4-21 규칙 한 줄). X07d v3.9 맞춤: 부고장 보내기 카드(.iris-doc__cards · .iris-fcard) — 소제목 → 첫 이름표 44 → 56(제목 아래 12), 앞 구역 마지막 칸 → 다음 소제목 -16(묶음 사이 32 → 16). 같은 부품이라 경조사 · 상주 · 테마 · 받는 사람 단계도 같은 간격.

- v1.0.16n (2026-12-01) X02 v3.9 맞춤: 문자 문구 관리 창 — 회색 상자 아래 선 → '이 문구 정보' 16 → 24(.iris-smsm__col--info). 버튼 줄 위 선 = 좌우 24 안쪽(.iris-smsm__foot, 이 창만). v3.9에서 잰 값: 일정 추가 · 휴대폰 번호 변경 · 회사 정보 수정 요청(480) · 부고장 초안 수정(640) 버튼 줄 선은 모두 끝에서 끝(L0 R0) → Modal 부품 · 640 크기 값은 그대로, smsM만 안쪽(v3.9 L24 R24).

- v1.0.16m (2026-12-01) X04b: ① 회사 정보만의 X04 값(카드 묶음 위 4 · 제목 줄 → 첫 줄 4 · 안내 글 4 · 설정 칸 제목 줄 32) 되돌림 → P07 공통 규칙. 설정 공통 틀 .iris-set 위 12 → 16(탭 줄 → 첫 카드 40 · 6탭 카드 y 152 = v3.9). ② 주소 검색 — 검색 칸 ↔ 결과 상자 24 · 결과 줄 안쪽 16/20(줄 78) · 상자 좌우 안쪽 0. ③ Table 합계 줄(tr.is-total) 숫자 칸도 tabular-nums(font 단축형이 지우던 것). ④ 부고장 작성 페이지 필수 점 5곳 = aria-hidden + 입력 칸 aria-required.

- v1.0.16l (2026-12-01) X04 v3.9 맞춤: ① 주소 검색 창 — 이름표 '검색' · 돋보기 뺌 · 결과 = 회색 테두리 상자 r10(.iris-as__box) 안 RadioRow 두 줄(도로명 16/500 · '(우편번호) 건물' 14 회색). ② 리포트 표 — 칸은 내용 폭 · 줄바꿈 없음, '건수'(H(…, 1, 1) → .iris-rp__grow)만 남는 폭. ③ 회사 정보 — 탭 줄 → 첫 카드 +4 · 제목 줄 → 첫 줄 +4 · 대표자명 → 안내 글 +4(.iris-set__stack--co · .iris-co__note), 설정 칸 제목 줄 높이 32(v3.9 data-shead, 머리 높이 32 그대로라 다른 탭 높이 변화 없음). ④ 필수 점 = aria-hidden, 입력 칸 aria-required(주소 · 연락처 수정 · 창 안 글 칸 · 파일 · 반려 사유). ⑤ 알림 층 아래 줄 44 · 글 y+12(버튼 위아래 -6).

- v1.0.16k (2026-12-01) X05b v3.9 맞춤(잰 값): 휴대폰 번호 변경 · 변경 요청 창(.iris-pm__body--phone)만 — 칸 묶음 사이 24 · 이름표 ↔ 입력 칸 4 · 입력 칸 ↔ 도움 글 6 · 이름표 ↔ 사유 칸 8(Field 기본) · 사유 칸 144(두 창) · 사유 칸 ↔ 아래 띠 24. 대표 창 주황 안내 아이콘 = 삼각형 느낌표(#i-warn-fill). 창 높이 668 · 644(v3.9 664 · 640, 차이 4 = 안내 상자 76 ↔ 72). Field · 창 몸통 기본값은 그대로.

- v1.0.16j (2026-12-01) X06 남은 것: 날짜 제목 아래 ↔ 첫 카드 8(1600 카드 y 528) · 카드 안 시각 14/400 · 글 줄 높이 20. X05 v3.9 맞춤: '여러 회사에 등록된 번호입니다' 상자 줄 = 이름표 104 + 사이 16(값 x 724, .iris-pm__kvbox--l만). '휴대폰 번호 변경'(대표 · 관리자) · '휴대폰 번호 변경 요청'(일반) 창: 현재 번호 = 같은 회색 상자 · 16px, 칸 묶음 사이 32(.iris-pm__body--phone), 새 번호 빨간 필수 점(관리자 창에도), 요청 창 변경 사유 144. 창 높이 관리자 664(= v3.9) · 요청 668(v3.9 640). 퇴사 처리 · 삭제 창은 그대로.

- v1.0.16i (2026-12-01) Switch = v3.9(부품에서): 40×24 · 손잡이 18 흰 · 안쪽 3(켜짐 x 19) · shadow-knob · 꺼짐 line-default(.16) · 켜짐 파랑. X06 v3.9 맞춤 — 오른쪽 캘린더 날짜 목록: 제목 14/400 회색 · 위 구분선 + 위아래 20(1600 y 480), 일정 = 회색 카드 버튼(.iris-calev · bg-page · r10 · 안쪽 16 · 280×108 · 시각 칸 48 '06:00'/'종일' · '이름 · 경조' 14/600 · '장소 · 발인/예식' 14 회색 · 상태 배지 24), 시각 순. 누르면 그 경조사 상세(v3.9), 일반 · 직접 넣은 일정은 아무 일 없음. 다른 날을 고르면 오늘 표시 없음.

- v1.0.16h (2026-12-01) 개선(P08, 사용자 지적 12/1 15:30): 일반 계정 홈 본문 폭 = 대표 · 관리자 — '.iris-home--narrow'(740 가운데 · 위 +20) 뺌 → 본문 칸 꽉 참 · 양쪽 24(1600 캘린더 열림 264~1164 · 닫힘 264~1492). 데이터 · 빈 화면 같음. 경조사 신청 1 · 2 · 완료 · 화환 발송 · 설정 · 내 신청 상세는 원래 대표 · 관리자와 같은 값이라 그대로.

- v1.0.16g (2026-12-01) X03 v3.9 맞춤: ① 임직원 위 줄 = v3.9 — [+ 임직원 등록] 누르면 메뉴(직접 추가 · 엑셀로 등록 · 양식 내려받기, empAddItems), [⋯ 더보기] 메뉴 = '권한 설정' 하나(→ 설정 › 권한, empMorePick) · '목록 내려받기' 뺌. 거래처 [+ 거래처 추가]는 그대로 바로 창. ② 임직원 [⋯] = 테두리 버튼(IconButton outlined · 40 · r10 · 흰 바탕 · 회색 테두리). ③ Menu 부품 기본 = v3.9(폭 180 · 위아래 여백 0 · 항목 48 · 16/400 · 안쪽 16), 따로 폭을 준 메뉴는 그 값 · 임직원 두 메뉴 · 리포트 [올해] 메뉴는 기본 180으로. Select 펼침(.iris-sel__pop)은 폭 auto로 그대로. aria-checked · 키보드 동작 그대로. ④ 리포트 '확인이 필요한 건' 경고 상자 아이콘 = 삼각형 느낌표(#i-warn-fill = v3.9 triangle-exclamation-fill).

- v1.0.16f (2026-12-01) X01b 버그 고침: _core checkInput(Switch · Checkbox · Radio · RadioCard 공통)에서 checked · defaultChecked를 참/거짓으로 바꿔 input에 넣음(u.on(v) || v === '') — 템플릿 글자 'false'가 켜짐으로 보이던 것 고침, aria-checked = 화면 표시. 발송 설정 처음 화면 = v3.9(서류 제출 요청만 꺼짐 · 부고장 테마 라이트 · 한지). RadioRow는 원래 u.on으로 계산해 그대로.

- v1.0.16e (2026-12-01) X01 v3.9 맞춤: 설정 › 발송 설정 '문자 문구' 5줄에 [⋯](aria '○○ 더보기', IconButton small · Menu 160, 보내는 사람 이름 · 리본 문구 줄과 같은 부품 · 자리) → 메뉴 '문구 관리' 하나 → 줄을 누른 것과 같은 '문자 문구 관리' 창. 기본값 확인 = v3.9와 같음(서류 제출 요청 꺼짐 · 부고장 테마 라이트 · 한지).

- v1.0.16d (2026-12-01) 개선(P07, 사용자 지적 12/1 13:45 · 폭 결정 13:55): 설정 정돈 — 카드 최대 폭 900 뺌(본문 칸 꽉 참 · 왼쪽 메뉴 ↔ 카드 = 카드 ↔ 캘린더 · 오른쪽 줄 = 24, 캘린더 열고 닫을 때 900 ↔ 1228). 설정 카드 안쪽 32 · 카드 사이 24(조직 패널 사이 포함) · 제목 18/700 + 부제 14 회색(4) · 제목 줄 ↔ 첫 줄 16. 표 머리 = Table th(44 · 14/600 회색), 한 줄 52 · 두 줄 64(권한 · 법인카드), 권한 이름 16/600 · 설명 14 회색 · 값 16. 발송 설정 줄 56 · 두 줄 72, 문자 문구 3줄 → 제목 + 미리보기 한 줄, 오른쪽 끝(문구 n개 · 배지 · 스위치 · ⋯) 한 줄 고정 · 사이 12. 복지 정책 '시행 중 · … · 변경 이력' 줄 = '장례 지원' 카드 부제 아래(v3.9).

- v1.0.16c (2026-12-01) 개선(P06, 사용자 지적 12/1 13:45): 선 두 줄 없앰 — 줄 선은 줄 사이에만 · 마지막 줄 아래 선 없음(부품에서). KeyValueRow lined(:last-child, sc-host 감싸개 포함) · 거래처 발송 크게 보기 줄(.iris-fd__row) · 설정 카드 줄(.iris-org__row · .iris-perm__body · .iris-sd__row). 칸 사이는 칸 위 선 하나만. 1600 기준 경조사 · 거래처 화환 · 임직원 · 거래처 상세 · 크게 보기, 리포트 3탭, 홈, 설정 6탭, 창 11개를 돌며 '24px 안 선 두 줄 · 카드 끝 선' 0개 확인.

- v1.0.16b (2026-12-01) R12a2 빠진 창: 일반 계정 임직원 정보 수정 › [번호 변경] = v3.9 '휴대폰 번호 변경 요청' 창(파란 안내 · 현재 번호 · 새 번호 필수 점 · 변경 사유 · [변경 요청 보내기] → 토스트), 대표 · 관리자 창 그대로. 일정 수정 · 담당자 지정(mgrPop) · 읽기 목록 안내 = v3.9 죽은 코드라 안 옮김, 추가 수신인은 이미 같음(640), 복지 정책 규칙 스위치는 돈 기능이라 안 옮김. 대조표 '빠진 창' 옮길 것 0.

- v1.0.16a (2026-12-01) 개선(P05, 사용자 지적 12/1 13:30): 임직원 경조사 '보낼 것' 한 모양(모든 상태) — 제목 늘 '보낼 것' + 옆 'n건'(.iris-section__count 14/400 회색), 흰 바탕(회색 상자 · '승인하면 나가는 것' · 합계 줄 뺌), 줄 = 이름표 → 값 16/600(가격은 ' · ₩120,000') → 설명 → 오른쪽 배지 · 줄 사이 1px(.iris-send-item). 승인 대기 배지 = '승인 후 주문'(화환) · '승인 후 발송'(부고장 · 장례케어) · 보내지 않음 = '해당 없음'. 상세 패널 · 크게 보기 같은 줄 · 같은 데이터. 같이 맞춤: 일반 내 신청 크게 보기 '받게 될 지원' · '보낼 것'. SummaryPanel.Box는 이 화면에서 안 씀(부품 · 시트는 그대로).

- v1.0.16 (2026-12-01): 모바일(390) 경조사 신청 = v3.9 — 데스크톱 신청 폼 그대로(카드 r12 · 안쪽 20 · 사이 12 · 한 줄), 위 줄 ‹(홈으로) + '경조사 신청', 진행 줄 'n/2 이름' 16/600 + 막대 4(파랑 · 위 줄 아래 붙음), 아래 띠(.iris-bottombar--m: '신청 요약 · 결제 없음 ˄' 줄 44 + [이전] 96 · [다음] 나머지 48), 요약 = 바닥 시트(70vh · 손잡이), 폼 화면에서 아래 탭 숨김. 장례식장은 PlaceSearchField 그대로.

- v1.0.15l (2026-12-01) X07c: 본문 스크롤 칸 안 띠 · 머리 줄이 줄어들지 않음(flex-shrink 0) — 긴 화면에서 진행 표시 56 · 아래 띠 80 · 첫 카드 = 요약 위 176 유지(v1.0.15k 되돌아간 것 고침) · Chip --l 좌우 안쪽 15 · 고름 글 500.

- v1.0.15k (2026-12-01) X07b 부고장 보내기 = v3.9: 아래 띠 늘 화면 맨 아래(본문 스크롤 칸 = 세로 flex, 모든 입력 화면 같이 — 버그) · 진행 표시 › 사이 12씩 왼쪽부터 붙임 · 주문 요약 부제 14/400 회색 · '부고장 문자' 16/600 · '무료' 16/400 회색 · 합계 '무료' 20/700 · [+ 2차 장지 추가] 32 · 상주 시작 1명 · '대표' 회색 배지 + '부고장에 대표로 표기됩니다' · 상주 칸 이름표 = 칸 이름표 부품 · [+ 상주 추가] · [+ 직접 추가] 작은 테두리 버튼 · 테마 = 가로 두 칸 견본 카드(RadioCard --swatch, 고름 흰 + 검정 1px · 안 고름 회색 .12) · 받는 사람 제목 줄 안내 뺌(목록 아래 '…은 받는 사람에서 자동으로 빠집니다') · 본부 줄 16/500 · 제목 → 첫 줄 +28 · 받는 사람 칩 Chip --l(40 · 16/500 · r10 · '보내지 않음'도 검정) · 검색 240.

- v1.0.15j (2026-12-01) X07 부고장 보내기 = v3.9: 진행 표시 6단계(… › 6 완료) · 단계 사이 › 보임(Stepper iris-stepper--sep) · 머리 [‹] 뒤로(경조사 상세에서 열었으면 그 상세로) · 지금 단계 카드 한 장(접힌 줄 · 뒤 단계 줄 없음, 카드 위 = 요약 위 176) · 소제목 16/700 · 필수 점 4×4 · 반입 제한 빈소면 '화환 반입 제한' 배지 + 대체 안내 · [+ 2차 장지 추가] 테두리 버튼 · 주문 요약 = 경조사 · 발인 / 부고장 문자 무료 / 결제 예정 금액 무료 · 보낼 문자 미리보기 자리표(#{…}) 값 채움(버그) · c1 시작 값 직분 '장로' · 장지 '경기 파주 하늘공원'.

- v1.0.15i (2026-12-01) 개선(P04b): 활동 로그 '근조 화환 결제' 줄 배지 '지급' → '발송' · 필터 본부 칩 순서 = v3.9(인사총무본부 · 경영지원실 · 건축사업본부 · 토목사업본부 · 플랜트본부 · 안전관리실) · 기간 고르기 달력 오늘 = 1px 둘레 --color-line-today(.52, 새 토큰, 범위 칠 위에서도 보임) + aria-current="date" · 거래처 화환 목록 검색 칸 줄지 않음(360) → 기간 버튼 자리 같음 · 임직원 경조사에 어떤 길로 들어와도 탭 기본 기간(진행 중 '전체' · 완료 '최근 3개월').

- v1.0.15h (2026-12-01) 개선 + v3.9 빠진 것(P04, 사용자 요청 12/1 11:00): **PeriodFilter** 부품 새로(버튼 = 달력 + 지금 기간 글 + 꺾쇠 · Button medium outlined 40 · 누르면 '기간 고르기' 층 · 자리 = 검색 칸 오른쪽 · [필터] 왼쪽). 쓰는 곳: 임직원 경조사 진행 중(기본 '전체') · 완료(기본 '최근 3개월', 일정 날짜 기준, 표 · 탭 숫자 · 묶음 칩 숫자 같이 바뀜, 맞는 건 없으면 빈 상태 + [기간 초기화]) · 리포트 결제 내역 · 활동 로그(기본 '이번 달') · 거래처 화환 발송 완료(기본 '최근 3개월'). 층의 [초기화] = 그 화면 기본 기간. 활동 로그 필터 = 구분(전체 · 발송 · 승인 · 설정 변경) + 본부(전체 · 본부 6개).

- v1.0.15g (2026-12-01) 개선(P03c): Select 펼침 목록 줄 = v3.9 시각 목록 — 빈 값 안내 줄 뺌 · 값 없으면 고른 줄 없음 · 고른 줄 회색 .08 + 500 + 체크 24 · 줄 48 · 안쪽 12 · r10 · 목록 안쪽 8.

- v1.0.15f (2026-12-01) 개선(P03b): Select 펼침 목록을 브라우저 기본 목록 → 직접 그린 목록(떠 있는 층 공통)으로. 부품 하나만 고쳐 쓰는 곳 21곳이 같이 바뀜. 칸 48 · r12 · 꺾쇠 20 · 고른 값 · onChange 동작은 그대로.

- v1.0.15e (2026-12-01) 개선(사용자 지적 12/1 10:50): 상주는 경조사 등록 2단계 '상주 · 안내'에서만(1단계 '더 입력하기' 상주 칸 뺌, 향년만 반 칸) · 2단계 '상주 정보' 겹친 제목 뺌 · [상주 이름] · [관계] 반반 + [상주 연락처] 반 칸, 사이 12 · 상주 칸 40/r10 덮어쓰기(.iris-chief__grid) 지움 → 48/r12 · 부고 문자 상주 = '대상자가 상주' 끄고 넣은 이름만 · 2칸 사이 8 → 12(향년 줄).

- v1.0.15d (2026-12-01) 개선(P02b): 부고장 보내기 — 단계마다 카드 밖 제목 + 설명 줄(.iris-doc__head) 5개 · 카드 아래 [다음](.iris-doc__next) 4개 뺌(넘어가기는 아래 띠 하나) · 첫 칸 위 여백 16 → 0이라 1단계 첫 카드 위 끝 = 주문 요약 위 끝(176).

- v1.0.15c (2026-12-01) 개선(사용자 지적 12/1 10:40): 입력 폼 2단 배치 위 끝 맞춤 — 요약을 32 끌어올리던 규칙 2개 지움 · 경조사 등록 2단계 왼쪽 위 '… n건을 한 번에 보내요' 줄 뺌(주문 요약 부제와 중복, 모바일은 그대로).

- v1.0.15b (2026-12-01) 개선(사용자 결정 12/1 10:35): 4-5a [검색] 켜짐 = Button primary 채움(파랑 바탕 · 흰 글자, 11/30 '파랑 테두리 + 파랑 글자'를 바꿈) · 찾는 중 = primary 채움 + 흰 도는 표시 · 꺼짐은 그대로.

- v1.0.15a (2026-12-01) 개선(사용자 결정 12/1 10:15): 4-5a 장례식장 고른 뒤 칸 아래 주소 줄 뺌 — 흰 칸(이름 + ✕) 바로 아래 '호실 (선택)'. 주소는 aria-label에만, 검색 목록에는 그대로.

- v1.0.15 (2026-12-01): 4-5a 장례식장 칸 = v3.9 그대로 + [검색]만 — '장례식장 검색' 창 없앰, 결과는 칸 아래 펼침 목록, 돋보기 · ⊗, 고른 뒤 흰 칸 + ✕ · 주소 한 줄 · '호실 (선택)'. 경조사 등록 '더 입력하기'의 호실은 고른 장례식장 아래로 옮김(v3.9 자리).

- v1.0.14c (2026-12-01): 모바일 줄 앞 아이콘 색 = text-secondary(.74) · 일반 모바일 홈 본문 위 28(.iris-m-main--top).

- v1.0.14b (2026-12-01): 모바일 홈(v3.9 390 화면) — 폰 틀 세로 가운데 · r12 · 바깥 선, 종 숫자(TopBar.Bell, 모바일 44 · 위 4), 관리 안내 = Notice --rule(상자 없이 위 선 · 아래 24 · 16/600), 요약 = StatTile --plain(칸 상자 없음 · 28/700 · 0이면 회색) · 묶음 '요약' · 칸 '승인 대기 1건', 카드 사이 24, Button --touch(44), 줄 앞 아이콘 상자 .iris-ltile(40 · r10 · 결혼 · 회갑 heart · 상 ribbon) · D-day 14/500, 아래 탭 글 홈 · 경조사 신청 · 거래처 발송 · 설정(켜짐 600 검정 · 나머지 500 회색). 아이콘 i-heart · i-ribbon(v3.9 원본) 추가.

- v1.0.14 (2026-12-01): 모바일(390) 틀 · 홈 = v3.9 — 모바일은 모든 역할이 임직원 화면(v3.9 isViewer = 일반 || 모바일). 아래 탭 홈 · 경조사 · 화환 · 설정, 위 줄 제목 홈 · 경조사 신청 · 거래처 발송 · 설정. 홈 = 요약 3칸(88 · 사이 8 · 그림 없음 · 숫자 24/700) · 서류 띠 · 내 신청. 대표 · 관리자만 '관리 화면은 PC에서 써 주세요 · …' 한 줄. 본문 16 20 · 카드 사이 12 · 카드 안 20(iris-m-main · iris-home--m).

- v1.0.13f (2026-12-01): 거래처 발송 전체 화면 상세 — 값 16/400(결제 금액만 16/600) · 안내 글 카드 바로 밑(사이 0) · 사진 카드 위 40 · 배지 앞 8 · 처리 기록 줄 78(제목 → 설명 6).

- v1.0.13e (2026-12-01): 거래처 발송 전체 화면 상세 자리 — 흰 바탕은 :has 대신 본문 선택지 iris-main--plain(템플릿 조건). 본문 여백 24 그대로 · 카드 264~1492 · 배지 · 버튼 줄과 바깥 안내 글만 안쪽 24 더(288~1468) · 위 24 더(y 112) · 배지 위 맞춤 · 주문 정보 카드 아래 12 · 사진 카드 위 32 · 기록 카드 위 16.

- v1.0.13d (2026-12-01): Timeline 맨 위 점 검정 선택자를 직계(.iris-timeline >)로. 거래처 발송 전체 화면 상세: 흰 바탕 하나 · 여백 48 · 제목 18/700 · 값 · 기록 제목 16/600 · 줄 56 · [같은 상품 다시 보내기] · [취소] Solid Assistive · [문의하기] 뺌 · 받는 분 · 작성 줄에 경조사 종류 · 리본 문구 + 보내는 사람 · 일반 '결제' 줄 없음.

- v1.0.13c (2026-12-01): Timeline 점 = 맨 위만 검정 · 나머지 line-default(.16)(iris-timeline--strong 지움). 거래처 발송 [크게 보기] = 전체 화면 상세(iris-fd: 배지 · 버튼 줄 · 주문 정보 · 배송 사진 · 처리 기록, 고른 건 값). 일반 [승인 요청 취소] 위 16.

- v1.0.13b (2026-12-01): 일반 [승인 요청 취소] 왼쪽(iris-fl-ask--start) · 화환 넓은 표 받는 분 '회사 이름 직급' 한 줄 + '승인해 주세요' · 칸 폭 112/194/113/145/159 · 목록 카드 화면 아래까지(iris-card--fill) · 화환 기록 점 검정(iris-timeline--strong) · 본부 상세 패널 위 4 · 화면 안 스크롤.

- v1.0.13a (2026-12-01): 일반 화환 목록 = 본인 요청 건만 · 처음 열 때 자동 상세 없음 · [승인 요청 취소] 작은 테두리 버튼 · 주문 요약 결제 수단 없음 · '요청 금액' + '승인되면 회사가 결제해요'. 화환 상세(공통) 승인 대기도 '접수' 파랑 · 사진 안내 v3.9 조건 · '기록' Timeline. 일반 본부 상세 연필 · 해제 · 담당자 추가 · 팀 머리 줄 숨김. 읽기 전용은 DOM 잠금 · iris-set--ro 대신 템플릿 조건 · disabled(회사 정보 버튼 3개).

- v1.0.13 (2026-12-01): 일반 계정 설정 = 조직 · 복지 정책 · 회사 정보 탭만 · 읽기 전용(iris-set--ro, v3.9 data-readonly) · [+ 본부 추가] · 정책 [수정] · 기본 화환 [변경] · 검토 중 배지 숨김. 일반 화환 상세 승인 대기 = [승인 요청 취소], 접수 건 취소 없음, 완료 [내 신청 보기].

- v1.0.12a (2026-12-01): 부고장 편집 발인 일시(nt-date)도 iris-dt 반반 · '5월 21일 (수)' + 오른쪽 달력 · 시각 오른쪽 시계 · 칩 날짜 칸 폭 안(v3.9 data-dtpair).

- v1.0.12 (2026-12-01): 날짜 · 시각 칸 반반 · 사이 12(iris-dt) · 빠른 날짜 칩 날짜 칸 폭 안 — 경조사 신청 · 등록(부고 · 경사) · 거래처 화환 보내기. 화환 보내기 날짜도 '5월 20일 (화)' + 오른쪽 달력. 읽기 전용 값 칸 16/600, 예식장 ✕ 안쪽 16 · 아이콘 16(iris-icon-btn--icon-m).

- v1.0.11z (2026-12-01): 경조사 신청 · 등록 칸(v3.9) — 발인 · 예식 일시 날짜 '5월 24일 (토)' + 달력 아이콘 오른쪽, 시각 시계 아이콘 오른쪽 · 꺾쇠 없음(Q15d 모양), '등록하는 사람' · 고른 예식장 칸 흰 바탕 + 테두리(iris-input--static), 예식장 ✕ 작은 회색 아이콘.

- v1.0.11y (2026-12-01): [크게 보기] 문서 카드 v3.9 값 — 본문 위 8 · 아래 36 · 카드 320 가운데 · 모서리 6 · 안쪽 24/24/32, 서류 이름 14/400 회색 → 16 → 제목 18/700(title-3) → 구분선 40×1 .28(line-control) 위아래 16 → 회색 줄 14 · 간격 4 → 자리 줄 88/72/56% · 6 · 사이 8 · .12(fill-assistive).

- v1.0.11x (2026-12-01): 일반 상세 [크게 보기] 보기 모드 = v3.9 흰 문서 카드(서류 이름 · 굵은 제목 · 짧은 구분선 · 회색 줄 · 자리 줄 3개, 가운데 정렬) · 아래 [닫기] 띠 없음(✕), 상세 서류 띠 글 16/600(홈과 같은 iris-notice__desc--l), 승인 칸 배지 + 글 한 줄 wrap · 간격 8.

- v1.0.11w (2026-12-01): 일반 내 신청 상세(v3.9) — 반려 사유 띠 회색 #F4F4F5 · r10 · 12/16 · 16/500 · 48, 승인 칸 배지 위 · 글 아래, 미제출 서류 doc-text · 제출 폴더, 제출 줄 [크게 보기] → 기존 '서류 확인' 창을 보기 모드(480 · 제목 = 서류 이름 · 글 미리보기 · [닫기])로 같이 씀.

- v1.0.11u (2026-12-01): 예식장 '주소로 찾기'(v3.9 ikVenueAddrGo) — 결과 0건이면 [주소로 찾기] → 회사 정보의 '주소 검색' 창 같이 씀 → [이 주소로 선택] = 이름(넣은 글) + '주소 (우편번호)' 카드 · ✕. 고른 뒤 칸 돋보기 뺌.

- v1.0.11t (2026-12-01): 경사 신청 · 등록(v3.9 flAuto · flDue · VEN 그대로) — 주문 마감 경사 갈래(예식 1시간 전 도착 · 전날 17:00 마감 · 지났으면 '지금 주문하면 … 09:00에 도착해요'), 부고 · 경사 일시 따로 보관, 예식장 칸 돋보기 + '"q" 검색 결과 n건' 후보 6곳 → 고르면 이름 + 주소 · [✕ 예식장 지우고 다시 고르기], 경사 '더 입력하기(선택)' ↔ '접기' + 홀 칸('예: 2층 그랜드홀').

- v1.0.11s (2026-12-01): 일반 신청 글(v3.9) — '등록하는 사람' '(본인)' · 아래 안내 뺌, 요약 제목 1 · 2단계 '신청 요약', 요약 아래 주문 마감 줄(시계), 서류 안내 '…홈 › 내 신청에서 추가 제출…', 메모 안내 '조문 안내에 함께 적을 내용이 있으면 입력합니다'. 경사 예식 일시 빠른 칩(이번 주 토 · 이번 주 일 · 다음 주 토) · 예식장 자리 글 '예식장 이름 · 지역'(관리자 등록 같이).

- v1.0.11r (2026-12-01): 일반 계정 경조사 신청(v3.9 ikVw 그대로, 돈 줄 뺌) — 단계 '경조사 정보 › 받을 것 · 서류 › 완료', 1단계 '등록하는 사람' = 본인 읽기 전용 + 관계 칩(부고: 배우자 · 부모 · 배우자 부모 · 자녀 · 형제자매 · 조부모 / 경사: 본인 + 같음), 2단계 '복지 정책으로 받는 것'(화환 · 부고장 · 경조 휴가) + 장례케어(부고) + 서류, 오른쪽 '받게 될 지원' → '신청 요약' + '결제 없음 · 관리자 승인 후 진행돼요', 버튼 '신청하기', 완료 '신청했어요' · 신청 접수 · 관리자 승인 · [내 신청 보기]. 관리자 쪽 기록은 승인 대기.

- v1.0.11q (2026-12-01): 일반 홈 · 내 신청 상세 — Notice 글 큰 크기 .iris-notice__desc--l(16/600 검정), ListRow 안쪽 16 .iris-row--inset, 반려 배지 회색, [신청 취소] 검정 글, '기록 · 메모', 완료 승인 글 '승인 · 한서연 팀장 · …'(v3.9).

- v1.0.11p (2026-12-01): 일반 계정 내 신청 상세(v3.9 _vwCase · CaseDetail big 그대로, 돈 줄 뺌) — 홈 '내 신청' 줄(버튼 · Enter/Space) → 상세(머리 배지 · 제목 · 메타 · 신청 › 승인 › 진행 › 완료, 반려 사유 상자, 서류 띠, 받게 될 지원 · 보낼 것 · 서류[추가 제출] · 기록 | 승인 · 경조 정보, 승인 대기면 [신청 취소] → '신청을 취소할까요?' 창). 뒤로 = 홈 + 누른 줄로 포커스. 서류 띠 [서류 올리기] = 본인 결혼 상세. 새로 신청한 건 = 내 신청 맨 위.

- v1.0.11o (2026-12-01): 일반 홈 모양(v3.9) — 본문 가운데 740 · 위 +20(.iris-home--narrow), 서류 띠 = Notice 작은 크기 .iris-notice--compact(안쪽 12/16 · 높이 56) + 채운 동그라미 느낌표(v3.9 circle-exclamation-fill, #i-excl-fill 추가), 내 신청 배지 = 이름 뒤(반려 빨강), 캘린더 = 내 일정만(5/21 부친상 발인 · 6/14 자녀 결혼).

- v1.0.11n (2026-12-01): 일반 계정 메뉴 · 홈(v3.9 그대로) — 메뉴 홈 · 거래처 화환 발송 + 아래 설정(위 목록의 설정 중복 뺌), 제목 '정재훈님, 안녕하세요', 요약 승인 대기 · 진행 중 · 서류 대기(누르면 걸러 보기 · 다시 누르면 풀림 · 0이면 흐림), 서류 안내 띠(주황 · [서류 올리기]), 내 신청 3건(본인 결혼 · 조모상 · 배우자 부모 회갑) + 걸러 보기 '○○ · n건 [전체 보기]', 빈 상태 [경조사 신청].

- v1.0.11m (2026-12-01): 튜토리얼 · 시연 설정(v3.9 대조) — 첫 로그인 상태에서는 튜토리얼 자동으로 안 뜸(v3.9 tutAutoShow), 닫을 때 본 기록 저장, 시연 설정 '첫 로그인'을 고르면 처음 설정 단계 초기화(v3.9 setDemo).

- v1.0.11l (2026-12-01): 오류 화면 — 회색 원 바탕 gray-150 · 아이콘 secondary(.74), 맨 아래 글 14 · secondary, 제목 18/600. Button 크기 선택지 fit(최소 폭 없음, .iris-btn--fit)을 오류 화면 버튼에만.

- v1.0.11k (2026-12-01): 오류 화면(v3.9 errOn 그대로) — Tweaks errorScreen에 네트워크 끊김 · 로그인 만료 · 점검 중 추가, 404 · 권한 없음 · 500도 v3.9 글 · 버튼 · 아이콘으로. 전체 화면(위 60 '고운마음' · 가운데 440 · 아이콘 원 64(회색 · 주황 · 빨강) · 제목 20/600 · 설명 14 · 버튼 L · 코드 12). 버튼을 누르면 그 값에서는 닫힘, '다시 로그인' = 로그인 화면.

- v1.0.11j (2026-12-01): '여러 회사에 등록된 번호입니다' 고객센터 줄 = 회색 상자(r10 · 안 4/24 · 줄 16 · 이름표 16, .iris-pm__kvbox--l) · 앱 바탕 word-break: keep-all(v3.9) · 임직원 · 거래처 · 모바일 탭의 '다음 묶음에서 채워요' 자리 표시 지움.

- v1.0.11i (2026-12-01): Tweaks multiCompany(v3.9 그대로) — 켜면 임직원 상세 [번호 변경]이 '여러 회사에 등록된 번호입니다' 창(고객센터 안내)을 엶. 회사 이름 ∨ · 회사 선택 창 · 로그인 회사 고르기(010-1234-5678)는 v3.9처럼 이 값과 상관없이 동작.

- v1.0.11h (2026-12-01): '처음 설정하기' 패널 완료 줄 접근성 이름 '임직원 불러오기 · 완료'(체크 aria-hidden + 안 보이는 글 .iris-sr-only).

- v1.0.11g (2026-12-01): Tweaks setupDone(0 · 1 · 2 · 3, v3.9 get SD 그대로) — 그 단계까지 완료로 보고 홈 '시작하기' 3칸(완료 · 지금 단계) · 진행 n/3 · 오른쪽 [처음 설정](3/3이면 숨김) · '처음 설정하기' 패널이 함께 바뀜. 시연 설정 '첫 로그인' + 3/3 = '빈 화면'(v3.9 homeSt).

- v1.0.11f (2026-12-01): 프로필 메뉴(v3.9 ProfileLayer) — 왼쪽 아래 내 계정 → 떠 있는 층 280(SNB 오른쪽 8 · 아래 맞춤): 아바타 40 · 이름 · 역할, 휴대폰 · 로그인 방식, [내 계정 설정] [로그아웃](44 · 14/500). Esc · 바깥 · Tab 닫힘 → 계정 버튼으로, ↑↓ Home End. '로그아웃할까요?' 창(480 · 취소 / 로그아웃) → 로그인 화면. 아이콘 logout(v3.9 원본) 추가.

- v1.0.11e (2026-12-01): 전체 찾기 — 결과 층 칸 오른쪽 끝 맞춤 · 경조사 = 목록 전체(진행 + 끝난 것, 목록 순서) · 설명 '본부 · 팀 · 일정' · 칸 안 ⊗ 지우기(v3.9 circle-close-fill) · 한글 아닌 글 '과(와)'.

- v1.0.11d (2026-12-01): 전체 찾기 결과(v3.9 gq · data-gqpop 그대로) — 위 줄 찾기 칸에 글을 넣으면 칸 아래 층(폭 max(칸, 480) · 줄 64 · 8건까지): 임직원 · 경조사 · 거래처 + 회색 배지, 전화번호 3자리 이상, 결과 없음 "'○○'과/와 맞는 결과가 없습니다". 누르면 그 화면 + 상세(경조사 · 임직원 · 거래처). Enter = 첫 결과 · Esc = 지우기.

- v1.0.11c (2026-12-01): 알림 층 — 탭 높이 48(v3.9) · '지난 기록은 활동 로그' 버튼 = 앞 글 바로 뒤 · 안쪽 왼쪽 8.

- v1.0.11b (2026-12-01): 알림 층 v3.9 맞춤 — 경조사 줄 = 임직원 경조사 + 그 경조사 상세(목록에 없으면 첫 줄) · [모두 읽음 ›] · 탭 고름 16/700 · 안 고름 16/500 · 탭 줄 위로 6 · 활동 로그 › 14 · 닫으면(Esc · 바깥) 종 버튼으로 포커스.

- v1.0.11a (2026-12-01): 알림 층(v3.9 data-ntfpanel 그대로) — 위 줄 종 · 모바일 [알림]으로 열림 · 폭 400 · 전체/안 읽음 탭 · 오늘/어제/이번 주 묶음 · 줄 누르면 해당 화면 + 읽음 · 모두 읽음 · '지난 기록은 활동 로그' · Esc · 바깥 누르면 닫힘. 돈 · 배송 문제 줄 뺌(관리자 6줄 · 임직원 2줄). 종 숫자 = 안 읽은 줄 수. 아이콘 v3.9 원본(mail · line-lock · line-document-text 묶음에 더함).

- v1.0.10z (2026-12-01): 회사 정보 반려 띠 뺌(v3.9 화면에서 숨겨짐) · 주소 · 연락처 수정 = 회색 읽기 전용 칸 + [주소 찾기] → '주소 검색' 창(라디오 3줄 · [이 주소로 선택], 고르면 수정 창으로 돌아옴) · 수정 요청 '선택' 글 뺌 · 사업자등록증 위 +8. Notice info 아이콘 = 채운 원(#i-info-fill, 부품에서). 리포트 표 가운데 칸 좌우 20 · 진척 묶음 내용 폭(inline-flex). 설정 탭 사이 24 · '설정 필요' 점 = 주황 글자색.

- v1.0.10y (2026-12-01): 리포트 표(임직원 복지 비용 · 거래처 관리 비용) v3.9대로 — 칸 좌우 16 · 진척 막대 68 × 6 · 바탕 .16 · % 칸 44 오른쪽. 설정 탭 줄 = SubBar(흰 띠 48 · 아래 선, 6개 탭 모두).

- v1.0.10x (2026-12-01): 회사 정보 v3.9 맞춤 — 값 16/400 · 주소 · 연락처 [수정] 테두리 버튼 · 사업자 정보 설명 줄 뺌 · 요청 이력 창 480 · 테두리 상자 목록 · 제목 16/500 · 배지 위쪽 · 반려 회색 · 수정 요청 창 480 · 칸 사이 104 · 사업자등록증 점선 상자 안([파일 선택] · 안내) · 주소 · 연락처 수정 필수 점 3 · 돋보기 검색 칸 · 칸 사이 104. 창 최대 높이 760(v3.9 Modal) · 넘치면 본문 스크롤.

- v1.0.10w (2026-11-30): 설정 › 회사 정보 탭(v3.9 isCompany 그대로): 반려 안내(다시 요청 · 닫기) · '사업자 정보'(회사명 · 사업자등록번호 · 대표자명 + 검토 중 배지 · [요청 이력] [수정 요청]) · '주소 · 연락처'(입력 전 + [입력] · [수정]) · 창 3개(회사 정보 수정 요청 · 주소 · 연락처 수정(주소 찾기) · 회사 정보 수정 요청 이력). 권한 0줄 빈 상태. 리포트 진척 칸 막대 보이게(감싸개 안 폭) · [올해] 앞 달력 아이콘.

- v1.0.10v (2026-11-30): 개선 — Tooltip.Host truncated 속성: 대상 글이 실제로 잘렸을 때만 보임(올릴 때 scrollWidth > clientWidth로 잼, 글자 수 어림 뺌). 설정 › 조직 표 팀 · 담당 칸에 씀.

- v1.0.10u (2026-11-30): 개선 — 브라우저 기본 말풍선(title) 0개. 설정 › 조직 표의 팀 · 담당 칸(잘린 글) = Tooltip 부품(긴 글일 때만) · 오른쪽 줄 '처음 설정' title 뺌(글자 · aria-label로 충분). 부품 속성 title(TodoBox · SummaryPanel · 카드 제목)은 화면 글자라 그대로.

- v1.0.10t (2026-11-30): 개선 — 키보드 점검: 창 39개 모두 Modal 부품(Esc · Tab 가둠 · 닫으면 연 버튼으로) 확인. 빠진 곳 채움 — 떠 있는 층(메뉴 · 필터 · 기간 · 날짜 · 후보 목록)을 닫으면 연 버튼으로 포커스 되돌림 · 메뉴를 열면 첫 항목으로 포커스(↑↓ · Home · End) · role="button" 줄(발송 설정 목록 등) Enter · Space로 누름. 탭(Tabs) · 고르기(SegmentedControl · RadioRow) 방향키는 부품에 이미 있음.

- v1.0.10s (2026-11-30): 개선 — 진행 표시(Stepper) 끝난 단계 체크가 파랑 위 검정으로 그려져 안 보이던 것 고침: 체크 그림(v3.9 채운 path)이 글자색(흰)을 따르게 .iris-step__no svg { fill: currentColor }. 경조사 등록 · 거래처 화환 보내기 · 부고장 · 로그인(좁은 진행 표시) 모두.

- v1.0.10r (2026-11-30): 개선 — 입력칸 점검: 임직원 등록 · 거래처 추가(입사일 등 날짜) · 화환 보내기(도착 날짜 · 시각) 칸 모두 TextField/Select 부품 그대로(높이 48 · 모서리 12) 확인, 코드 변경 없음. 덧붙여 모서리 토큰 --radius-badge-s 4 새로 둠(Badge small) · 월 한도 변경 창 줄 사이 = 본문 묶음 간격 24(iris-pm__body--24, 상자 margin 뺌).

- v1.0.10q (2026-11-30): 개선 — 창 점검 끝맺기: 화환 바꾸기 리본 고르기 위아래 1칸 · 창 l(640) 버튼 줄 위아래 24 · 월 한도 안내 → 정보 상자 24 · Badge size="small"(20 · 안쪽 0 6 · r4, 문구 관리 '기본') · 문구 관리 제목 14·600 · 정보 줄 48(위 선) · 튜토리얼 쪽 번호 14·600.

- v1.0.10p (2026-11-30): 개선 — 창 점검 마무리: 결제 수단 바꾸기 · 화환 바꾸기 창 480(small) · 튜토리얼 그림 카드 제목 14·600 · 값 14·500 · 월 한도 정보 상자 → 새 한도 36 · 문자 문구 관리 보기 세로 간격(설명 → 탭 24 · 탭 → 보낼 문자 20 · 미리보기 상자 안쪽 20 · 선 → 이 문구 정보 16).

- v1.0.10o (2026-11-30): 개선 — 창 안쪽 배치 v3.9대로: 튜토리얼 버튼 오른쪽 끝 · 월 한도 변경(정보 회색 상자 + 줄 56 · 선 / 새 한도 필수 점 · 첫 커서) · 문자 문구 관리 보기(보낼 문자 → 미리보기 상자 → 선 → 이 문구 정보 한 줄씩 · [문구 추가] 테두리 버튼 + 아이콘 · 지우기 ›) · 나가기 확인 버튼 오른쪽 정렬.
- v1.0.10n (2026-11-30): 개선 — 창 점검(부품 규칙 480 · 560 · 640 · 버튼 오른쪽). 문구 관리 창의 화면별 폭 덧씌우기(.iris-smsm 640) 지움 → size="large" 하나 · 560 창 폭 식을 480 · 640과 같은 식으로 · 반려 창 본문 인라인 배치 → 부품 클래스(iris-pm__body) · 지우기 확인 2종(카드 · 부서 삭제 pcf, 문구 지우기 smsCf) 버튼 반반 → 오른쪽 정렬.
- v1.0.10m (2026-11-30): 개선 — 아래 고정 띠 = BottomBar 부품 하나 확인. 쓰는 곳 4곳(경조사 등록 · 거래처 화환 보내기 · 부고장 보내기/편집 = variant pay, 복지 정책 수정 = 저장형) 모두 IRIS.BottomBar. 발송 설정 · 조직은 창에서 바로 저장하는 흐름이라 아래 띠 없음(코드 변경 없음).
- v1.0.10l (2026-11-30): 개선 — 캘린더 접기 · 펴기 0.3초 안(v3.9 0.7~1.2초). v4.0은 패널을 바로 넣고 빼는 방식(움직임 없음)이라 코드 변경 없이 충족 · 잰 값 홈 · 임직원 경조사 · 거래처 화환 · 리포트 12~65ms.
- v1.0.10k (2026-11-30): 개선 — 경조사 등록 2단계 '고운마음 장례케어' 카드에 체크(화환 · 부고장 카드와 같은 모양) · 오른쪽 주문 요약 체크와 양쪽으로 같이 바뀜.
- v1.0.10j (2026-11-30): 개선 — 상세(임직원 경조사 · 거래처 화환)에서 연 '화환 바꾸기' 창도 리본 문구 · 보내는 사람을 주문에 저장 · 다시 열면 저장값 골라짐 · 바뀌면 기록 한 줄.
- v1.0.10i (2026-11-30): 개선 — '화환 바꾸기' 창 리본 = 고르기 2칸(오른쪽 리본 · 문구 / 왼쪽 리본 · 보내는 사람, 목록은 설정 › 발송 설정 + 대상자 본부 일동 + '직접 입력' 20자). 상품 목록은 그대로.
- v1.0.10h (2026-11-30): 개선 — 경조사 등록 2단계 정돈(사용자 결정 11/30 16:50). '서류 · 메모' 한 카드(제목 옆 회색 '선택', 겹친 이름표 뺌) · 본문 '결제 수단' 카드 뺌(주문 요약 [변경] 한 곳) · 고인 칸 '故/님' 겹침 고침.
- v1.0.10g (2026-11-30): 개선 — 경조사 등록 주문 요약에서 화환 줄 썸네일을 뺌(사용자 결정 11/30 16:50). 모든 보낼 것 줄 = 체크 · 이름(+ 설명) · 금액/무료 한 모양. 거래처 화환 보내기 · 화환 상세 썸네일은 그대로.
- v1.0.10f (2026-11-30): 스위치 줄 display:flex 빠짐 고침 · TextButton에 color="primary"(파랑 글자) 선택지 추가 → 답 끝 링크에 사용.

- v1.0.10e (2026-11-30) · 개선: 사용 가이드 '들어올 때마다 보기' 줄 = 양끝 정렬 · 높이 44(스위치 오른쪽 끝) · 답 끝 링크 = 파랑 글자(TextButton + iris-c-primary).

- v1.0.10d (2026-11-30) · 개선: 사용 가이드 패널 = 제목 · [자주 묻는 질문 | 바로가기](SegmentedControl · 마지막 탭 sessionStorage) · 질문 = 새 부품 FaqItem(4-31 펼침 줄 · 줄 44 · 아래 1px · 꺾쇠 아래/위 · 답 14 회색 · 0.2초 · 하나만 펼침 · 처음 첫 질문) — 대표 · 관리자 4개 / 일반 3개, 답 끝 TextButton '○○ ›'(패널 그대로) · 바로가기 = 2칸 타일(테두리 1px · r10 · 아이콘 18 · 이름 14/600 · 높이 68 · 올림 회색) 대표 · 관리자 8개(승인 대기 · 서류 대기 CountBadge = 메뉴 숫자와 같은 데이터) / 일반 3개 · 아래 묶음(위 1px): '튜토리얼 다시 보기 · 4장 · 약 1분 ›' · '들어올 때마다 보기' 스위치 · '찾는 답이 없나요? 문의하기 ›'. 할 일별 안내 · 파랑 채움 [튜토리얼 보기] 지움, 글 잘림 없음. 모바일(390) 메모: 같은 두 탭 + 아래 묶음을 내 정보 › 사용 가이드 시트에 넣을 자리(Q41~Q44).

- v1.0.10c (2026-11-30): 완료 상세 세로 간격 = v3.9 잰 값 — 단계 ↔ 안내 14 · 안내 아래 2 · '보낼 것' ↔ 첫 줄 +4(첫 줄 위 20) · 빈 설명 줄 숨김(줄 높이 80) · 마지막 줄 아래 여백 0(다음 칸 제목까지 64) · '신청 정보' 등 칸 제목 ↔ 첫 줄 12(58) · 완료 탭 + 상세 표 위 16. 진행 건 상세도 같은 부품이라 함께.

- v1.0.10b (2026-11-30): Q20f 뒤 어긋난 곳 — 상세 머리 위 여백 24 되돌림 · [↗][✕]만 제목 줄 가운데(위 22) · 보낼 것 마지막 줄 구분선 없음(칸 구분선 하나) · 완료 탭 + 상세 열림 표 위 12(진행 중 탭은 그대로).

- v1.0.10a (2026-11-30): 완료 탭 보이는 차이 — 완료 · 취소 · 반려 건 단계 네 칸 다 켜짐 + '완료' 굵게 · 취소 · 반려 안내 = 단계 아래 회색 한 줄 글(상자 없음) · 보낼 것 줄 = 위아래 16 + 줄마다 1px 구분선(진행 건도 같음) · 취소 · 반려된 부고 건 '장례케어' 줄 없음 · 상세 머리 [↗][✕] = 제목 줄 가운데 · 완료 목록 일정 칸 'M/D' 한 줄 · 기간 버튼 = 달력 아이콘만(정사각, 임직원 경조사 완료 탭).

- v1.0.10 (2026-11-30): 완료 건 상세 남은 글 = v3.9 규칙 — 부고장 줄 = noticeTo(관계가 부친 · 모친 · 배우자면 '사내 공지 · 거래처', 아니면 '사내 공지') · 부고 건 '장례케어' 줄(상담 안내 · 무료 / '상주 ○○에게 고운마음 장례케어 상담 안내를 보냈습니다' / 발송 완료) · 기록 '○○님이 승인했어요' · 반려 · 취소 안내 = 단계 줄 아래 stopNote('반려 사유 · …' / '신청이 취소되었습니다') · 취소 · 반려 건 보낼 것도 상품 이름 줄 유지 + 배지 '해당 없음'(해당 경조사에 없는 항목만 '보내지 않음').

- v1.0.9z (2026-11-30): 완료 건 상세 글 = v3.9 화면 — 머리 부제 'M/D 예식(발인) · M/D 등록 · 담당 한서연' · [크게 보기] + [✕](완료 건도 크게 보기 열림) · 단계 '승인 대기 · 진행 중 · 서류 대기 · 완료' · 보낼 것 화환 = 상품 이름 + 배지(배송 완료), 해당 없음 = '보내지 않음' + 배지 '해당 없음' · 신청 정보 = 대상 임직원 · 본부 · 팀(가운데 점) · 연락처 · 일정 · 장소 · 경조 휴가 · 화환 기본 상품(정책 금액 뺌) · 서류 아래 'M/D 제출' · 기록 '○○님이 신청했어요'.

- v1.0.9y (2026-11-30): 완료 건 상세 데이터 = v3.9 규칙 — c5 = v3.9 본문 견본 그대로, 이름이 맞는 건 = IRIS_S39.cases(), 그 밖(d1~d32) = v3.9 cases() 생성 규칙: 관계 · 경조 휴가 = KD 표(경조사별), 장소 = 부고 → 장례식장 표 + n호실 · 결혼 → 예식장 표 · 그 밖 없음, 서류 = 부고장 / 출생증명서 / 청첩장(제출), 보낸 것 = 화환(배송 완료 · 해당 없음) · 부고장(부고 완료 = 발송 완료), 단계 = 등록 09:10 · 승인 09:40 · 발송 10:20 · 완료(반려 · 취소는 등록만), 기록 = '○○ 신청'. 경조금 줄은 v3.9에서도 숨김. 서류 [크게 보기] → '서류 확인' 창.

- v1.0.9x (2026-11-30): 완료 건 상세 — 임직원 경조사 '완료' 탭 줄 · 임직원 상세 '최근 경조사' 완료 줄을 누르면 같은 상세 칸이 열림(v3.9처럼 완료 · 반려 · 취소 모두): 제목 · 상태 배지(회색) · 본부 · 팀 · 일정, 반려 = 주황 안내 '반려했어요' + 사유 · 취소 = '신청자가 취소했습니다', 진행 '등록 → 승인 → 발송 → 완료'(v3.9 steps), 보낸 것(화환 · 부고장 상태), 신청 정보(대상자 · 본부 · 팀 · 관계 · 일정 · 장소 · 경조 휴가), 서류, 기록. [크게 보기]는 진행 건만. 금액(amt · req) 줄 없음.

- v1.0.9w (2026-11-30) · 개선: 리포트 기간 메뉴(올해 · 이번 달 · 지난 달)를 고르면 숫자가 바뀜 — 올해 = v3.9 누계 그대로, 이번 달(2025-05) · 지난 달(2025-04) = 결제 내역(결제 완료)에서 임직원 복지 · 거래처 관리 건수 · 금액을 셈. 제목 '올해 누계' → '이번 달 누계' · '지난 달 누계', 기간 줄 · 예산 줄 · 표(장례 케어 · 화환 줄)가 함께 바뀜, 작년 동기는 올해에서만. 누르면 '준비 중' 알림만 뜨는 버튼: 점검 결과 0개.

- v1.0.9v (2026-11-30): 복지 정책 [변경 이력] = v3.9 policyHistory — 안내 '접수된 경조사는 접수 당시 기준으로 처리됩니다' + 버전 목록 3줄(누르면 버전 창 · '현재' 배지) → '2025.04.02 변경 · 현재 기준' · '2023.03.01 변경' · '2021.01.01 최초 등록'(적용 기간 안내 · 바뀐 항목 · 경조 휴가 · 근조 화환 · [목록으로]). 부의금 · 축의금 줄 뺌 → 2023.03.01 버전의 바뀐 항목(출산 축의금 신설)은 돈이라 빠지고 목록 줄 이름 = '복지 정책 변경'. 예전 v4.0 '변경 이력'(2줄 표) 대신.

- v1.0.9u (2026-11-30): '일정 추가'(v3.9 calAdd · 제목 · 일시 · 일정 구분(거래처 · 결혼 · 사내 행사 · 메모) · 장소 · 상세 장소 · 전날 알림 · [등록]) — 창 정의만. v3.9에서 여는 버튼은 '캘린더' 화면 [일정 등록]과 경조사 캘린더 보기 [일정 추가]인데, 두 곳 모두 v3.9에서 들어갈 길이 없음(메뉴 · 링크 없음 · calMode = false) → v3.9에서 안 쓰던 창.

- v1.0.9t (2026-11-30): 임직원 창 2개(v3.9) — '임직원 엑셀로 등록'(csvUpload · M · 안내 · 먼저 할 일 · 오류 처리 · 파일 올리기 · 필요한 열 · 신입 안내 문자 스위치 · [취소] [다음] → '등록할 내용 확인'). 예전 v4.0 '엑셀로 등록'(L · 검사 표) 대신. '임직원을 삭제할까요?'(empDelete · 대상 · 삭제 사유(필수) · 자세한 사유 · [삭제] 빨강) — 더 보기 '임직원 삭제'에서 경조 이력이 없을 때만, 있으면 '삭제할 수 없는 임직원입니다'.

- v1.0.9s (2026-11-30): 리포트 · 내역 줄 창(v3.9 payDetail · logDetail) — 결제 내역 줄 → '결제 상세'(M · 일시 · 결제 항목 · 금액 · 결제 수단 · 상태 · 연결된 경조사 · [닫기] [영수증 보기]) · 활동 로그 줄 → '활동 상세'(S · 시각 · 사용자 · 활동 · 대상 · [닫기] [경조사 열기]). 값은 누른 줄로 채움(v3.9는 고정 견본). '합계 · 송금 수수료' 줄은 돈이라 뺌.

- v1.0.9r (2026-11-30): 화환 보내기 1단계 = v3.9 — 빠른 칩 날짜 붙임('오늘 5/19 · 내일 5/20 · 모레 5/21', 축하는 '이번 주 토 · 이번 주 일 · 다음 주 토') · 도착 시각 기본 11:00 · 10분 단위 · 오른쪽 시계(펼침 꺾쇠 대신). 필수 = 받는 사람 · 배송지 2개(v3.9 E 규칙: 받는 분 이름 · 도착 일시는 필수 아님). 주문 요약 = 제목 아래 '받는 곳 · 도착 …' 한 줄 → 상품 줄(이름 · '반입 가능 · 오늘 출발' · 가격) → 결제 수단(카드 · 화환) → 보낼 것 합계 → 결제 예정 금액. '받는 분 · 도착' 두 줄 · 리본 줄 뺌.

- v1.0.9q (2026-11-30): 화환 보내기 상품 = v3.9 상품 카드(3칸 · 그림 150 · 오른쪽 위 라디오 · 왼쪽 위 '반입 제한' 배지 · 오른쪽 아래 확대 · 이름 16/600 · 태그 14(제한이면 주황 '이 빈소 반입 제한') · 가격 16/600 · 6개 + 더 보기) · 종류 칩(전체 n · 3단 화환 · 바구니 · 쌀화환 · 오브제) · '반입 가능만' 스위치(제한 있는 빈소면 기본 켜짐). 장례식장을 고르면 막힌 상품 → 반입되는 첫 상품으로 자동 교체 + 주의 안내. '서류' 칸(v3.9 flProofNeeded = 화환 보내기에서 늘 보임 · 선택 · 부고장/청첩장). 목록 [취소 요청]은 v3.9 실제 목록에 칸이 없어 상세에만.

- v1.0.9p (2026-11-30): 화환 보내기 = v3.9 문서형 칸 — 1단계 '받는 사람'(화환 구분 · 받는 곳 찾기/직접 입력: '받는 곳 · 이름' + 연락처) · '배송지 · 도착'(장례식장 PlaceSearchField / 배송 주소 · 도착 일시) / 2단계 '받는 곳' 요약([변경] → 1단계) · '상품'(경조사 칩 + 상품) · '리본 · 요청'(리본 문구 요약 [변경] → 오른쪽 문구 · 왼쪽 보내는 사람 · 직접 입력 20자 · 요청 내용) · '결제 수단'([변경] → 법인카드 선택 창). 리본 미리보기 · 받는 분 이름/직함 칸 뺌(v3.9에 없음). 화환 목록 접수 줄 [취소 요청]. 처리 기록 = 시각 160 · 제목 14/600 · 설명 12. 배송 사진 빈 상태 = v3.9처럼 48 빈 자리(v3.9 'camera' 아이콘은 아이콘 묶음에 없어 그려지지 않음) + 16/600 + 14.

- v1.0.9o (2026-11-30): Q14 바로잡기 — 상세에 새로 둔 [경조사 취소] · [초안 수정] · [문자 수정] 뺌. 여는 곳 = v3.9 그대로: 추가 수신인 = 부고장 보내기 '받는 사람' [+ 직접 추가] · 장례케어 상담 안내 문자 = 경조사 등록 '보낼 문자 · 장례케어 상담 안내' [문구 관리 ›]. v3.9에서 여는 곳이 없던 창(정의만): 이 경조사를 취소할까요? · 부고장 초안 수정 · 법인카드 선택. Q15 — 화환 상세 '배송 사진'(접수 · 배송 중 · 완료: 없으면 '아직 배송 사진이 없습니다' + 안내, 있으면 '배송 완료 사진 · 탭하면 크게 봅니다') · '기록' → '처리 기록' · 접수 건 [취소 요청] → '이 화환을 취소할까요?'([닫기] [화환 취소]).

- v1.0.9n (2026-11-30): 경조사 상세 · 크게 보기 창 6개(v3.9 소스) — 서류 확인(제출 서류 [크게 보기] · 반려 사유 · [반려] [서류 승인] · 돈 줄 '부의금 ₩ · 지급' → 본부 · 일정) · 서류 제출을 요청합니다(서류 [서류 요청] · 처리할 일 서류 버튼 · 대상 · 요청 방법 · 제출 기한 · 덧붙일 말 · 안내 '지급은 이미 진행됐고…' 뺌) · 이 경조사를 취소할까요?(상세 · 크게 보기 맨 아래 [경조사 취소] · 설명에서 '· 경조금' 뺌) · 부고장 초안 수정(보낼 것 부고장 줄 [초안 수정]) → 추가 수신인(탭 임직원 · 외부 연락처 · 발송 대상 합계) · 장례케어 상담 안내 문자(보낼 것 장례케어 줄 [문자 수정]). '처리 기록'은 v3.9에서 거래처 발송 상세 칸, '문자 안내' · '받는 사람 · 관계'는 경조금 보내기 칸이라 이번에 옮기지 않음.

- v1.0.9m (2026-11-30): 빠진 창 2개(v3.9 소스) — '등록할 내용 확인'(csvConfirm · 임직원 엑셀 등록 [n명 등록] 다음: 요약 상자(n명이 새로 등록됩니다 · 파일 · 행 · 오류) + 신규 · 정보 갱신 · 오류 3칸 · 새로 등록되는 임직원 목록 · 첫 로그인 안내 문자 스위치 · [다시 올리기] [취소] [등록하기]) · '등록된 거래처가 없습니다'(noPartner · 거래처가 0곳일 때 화환 발송 받는 곳 '거래처에서 찾기'를 누르면 · [취소] [거래처 등록하기] → 거래처 추가 창).

- v1.0.9l (2026-11-30): 로그인 나머지 흐름 = v3.9 authVals 그대로 — 체험용 계정 상자(5줄 · [채우기] · 접기/펼치기) · 처음 로그인 3단계(본인 확인 → 약관 동의 → 비밀번호, Stepper 번호 원 + ›) · 비밀번호 재설정 2단계 · 새 기기 확인(인증번호 · 2:59 · 이 기기 기억하기 · 30일 · 재전송) · 회사 고르기(RadioCard --ink: 고름 = 흰 바탕 + 검정 1.5) · 임직원 안내(아이디 · 이름 · 계정 줄). 창: 서비스 이용약관 · 개인정보 처리방침(L · 돈 말 '경조금' · '계좌 정보' 뺌) · 회사를 선택하세요(왼쪽 위 회사 이름 → 회사 2곳 계정일 때) · 여러 회사에 등록된 번호입니다(회사 2곳 계정에서 임직원 '번호 변경'). 로그인 머리 '고' 바탕 = 검정(text-primary).

- v1.0.9k (2026-11-30): 로그인 첫 화면 = v3.9 소스 — 임시 화면('로그인 · 인증번호 받기 · 로그인하기') 지움. 머리 72('고' 32 r8 + '고운마음' 20/700) · 제목 '휴대폰 번호로 로그인합니다' 28/38 · 부제 · 휴대폰 번호(010-0000-0000, 자동 하이픈 · 형식 오류 빨강 안내) · 비밀번호 · 로그인 유지 + [비밀번호 재설정 ›] · 오류는 Notice danger(미등록 · 비밀번호 없음 · 틀림 n/5) · [로그인](채우기 전 꺼짐) · '또는' · [처음이신가요? 휴대폰 인증으로 시작] · 약관 안내 12 · 오른쪽 login-flower + 글. 견본 계정 010-4410-8827 / 0000 등(v3.9 REG · PWS 그대로). 인증 · 재설정 · 회사 고르기 단계는 다음 묶음.

- v1.0.9j (2026-11-30): 아이콘 = v3.9 원본 — 새로 그린 20칸 선 아이콘 34개를 v3.9 ICON_DATA · _regIcons 원본 path로 바꿈(같은 이름 자리에 넣어 모든 쓰는 곳이 함께 바뀜). 새 9개(cal-heart · sparkle · send · tag · play · list · close-fill · chev-l · chev-up). 메뉴 임직원 경조사 = iris-cal-heart, 리포트 = clock, 설정 = setting. 사용 가이드 줄 아이콘 = plus · check · send · line-document-text · line-tag, 튜토리얼 도움말 = sparkle-fill. 안 쓰는 i-help 지움. ProgressSteps의 정의 없는 클래스(psteps__label) 뺄.

- v1.0.9i (2026-11-30): CSS 정의 없던 클래스 0 — 부고장 보내기 받는 사람(rcp__picks · pick · pname · pcount · self · list · total · bar · fill · bad · dup · tbl · more · none · out) · 고른 내용(gpick · __title · __row · __k · __v) = v3.9 값(줄 48 · 사이 12 · 72 + 1fr + auto 등), doc--last(아래 선 없음) · file__main · thumb--msg 채움. 안 쓰는 클래스 지움(pfull__tbl · rp__barcell), rcard__sub → rcard__desc. 법인카드: 금액 줄 회색 상자 뺌(흰 바탕) · '권한 안내 ›' 글 시작 24 · '기본' 배지는 카드 이름 아래 줄.

- v1.0.9h (2026-11-30): 법인카드 탭 = v3.9 — '이번 달 한도' 카드(오른쪽 위 [사용 내역] · 사용 중지 경고 = Notice danger(바탕 danger-soft · r12 · 채운 느낌표) + [월 한도 변경](파랑) [문의하기] · 금액 20/600 + 오른쪽 'n% 사용' · 막대 8 · '한도에 닿으면 이 카드로 결제되지 않습니다' · 회색 상자 r16 안쪽 20). 등록된 카드 표 = 칸 1.2 : 1 : 1.4 : 88 · 줄 64 · 사용 칸 금액 16/600 + 막대 6 + 상태(한도 도달 빨강 / 'n% 사용' 회색). [문의하기] = '문의하기' 창(법인카드 한도 · 사용 중지).

- v1.0.9g (2026-11-30): 사용 가이드 = v3.9 rpGuide — 오른쪽 줄 [사용 가이드]를 누르면 캘린더 자리에 패널(처음이라면 · 튜토리얼 4장 · 약 1분 + [튜토리얼 보기] / '들어올 때마다 보기' 스위치 / 할 일별 안내 5줄 + › / [문의하기 ›]). 캘린더 ↔ 사용 가이드 전환 · 눌린 쪽 aria-pressed. 튜토리얼 창(560 · 그림 220 · 4장 · 점 · [이전]/[다음]/[시작하기] · '다음부터 보지 않기') — 견본 그림은 IRIS 토큰, 글자 12 이상. 돈 말 · 배송 문제 뺌(4장 '승인 대기 · 서류 대기처럼…'). 로그인 뒤 스위치가 켜져 있으면 자동으로 보임.

- v1.0.9f (2026-11-30): 설정 = v3.9 — 캘린더 항상 열림(캘린더 ✕ · 오른쪽 줄 접기 없음, 조직 패널 열 때만 v3.9처럼 닫힘) · 설정 최대 폭 900 왼쪽 정렬(캘린더 칸이 없어도). 권한 '역할별 권한 보기' 글자 시작 28 → 24(`iris-btn--flush`).

- v1.0.9e (2026-11-30): 카드 안 표 = 카드 안쪽 24와 같은 선 — 설정 표 좌우 16 들여쓰기 뺄(조직 · 복지 정책 · 법인카드 40 → 24), 권한 줄 안쪽 12 뺄(52 → 24) + 권한 머리 칸 = 줄 칸. Table `iris-table--card`(리포트 · 결제 내역 · 활동 로그 · 크게 보기 최근 경조사), 리포트 끝 칸 오른쪽 18 뺄. 떠 있는 층 모서리 12 → 10(v3.9)으로 되돌림.

- v1.0.9d (2026-11-30): 떠 있는 층 겉모양 한 가지 — Menu 부품이 단독으로 떠도 흰 바탕 · 1px line-default · shadow-floating · r10(v3.9 그대로) · 안쪽 4 · 최소 폭 160(전엔 바탕 투명 · 선 · 그림자 없음). Popover · DatePicker도 같은 규칙. Popover 안 Menu(임직원 [⋯] · 리포트 연도)를 Menu 단독으로. 권한 '관리자 해제' 빨강. 쓰는 곳 z-index 인라인 뺄(부품이 가짐). 시트 견본 추가. 사막: 발송 설정 '신청 결과 안내' 견본의 사유 문장 뺄 · 취소 화환 메모 '반입 제한 …' → '유족 요청으로 화환 사양'.

- v1.0.9c (2026-11-30): 경조사 등록 '발인 후' 없앰(돈 기능이 없으니 보낼 것이 없음 → 등록하지 않음). '장례 중 | 발인 후' 고르기 · '기록만 등록하기' · 보낼 것 없음 안내 · 요약/아래 띠 문구 · 완료 '등록했어요' · 상태값 phase 지움. 발인 · 예식 일시 = 지금 이후만(지난 날짜 · 시각 꺼짐). 시트 SegmentedControl 견본 '장례 중 | 발인 후' → '근조 | 축하' 하나만.

- v1.0.9b (2026-11-30): 사용자 결정 4 고침 — '배송 문제' 상태 · 배지 · 상태 칩 · 필터 항목 · [배송지 고치기] · 배송지 고치기 창 · '배송지를 고쳤어요' 알림 · [상품 다시 고르기](보낸 뒤) 없앰. 박철수 차장 부친상 = 보통 '진행 중'(화환 배송 중 · 부고장 발송 대기). 숫자는 경조사 목록 한 곳에서 셈(홈 제목 · 메뉴 숫자 · 요약 칸 · 상태 칩, 처리할 일 7 → 6 · 알림 4 → 3). 화환 줄 [문의하기] + v3.9 '문의하기' 창(문의 종류에 '화환 배송' 더함). 시트 견본에서 배송 문제 예를 다른 상태로.

- v1.0.9a (2026-11-30): 4-5a PlaceSearchField [검색] 상태 4개(비활성 .16/.28 · 활성 파랑 테두리 + 파랑 글자 · 찾는 중 도는 표시 · 고른 뒤). 빈 칸 Enter 무시. 장례식장 직접 입력 없앰(화면 · 칸 · 안내 글 · 결과 없음/오류의 [직접 입력]). 결과 목록 키보드 ↑↓ · Home/End · Enter. 시트 견본 같게.

- v1.0.9 (2026-11-30): 개선 1 — 장례식장은 미리 등록된 목록이 아니라 장례식장 API에서 찾으므로, 자동 목록 대신 PlaceSearchField(입력 + [검색])와 '장례식장 검색' 창(찾는 중 · 결과 · 없음 · 오류 · 직접 입력)으로 바꿈(4-5a). 등록 1단계 · 부고장 보내기 · 배송지 고치기 · 거래처 근조 화환에 같은 부품. 견본 응답 = data.js halls 0.5초 늦게 · 검색어에 '오류'를 넣으면 연결 오류 상태. 시트 v109 견본.

- v1.0.8y (2026-11-30): 부고장 테마 견본 · 크게 보기 = v3.9 obit/ObitLive.js(show-money false · 360 0.63배 · 390 휴대폰 틀) + obit/fig-tokens.css, 새로 만든 --color-obit-paper 지움. 문자 문구 5줄 모두 같은 '문자 문구 관리' 창(smsUsesV · smsOf(k) = v3.9 _smsUses0 · smsStore, 경조금 송금 안내 뺌, 서류 제출 요청은 처음 꺼짐). 법인카드 탭 = v3.9(이번 달 한도 + 사용 중지 안내 · [월 한도 변경][문의하기] · 등록된 카드 표 + ⋯ 수정 / 삭제 · 빈 상태 · 월 한도 변경 · 법인카드 등록 · 수정 · 권한 안내 창).

- v1.0.8x (2026-11-30): 조직 표 좌우 16 안쪽(304 – 1100 · 177 : 230 : 277 : 64). 복지 정책 '시행 중' 줄 · 줄 64 · 관계 600 · 지원 14 회색 · 저장 확인 '날짜 지정' 달력(내일부터) · 지난 날짜 .28. 나가기 확인(v3.9 설정 글). 본부 추가 · 본부 · 팀 수정(팀 목록 · 소속 있으면 못 지움 · 본부 삭제). 발송 설정 탭 = v3.9(보내는 사람 이름 3개 + 기본 · ⋯ 수정 / 기본으로 지정 / 지우기 · 추가 · 수정 창(쓰는 곳 · 미리보기) · 발신 번호 줄 · 문자 문구 5줄(경조금 송금 안내 뺌) + 스위치 · 리본 문구 근조 3 · 축하 4 + 창(종류 · 12자 · 리본 미리보기) · 부고장 테마 라이트 · 다크 + 크게 보기 · 지우기 확인 · 되돌리기). 토큰 --color-obit-paper.

- v1.0.8w (2026-11-30): 설정 남은 차이(사용자 쪽 1600 측정): 탭 줄 24 위 · 밑줄 탭(높이 56 · 사이 24 · 16/600 · 고른 탭 2px 밑줄) · 아래 32 · 조직 표 안쪽 0 · 칸 177 : 230 : 277 : 64 · 줄 52 · 표 머리 14/400 회색 · 팀 목록 16 검정. 복지 정책 탭 = v3.9(장례 지원 6관계 · 결혼 지원 3관계 · 지원 스위치 · 경조 휴가 일수 · 이전 값 · 기본 화환 + [변경] · [수정] → 아래 저장 띠 '바뀐 내용 n곳' / '입력이 필요한 칸 n개' · 저장 확인 창(적용 시점 지금부터 / 날짜 지정) · 기본 화환 고르기 창). 경조금 칸 뺌(결정 2).

- v1.0.8w (2026-11-30): 설정 탭 = v3.9 Tab size=large(17/700 · 높이 52 · 사이 24 · 토큰 --text-tab-large) · 탭 위 −24 · 아래 36. 조직 표 칸 177 · 230 · 나머지 · 64 · 좌우 16 · 줄 52 · 머리 400 · 팀 글 16 검정. 권한 탭 = v3.9(관리자 · [+ 관리자 지정] · [역할별 권한 보기] · 표 이름 | 권한 | 담당 본부 | ⋯ · 담당 본부 = 조직 담당자에서 계산 · 대표는 전 본부 · ⋯ 권한 수정 / 관리자 해제 + 확인 · 되돌리기) · 창 관리자 지정 · 역할별 권한 비교 · 담당 본부 수정(지정 해제). 설정 창 공통(sfm: 안내 · 이름/값 · 글칸 · 고르기 · 스위치 · 체크 목록 · 지우기).

- v1.0.8v (2026-11-30): 임직원 표 칸 안쪽 왼쪽 20(+4) · 본부 · 팀 한 줄 · 표 안 회색 배지 .74 · 쪽 번호 '…' 600. 설정 화면 시작(R7): 탭 6개(조직 · 권한 · 복지 정책 · 발송 설정 · 법인카드 · 회사 정보 · 설정 필요 점) + 조직 탭 = v3.9 orgPV(본부 6 · 표 본부 | 팀 | 담당자 | 인원 · 옆 패널 440 담당자 3명까지 · 후보 찾기 · 관리자 아니면 경고 · 안내 문자 스위치 · 팀 펼치기 · 임직원에서 보기 · 되돌리기). 토큰 --color-line-subtle · --color-status-warning-dot.

- v1.0.8u (2026-11-30): 빈 화면 홈 = v3.9(처리할 일 '진행 중인 경조사가 없습니다' + v3.9 설명 · 높이 272 가운데 · [전체 보기] 늘 보임 · 최근 처리 '아직 처리한 내역이 없습니다' / '승인 · 발송 · 송금을 하면 여기에 쌓입니다' · 아이콘 달력 · 요약 칸 0은 회색). 시트에 1 – 4묶음 견본 칸(v108t) + 연필 아이콘.

- v1.0.8t (2026-11-30): 초록 배지 토큰 --color-status-success-bg/text(v3.9 ContentBadge green · --irx-st-ok) + Badge color="success" — v3.9에서 실제 초록으로 그려지는 '완료'(임직원 크게 보기 최근 경조사 표)에만. 재직 · 로그인 가능은 v3.9 badge()가 초록을 걸러 회색이라 회색 유지. 연필 아이콘 = v3.9 iris-bundle 'pencil' path(24 격자 채움) 그대로. 번호 변경 창 · 확인 창 · 퇴사 처리 창(오늘 · 이번 달 말 · 다음 달 말) · 삭제할 수 없는 임직원 창 · 크게 보기 ⋯ 메뉴(첫 로그인 안내 다시 보내기 · 퇴사 처리 · 퇴사 예정 취소 · 임직원 삭제) · 거래처 수정 창 [거래처 삭제] + 확인 창(되돌리기) = v3.9. 시작하기 = v3.9 setupsec(3칸 · 그림 140 · 1/2/3단계 · [나중에 하기]). 로그인 오른쪽 = login-flower + 어둡게 + 글. 상품 그림 규칙 = v3.9(3단 · 스탠드 = 스탠드, 나머지 = 화환). 토큰: 로그인 바탕 · 어둡게 · 글색 · 자간 2.

- v1.0.8s (2026-11-30): 임직원 · 거래처 상세 칸 = v3.9 empPane · ptPane. 머리(이름 20/700 + 배지 · 둘째 줄 · ✎ 수정 ↗ 크게 보기 ✕ 닫기) · 파랑 L 버튼 하나 꽉('이 임직원 경조사 등록' / '화환 보내기') → '기본 정보'(임직원: 본부 · 팀 · 직급 · 역할 · 입사일 · 연락처 · 이메일 / 거래처: 분류 · 담당 본부 · 담당자 · 연락처 · 기본 배송지) → '최근 경조사'(박철수만 3줄 · 나머지 '기록된 경조사가 없어요') / '최근 발송 내역'(최근 발송 · 올해 발송). 상자 흰 r12 · 안쪽 20 · 사이 12. 크게 보기 = v3.9 empDetail · partnerDetail(머리 + 회색 상자 이름 160 · 값 · [수정] · 최근 경조사 표). 수정 창 = v3.9 '임직원 정보 수정'(이름 · 휴대폰 번호 읽기 전용 + [번호 변경] + 안내 · 본부 · 팀 · 직급 · 입사일 · 이메일 · 생년월일 · 사번) · '거래처 정보 수정'(회사명 · 분류 협력사/고객사/협회/기타 · 우리 회사 담당 본부 · 담당자 · 연락처 · 기본 배송지 · 부고장 받기 스위치 · 올해 보낸 경조). '최근 사용 계좌' 줄 뺌(결정 2). 아이콘 i-pencil 추가.

- v1.0.8r (2026-11-30): 거래처 쪽 번호 −10(바닥 줄 오른쪽 20). 리포트 합계 줄 금액도 400 · [서류 미제출 2건 보기] +7 · 마지막 칸 오른쪽 18 · [올해] 사이 4. 결제 집계 카드 위 28 · 버튼 위로 맞춤 · 칸 사이 2. 결제 바닥 = 한 쪽이면 '총 6건'만(쪽 번호 없음) · 왼쪽 20. 로그 칸 115 · 305 · 나머지 · 61.

- v1.0.8q (2026-11-30): 견본 데이터 = v3.9와 같음(IRIS_S39 호출 순서를 v3.9대로 pays → emps → partners — 거래처 · 결제 · 로그 · 임직원 4개 모두 v3.9와 JSON 같음 확인). 쪽 5개 이하 = 모두 보임. 결제 표 위 36 · 날짜 칸 600 · 집계 칸 이름 회색. 로그 표 위 40 · 칸 112 · 305 · 나머지 · 96. 리포트 32% · 68% = 400 회색 · 연 예산 위 16 · 부제 회색 · 금액 칸 400. 거래처 전화번호 tabular 끔. 캘린더 날짜 줄 위 44(518).

- v1.0.8p (2026-11-30): 캘린더 날짜 줄 위 44 덮던 규칙 지움(32 · v3.9 518). 결제 내역 · 활동 로그 = v3.9 payRows · logRows(기본 + IRIS_S39.pays/logs, dateSort, payStd '법인카드 신한 ··1234'), 돈 기능 줄(송금 · 계좌 · 부의금 · 축의금) 뺌 · 건수는 뺀 뒤 숫자. 결제 = '카테고리별 결제 집계' 3칸(임직원 · 거래처 · 결제 수단) + [정산 요약 내려받기] → 표(결제일 | 내용 | 결제 수단 | 본부 | 금액 | 상태). 로그 = 시각('오늘 14:02') | 사용자 | 내용 | 구분 배지. 기본 기간 둘 다 '이번 달'(v3.9 def month). 쪽 번호 = v3.9 Pagination range(siblings 1).

- v1.0.8n (2026-11-30): R6.6d 일부. 문구 관리 창 확인 = v3.9 smsCf(‘이름’을/를 지울까요? · 고친 내용을 버리고 나갈까요? · [취소][지우기/나가기]) · 폭 640(xlarge). 등록 2단계 문자 전문에 1단계 고인 · 발인 일시 채움. **견본 데이터 = v3.9 생성기**(iris-v4/sample39.js = iris-console-ext-v39.js IrisSample 복사, 이름만 IRIS_S39): 임직원 318명(empBase 9 + 생성 309, 역할 대표 · 관리자, 직책 둘째 줄, 휴직 · 6/30까지 · 퇴사 처리 중 · 10/31) · 거래처 42곳(partnerRows 6 + 생성 36). 임직원 표 = 체크 | 이름 · 직급 + 역할 배지 | 본부 · 팀(한 줄) + 직책 | (캘린더 닫힘: 연락처 · 입사일) | 재직 상태, 칸 48 · 20% · 21% · 22% · 14%. 거래처 표 = 거래처(아바타 + 분류) | 담당자 + 연락처 | (담당 본부) | 최근 발송 + 날짜 | (올해), 칸 30.96% · 24.08% · 14% · 30.96% · 72. 쪽 번호 '1 2 … 32'. 찾기 안내 v3.9. 표 머리 자간 0.0145em · 배지 0.0252em. 홈 밖 화면 제목 자간 = --letter-spacing-title-detail 하나. 캘린더 날짜 줄 위 56. 리포트 탭 = v3.9(올해 누계 · ₩4,720,000 · 총 35건 · 타일 2 · 연 예산 진척 5.2% · 확인이 필요한 건 2건 · 카테고리 표 · 발송 유형 표, 탭 · 카드 제목 자간 normal).

- v1.0.8m6 (2026-11-30): 부고장 남은 것. 위 단계 표시 = v3.9 docSteps(끝낸 칸만 ✓ · 누르면 그 칸으로). '문자 문구 관리' 창 = v3.9 smsM(부고 안내 · 탭 · 보기[보낼 문자 + 이 문구 정보 · 기본으로 지정] / 고치기[이름 20자 · 내용 2000자 · #{…} 칩 · 기본 체크 · 미리보기] · [지우기][처음 문구로 되돌리기][닫기][수정] · [취소][저장/추가] · 되돌리기 토스트). 문구 원본 하나(smsObit)를 발송 확인 · 보낼 문자 창 · 부고장 5칸 · 등록 2단계 부고장 카드가 같이 씀. 등록 2단계 부고장 카드 = v3.9(받는 사람 '사내 전체 · 거래처 12곳' · [변경] = '부고장은 등록 뒤 상세에서 고칠 수 있어요' · [문구 바꾸기] = 보낼 문자 창). 발인 빠른 날짜 칩 '오늘 · 내일 · 모레 M/D' = v3.9 nfBuryChips(등록 1단계와 같은 규칙) · [다시 검색] = 장례식장 찾기 층.

- v1.0.8m5 (2026-11-30): **부고장 = v3.9 구조**. 발송 확인 창 → [발송] → 완료 창(체크 48 · '부고장을 발송했습니다' · [경조사 보기][하나 더 보내기], 토큰 --color-status-positive 추가 · 배지 금지). [보기 ›] → '보낼 문자' 창(문구 2개 라디오 줄 · 말풍선 · [문구 관리 ›][취소][적용]). [전체 목록] → 부고장 보내기 '받는 사람' 칸. 부고장 보내기 화면을 v3.9 docsec로: 한 쪽 안 5칸(경조사 · 부고 정보 · 상주 · 테마 · 받는 사람), 지금 칸만 펼침 · 끝낸 칸 '✓ 이름 · 요약 · [수정]' · 남은 칸 '번호 이름' · 칸마다 [다음]. 1칸 '경조사'(고른 경조사 알약 · ✕) + '증빙' 카드, 2칸 고인 · 장례식 · 메시지 카드, 3칸 상주(대표 배지 · 이름 · 관계 · 연락처, 부의금 계좌 뺌 = 결정 2), 5칸 아래 '보낼 문자' 카드. 다 채운 건은 받는 사람 칸으로 열림. 마지막 [보내기] → 발송 확인 창. 고인 값은 이름만('박정호').

- v1.0.8m4 (2026-11-30): 화환 남은 것 — 간단 표 날짜 칸 57 · 상태 글자 회색 · 상세 안내 상자 간격 12 · 주문 정보 아래 +3 · 기록 위 −6 · 완료 탭 상태 배지 되돌림 · [화환 보내기] 오른쪽 8은 상세 열림만 · 기간 버튼 왼쪽 4 · 완료 표 숫자 tabular. **부고장 = v3.9 구조**: 처리할 일 [부고장 발송] → '발송 확인' 창(v3.9 m_noticeConfirm 그대로: 안내 · 이름 · 값 5줄 · [받는 사람 보기 ›] · 보낼 문자 · 문자 전문 · 비용 안내 · [수정][발송]).

- v1.0.8m3 (2026-11-30): 화환 화면 남은 차이. [화환 보내기] L(48) · 오른쪽 8 · 줄 위 16 · 표 위 16(진행 중 · 완료 같이). 간단 표 2·3칸 왼쪽 8. 상세: 왼쪽 16 · 머리 위 0 · 안내 위 16 · 안내 첫 줄 주황 · 도착 예정 16/600 · 단계 회색(현재만 검정) · 사진 안내 14/400. 완료 탭 칸 폭 = v3.9(112 · 23.7% · 13.9% · 17.7% · 15.7% · 나머지) · 상태 글자만(배지 바탕 · 좌우 없음) · 도착 16/400 회색.

- v1.0.8m2 (2026-11-30): 화환 화면 = 사용자 1600 비교 남은 차이. [화환 보내기] M 40 + 오른쪽 12(줄 높이 40 → 완료 탭 4px 위로) · 간단 표 둘째 칸부터 좌우 8 · 표 위 20. 상세: 왼쪽 안쪽 16 · 머리 위 여백 0 · 안내 상자 위 17 · 첫 줄 주황 · '도착 예정' 16/600 · 단계 위 16 · 단계 글 회색(지금 단계만 검정 600) · 사진 안내 14/400 회색 위 16 · 절 위 24(기록 26) · 주문 정보 이름 → 첫 줄 10. 완료 탭 넓은 표: 상태 112 · 칸 좌우 16 · 받는 분 한 줄(이름 + 직급) · 발송 '5/14 13:55'(취소 · 반려 '—') · 주문 '5/14'.

- v1.0.8m (2026-11-30): R6.6c 거래처 화환 발송 = v3.9 소스로 맞춤. 데이터: 진행 중 3(승인 대기 대성이엔지 이정민 부장 · 접수 같은 분 · 배송 중 서울철강 박용수 이사) · 완료 6(동아토건 · 한국건설협회 · 글로벌플랜트 · 한빛물산 · 서해골재 · 영진방수, v3.9 이번 달), 메뉴 숫자 1. 상태 배지 접수 · 배송 중 · 배송 완료 · 반려 · 취소. 간단 표 '날짜'(D-3 · 오늘) + 둘째 줄 '경조사 · 상품 금액 · 승인해 주세요' · '총 3건' · 찾기 '받는 분 · 상품 검색' · 상세 열림 [필터] 아이콘만 · 표 위 12. 상세 = 머리 → 주황 안내('승인 대기 · ○○이 승인을 요청했어요' / '승인 전에는 주문이 나가지 않아요.') → '5/22 09:00 도착 예정' + 3단계(접수 · 배송 중 · 배송 완료) + '배송이 끝나면 현장 사진이 올라와요' → [반려][승인하기] → 주문 정보(결제 금액 · 배송지 · 리본 문구 · 보내는 사람 · 결제) → 기록. 목록 : 상세 = 1fr : 432. 토큰 --color-status-warning-badge #B85C00(이 화면 승인 대기 배지). 목록 화면 제목 자간 -0.0194em(홈 제외). 홈 종 숫자 오른쪽 2 · 캘린더 '5월 19일 월요일' 위 44. 취소 건 '반입 제한 · 부의금으로 대체' 메모는 사용자 결정 2 · 4에 따라 '유족 요청으로 화환 사양'(v3.9 견본 문구)으로.

- v1.0.8l (2026-11-30): _tmp/cmp.html 1600×1000 나란히 재기로 맞춤. **글자 사이 방식 바꿈**: 각 칸이 `--iris-ls`(em)를 물려받고 `:where(.iris *, .iris-modal *, .iris-popover * …) { letter-spacing: var(--iris-ls) }`로 제 글자 크기에서 계산(예전엔 16px에서 굳은 px가 내려가 14 글자도 -0.128). v3.9 측정값: 16/600 목록 제목 · 카드 머리 0 · 16/400 -0.012em · 14 -0.008em · 배지 0.0252em(표 · 상세 패널 안은 -0.008em) · Text 버튼 0.0145em · 종 숫자 0.0311em · 달력 범례 · 요일 · 프로필 둘째 줄 -0.004em · 등록 칩 0.0096em · 필터 층 제목 -0.0107em(토큰 6개 추가). 숫자 폭(tabular) 빠진 곳 채움(`font` 줄임이 지운 `.iris-num` 포함). 홈: 처리할 일 D-day 2일 안만 검정 · 배지 좌우 6 · 머리 26 · [전체 보기]·[n건 더 보기] 안쪽 4/8 + 바깥 −4/−8 · 최근 처리 3줄 · 캘린더 42칸 · 날짜 위 4 · 범례 24 · 머리 32 · 위 24 · '관리' 아래 맞춤. 목록 · 상세: 표 칸 좌우 16 · 완료 탭 표 위 20 · 대상 칸 25.1% · 서류 줄 52 · 보낼 것 줄 사이 4 · 상주 이름 가운데. 반려 창 · 필터 층 글자 사이. **기간 층 = v3.9**(이번 달 + 다음 달 · 42칸 · 다른 달 .28 · '기간' + 오른쪽 위 [초기화] · 아래 '2025.02.20 (목) – 2025.05.19 (월) · 89일' + [적용]). 빈 상태: 아이콘 32 · 표 머리 남김 · 상세 닫힘 · 탭 · 상태 칩 숫자 = 찾기 반영 · '찾는 말이나 필터를 바꿔 보세요' · [조건 지우기] S. 경조사 등록 1단계: 장례식 · 예식 카드 위 40/32 · 세그먼트 −4 · 날짜 안내 위 8 · [더 입력하기] 위 40 · 요약 위 −32 · 결제 수단 위 16 · 경사 내용 '근속'(v3.9). 오른쪽 줄 접기 · 시연 설정 아이콘 회색(IconButton `subtle`). **v3.9 버그 고침**: 김하늘 · 한지훈 예식 요일 '(일)' → 실제 달력 '(토)'.

- v1.0.8k (2026-11-29, 진행 중): 경조사 크게 보기 = v3.9 측정 — 위 막대 ‹(32 동그라미 · 아이콘 24, IconButton back) + 경로 '임직원 경조사' 16/500 회색 + 선 1×14 · 머리 카드(배지 줄 32 · 제목 24/700 · 설명 14) + 진행 막대(사이 4 · 끝 둥근 · 지난 단계 검정 · 지금 파랑) · 왼쪽(처리할 일 줄 78 · 주황 점 8 · 줄 사이 주황 .2 / 보낸 것 줄 70 · 금액 88 · 배지 72 · › / 서류 칸 48 · 기록 · 메모) · 오른쪽 360(승인 · 경조 정보 이름 112 + 아이콘 16) · 승인 대기 = '승인하면 나가는 것' 회색 상자 + 아래 붙는 띠 [반려 1 : 승인하기 2]. 토큰 --letter-spacing-title-detail · --color-status-warning-line · --layout-cf-*. 박철수 건 처리할 일 첫 줄 = '근조 3단 화환 배송 문제 · 빈소 호실 확인 필요 · 장례식장에 2호실이 없다고 연락 왔어요' + [배송지 고치기](사용자 결정 4).
- v1.0.8j (2026-11-29): 2단계 아래쪽 = v3.9 측정 — 상주 · 안내 카드는 v3.9처럼 '상주 | 대상자와 같음' 줄 + [변경], [변경]을 누르면 카드 안 '상주 정보' 칸(대상자가 상주 · 관계 · 이름 · 연락처)으로 바뀜. 카드 사이(v3.9 값): 부고장 → 장례케어 46 · 장례케어 → 상주 26 · 상주 → 서류 36 · 서류 → 메모 14. 서류 안내 글은 칩 바로 아래 · 첨부 칸 위 16 · 안쪽 42/24/24(높이 98) · 메모 칸 높이 62 · 결제 수단 카드 머리 → 줄 24 · 보낼 문자 상자 머리 → 글 8.
- v1.0.8i (2026-11-29): v3.9 소스로 맞춤 — '문구 고르기' 창(480 · 제목 '보낼 문자' / 장례케어 '보낼 문자 · 장례케어 상담 안내' · 줄 64 = 라디오 + 이름 16/600 + '기본' 배지 20 + 한 줄 미리보기 14 회색 · 아래 회색 상자 최대 280 안 말풍선 · [문구 관리 ›]). 상주 칸('상주 정보' · 체크 '대상자가 상주' 켜면 읽기 칸 40 · r8 · 회색 바탕 '이름 · 연락처' / 끄면 관계 140 | 이름 | 연락처 · 안내 '상주 연락처는 화환 배송 확인에 사용됩니다' — v3.9의 '부의금 계좌 확인'은 돈 기능 숨김 결정으로 뺌). 나가기 확인 '작성 중인 내용이 사라집니다' / '지금 나가면 고른 받는 사람과 입력한 내용이 저장되지 않습니다.' · [계속 작성][버리고 나가기](설정 화면은 '저장하지 않은 변경 사항이 있습니다' · [계속 편집]). RadioRow에 sub(한 줄 미리보기) · 시트에 RadioRow 견본.
- v1.0.8h (2026-11-29): 경조사 등록 창 = v3.9 소스 — D4 되돌림: 창 폭 480(small) · **560(medium, --layout-modal-m)** · 640. 화환 바꾸기(560 · '상품' · '리본 문구' 목록 줄 RadioRow: 56 · 위아래 12 · 선 .12 · 라디오 20 + 16/600 + 오른쪽 금액, 반입 안 되는 상품 = 흐림 .4 + '반입 제한' 배지 · 누를 수 없음 · [적용]), 결제 수단 바꾸기(560 · '카드 결제' 목록 줄 · 첫 카드 '기본' 배지 20 · [바꾸기]), 보낼 문자(480 · 제목 '보낼 문자 · 문구 이름' · 회색 상자 r12 안 흰 말풍선 최대 300 · r16 16 16 4 · '기본 문구에 견본 값을 넣어 보여 줘요'), 나가기 확인([계속 작성] Assistive · [버리고 나가기] Negative). 상주 변경 창 없앰 → 2단계 '상주 · 안내' 카드 안에서 상주 · 상주 연락처 바로 입력. 이어서 쓰기 = 창 없음, 폼 위 회색 띠 '작성 중이던 내용을 이어서 씁니다' + [새로 쓰기]. 완료 화면(v3.9 소스): 흰 칸 모서리 **16** · 안쪽 48/24 · 사이 24 · 체크 원 48 · 제목 24/700 · 보낸 것 목록 최대 480 · 줄 16 + 선 · 상태 배지 모서리 **8** · [경조사 상세 보기][홈으로]. 새 부품 RadioRow(+ List: role radiogroup · 위아래 방향키).
- v1.0.8f (2026-11-29): R6.6b 2단계 마무리 — 견본 글 v3.9 원본으로(문자 · 리본 · 부고장 회사 이름 '선진건설', 부고 문구 '[선진건설] 부고 / 故 (고인)님께서 별세하셨습니다 / 장례식장 · 발인 · 부고장 링크 · 삼가 고인의 명복을 빕니다 · - 선진건설 임직원 일동 드림', 상담 안내 문구 원문, 빈 값은 '(고인)' · '(장례식장)' · '(발인 일시)'). 카드 머리 [변경] TextButton 좌우 12(48×32) · [문구 바꾸기] 좌우 16 · 상자 밖 8. 보낼 것 카드 사이 32 · 맨 위 줄 아래 30 · 서류 첨부 칸 가로 한 줄([파일 선택] + 안내). 결제 버튼 금액은 대상자를 고른 뒤에만('3건 한 번에 보내기').
- v1.0.8e (2026-11-29): R6.6b 경조사 등록 2단계 일부 = v3.9 — 맨 위 '화환 · 부고장 · 장례케어 n건을 한 번에 보내요' 16/600 · 카드 머리 [변경] = TextButton(흰 버튼 아님) · 머리 → 첫 줄 26 · 화환 '도착' = 'M/D (요일) HH:MM 전' · 부고장 보낼 문자 = 회색 상자(r10 · 안쪽 16 · '보낼 문자' 14 회색 + 문구 이름 14/600 + [문구 바꾸기]) · 장례케어 카드 = 체크 없음 + '기업 제휴가' · '무료' 배지 · 상주 '대상자와 같음' · 서류 이름표 '서류 선택' · 서류 칩 large · 첨부 안내 글(위) · 아래 안내 '…경조사 › 서류 대기에 남습니다' · 메모 이름표 · 맨 아래 '결제 수단' 카드(카드 결제 · 법인카드). 문구 이름 '부고 안내 · 기본' · '상담 안내 문자'.
- v1.0.8d (2026-11-29): R6.6b 경조사 등록 1단계 = v3.9 — 제목 앞 ‹(IconButton S, 홈으로) · 진행 띠를 폼 1144 칸에 맞춤(번호 24 · 14/600 · 사이 40 · 꺾쇠 없음) · 폼 위 32 · 카드 제목 16/700 · 카드 사이 24 · 머리 → 첫 칸 36(세그먼트 있는 머리 52) · 세그먼트 칸 92(--size-seg-item) · 관계 칩 Chip size large(40 · 좌우 16 · 16/500) · 빠른 날짜 칩 14/500 '오늘 5/19' · '날짜 선택' · '시각 선택' · 도움말 '발인 시각 기준으로 화환 도착 시간과 발송 마감이 계산됩니다' · 칸 순서 장례식장 → 고인 → 발인 일시(향년은 '더 입력하기' 안) · 요약: 설명 14/600 + '대상자를 고르면 채워져요' · 대상자 전 금액 '정책 금액' 16/400 회색 · 무료 16/400 회색 · 결제 수단 줄 16/400 + 오른쪽 '화환' 14 회색 · '보낼 것 합계' 줄 없음 · '결제 예정 금액' 대상자 전 '대상자 고르면 계산' 16/400 회색 · 마감 안내 아이콘 사이 4 · 요약 칸 위 −30 · 아래 띠 '필수 n개 남았어요 ·' + 이름 14/400 검정(TextButton). 새 부품 Icon(스프라이트 기호, 이름이 비면 <use> 없음 · 장식이면 aria-hidden) — 템플릿 안 hole href <use> 12곳을 Icon으로 바꿈(콘솔 오류 0).
- v1.0.8c (2026-11-29): R6.6b 이어서 — 임직원 경조사 넓은 표 = v3.9(상태 112 · 대상 임직원 28.4% · 경조사 · 일정 160, 둘째 줄 이유 14/600 빨강 · 주황 / 14/400 회색, 일정 'D-2' · '6/7 (토)' 16/700 · 서류 대기 16/400 회색 + 일정 14 회색, 표 안 회색 배지 글자 검정), 상세 닫아도 캘린더 열지 않음, 찾기 안내 '이름 · 본부 · 장소 검색', 상세 열림 [필터] 아이콘만 · 닫힘 글자 포함, 목록 : 상세 = 494 : 718. 승인 대기 상세 = v3.9(머리 → 주황 안내 상자('승인 대기 · ○○이 승인을 요청했어요' · '승인하면 n건 · ₩ 이 나가요' · 넘치면 주황 16/600) → 진행 막대 → [반려][승인하기] → '승인하면 나가는 것' 상자(SummaryPanel.Box · Line, 회색 바탕 r10 · 합계 20/700) → 신청 정보 → 서류 → 기록). 서류 대기 건 '처리할 일' 상자 회색(TodoBox tone neutral). 사용자 결정 4: 장례식장을 고르면 반입 안 되는 상품을 반입되는 상품으로 바꾸고 주의 안내(Notice warning), 화환 바꾸기 창에서 반입 안 되는 상품 = 꺼짐 + '반입 제한' 배지(data.js hallBlock). 시트에 v1.0.8 견본 칸 추가.
- v1.0.8b (2026-11-29): R6.6b 일부 — 임직원 경조사 목록(간단 모드) · 상세를 v3.9로. 목록: 탭 아래 선 .16 · 찾기 360 + [필터] 아이콘만(IconButton outlined 40 r10) · 상태 칩(count) · 표 간단 모드 상태 96 | 경조사(이름 16/600 + 둘째 줄 14/600 빨강 · 주황 / 14/400 회색, 한 줄 말줄임) | 일정 64('D-2' 14/700 · '6/7' 14/400) · 머리 44 흰 + 선 .16 · 줄 64 + 선 .16 · 고른 줄 #F7F7F8 · '총 7건'(쪽 1개면 쪽 번호 없음). 상세: 머리(↗ ✕ 위 오른쪽, 제목 20/700 + 상태 배지) → 진행 막대 4칸(승인 대기 · 진행 중 · 서류 대기 · 완료, 4 · r2 · 지금 600) → '처리할 일 n' 상자(바탕 빨강 .06 · r10 · 줄 80 · 배지 + S 버튼) → 보낼 것 → 신청 정보(이름 · 값 줄 56 + 선) → 서류(크게 보기) → 기록(점 + 글 16 · 시각 14). 새 부품 ProgressSteps · TodoBox · Timeline, 속성 IconButton outlined · Chip count · Table layout fixed / density list · KeyValueRow lined. 토큰 --color-selected-bg-strong .10 · --color-status-danger-soft .06 · --radius-xxs 2. 반입 제한 결정: 상세 '처리할 일' 첫 줄 = '화환 · 빈소 호실 확인 필요' / '장례식장에 2호실이 없다고 연락 왔어요' + 배송 문제 + [배송지 고치기].
- v1.0.8 (2026-11-29): R6.6 1묶음 — 앱 틀 · 홈을 v3.9 값으로. SideNav(회사 줄 64 + 아래 선 · ⌄ · [경조사 등록] L 아이콘 16 · 메뉴 줄 40 r6 고름 .12 · 관리 위 선 · 설정은 아래 칸 · 프로필 칸 80 + 위 선 · 메뉴 접기 없음) · TopBar(안쪽 0 20 0 24 · 홈 제목 '…님, 오늘 처리할 일이 n건 있습니다' + 날짜 14 회색 · 찾기 280 '임직원 · 거래처 · 경조사 검색' · 종 48 + 파랑 숫자 20) · Rail(위 접기 40 · 칸 56 r10 · 글자 14/600 · 사이 선 40) · CalendarPanel 328('2025.05' · [오늘] · ‹ › ✕ 14 · 부고/경사 범례 점 8 · 요일 14/400 · 날짜 칸 44 · 고른 날 회색 .16 · 다른 달 .74 · '5월 19일 월요일' · '일정이 없어요') · 홈(요약 카드 안 칸 3개 96 r10 회색 + 그림 40 · '건' 없음 · 카드 사이 24 · 처리할 일 [전체 보기 ›] · 줄 78 · 점 없음 · '2건 더 보기 ⌄' · 최근 처리 내역 줄 80 + 오른쪽 시각). 새 부품 StatTile · SideNav.Sep · Rail.Sep · TopBar.Bell, 속성 IconButton smallIcon · DatePicker.Grid panel · Day picked · CalendarPanel.Dot size. 토큰 --size-count 20 · --size-rail-item 56 · --size-cal-cell 44 · --size-stat 96 · --layout-topbar-search 280 · --text-count · --color-avatar-bg .10 · 글자 사이 6개(v3.9 측정: 28 -0.02em · 24 -0.023em · 18 · 16 -0.012em · 14 -0.008em · 12 -0.004em). 반입 제한 결정: 박철수 차장 건 = '빈소 호실 확인 필요 · 장례식장에 2호실이 없다고 연락 왔어요' + [배송지 고치기] 창(장례식장 · 호실 · 받는 분 연락처 → 저장하면 진행 중 + 되돌리기).
- v1.0.7 (2026-11-29): R6.5 Montage에서 빌려 온 부품을 IRIS 부품으로 가져옴 — `components/` 41개 파일(가져온 25 + IRIS 전용 16), 각 파일 머리 출처 · MIT 표기 + `LICENSE-montage.txt`. 콘솔 v4.0 498곳 · 시트 254곳을 부품으로 바꿈(전후 16곳 + 시트 비교 달라진 것 0). `iris-components.css` 자식 · 형제 선택자 9줄에 `:where(.sc-host-x)` 짝 추가. 아이콘 `chevron-down`(`#i-chev-down`) 기호를 콘솔에 넣고 [올해] 버튼의 90° 회전을 없앰. 12절 'Montage에서 가져온 부품' 새로 씀 · 맨 위 '바탕' 줄.

- v1.0.6 (2026-11-29): R6 리포트 · 내역 — 4-14 Table 합계 줄 `tr.is-total`(16/700 `text-heading` + 위 1px `line-default`, 올림 없음) · 금액 칸 머리도 오른쪽 `th.iris-table__num`. 리포트 큰 숫자 = `text-display` 28/38, 두 칸 = `text-title-3` 18/700, 예산 = ProgressBar 6(`--thick`, 넘으면 `--over` 빨강). 리포트 합계는 결제 내역(같은 원본)에서 계산.
- v1.0.5 (2026-11-29): R5 임직원 · 거래처 확인 화면 — `.iris-panel--boxes` · `.iris-panel__box` · `.iris-panel__actions`(문서 4절 여백 '패널 안 흰 상자 20 · 12'의 클래스) · `.iris-table__check`(48) · `.iris-table-wrap` + `.iris-table__wide`(표 영역 960 이하 숨김) · `.iris-toolbar`(위쪽 줄 · 선택 모드) · `.iris-c-danger`(검사 오류 글자).
- v1.0.4 (2026-11-29): R3 질문 답 — 화환 보내기 1단계 '경조사' 칩 줄(필수, 근조 8 · 축하 6) · 화환 진행 중 정렬 = 승인 대기(일정 임박) → 배송 문제 → 나머지(최근 주문순, 새 주문 맨 위) · 화환 진행 상태 이름 = '진행 중'(6절 상태 이름만) · Tooltip 위치 규칙 + `.iris-tip-host` · `.is-below` · 토큰 `motion-tooltip-delay` 300ms · 상품 다시 고르기 패턴 · 상품 그림 `.iris-thumb--img`(assets/iris 그림 경로 참조, 없는 상품은 회색 칸). R4 부고장 보내기 패턴 + `.iris-thumb--dark`(다크 테마 그림 칸) · `.iris-obit`(부고장 내용, 명조).
- v1.0.3 (2026-11-29): R2 질문 답 — TimeField = Select + clock(`.iris-input-wrap > .iris-select`) · DateField = 읽기 전용 `.iris-input--picker` + DatePicker 층 `.iris-popover--date`(브라우저 날짜 칸 금지) · '발인 후' = 뒤늦은 신청, 보낼 것 모두 꺼짐 + 잠김 → '기록만 등록하기' · 서류 없이 등록 = 서류 대기 +1. R3 거래처 화환 발송 패턴 적음.
- v1.0.2 (2026-11-29): R1 질문 답 — 4-14 짧은 값 칸 = 내용 폭(`.iris-table--auto` · `.iris-table__fit`), 나머지 % · 승인한 건은 진행 중에 남으므로 [진행 중 n] 탭 숫자 그대로(메뉴 배지 · 승인 대기 칩 · 홈 승인 대기 타일만 줄어듦) · 처리 필요 빨간 점은 표 상태 칸에도 같은 부품 · 로그인 모바일 한 칸 + 토큰 `layout-auth-top-mobile` 40. R2 지시로 클래스 추가: `.iris-summary__item` · `.iris-thumb` · `.iris-bubble` · `.iris-ribbon` · `.iris-done-mark` · `.iris-bottombar__inner.iris-order`.
- v1.0.1 (2026-11-29): R0에서 나온 빈칸 채움 — 글자 `text-label-emphasis` 14/700(D-day) · 레이아웃 `layout-auth-column` 480 · `layout-auth-top` 120 · `layout-m-frame` 390×844 · IconButton primary(접힌 메뉴 CTA) · 회사 전환 줄 · 프로필 줄 · 캘린더 점 · 모바일 위 · 아래 줄 · 아이콘 목록 · 메뉴 '리포트 · 내역' 한 줄 · ListRow 배지 맨 앞 · [처음 설정] 첫 로그인만 · 일반 데스크톱 패턴.
- v1.0 (2026-11-29): 첫 판. 기준 문서(11/18~27) 결정 + 1644 측정 + D1~D7 확정.
