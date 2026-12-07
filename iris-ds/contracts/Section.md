# Section

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-33 (Section (v1.0.19k CMP1 · 정식 부품)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js

### 4-33. Section (v1.0.19k CMP1 · 정식 부품)
변형 토큰(v1.0.19o, 그 구역에만 · 안쪽 구역으로 안 내려감): `--section-mt` · `--section-pt` · `--section-line`. Card.Head · Panel 머리 바로 다음 구역은 머리 쪽 규칙이 이 토큰만 정함(선 없음 · 사이 16) — 다른 부품이 Section 모양을 직접 칠하지 않음. 패널 안 `h` 구역은 `.iris-section.iris-section--h` 하나로.
파일: `components/Section.js` · 클래스 `.iris-section` (4-18 구역). 카드 · 패널 안 구역.

| 칸 · 변형 | 클래스 | 모양 |
|---|---|---|
| Section | `.iris-section` | 위 구역과 사이 24 + 안쪽 위 24 + 위 선 1px `line-default`(첫 구역 · 카드 머리 바로 아래 구역은 선 없음 · 사이 16) |
| plain | `.iris-section--plain` | 선 없음 · 위 16 |
| h | `.iris-section--h` | 머리 구역: 위 16 · 선 1px · 제목 18/700(`text-title-3`) |
| kv · part · fold | `--kv`(제목 ↔ 첫 줄 12) · `--part`(요약 패널 안 다음 구역 24) · `--fold`(접는 구역) | |
| Section.Title | `.iris-section__title` | `text-role-section` 16/700 · 아래 8 |
| Section.Count | `.iris-section__count` | 제목 옆 6 · `text-label` 회색 |
