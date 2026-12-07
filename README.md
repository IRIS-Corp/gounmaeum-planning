# gounmaeum-planning

고운마음 기획 HTML (기획자 업로드용) · **IRIS 콘솔 v0.4.0** · 디자인 시스템 v1.0.20j

**개발자라면 [`docs/README.md`](docs/README.md)부터 읽으세요.** AI 도구는 [`llms.txt`](llms.txt) · [`AGENTS.md`](AGENTS.md)부터.

## 바로 보기 (공유용 · 파일 하나)

**[`prototype/iris-console-v0.4.0-offline.html`](prototype/iris-console-v0.4.0-offline.html)** (8MB) — 이 파일 하나만 받아서 더블클릭하면 열려요. 인터넷 · 서버 없이 화면 · 부품 · 부고장 미리보기 · 글꼴까지 다 들어 있어요.
GitHub에서는 파일을 연 뒤 **Download raw file**로 받아요. 오른쪽 아래 시연 설정에서 역할(대표 · 관리자 · 일반) · 기기(PC · 모바일)를 바꿔요.

## 폴더

| 폴더 | 내용 | 바로 가기 |
|---|---|---|
| [`iris-ds/`](iris-ds/) | **디자인 시스템(기준은 여기 하나)** — 토큰 · 부품 62 · 계약 57 · 그림 | [읽는 법](iris-ds/README.md) · [토큰](iris-ds/iris-tokens.css) · [부품 시트](iris-ds/iris-ds-sheet.html) |
| [`prototype/`](prototype/) | **눌러 보는 시안** — 모든 화면 · 상태가 한 파일. `iris-ds/` · `obit/`를 불러 써요 | [v0.4.0](prototype/iris-console-v0.4.0.html) · [공유용 한 파일](prototype/iris-console-v0.4.0-offline.html) |
| [`prototype/screens/`](prototype/screens/) | **화면 79장 — 한 장 = 파일 하나**(PC 1600 · 모바일 390, 정적 HTML) | [목록](prototype/screens/index.html) |
| [`docs/`](docs/) | 기능 정의서 · 로그인 · 결정 기록 · 핸드오프 · 변경 기록 | [읽는 순서](docs/README.md) · [기능 정의서](docs/functional-spec.md) · [CHANGELOG](docs/CHANGELOG.md) |
| [`obit/`](obit/) | 아이리스 부고장 — 피그마 원본 프레임 · 토큰 | [실제 화면](obit/ObitLive.js) |
| [`archive/`](archive/) | 지난 버전 (기록용) | [목록](archive/README.md) |

개발자는 위 여섯 곳만 보면 돼요. 아래는 AI 도구 · 자동 검사용이라 열지 않아도 돼요.

| 위치 | 용도 |
|---|---|
| [`ai/`](ai/) · [`llms.txt`](llms.txt) · [`AGENTS.md`](AGENTS.md) · [`CLAUDE.md`](CLAUDE.md) · [`DESIGN.md`](DESIGN.md) | AI가 읽는 규칙 · 부품 · 토큰 · 화면 요약 |
| [`tools/`](tools/) | 검사 도구(토큰 · 덮어쓰기) · AI 파일 생성기 · 공유용 한 파일 만들기 |
| `.claude/` | Claude Code Skill(`/ds-check` · `/edge-cases` · `/page-draft` · `/handoff`) — [안내](.claude/README.md) |
| `.github/` · `.claude-plugin/` | PR 자동 검사 · Skill 플러그인 등록 |

## 내려받아 개발하기

1. 레포를 clone하거나 **Code → Download ZIP**으로 받아요.
2. 레포 맨 위에서 `python3 -m http.server`를 켜요.
3. 브라우저에서 열어요.
   - 눌러 보는 시안: `http://localhost:8000/prototype/iris-console-v0.4.0.html`
   - 화면 79장 목록: `http://localhost:8000/prototype/screens/index.html`
   - 부품 시트: `http://localhost:8000/iris-ds/iris-ds-sheet.html`

시안은 React · 글꼴을 CDN에서 불러와서 인터넷이 필요해요(공유용 한 파일은 필요 없음). 화면 79장은 더블클릭으로도 열려요. GitHub 웹에서는 HTML이 코드로 보여요.

## 올리는 규칙

- 콘솔 시안 파일 이름: `prototype/iris-console-v{버전}.html`. 새 버전을 올리면 이전 버전은 `archive/`로 옮겨요.
- 시안을 바꾸면 공유용 한 파일을 다시 만들어요: `python3 tools/build-offline.py {버전}` → `prototype/iris-console-v{버전}-offline.html`.
- **`prototype/screens/` · `iris-ds/` · `docs/` · `ai/`는 버전을 붙이지 않고 같은 파일을 덮어써요.** 그래서 깃 기록에서 바뀐 화면 · 토큰 · 부품만 차이로 보여요.
- 바뀐 내용은 `docs/CHANGELOG.md`에 적어요.
- 부품 · 토큰 · 화면을 바꾸면 `ai/`를 다시 만들어요(`AGENTS.md`의 명령).
