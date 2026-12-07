# AGENTS.md — IRIS 콘솔 (AI 코딩 도구용)

Claude Code · Codex · Cursor 같은 AI 도구가 이 저장소에서 일할 때 먼저 읽는 파일이에요. Claude Code는 `CLAUDE.md`도 함께 읽어요(같은 내용 + 보고 순서).

## 이 저장소

고운마음 **IRIS 콘솔**(기업 인사팀이 임직원 경조사 · 거래처 화환을 처리하는 B2B 웹 콘솔)의 기획 · 디자인 저장소예요. 실제 서비스 코드는 여기 없어요. 여기 있는 것은 화면 시안 · 디자인 시스템(토큰 · 부품) · 기능 문서예요.

- 콘솔 **v0.4.0** · 디자인 시스템 **v1.0.20j** · 라이트 모드만 · 돈 기능 없음 · 경조사 종류 부고 · 결혼.

## 읽는 순서

1. [`ai/rules.md`](ai/rules.md) — 규칙 한 장(자주 틀리는 것)
2. [`docs/functional-spec.md`](docs/functional-spec.md) — 기능 기준(무엇이 · 어떻게 동작하는지). 11장 = 정해지지 않은 것
3. [`DESIGN.md`](DESIGN.md) — 디자인 판단 기준(언제 · 왜)
4. [`ai/components/index.md`](ai/components/index.md) — 부품 62개 목록 → 이번에 쓸 부품 파일만 (`ai/components/{부품}.md`)
5. [`ai/tokens.md`](ai/tokens.md) — 토큰 183개(값 · 용도 · 피그마 이름)
6. [`ai/screens.md`](ai/screens.md) — 화면 79장과 각 화면이 쓰는 부품

기계가 읽기 좋은 한 파일: [`ai/design-system.json`](ai/design-system.json)(토큰 · 부품 · 화면 전부). 한 번에 다 넣을 때: [`ai/llms-full.txt`](ai/llms-full.txt).

## 어디에 무엇이

| 경로 | 무엇 | 고쳐도 되나 |
|---|---|---|
| `iris-ds/iris-tokens.css` | 토큰 값의 유일한 출처 | 사람 확인 뒤에만 |
| `iris-ds/iris-components.css` | 부품 모양(토큰만 씀) | 사람 확인 뒤에만 |
| `iris-ds/components/*.js` | 부품 62개(속성 → 클래스) | 사람 확인 뒤에만 |
| `iris-ds/contracts/*.md` | 부품 계약(사람이 쓴 설명 · 12/2 기준) | 예 |
| `prototype-dev/iris-console-v0.4.0.html` | 눌러 보는 시안 원본(모든 화면이 한 파일) | 예(고치면 화면 파일 다시 뽑기) |
| `iris-screens/*.html` | 화면 79장(원본에서 뽑은 정적 HTML) | **아니요** — 원본을 고치고 다시 뽑아요 |
| `ai/*` | AI용 파일(자동 생성) | **아니요** — `tools/ai-gen/`로 다시 만들어요 |
| `docs/` | 기능 · 로그인 · 결정 · 핸드오프 문서 | 예 |

## 해야 할 것 · 하면 안 되는 것

- 있는 부품 먼저. 값 직접 입력 금지(# · rgba · 임의 px). `!important` · 덮어쓰기 금지. 화면 클래스는 배치만.
- 파랑 채움 버튼은 화면당 1개(예외: [검색] · [인증번호 받기] · [+ 화환 보내기]). 글자 버튼은 검정.
- 화면 글 끝 '~요'(고객에게 가는 글은 예외 — `ai/rules.md` 6장).
- 돈 기능 단어를 화면에 넣지 않아요.
- 규칙에 없는 것을 정해야 하면 **코드를 쓰기 전에** 보고하고 기다려요.

## 명령

```bash
node tools/check-tokens.js          # 토큰 검사 → 마지막 줄 PASS
python3 tools/check-overrides.py    # 덮어쓰기 검사 1~6 → 모두 0이면 PASS

# AI 파일 다시 만들기(부품 · 토큰 · 화면을 바꾼 뒤)
node tools/ai-gen/defs.js iris-ds/components ai/_data/component-defs.json
python3 tools/ai-gen/gen_ai.py
```

미리 보기: 저장소 맨 위에서 `python3 -m http.server` → `http://localhost:8000/iris-screens/index.html`(화면 목록) · `/prototype-dev/iris-console-v0.4.0.html`(눌러 보기) · `/prototype-dev/iris-ds-v1/iris-ds-sheet.html`(부품 시트).
