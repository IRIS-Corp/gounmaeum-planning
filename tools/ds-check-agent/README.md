# ds-check-agent — API 크레딧으로 디자인 시스템 검사 자동 실행

요금제(Max · Ultra · Team)에 매달 들어오는 **Claude API 크레딧**은 Claude Code · Claude 앱에는 못 쓰지만 **Claude Agent SDK에는 쓸 수 있고, 다음 달로 넘어가지 않습니다.**
이 폴더는 그 크레딧으로 저장소의 Skill(특히 `ds-check`)을 자동으로 돌리는 도구입니다. 코드를 고치지 않고 리포트만 남깁니다.

## 처음 한 번 (사람이 할 일)
1. **크레딧 받기**: Claude Console(platform.claude.com)에서 조직을 Claude 요금제에 연결(요금제 구독자 + Console 조직 Admin/Billing 권한 필요). 연결하면 결제 주기마다 크레딧이 들어옵니다.
2. **API 키 만들기**: Console › API Keys에서 키 생성. 키는 저장소에 절대 커밋하지 않습니다.
3. **이 저장소에 두기**: 이 폴더를 `tools/ds-check-agent/`로, `.github/workflows/ds-check.yml`을 저장소 같은 경로로 둡니다. Skill은 `.claude/skills/`에 있어야 합니다(claude-skills/에서 옮김).
4. **GitHub에서 자동으로 돌리려면**: 저장소 Settings › Secrets and variables › Actions에 `ANTHROPIC_API_KEY` 등록.

## 쓰는 법
- 내 컴퓨터에서 (Python 3.10+):
  ```
  pip install -r tools/ds-check-agent/requirements.txt
  export ANTHROPIC_API_KEY=키
  python tools/ds-check-agent/run_skill.py ds-check "prototype-dev/iris-console-v0.4.0.html"
  python tools/ds-check-agent/run_skill.py edge-cases "임직원 경조사 등록 · 승인 화면"
  ```
  결과: `reports/<skill>-<날짜시각>.md` (일치 / 차이 / 확인 불가 표).
- GitHub: PR에 화면 · CSS · 디자인 시스템 파일이 바뀌면 자동 실행 → Actions 화면에서 `ds-check-report` 내려받기. 수동 실행은 Actions › ds-check › Run workflow.

## 비용 관리
- 크레딧은 매달 새로 들어오고 남은 건 사라집니다 → 매주 한 번 전체 검사 + PR마다 검사 정도면 크레딧 안에서 충분히 돕니다.
- 줄이고 싶으면 `IRIS_AGENT_MODEL`에 가벼운 모델 이름, `IRIS_AGENT_MAX_TURNS`를 낮게.
- 쓴 양은 Console › Usage에서 확인. 크레딧이 떨어지면 실행이 멈추고(유료 결제 수단을 넣지 않았다면) 요금이 더 나가지 않습니다.

## 참고
- Agent SDK가 Skill을 읽는 방법: setting_sources에 'project'를 넣으면 `.claude/skills/`를 찾습니다.
- 피그마로 옮긴 뒤에는 ds-check 입력에 Figma URL도 넣을 수 있게 Skill만 고치면 됩니다(스크립트는 그대로).
