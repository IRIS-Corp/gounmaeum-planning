# CLAUDE.md — IRIS 콘솔 (v0.4.0)

@AGENTS.md

## 1. 읽는 순서 (UI를 만들거나 고치기 전에 꼭)
0. @ai/rules.md — 규칙 한 장
1. @docs/functional-spec.md — 기능 기준. 옛 문서와 다르면 이 문서를 따라요
2. @DESIGN.md — 판단 기준(언제 · 왜)
3. `ai/components/index.md` → 이번에 쓸 부품 파일만 `ai/components/{부품}.md`
4. (색 이름이 헷갈리면) `docs/token-decisions.md`

## 2. 구현 전에 멈추고 보고
읽은 뒤, 코드를 쓰기 전에 아래 네 가지를 보고하고 기다려요. **사람이 확인하기 전에는 코드를 쓰지 않아요.**
- 이번 화면의 핵심 행동
- 적용할 규칙(`ai/rules.md` · `DESIGN.md` · 부품 파일의 어느 부분)
- 규칙에 없어서 임의로 정해야 하는 것
- 규칙과 요구사항이 부딪히는 것

## 3. 구현 규칙
- 있는 부품을 먼저 써요. 있는 부품을 새로 만들지 않아요(필요하면 부품에 변형을 더하자고 보고).
- 색 · 간격 · 모서리 · 글자를 직접 입력하지 않아요(# · rgba · 임의 px 금지). 토큰에 없는 값을 만들지 않아요.
- 덧씌우기(`!important`, 화면 전용 클래스로 부품 값 바꾸기) 금지. 화면 클래스는 배치만.
- 끝나면 쓴 토큰 · 부품을 짧게 정리해 보고해요.

## 4. 작업 고리
Read → Plan → Build → Evaluate → Fix
- Evaluate는 **실제 렌더링(1600×1000 스크린샷, 모바일은 390)** 으로 해요. 토큰 이름이 맞다고 통과시키지 않아요.
- 검사: `node tools/check-tokens.js` · `python3 tools/check-overrides.py`(1~6 모두 0).
- Skill: `/ds-check`(디자인 시스템 준수) · `/edge-cases`(예외 상태) · `/page-draft`(새 화면 초안) · `/handoff`(핸드오프 문서). 자세한 건 `claude-skills/README.md`.
- 원본(`prototype-dev/iris-console-v0.4.0.html`)이나 부품을 바꾸면 `iris-screens/`와 `ai/`를 다시 만들어요(`AGENTS.md`의 명령).

## 5. 프로젝트 고정 결정
- 돈 기능 없음(경조금 · 부의금 · 축의금 · 송금 · 계좌 · 예금주 · 이체 · 입금 · 지급 — 서류 · 약관만 예외).
- 라이트 모드만. 경조사 종류는 부고 · 결혼(MVP).
- 역할: 대표 = 관리자(같은 권한, 전 본부) · 일반(자기 신청 · 보기만).
- 디자인 원본은 Claude(아티팩트). 피그마는 `docs/figma.md`.
