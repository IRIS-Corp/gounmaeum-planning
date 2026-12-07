# 피그마로 옮기기 준비 (계획만 — 지금은 피그마를 건드리지 않음)

지금 디자인 원본은 Claude Design 프로젝트입니다. 사용자가 "피그마 맞춰줘"라고 하면 이 표대로 옮깁니다.

## 1. 토큰 → Figma Variables
| 지금 | 피그마 | 방법 |
|---|---|---|
| `iris-ds/iris-tokens.json` 컬렉션 Atomic | Collection 'Atomic' (Hide from publishing, Scope 없음) | Variables 들여오기 플러그인(JSON) 또는 REST API `POST /v1/files/:key/variables` |
| 컬렉션 Semantic (Light 채움 · Dark 빈 자리) | Collection 'Semantic', Mode Light · Dark | Semantic 값은 Atomic 별칭(alias) 그대로 |
| 숫자(간격 · 모서리 · 크기 · 글자) | Collection 'Number' (FLOAT) | px 단위 숫자로 — 단위 변환 '확인 필요'는 `docs/token-decisions.md` |
| 변수마다 `codeSyntax.WEB` | Variable › Code syntax (Web) | CSS 이름 그대로 |
| 글자 단계(`--text-*`) | Text Styles | 크기 · 굵기 · 줄 높이 · 자간(토큰 `--letter-spacing-*`) |

## 2. 부품 → Figma 컴포넌트
- 원본: `iris-ds/components/*.js` + `iris-components.css` + 부품 시트(iris-ds-sheet.html).
- 각 계약 9번 칸 'Figma 속성(제안)'을 모아 컴포넌트 속성으로 만듭니다(Variant · Boolean · Text · Instance swap · Slot).
- 순서: 기본 · 입력 20개(Button …) → 고르기 · 층 · 목록 15개 → 화면 틀 · 안내 15개. 목록은 `iris-ds/index.md`.

## 3. 화면 → 피그마 페이지
| 피그마 페이지 | Claude Design 화면(시연 설정) |
|---|---|
| 00 로그인 · 오류 | 로그인 흐름 · 오류 6종 |
| 01 홈 | 대표 데이터 · 빈 화면 · 첫 로그인 / 일반 데이터 · 빈 화면 |
| 02 임직원 경조사 | 진행 중 · 완료 · 상세 · 크게 보기 · 경조사 등록 1·2·완료 |
| 03 부고장 보내기 | 6단계 |
| 04 거래처 화환 발송 | 진행 중 · 완료 · 상세 · 크게 보기 · 화환 보내기 |
| 05 리포트 · 내역 | 리포트 · 결제 내역 · 활동 로그 |
| 06 임직원 · 거래처 | 목록 · 상세 |
| 07 설정 | 6탭(대표) · 3탭(일반) |
| 08 떠 있는 것 | 알림 · 찾기 · 프로필 · 가이드 · 캘린더 · 창 전부 |

## 4. Skill의 '피그마로 옮긴 뒤 켬' 자리
- ds-check: 입력에 Figma URL 받기(지금은 화면 파일만). `config/repos.md` FIGMA_FILE 채우기.
- page-draft: 초안을 피그마로 옮기는 단계.
- handoff: 원본 링크에 Figma URL 함께.
