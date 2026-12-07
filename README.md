# gounmaeum-planning

고운마음 기획 HTML (기획자 업로드용) · **IRIS 콘솔 v0.4.0** · 디자인 시스템 v1.0.20j

**개발자라면 [`docs/README.md`](docs/README.md)부터 읽으세요.** AI 도구는 [`llms.txt`](llms.txt) · [`AGENTS.md`](AGENTS.md)부터.

## 폴더

| 폴더 | 내용 | 최신 |
|---|---|---|
| [`iris-screens/`](iris-screens/) | **화면 79장 — 한 장 = 파일 하나**(PC 1600 · 모바일 390, 정적 HTML) | [목록](iris-screens/index.html) |
| [`prototype-dev/`](prototype-dev/) | **눌러 보는 시안** — 모든 화면 · 상태가 한 파일(폴더째 받아서 열기) | [v0.4.0](prototype-dev/iris-console-v0.4.0.html) · [부품 시트](prototype-dev/iris-ds-v1/iris-ds-sheet.html) |
| [`iris-console/`](iris-console/) | 버전별 변경 기록 | [CHANGELOG](iris-console/CHANGELOG.md) |
| [`iris-ds/`](iris-ds/) | 디자인 시스템 — 토큰 · 부품 62 · 계약 57 | [읽는 법](iris-ds/README.md) · [토큰](iris-ds/iris-tokens.css) |
| [`ai/`](ai/) | AI가 읽는 파일 — 규칙 · 부품 62 · 토큰 · 화면 · 한 파일 모음 | [안내](ai/README.md) · [규칙](ai/rules.md) |
| [`docs/`](docs/) | 기능 정의서 · 로그인 · 결정 기록 · 핸드오프 · 흐름 PPT | [읽는 순서](docs/README.md) · [기능 정의서](docs/functional-spec.md) |
| [`docs/reference/`](docs/reference/) | 맥락 · 근거 (PRD · 원칙 · 용어 사전 · 회의록) | [용어 사전](docs/reference/ux-writing.md) |
| [`tools/`](tools/) | 검사 도구(토큰 · 덮어쓰기) · AI 파일 생성기 | |
| [`obit/`](obit/) | 아이리스 부고장 — 피그마 원본 프레임 · 토큰 | [실제 화면](obit/ObitLive.js) |
| [`archive/`](archive/) | 지난 버전 (기록용) | [목록](archive/README.md) |

## 여는 법

**화면 보기** (`iris-screens/`) — 가벼워요.

1. 레포를 clone하거나 ZIP으로 받아요(화면 파일이 `prototype-dev/`의 CSS를 같이 써요).
2. `iris-screens/index.html`을 열면 화면 목록과 썸네일이 나오고, 누르면 그 화면이 열려요. 12/7에 손본 화면만 골라 볼 수도 있어요.

**눌러 보기** (`prototype-dev/`) — `iris-console-v0.4.0.html`을 열어요. React · 폰트 · 우편번호 API를 CDN에서 불러오므로 **인터넷이 필요**해요. 오른쪽 아래 시연 설정에서 역할(대표 · 관리자 · 일반) · 기기(PC · 모바일)를 바꿔요.

파일을 바로 더블클릭해서 안 열리면(눌러 보는 시안은 부고장 미리보기를 파일로 불러와서 더블클릭으로는 일부가 안 떠요) 레포 맨 위에서 `python3 -m http.server`를 켜고 `http://localhost:8000/iris-screens/index.html` · `http://localhost:8000/prototype-dev/iris-console-v0.4.0.html`로 열어요. GitHub 웹에서는 HTML이 코드로 보여요.

## 올리는 규칙

- 콘솔 시안 파일 이름: `prototype-dev/iris-console-v{버전}.html`. 새 버전을 올리면 이전 버전 폴더는 `archive/`로 옮겨요.
- **`iris-screens/` · `iris-ds/` · `docs/` · `ai/`는 버전을 붙이지 않고 같은 파일을 덮어써요.** 그래서 깃 기록에서 바뀐 화면 · 토큰 · 부품만 차이로 보여요.
- 바뀐 내용은 `iris-console/CHANGELOG.md`에 적어요.
- 부품 · 토큰 · 화면을 바꾸면 `ai/`를 다시 만들어요(`AGENTS.md`의 명령).
