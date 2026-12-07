"""IRIS 디자인 시스템 Skill을 API 크레딧으로 자동 실행하는 스크립트 (Claude Agent SDK).

- 저장소 .claude/skills/ 의 Skill(ds-check · edge-cases · handoff · page-draft)을 불러 실행한다.
- 기본은 '읽기 전용'(Read · Glob · Grep · Skill)이라 코드를 고치지 않는다. 결과는 reports/ 에 마크다운으로 남긴다.
- 요금: Claude Console(API 키)로 계산된다. Max · Ultra · Team 요금제의 월 API 크레딧이 Agent SDK에 쓰인다.

사용 예
  export ANTHROPIC_API_KEY=...            # Console에서 만든 키 (절대 저장소에 커밋하지 말 것)
  python tools/ds-check-agent/run_skill.py ds-check "prototype-dev/iris-console-v0.4.0.html"
  python tools/ds-check-agent/run_skill.py edge-cases "임직원 경조사 · 부고 · 경사를 등록하고 승인하는 화면"
선택 환경 변수
  IRIS_AGENT_MODEL   쓸 모델 이름(비우면 SDK 기본값). 비용을 줄이려면 가벼운 모델 이름을 넣는다.
  IRIS_AGENT_MAX_TURNS  최대 턴 수(기본 40)
"""
import asyncio
import datetime
import os
import pathlib
import sys

from claude_agent_sdk import AssistantMessage, ClaudeAgentOptions, ResultMessage, SystemMessage, query

ALLOWED_SKILLS = {"ds-check", "edge-cases", "handoff", "page-draft"}


def repo_root() -> pathlib.Path:
    here = pathlib.Path(__file__).resolve()
    for p in [here, *here.parents]:
        if (p / ".claude" / "skills").is_dir():
            return p
    return pathlib.Path.cwd()


async def main() -> int:
    if len(sys.argv) < 3 or sys.argv[1] not in ALLOWED_SKILLS:
        print("사용법: run_skill.py <ds-check|edge-cases|handoff|page-draft> <입력: 화면 파일 경로 · 화면 이름 · 설명>")
        return 2
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("ANTHROPIC_API_KEY가 없습니다. Claude Console에서 API 키를 만들고 export 하세요.")
        return 2

    skill, arg = sys.argv[1], " ".join(sys.argv[2:])
    root = repo_root()
    opts = dict(
        cwd=str(root),
        setting_sources=["project"],          # 저장소 .claude/skills · CLAUDE.md 만 읽음
        skills=[skill],                        # 이 Skill만 쓰게
        tools=["Read", "Glob", "Grep", "Skill"],  # 읽기 전용: 파일을 고치지 않음
        max_turns=int(os.environ.get("IRIS_AGENT_MAX_TURNS", "40")),
    )
    if os.environ.get("IRIS_AGENT_MODEL"):
        opts["model"] = os.environ["IRIS_AGENT_MODEL"]

    result_text, cost = "", None
    async for msg in query(prompt=f"/{skill} {arg}", options=ClaudeAgentOptions(**opts)):
        if isinstance(msg, SystemMessage) and msg.subtype == "init":
            loaded = msg.data.get("skills", [])
            if skill not in loaded:
                print(f"주의: '{skill}' Skill을 찾지 못했습니다. .claude/skills/{skill}/SKILL.md 가 있는지 확인하세요.")
        elif isinstance(msg, AssistantMessage):
            for block in msg.content:
                if hasattr(block, "name"):
                    print(f"· 도구: {block.name}")
        elif isinstance(msg, ResultMessage):
            result_text = msg.result or ""
            cost = getattr(msg, "total_cost_usd", None)

    out_dir = root / "reports"
    out_dir.mkdir(exist_ok=True)
    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M")
    out = out_dir / f"{skill}-{stamp}.md"
    header = f"# {skill} 결과 ({stamp})\n\n- 입력: {arg}\n" + (f"- 비용(추정): ${cost:.4f}\n" if cost is not None else "") + "\n"
    out.write_text(header + result_text, encoding="utf-8")
    print(f"\n리포트: {out.relative_to(root)}")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
