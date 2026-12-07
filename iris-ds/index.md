# IRIS 디자인 시스템 v1.0 — 목차 (index)

값 · 속성은 여기 옮겨 적지 않습니다. 각 줄의 링크를 여세요.

## 판단 기준
- [DESIGN.md](../DESIGN.md) — 언제 · 왜 쓰는지(색 · 글자 · 배치 · 부품 고르기 · 하지 말 것)
- [CLAUDE.md](../CLAUDE.md) — AI가 읽는 순서 · 구현 전 보고 · 작업 고리

## 토큰
- [iris-tokens.css](iris-tokens.css) — 값의 유일한 출처(지금 화면이 쓰는 이름)
- [iris-tokens.semantic.css](iris-tokens.semantic.css) — 새 이름(Atomic · Semantic). 지금은 옛 이름을 가리킴, 화면은 바뀌지 않음
- [iris-tokens.json](iris-tokens.json) — 피그마 Variables로 들여올 수 있는 구조(Atomic 숨김 · Semantic Light / Dark 자리)
- [docs/token-decisions.md](../docs/token-decisions.md) — 옛 이름 → 새 이름 표 · 합친 것 · 뺀 것
- [iris-components.css](iris-components.css) — 부품 모양(토큰만 씀)

## 부품 계약 (contracts/)
공통 규칙: [_core](contracts/_core.md)

**기본 · 입력**
[Button](contracts/Button.md) · [IconButton](contracts/IconButton.md) · [TextButton](contracts/TextButton.md) · [Icon](contracts/Icon.md) · [Badge](contracts/Badge.md) · [CountBadge](contracts/CountBadge.md) · [Chip](contracts/Chip.md) · [Avatar](contracts/Avatar.md) · [Tooltip](contracts/Tooltip.md) · [Toast](contracts/Toast.md) · [TextField](contracts/TextField.md) · [TextArea](contracts/TextArea.md) · [SearchField](contracts/SearchField.md) · [PlaceSearchField](contracts/PlaceSearchField.md) · [Select](contracts/Select.md) · [Checkbox](contracts/Checkbox.md) · [Radio](contracts/Radio.md) · [RadioCard](contracts/RadioCard.md) · [RadioRow](contracts/RadioRow.md) · [Switch](contracts/Switch.md)

**고르기 · 층 · 목록**
[SegmentedControl](contracts/SegmentedControl.md) · [Tabs](contracts/Tabs.md) · [Menu](contracts/Menu.md) · [Popover](contracts/Popover.md) · [Modal](contracts/Modal.md) · [BottomSheet](contracts/BottomSheet.md) · [BottomBar](contracts/BottomBar.md) · [DatePicker](contracts/DatePicker.md) · [PeriodFilter](contracts/PeriodFilter.md) · [FileDropzone](contracts/FileDropzone.md) · [Table](contracts/Table.md) · [ListRow](contracts/ListRow.md) · [KeyValueRow](contracts/KeyValueRow.md) · [Timeline](contracts/Timeline.md) · [EmptyState](contracts/EmptyState.md)

**화면 틀 · 안내**
[Notice](contracts/Notice.md) · [StatTile](contracts/StatTile.md) · [IconTile](contracts/IconTile.md) · [TodoBox](contracts/TodoBox.md) · [FaqItem](contracts/FaqItem.md) · [TopBar](contracts/TopBar.md) · [SideNav](contracts/SideNav.md) · [Rail](contracts/Rail.md) · [CalendarPanel](contracts/CalendarPanel.md) · [DetailPanel](contracts/DetailPanel.md) · [SummaryPanel](contracts/SummaryPanel.md) · [ProgressBar](contracts/ProgressBar.md) · [ProgressSteps](contracts/ProgressSteps.md) · [Stepper](contracts/Stepper.md) · [Pagination](contracts/Pagination.md)

## 문서 · 시트
- IRIS_디자인시스템_v1.0.md — 디자인 시스템 문서(변경 기록 v1.0.x 포함, Claude Design 프로젝트 안)
- IRIS 컴포넌트 시트(iris-ds-sheet.html) — 부품 모양 한눈에 보기(Claude Design 프로젝트 안)
- [docs/qa-check.md](../docs/qa-check.md) — 이번 버전 검수 결과(PASS / FAIL / NEEDS REVIEW)
- [docs/handoff.md](../docs/handoff.md) — 개발 핸드오프
- [docs/figma.md](../docs/figma.md) — 나중에 피그마로 옮길 때 대응표

## Skill (.claude/skills/ — 원본은 claude-skills/)
- [ds-check](../claude-skills/skills/ds-check/SKILL.md) — 화면이 디자인 시스템을 지켰는지 검사(코드 안 고침)
- [edge-cases](../claude-skills/skills/edge-cases/SKILL.md) — 화면의 예외 상태 뽑기
- [page-draft](../claude-skills/skills/page-draft/SKILL.md) — 요구사항 틀로 새 화면 초안(계획 먼저)
- [handoff](../claude-skills/skills/handoff/SKILL.md) — 부품 · 화면 핸드오프 문서 초안
- 자동 실행(API 크레딧): `tools/ds-check-agent/README.md`
