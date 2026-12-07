# 개발자용 읽는 순서 (v0.4.0)

IRIS 콘솔을 처음 받는 개발자가 이 순서로 읽으면 돼요. 기준 화면은 **[`prototype/screens/`](../prototype/screens/index.html)**(한 장씩) · **[`prototype/iris-console-v0.4.0.html`](../prototype/iris-console-v0.4.0.html)**(눌러 보기)예요. 설치 없이 보기만 하려면 **[공유용 한 파일](../prototype/iris-console-v0.4.0-offline.html)**(더블클릭 · 인터넷 없이).

| 순서 | 문서 | 무엇 |
|---|---|---|
| 1 | [`functional-spec.md`](functional-spec.md) | **기능 정의서 v0.4.0** — 역할 · 화면 · 흐름 · 상태 · 권한 · 문구 규칙 · 11장 정해지지 않은 것 |
| 2 | [`../prototype/screens/index.html`](../prototype/screens/index.html) | 화면 79장(PC 69 · 모바일 10) |
| 3 | [`login-flow.md`](login-flow.md) | 로그인 정책 v0.4.0(휴대폰 인증) |
| 4 | [`CHANGELOG.md`](CHANGELOG.md) | 0.3.14 → 0.4.0에서 바뀐 것 |
| 5 | [`handoff.md`](handoff.md) | 개발 핸드오프(디자인 시스템을 코드로 옮길 때) |
| 6 | [`../iris-ds/README.md`](../iris-ds/README.md) · [`../DESIGN.md`](../DESIGN.md) | 토큰 · 부품 · 디자인 판단 기준 |
| 7 | [`flow-changes-v3.7-v4.0.pptx`](flow-changes-v3.7-v4.0.pptx) | 흐름 전후 비교 22장 |

[`decisions.md`](decisions.md)는 정책 결정 기록이에요. **맨 아래 'v0.4.0 결정' 절이 앞의 결정과 다르면 그 절이 맞아요**(돈 기능 제거 · 결혼만 · 대표 = 관리자 권한 등).

## 구현 전에 알아야 할 것

- **돈 기능이 없어요.** 부의금 · 축의금 · 경조금 · 송금 · 계좌 · 예금주 · 이체 · 입금 · 지급을 만들지 않아요. 결제는 화환만 회사 법인카드로 해요.
- **경조사 종류는 부고 · 결혼만**(MVP).
- **역할 3개:** 대표 · 관리자(같은 권한, 전 본부) · 일반(자기 신청 · 보기만, 거래처 화환은 승인 요청). 데이터 값은 `role = owner / admin / viewer`.
- **금액 · 한도 · 정책 값은 예시값**이에요. 정해지지 않은 것은 정의서 11장에 있어요.

## 그 밖의 문서

| 문서 | 무엇 |
|---|---|
| [`qa-check.md`](qa-check.md) | 디자인 시스템 검수 결과(PASS / FAIL / NEEDS REVIEW) |
| [`ux-review-roles.md`](ux-review-roles.md) · [`ux-review-first-use.md`](ux-review-first-use.md) | 역할별 · 인사팀 첫 사용 UX 점검 |
| [`token-decisions.md`](token-decisions.md) | 토큰 옛 이름 → 새 이름 · 합친 것 · 뺀 것 |
| [`figma.md`](figma.md) | 피그마로 옮긴 상태 · 대응표 |
| [`plan.md`](plan.md) · [`validation-ui.md`](validation-ui.md) | **옛 기준(v0.3.x)** — 참고만 |
| [`reference/`](reference/) | PRD · 설계 원칙 · 용어 사전 · 정책 질의 · 회의록 |

AI 도구로 작업할 때는 [`../AGENTS.md`](../AGENTS.md) · [`../ai/rules.md`](../ai/rules.md)를 먼저 읽혀요.
