---
name: IRIS 콘솔
version: 0.4.0
design-system: IRIS 디자인 시스템 v1.0 (iris-ds)
mode: light   # 다크 모드는 범위 밖
source: Claude Design 프로젝트 'prototype-dev/iris-console-v0.4.0.html' (값의 유일한 출처 = iris-ds/iris-tokens.css)
colors:
  # 기본 색 (Atomic) — 화면에서 직접 쓰지 않음
  iris-white: "#FFFFFF"
  iris-ink-900: "#171719"
  iris-ink-700: "#37383C"
  iris-gray-600: "#46474C"
  iris-gray-500: "#70737C"
  iris-gray-150: "#EAEBED"
  iris-gray-100: "#F4F4F5"
  iris-gray-75: "#F7F7F8"
  iris-gray-50: "#FAFAFB"
  iris-blue-500: "#005EEB"
  iris-red-600: "#C11717"
  iris-orange-700: "#A85000"
  iris-orange-400: "#FF9200"
  iris-pink-100: "#FDE2EA"
  # 의미 색 (Semantic) — 화면 · 부품은 이것만 씀
  color-text-primary: "#171719"
  color-text-secondary: "rgba(55, 56, 60, .74)"
  color-text-placeholder: "rgba(55, 56, 60, .61)"
  color-text-disabled: "rgba(55, 56, 60, .28)"
  color-text-on-primary: "#FFFFFF"
  color-text-accent: "#005EEB"
  color-text-danger: "#C11717"
  color-text-warning: "#A85000"
  color-bg-page: "#F4F4F5"
  color-bg-surface: "#FFFFFF"
  color-bg-subtle: "#F7F7F8"
  color-bg-row-hover: "#FAFAFB"
  color-bg-row-selected: "#F7F7F8"
  color-bg-disabled: "#F4F4F5"
  color-bg-dim: "rgba(23, 23, 25, .40)"
  color-fill-neutral: "rgba(112, 115, 124, .08)"
  color-fill-nav-selected: "rgba(112, 115, 124, .10)"
  color-fill-assistive: "rgba(112, 115, 124, .12)"
  color-fill-hover-layer: "rgba(112, 115, 124, .05)"
  color-line-divider: "rgba(112, 115, 124, .12)"
  color-line-default: "rgba(112, 115, 124, .16)"
  color-line-control: "rgba(112, 115, 124, .28)"
  color-line-strong: "#171719"
  color-line-focus: "#005EEB"
  color-focus-ring: "rgba(0, 94, 235, .12)"
  color-action-primary: "#005EEB"
  color-action-negative-bg: "rgba(193, 23, 23, .08)"
  color-action-negative-text: "#C11717"
  color-selected-bg: "rgba(0, 94, 235, .08)"
  color-selected-bg-strong: "rgba(0, 94, 235, .10)"
  color-selected-line: "#005EEB"
  color-status-danger-bg: "rgba(193, 23, 23, .08)"
  color-status-danger-text: "#C11717"
  color-status-warning-bg: "rgba(255, 146, 0, .12)"
  color-status-warning-text: "#A85000"
  color-status-success-bg: "rgba(0, 150, 50, .08)"
  color-status-success-text: "rgb(0, 122, 41)"
  color-status-neutral-bg: "rgba(112, 115, 124, .08)"
  color-status-neutral-text: "rgba(55, 56, 60, .74)"
  color-notice-info-bg: "rgba(0, 94, 235, .08)"
  color-notice-danger-bg: "rgba(193, 23, 23, .08)"
  color-notice-warning-bg: "rgba(255, 146, 0, .10)"
  color-notice-neutral-bg: "#F7F7F8"
typography:
  font-family-sans: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
  font-family-serif: "Noto Serif KR, Nanum Myeongjo, serif"   # 부고장 내용에만
  text-display:          { size: 28px, weight: 700, line-height: 38px }
  text-title-1:          { size: 24px, weight: 700, line-height: 32px }
  text-title-2:          { size: 20px, weight: 700, line-height: 28px }
  text-title-3:          { size: 18px, weight: 700, line-height: 26px }
  text-title-3-semibold: { size: 18px, weight: 600, line-height: 26px }
  text-tab-large:        { size: 17px, weight: 700, line-height: 24px }
  text-heading:          { size: 16px, weight: 700, line-height: 24px }
  text-body-strong:      { size: 16px, weight: 600, line-height: 24px }
  text-nav:              { size: 16px, weight: 500, line-height: 24px }
  text-body:             { size: 16px, weight: 400, line-height: 24px }
  text-label-emphasis:   { size: 14px, weight: 700, line-height: 20px }
  text-label-strong:     { size: 14px, weight: 600, line-height: 20px }
  text-label-medium:     { size: 14px, weight: 500, line-height: 20px }
  text-label:            { size: 14px, weight: 400, line-height: 20px }
  text-count:            { size: 12px, weight: 600, line-height: 20px }
  text-caption:          { size: 12px, weight: 600, line-height: 16px }
spacing:
  space-2: 2px
  space-4: 4px
  space-6: 6px
  space-8: 8px
  space-12: 12px
  space-16: 16px
  space-20: 20px
  space-24: 24px
  space-32: 32px
  space-40: 40px
  space-48: 48px
  space-64: 64px
  space-80: 80px
rounded:
  radius-xxs: 2px
  radius-badge-s: 4px
  radius-xs: 5px
  radius-sm: 6px
  radius-md: 8px
  radius-lg: 10px
  radius-xl: 12px
  radius-2xl: 16px
  radius-full: 9999px
size:
  size-control-l: 48px
  size-control-m: 40px
  size-control-s: 32px
  size-control-xs: 28px
  size-check: 20px
  layout-snb: 240px
  layout-topbar: 64px
  layout-calendar: 412px
  layout-main-padding: 24px
  layout-modal-s: 480px
  layout-modal-m: 560px
  layout-modal-l: 640px
  modal-pad-x: 24px   # v1.0.17x 창 안 좌우 기준선 하나
  layout-bottombar-inset: 56px   # v1.0.17r 카드형 아래 띠 = 24 + 32
typography-roles:   # v1.0.17a — 부품 · 화면은 이 이름을 씀(값은 위 단계를 가리킴)
  text-role-page-title: text-title-1
  text-role-panel-title: text-title-2
  text-role-card-title: text-title-3
  text-role-section: text-heading
  text-role-row-title: text-body-strong
  text-role-table-head: text-label-strong
  text-role-body: text-body
  text-role-label: text-label
  text-role-badge: text-caption
  text-role-btn-l: text-body-strong
  text-role-btn-m: text-label-strong
  text-role-tab: text-body-strong
  text-role-chip: text-label-medium
  text-role-empty-title: text-body-strong
  text-role-empty-desc: text-label
  text-role-toast: text-label
states:   # v1.0.17z — 투명 부품의 마우스 올림 · 누름
  icon-button-hover: color-fill-assistive   # rgba(112,115,124,.12)
  icon-button-pressed: color-line-default   # rgba(112,115,124,.16)
  text-button-assistive-hover: color-fill-neutral   # .08
  row-hover: color-bg-row-hover
  row-selected: color-selected-bg
elevation:
  shadow-none: none
  shadow-floating: "0 8px 24px rgba(23, 23, 25, .12)"
  shadow-knob: "0 1px 2px rgba(23, 23, 25, .24)"
---

# IRIS 콘솔 DESIGN.md

이 파일은 "언제 · 왜"만 적습니다. 값은 위 머리말과 `iris-ds/iris-tokens.css`, 부품의 정확한 속성은 `iris-ds/contracts/{부품}.md`에 있습니다.
근거 표시: **[확정 날짜]** = 사용자가 정한 것 · **[토큰]** = 토큰 파일 주석 · **[계약]** = 부품 계약 · **[관찰]** = 한두 화면에서만 본 것(규칙 아님) · **[확인 필요]** = 아직 안 정함.

## Overview
- IRIS 콘솔은 회사가 임직원 · 거래처의 경조사(부고 · 결혼 등)를 접수하고, 화환 · 부고장 · 안내 문자를 보내는 **업무 도구**입니다. 인상은 **차분하고 정돈된, 할 일이 먼저 보이는** 화면입니다. 슬픈 일을 다루므로 장식 · 강한 색을 쓰지 않습니다. [확정 11/29 v3.9 기준]
- 쓰는 사람은 세 역할: **대표 · 관리자**(전체 처리 · 설정)와 **일반**(내 신청만). 일반 계정 화면도 대표 · 관리자와 같은 폭 · 같은 틀입니다. [확정 12/1 P08]
- 고정 결정: **돈 기능 없음**(경조금 · 부의금 · 축의금 · 송금 · 계좌 · 이체 · 입금 · 지급 글과 기능 없음, 서류 · 약관만 예외). **라이트 모드만**. 모바일(390)은 12/6에 v3.9 모바일 기준으로 들어감. 장례식장은 기존 API 검색만(직접 입력 없음). [확정 11/29 · 12/1]
- **권한**: 대표와 관리자는 할 수 있는 일이 같고 범위는 전 본부예요. 일반 임직원은 자기 경조사 신청 · 거래처 화환 보내기를 하고 관리자 승인 뒤 진행돼요. 대표는 회사당 1명, 계약 때 정해져요. [확정 12/4 · 기능 명세 4장 · D25 · D30 · v3.9 역할별 권한 비교]
- **말(용어)**: 화환 리본은 두 줄 — **오른쪽 리본 = 인사말**(12자), **왼쪽 리본 = 보내는 사람 이름**(설정 '화환 리본' 카드 · 등록 2단계 · 상세 · 확인 창 모두 같은 말, '리본 문구' · '리본 인사말' 안 씀) [확정 12/4 RB2], 회사 · 보내는 사람 = '보내는 사람 이름', 회사가 카드마다 정한 한도 = '월 사용 한도'(카드사 한도와 다름). 문장 끝은 '~요'. [확정 12/4 R01 · L01 · A2-1]
- 기준 화면 = v3.9. 차이는 v4.0의 개선(토큰 · 접근성 · 버그 수정 · IRIS 창)과 사용자가 정한 통일 규칙만 둡니다. 1~4px 차이는 쫓지 않고, 보이는 차이(빠진 것 · 글 · 버튼 · 색 · 아이콘 · 5px 이상)는 맞춥니다. [확정 11/29]

## Colors
- 화면 · 부품은 의미 색(`--color-*`)만 씁니다. 기본 색(`--iris-*`)과 # · rgba 직접 입력은 쓰지 않습니다. [토큰] (새 Semantic 이름 대응은 `docs/token-decisions.md`)
- **파랑(주 색)은 행동에만**: 파랑 채움 버튼은 화면당 주 행동 1개. 예외는 장례식장 [검색]과 로그인 [인증번호 받기]가 켜졌을 때(칸을 맞게 채우면 파랑 채움 + 흰 글). 왼쪽 메뉴 [경조사 등록 / 신청]은 모든 화면 공통이라 셈에서 뺍니다. [확정 12/1 P01 · 12/3 P17]
- **상태 색은 세 가지만**: 빨강 = 실패 · 위험 · 반려, 주황 = 승인 필요 · 조치 필요, 초록 = 완료(배지에서는 완료만). 나머지 상태는 회색. [토큰 '상태 3가지만']
- 안내 상자는 네 가지(정보 파랑 · 위험 빨강 · 주의 주황 · 일반 회색)만. [토큰]
- **상태 색**: 투명한 부품에 마우스를 올리면 흰 바탕에서도 보여야 해요 — 아이콘 버튼 올림 12% · 누름 16%, 회색 텍스트 버튼 올림 8% · 누름 12%, 목록 줄 올림 `color-bg-row-hover`, 고른 줄 `color-selected-bg`. 5%(`color-fill-hover-layer`)는 안 보여서 아이콘 버튼에 쓰지 않아요. [확정 12/4 K02 · v1.0.17z]
- 선은 회색 알파 세 단계: 줄 사이(divider) · 구역 · 테두리(default) · 입력칸(control). 고른 탭 밑줄만 검정 2px. [토큰]

## Typography
- 글자 단계는 토큰의 단계만 씁니다(12px 미만 없음, 13 · 15 · 17px 임의 값 없음 — 17은 설정 탭 `text-tab-large`만). [토큰]
- **부품 · 화면은 역할 토큰(`--text-role-*`)을 써요**(값은 위 단계를 가리킴). 역할 → 단계: 페이지 제목 title-1 · 창 · 상세 패널 제목 title-2 · 카드 제목 title-3 · 칸 제목 heading · 줄 · 표 제목 body-strong · 표 머리 label-strong · 본문 · 값 body · 이름표 · 보조 설명 label(회색) · 배지 caption · 버튼 L body-strong / M · S label-strong · 탭 body-strong · 빈 상태 제목 body-strong · 설명 label. [확정 12/1 밤 '글자 위계 정리' · A1 점검 12/2 · v1.0.17a]
- 부제가 제목보다 크거나 굵으면 안 되고, 값이 이름표보다 작으면 안 됩니다. 한 카드에 굵은 글(600 이상)이 많으면 위계가 안 보이므로 줄 제목만 굵게. [확정 12/1 밤]
- 명조(serif)는 부고장 내용에만. [토큰]
- 문장 끝 말투는 **콘솔 글 전부 '~요'**(창 제목 · 본문, 칸 설명, 오류 · 빈 상태, 띠, 처리 기록, 설정 설명, 로그인 · 오류 화면). 바꾸지 않는 곳: 받는 사람이 보는 글(부고 문자 · 부고장 본문 · 견본 인사말)과 약관 · 개인정보 처리방침 본문. [확정 12/4 A2-1 · F2 · PC3]

## Layout & Spacing
- 1600×1000이 기준 확인 폭. 왼쪽 메뉴 240, 위 줄 64, 본문 바깥 여백 24. 본문 카드 폭은 캘린더가 열리면 x 264~1164, 닫히면 264~1492. [토큰 · 확정 12/1 P08]
- **2단 배치(입력 + 요약)는 위 끝을 맞춥니다**(1600에서 y 176). [확정 12/1 P02]
- **설정 카드는 본문을 꽉 채움**(좌우 24/24, 최대 폭 없음), 카드 안쪽 32, 카드 사이 24, 줄 높이 56/72. [확정 12/1 P07]
- **페이지 카드 사이는 모든 화면 24 하나**(`--layout-card-gap`) — 홈 · 리포트 · 결제 내역 · 설정 · 등록/보내기 폼 · 크게 보기. 쌓는 칸 gap으로만 정하고 카드 margin은 쓰지 않음. 띠(Notice)가 끼면 띠 위아래도 24. 가로(목록 ↔ 상세)는 16. [확정 12/4 PC1]
- **주문 요약 합계는 '결제 예정 금액' 한 줄**(경조사 등록 · 화환 보내기 · 확인 창 같음). 값이 아직 없으면 그 줄에만 안내, 항목 줄은 '—'. [확정 12/4 PC2 · PC4]
- **경조사 종류는 MVP에서 부고 · 결혼 둘만**(회갑 · 출산 · 칠순 · 돌 · 근속 없음). 화면 말은 '경사' 대신 '결혼'. 관계 칩은 복지 정책 줄과 한 목록 — 부고: 부친 · 모친 · 배우자 · 자녀 · 배우자 부친 · 배우자 모친 · 조부모 · 형제자매 / 결혼: 본인 · 자녀 · 형제자매. 관계를 고르면 휴가 · 기본 화환 · 금액은 복지 정책 값, 정책이 지원하지 않으면 [다음]을 막고 [문의하기]. [확정 12/6 UXB1]
- **일반 계정은 자기 것만**: 리포트 · 결제 내역 · 활동 로그 · 임직원 · 남의 경조사 · 거래처 관리 화면은 어느 길로 와도 403('회사 전체 기록은 대표 · 관리자만 볼 수 있어요'). 일반 찾기 범위 = 내 신청 · 내 화환 요청 · 거래처, 캘린더 = 내 일정. [확정 12/6 UXB2]
- **알림은 누르면 그 건 상세로**, 신청 · 화환 승인 요청 · 승인 · 반려 · 서류 요청 · 서류 제출 · 마감 2시간 전에 상대 역할에 알림이 생김. [확정 12/6 UXB3]
- **승인도 확인 창**('승인할까요?' · 나가는 것 · 결제 수단 · 금액), 결제 · 발송 없는 승인은 바로. 처리할 일 줄 버튼은 '보기 ›'. 승인 대기 건에는 마감 안내 — 결혼: 예식 1시간 전 도착 · 전날 17:00 마감, 부고: '승인되면 3시간 안에 빈소에 도착해요'(발인까지 3시간 안 남으면 문의). [확정 12/6 UXB4]
- **이력**: 임직원 상세 = 그 사람 모든 경조사, 같은 사람 · 같은 종류가 있으면 '같은 경조사가 이미 있어요' 띠(상세 · 신청 1단계). [확정 12/6 UXB5 · UXB8]
- **말 하나로**: 받는 분 · 탭 '처리 중 · 완료' · 진행 단계 '신청 · 승인 · 진행 · 완료'(서류 대기는 배지) · 안 낸 서류 버튼은 서류 이름('청첩장 올리기') · 승인 전 내 신청은 [수정] + '신청 취소'. [확정 12/6 UXB6]
- **모바일(390 폰 틀)**: 모든 역할이 '내 신청' 화면, '나' = 로그인한 사람. 관리 기능은 'PC에서 써 주세요' 안내(설정은 보기만). 아래 탭 4개(홈 · 경조사 신청 · 거래처 발송 · 설정)는 틀 맨 아래 고정, 입력 · 상세 화면에서는 숨김. 고르기 · 확인 · 찾기 · 필터 · 날짜 · 시각은 모두 아래 시트 한 모양(손잡이 36×4 · 위 모서리 16 · 좌우 20 · 뒤 어둡게 · 아래 띠 버튼 꽉 · 끌어 내리기 / 뒤 누르기 / Esc로 닫기). 토스트는 아래 탭 줄 위 16. 아래 띠: [이전] 96 + 오른쪽 버튼 나머지 폭, [이전] 없으면 꽉. [확정 12/6 QM1 · Q42b · Q43a~c · Q44 · QM2]
- **튜토리얼**: 역할별 3장(대표 · 관리자: 홈 처리할 일 → 경조사 등록 → 승인 / 일반 · 모바일: 경조사 신청 → 홈에서 진행 확인 → 서류 나중에). 한 장 = 단순 화면 그림(회색 막대 + 실제 부품 하나에 강조 링) + 제목 한 줄(16자 안 · '~요') + 설명 한 줄(30자 안). 점 3개, [건너뛰기] · [이전] · [다음]/[시작하기]. 모든 장 같은 높이(PC 창 480 · 모바일 아래 시트). 첫 로그인에 한 번만 자동, 다시 보기는 가이드 · 설정 › 도움. [확정 12/6 TUT1]
- **화면 클래스는 배치만**: 바탕 · 테두리 · 모서리 · 그림자 · 글자 · 색은 모두 부품(components/*.js가 만드는 클래스)이 가짐. 화면 클래스에는 display · flex/grid · gap · margin · padding · 크기 · 위치만. 검사: `tools/check-overrides.py` 5번 '화면 클래스가 직접 가진 모양 규칙' = 0. 부품 62개(12/6 새: Card · Section · Text · InfoBox · Preview · AuthLayout · ErrorState · SetupCard · ResultCard · Tutorial · GuidePanel · AppShell). [확정 12/6 CMP1~4]
- **WDS(원티드 디자인 시스템) 없음**: 콘솔 · 디자인 시스템 · 문서 어디에서도 WDS 파일 · 토큰 · 클래스 · Wanted Sans 글꼴을 부르지 않음. 부품 JS 머리의 'Based on Wanted Montage (montage-web) · MIT License' 한 줄과 LICENSE-montage.txt는 동작 코드 출처 표기라 남김(MIT 조건). [확정 12/6 WDS1~2]
- **홈 '처리할 일'은 한 줄**: [상태 배지] 제목 ··· D-day [행동 버튼]. 행동 버튼은 테두리 S — 승인 대기 · 화환 승인 요청 = [승인하기](바로 승인 확인 창 → 승인), 서류 대기 = [서류 요청](서류 요청 창). 배지 · 제목 · D-day를 누르면 상세(ListRow `split`: 제목 칸과 행동 버튼이 따로 눌림, 버튼 안에 버튼 없음). '보기' 같은 이동만 하는 버튼은 두지 않음. 두 번째 줄 설명 · 날짜 · 마감 시각은 두지 않음(상세에서). D-day는 화환 승인 요청 = 승인 마감 날, 경조사 = 발인 · 예식 날 기준, 오늘 · 내일만 빨강, 지난 건은 비움, 가까운 순. 줄 높이 56. [확정 12/6 HOME1 · BTN1]
- **카드 안 목록 줄은 안쪽 0 · 글은 카드 기준선**(홈 · 목록 24, 설정 32, 알림 판 20, 모바일 20). 줄 안쪽 좌우 16(`--inset`)은 아래 시트 고르기 목록에서만. 올림 바탕 · 손가락 커서 · 포커스 링은 누를 수 있는 줄에만(ListRow press · Table `row--press`), 누를 수 없는 줄은 바탕 변화 없음. [확정 12/6 PAD1 · PAD1b]
- **목록 날짜 값은 한 굵기**: 일정 · 도착 · D-day 칸 값은 모두 14/700(D-3이든 6/14든 같음). 다가오는 날 검정, 지난 날 · 끝난 건 · 서류 대기는 보조 회색, 홈 처리할 일에서 오늘 · 내일만 빨강. [확정 12/7 FIX4]
- **복지 정책 '기본 화환'은 표 밖 따로 묶음**: 관계 표(관계 · 지원 · 경조 휴가)는 관계 줄만. 기본 화환은 모든 관계에 같은 카드 단위 설정이라 표 아래 Section `apart`(표와 사이 32, 선 없음)로 둠. 머리 '기본 화환'(16/700) · 오른쪽 끝 테두리 S [변경](= 카드 머리 [수정]) · 값 줄 '근조 3단 화환 · ₩120,000' + 보조 '모든 관계에 같은 화환을 보내요'. 화환 사진 없음. 일반 계정은 [변경] 없음. [확정 12/7 FIX5 · FIX4 표 줄 방식 폐기]
- **튜토리얼 다시 보기는 눈에 띄는 한 줄**: 아이콘 상자 + '튜토리얼 다시 보기'(16/600) + '화면 3장 · 1분' + ›, 줄 전체 누르기. '들어올 때마다 튜토리얼 보기' 스위치는 그 아래 별도 줄(검정 글). PC 가이드 · 모바일 설정 › 도움 같음. [확정 12/7 FIX4]
- **올림 바탕은 언제나 글 뒤**: 누를 수 있는 줄은 쌓임 맥락(isolation) 안에서 바탕 · 초점 링을 글 뒤(z −1)에 그림 — 올렸을 때 배지 · 제목이 흐려지면 안 됨. [확정 12/7 FIX4b]
- **'시각' 대신 '시간'**: 시간 칸 안내 '시간 선택', 이름표 '발인 시간 · 도착 시간', 시트 '시간 고르기'. Select가 비어 있을 때 안내 글은 TextField 자리표시와 같은 색(rgba(55,56,60,.61)), 고르면 검정. [확정 12/7 TIME1]
- **법인카드 표 '이번 달 사용'은 두 줄**: 윗줄 사용 금액 14/600 검정(고정폭 숫자, 줄바꿈 금지) · 아랫줄 '한도 ₩…' 보조 회색. 두 카드 줄 높이 64로 같음. 용도는 길면 말줄임 + 잘릴 때만 Tooltip. [확정 12/7 FIX6]
- **표 안 ⋯ 메뉴는 칸이 자르지 않음**: 행동 칸은 overflow를 두지 않고, 메뉴는 Popover `place="below-end"`(버튼 아래 4 · 오른쪽 끝 맞춤, 아래 공간 없으면 위). 버튼 aria-expanded. [확정 12/7 FIX6]
- **법인카드 삭제**: 확인 창 '… 카드를 삭제할까요?' + '지난 결제 내역은 남고, 앞으로 이 카드로는 화환을 결제할 수 없어요. 되돌릴 수 없어요.' + [취소] [삭제](위험 버튼). 기본 카드면 '기본 카드예요. 삭제하면 …이 기본 카드가 돼요.' 한 장만 남으면 메뉴 '카드 삭제' 꺼짐 + 보조 글 '카드가 한 장뿐이라 삭제할 수 없어요'. 삭제 · 기본 바꾸기 모두 토스트 + 활동 로그. 확인 창은 콘솔 어느 화면에서나 뜸(전에는 설정에서 안 뜸). [확정 12/7 FIX6b]
- **파랑 채움 예외: 거래처 화환 발송 [+ 화환 보내기]**: 이 화면의 핵심 행동이라 늘 파랑 채움(primary L 48). 오른쪽 상세의 [승인하기](파랑)와 같이 보여도 됨(사용자 승인 12/7). 대표 · 일반 같음. 모바일 머리 [화환 보내기]도 파랑. [확정 12/7 FIX7]
- **주소 · 장소 칸은 모두 [검색] 하나**: 주소 = 읽기 전용 칸(돋보기, 칸 눌러도 열림, 자리표시 '도로명 · 건물명 · 지번') + [검색](늘 켜짐, 파랑) → '주소 검색' 창/시트 → '(우편번호) 도로명 주소', 아래 '상세 주소'. 장소(장례식장 · 예식장) = PlaceSearchField + [검색](글을 쳐야 켜짐), 못 찾으면 [주소로 검색] · [문의하기]. 버튼은 모두 같은 Button L(PC 96×48 · 좌우 20 / 모바일 60×48 · 좌우 16), 칸과 사이 8. 화면 읽기 이름 '<칸 이름> 검색'. '주소 찾기' 글자 0, 손으로 주소를 치는 칸 0. 적용: 거래처 추가 · 정보 수정 기본 배송지, 회사 정보 본사 주소, 화환 보내기 배송 주소(PC · 모바일), 일정 추가 장소, 장례식장 · 예식장(PC · 모바일). [확정 12/7 FIX8 · FIX9]
- **필수 점은 이름표 글 가운데**: 빨강 점(4×4)은 이름표 글 바로 뒤 사이 4, 세로 = 글 줄 가운데(이름표 부품 한 곳에서 align-items:center). 보조 글은 점 뒤 8. 콘솔 전체 |점 중심 − 글 중심| ≤ 0.5. [확정 12/7 FIX10]
- **등록 중에도 부고장 바로 고치기**: 경조사 등록 2단계 부고장 [변경] = 상세와 같은 '부고장 초안 수정' 창(상주 · 고인 · 빈소 · 발인 · 보내는 사람 이름 · 안내 문구 · 추가 수신인). 저장하면 2단계 카드 · 확인 창 · 상세에 이어짐. '등록 뒤 상세에서' 토스트 0. [확정 12/7 FIX10]
- **완료 카드 위 · 아래 안쪽**: ResultCard PC 40 / 40, 모바일 32 / 32(아이콘 위 · 버튼 아래). [확정 12/7 FIX10]
- **펼치기 · 접기 버튼 한 모양**: TextButton(검정) + 글 + 오른쪽 꺾쇠 16(사이 4). 닫힘 'n건 더 보기 · 더 입력하기 (선택) · 자세히 · 받는 사람 보기' + 아래 꺾쇠, 열림 '접기' + 위 꺾쇠. 올리기 화살표(#i-up)는 파일 올리기에만. aria-expanded 필수. 카드 아래 [더 보기]는 가운데 · 32 높이 · 마지막 줄과 4 · 카드 아래 20. [확정 12/7 FIX11]
- **주석은 코드를 먹지 않게**: 줄 중간 설명은 /* */, // 는 줄 맨 끝에만. check-overrides 6번 '주석에 묻힌 코드' 0이어야 PASS(12/7 홈 [더 보기] · 복지 정책 [수정]이 이것 때문에 고장 났었음). [확정 12/7 FIX11b]
- **프로필 창 = 보기 + 로그아웃만**: 왼쪽 아래 [내 계정] → 아바타 · 이름 직함 · 역할 · 본부 / 휴대폰 번호 / 로그인 방식 '휴대폰 인증' / [로그아웃](확인 창 → 로그인 화면). '내 계정 설정' 없음, 카카오 로그인 없음. 대표 · 관리자 · 일반 같음, 모바일에는 프로필 영역 없음. [확정 12/7 FIX12]
- **브라우저 기본 말풍선(title 속성) 쓰지 않음** — 잘린 글에만 IRIS Tooltip. [확정 12/4 PC2]
- **일반 계정 폭 = 대표 · 관리자 폭.** [확정 12/1 P08]
- 여백은 4 단위(+2 · 6)만. 임의 여백(예: 13px, 가운데 740 폭) 없음. [토큰 · 확정 12/1]
- **창(Modal) 안 좌우 기준선은 24 하나**(`modal-pad-x`): 제목 · 본문 · 버튼 줄 · 닫기 ✕ 아이콘 끝이 같은 x. 창마다 본문 여백을 따로 덮어쓰지 않아요. 제목 위 24 · 제목→본문 20 · 본문→버튼 줄 24 · 버튼 줄 위아래 16(640 창만 24, v3.9). [확정 12/4 M02 · v1.0.17x]
- **아래 고정 띠**: 설정 카드 화면의 띠는 글 시작 · 버튼 끝을 카드 안 글과 같은 x에(`layout-bottombar-inset` 56). [확정 12/4 F3]
- **표 · 목록**: 머리와 모든 줄이 같은 칸 격자를 써요(줄마다 글 폭으로 칸을 정하지 않음). 선은 줄 사이에만, **선은 줄이 그려요**(부모 그림자로 그리면 줄 올림 바탕에 가려 사라짐). [확정 12/4 C04b · H01]
- 상세 패널은 임직원 · 거래처 · 조직 440 고정, 경조사 · 화환은 목록:상세 = 4:6. [토큰]

## Elevation & Depth
- 카드 · 패널은 그림자도 테두리도 없음(흰 카드 + 회색 바탕으로만 나눔). [토큰]
- 떠 있는 것(층 · 창 · 떠 있는 캘린더)만 `shadow-floating`. 쌓임 순서: 고정 띠 < 위 줄 < 떠 있는 캘린더 < 층 < 창 < 토스트. [토큰]
- 테두리는 레이아웃이 흔들리지 않게 안쪽 그림자로 그립니다(`border-control` · `border-selected` · `border-focus`). [토큰]

## Shapes
- 모서리는 높이에 맞춥니다: 48 = 12, 40 = 10, 32 = 8, 28 = 6. 카드 · 창 · 상세 패널 · 입력칸 = 12. [토큰]
- 스위치 40×24(콘솔 전체 한 크기). [확정 12/1 X06]

## Components
정확한 속성은 계약 파일에 있습니다. 여기서는 고르는 법만.
- **버튼 고르기**: 주 행동 = `Button`(파랑 채움, 화면당 1개) · 보조 행동 = `Button` 테두리 · 이동 · 약한 동작 = `TextButton`(**검정 글 14/600**, 이동이면 끝에 '›'(같은 색), 지우기 · 해제 · 되돌리기는 회색 assistive, 위험은 빨강. 파랑 글 텍스트 버튼은 쓰지 않음 — 파랑은 채움 버튼 · 고른 칩 · 초점 링에만) · 아이콘만 = `IconButton`(화면 읽기 이름 필수). 입력처럼 보이는 동작(예: 회사 정보 '입력')은 텍스트 버튼이 아니라 빈 상태 + [등록하기]로. [확정 12/1 P11 · 12/3 U01 · **12/6 BTN1: 글자 버튼 파랑 → 검정**] → `contracts/Button.md` · `TextButton.md` · `IconButton.md`
- **고르기**: 목록에서 하나 = `Select`(IRIS 직접 그린 목록, 브라우저 기본 select 금지) · 2~4개 한눈에 = `SegmentedControl` 또는 `RadioCard` · 줄 목록 = `RadioRow` · 여러 개 = `Checkbox` · 켜고 끄기 = `Switch`. [확정 12/1 P03] → `contracts/Select.md` 등
- **장례식장**: `PlaceSearchField` — 칸 + [검색](켜지면 파랑 채움), 결과는 칸 아래 목록(창 · 두 번째 검색 줄 없음), 고른 뒤 흰 칸 + ✕ + '호실 (선택)'. 근조 화환 배송지도 이 칸. 축하만 주소 + [주소 찾기]. [확정 12/1 P01]
- **기간**: `PeriodFilter` 한 부품(임직원 경조사 진행 중 기본 '전체', 완료 '최근 3개월'). [확정 12/1 P04]
- **창**: `Modal` 폭 480 · 560 · 640만. 버튼 줄 위 선은 끝에서 끝. Esc로 닫힘 · 포커스 갇힘 · 닫으면 연 버튼으로 돌아감. [확정 11/30 Q22 · 12/1 X02 · Q27]
- **빈 상태**: `EmptyState` 세 크기 — 기본(카드 안 하나: 아이콘 · 제목 · 설명) · 작은(패널 · 알림 · 찾기) · 한 줄(캘린더 빈 날처럼 좁은 목록: 회색 글 한 줄 '일정이 없어요'). 아이콘 = 그 목록이 속한 메뉴의 아이콘(왼쪽 메뉴 · 가이드 바로가기와 같은 것). 표 머리 없음, 머리에 같은 버튼이 있으면 빈 상태 안 버튼 없음. 데이터가 하나도 없을 때 '기간 초기화 · 조건 지우기'를 보이지 않음. [확정 12/2 P12 · 12/4 E01 · K01]
- **알림 · 토스트**: `Toast` — 화면 아래 가운데, 높이 48, 좌우 안쪽 여백 같게(버튼 있으면 버튼 글 오른쪽까지 같게). [확정 12/1 밤 · A2-1 진행 중] → `contracts/Toast.md`
- **입력 화면 아래 띠**: '필수 n개 남았어요' + 빈 칸 이름 밑줄 바로가기(3개 + 외 n개). 파랑 [입력] 버튼을 줄줄이 두지 않아요. 접고 펴는 줄('더 입력하기 ⌄' · '접기 ⌃' · 2단계 [변경 ⌄])은 회색 텍스트 버튼. 2단계는 꼭 볼 것(화환 상품 · 배송지, 부고 받는 사람)만 펼치고 나머지는 한 줄 요약으로 접음. [확정 12/4 E02 · F4]
- **보내기 전 확인**: 발송 · 결제가 바로 일어나는 버튼은 '이대로 보낼까요?' 창(누구 · 무엇 · 받는 사람 수 · 금액)을 먼저 띄움. 못 찾았을 때는 다음 길을 둠(임직원 → [임직원 불러오기], 장례식장 → [주소로 찾기] · [문의하기]). [확정 12/4 UX01 · UX03 · UX04]
- **고르기 + 보기**: 고르는 표시(라디오)와 '크게 보기' 같은 보기 버튼을 붙여 두지 않음 — 라디오는 왼쪽, 보기는 설명 아래(`RadioRow`, 부고장 테마). [확정 12/4 T01]
- **요약 숫자**: 누르지 않는 요약은 정보형 `StatTile`(회색 상자 · 숫자 24/700 · 아래 한 줄). 숫자 하나에 카드 하나를 쓰지 않음. [확정 12/4 C03]
- **경고**: 문제는 문제가 있는 줄에서(상태 배지 + 그 줄 행동). 같은 말을 화면 맨 위 큰 띠로 한 번 더 두지 않음. [확정 12/4 C02]
- **긴 글**: `Tooltip`은 잘린 칸에만. [확정 11/30 Q28]
- **진행 표시**: `ProgressSteps` — 단계 사이 '›'(부고장 보내기 · 경조사 등록/신청 · 화환 보내기 같은 모양). [확정 12/1 X07 · 12/3 U04]
- 전체 목록: `iris-ds/index.md`

## Do's and Don'ts
실제로 있었던 실수를 반례로 둡니다.
- Don't: 부품 덮어쓰기 — `!important`, 화면 구역 · 다른 부품 클래스로 부품의 모양 속성(색 · 글자 · 여백 · 크기 · 모서리 · 선 · 그림자)을 직접 바꾸기, 같은 선택자 · 같은 속성을 뒤에서 다시 쓰기, 화면 인라인에 모양 값 넣기. Do: 부품 변형(prop · modifier 클래스)을 붙이거나, 부품이 읽는 **변형 토큰**(예 `--btn-h`, `--card-p`, 각 계약 '변형 토큰' 표) 값만 바깥에서 정함. 인라인은 자리 잡기(position · margin · gap · flex 배치)만. 검사: `python3 tools/check-overrides.py` → PASS(4가지 모두 0). [확정 11/29 · 12/4 OVR1~9, 1600 화면 20곳 전후 사진 바뀐 점 0]
- Don't: 브라우저 기본 `<select>`. Do: IRIS `Select`. [확정 12/1 P03]
- Don't: 카드 제목과 바로 아래 부제에 같은 문장, 한 화면에 같은 문장 두 번. [확정 12/1 · A1 점검]
- Don't: 가로선 두 줄 겹침, 마지막 줄 아래 선. Do: 선은 줄 사이에만. [확정 12/1 P06 · X09]
- Don't: 썸네일을 한 줄에만 두거나 장식용 그림. [확정 11/30 Q20j]
- Don't: 가운데 740 폭 같은 임의 폭. Do: 264~1164 / 1492 규칙. [확정 12/1 P07 · P08]
- Don't: 빈 화면에 '기간 초기화 · 조건 지우기', 빈 상태 안에 머리와 같은 버튼. [확정 12/2 P12]
- Don't: 파랑 채움 버튼 두 개 이상(같은 행동을 두 번 포함). [확정 12/1 · A1 점검]
- Don't: v3.9에서 열리지 않는 창에 새 버튼을 만들어 연결. Do: 정의만 두고 문서에 적음. [확정 11/30 Q14 바로잡기]
- Don't: 돈 관련 글 · 기능(배송 문제 · 발인 후 안내 포함). [확정 11/29 · 11/30 Q02 · Q03]
- Don't: 부모 그림자로 목록 맨 위 선 그리기(줄 올림 바탕에 가려 사라짐). Do: 첫 줄이 위 선을 그림. [12/4 H01]
- Don't: 창마다 본문 여백을 따로 덮어쓰기(제목 24 · 본문 20처럼 4 어긋남). Do: `modal-pad-x` 하나. [12/4 M02]
- Don't: 흰 바탕에서 안 보이는 마우스 올림(5%). Do: 12% / 16%. [12/4 K02]
- Don't: 파랑 [입력 ›]을 한 띠에 여러 개 · 빈 날에 아이콘 · 제목 · 설명이 든 큰 빈 상태 · 숫자 한 줄과 막대 하나뿐인 카드 · 맨 위 경고 띠 + 줄 배지로 같은 말 두 번 · 고름 표시 옆에 '크게 보기'. [12/4 E02 · K01 · C03 · C02 · T01]
- Don't: '대표만' 같은 정책과 다른 권한 글. Do: 권한 글은 기능 명세 4장 · 역할별 권한 비교 창과 같게. [12/4 PM1]
- [확인 필요] 부고 받는 사람 기본값(지금 사내 전체 · 거래처 전체 — 회사 정책 필요) · 배송 사진 빈 상태 아이콘(사진 아이콘 없음) · 설정 › 캘린더를 닫을 수 있게 할지(지금은 항상 열림) · '일정 수정' · '담당자 지정' 창을 만들지(v3.9에서 열리지 않음) · 홈 '복지 정책 정하기' 그림.
