# IRIS 디자인 Skill (iris-design-skills)

| Skill | 넣는 것 | 나오는 것 |
|---|---|---|
| `/ds-check` | 화면 파일 경로 또는 화면 이름(+ 미리보기 주소) | 리포트 `reports/ds-check-*.md`: 항목 · 위치 · 근거 문서 · 수정 방법 · 일치/차이/확인 불가 (코드 안 고침) |
| `/edge-cases` | 화면 이름 + 한두 줄 설명(+ 요구사항 경로) | 여섯 갈래 예외 상태 표(해당 여부 · 지금 처리 위치 · 우선순위) + 무엇을 만들지 질문 |
| `/page-draft` | `skills/page-draft/요구사항-틀.md` 형식 요구사항 + 비슷한 기존 화면 | 계획 보고 → (확인 뒤) 화면 초안 + 스크린샷 비교 표 |
| `/handoff` | 부품 이름 또는 화면 이름 | 조사 파일 → 다섯 항목 핸드오프 초안 + 확인 질문 → (승인 뒤) 문서 + PASS/FAIL/NEEDS REVIEW 검수 |

저장소마다 다른 경로는 `config/repos.md`에만 적습니다(Skill 본문에 내 컴퓨터 경로 없음).

## 팀에 올리는 법 (둘 중 하나)
1. **이 저장소에서만**: `claude-skills/skills/*` 를 `.claude/skills/`로 복사하고 커밋. Claude Code가 저장소를 열면 자동으로 찾습니다.
2. **플러그인**: 이 저장소를 GitHub에 올린 뒤 동료가
   ```
   /plugin marketplace add [저장소 주소]
   /plugin install iris-design-skills@iris-design
   ```
   (마켓플레이스 파일: 저장소 맨 위 `.claude-plugin/marketplace.json`, 플러그인 파일: `claude-skills/.claude-plugin/plugin.json`)

## 자동 실행
요금제 월 API 크레딧으로 `/ds-check`를 PR마다 돌리는 도구: `tools/ds-check-agent/README.md`.

## CHANGELOG
- 0.4.0 (2026-12-04): 처음 만듦 — ds-check · edge-cases · page-draft · handoff. 피그마 단계는 '옮긴 뒤 켬' 자리만.
- (고치면 여기에: 날짜 · 무엇이 달라졌는지 · 왜)
