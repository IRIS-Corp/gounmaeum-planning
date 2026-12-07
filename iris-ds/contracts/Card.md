# Card

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-32 (Card (v1.0.19k CMP1 · 정식 부품)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js

### 4-32. Card (v1.0.19k CMP1 · 정식 부품)
파일: `components/Card.js` · 클래스 `.iris-card` (iris-components.css 4-18 구역). 모양은 바꾸지 않고 화면이 쓰던 클래스를 부품으로 묶었습니다.

| 칸 · 변형 | 클래스 | 모양 | 쓰는 곳 |
|---|---|---|---|
| Card | `.iris-card` | 바탕 `bg-surface` · 모서리 `--card-r`(기본 r12) · 안쪽 `--card-p`(기본 `--card-pad` 24, 모바일 20) · 위아래 `--card-mt` · `--card-mb` | 모든 흰 카드 |
| variant="subtle" | `.iris-card--subtle` | 바탕 `bg-subtle`(회색 카드) | (예전 `.iris-cf__card--subtle` 자리 — 지금 화면 쓰임 0) |
| variant="done" | `.iris-card--done` | 완료 창 카드: 폭 `layout-modal-m` · 안쪽 48 24 · r16 · 가운데 정렬 · 사이 24 | 신청 · 등록 · 보내기 완료 |
| variant="fill" · "paysum" | `.iris-card--fill` · `--paysum` | fill = 화면 높이 채움 · paysum = 결제 요약(위 28) | 설정 · 리포트 |
| Card.Head | `.iris-card__head` (+ `bar` · `gap` · `tight` · `send` = `--bar/--gap/--tight/--send`) | 제목 줄: 양 끝 정렬 · 사이 16 · 아래 8(bar · gap 16, send 26) | 카드 머리 |
| Card.Title | `.iris-card__title` | `--card-title-font`(기본 `text-title-3` 18/700) | 카드 제목 |
| Card.Desc · Card.Help | `.iris-card__desc` · `.iris-card__help` | `text-label` 14/400 · `text-secondary` | 제목 아래 설명 · 처음 보는 말 한 줄 |
| Card.More | `.iris-card__more` | 가운데 · 위 8 | '더 보기' 줄 |

쓰는 법: `IRIS.Card variant=…` · `IRIS.Card.Head bar tight` …, 또는 같은 클래스를 화면 HTML에 바로(카드 · 칸 배치 클래스 계약). 화면 구역 클래스(`.iris-cf__card` 등)는 배치(flex · gap)만, 카드 모양 차이는 변형 토큰(`--card-p` · `--card-r` · `--card-mt` · `--card-mb` · `--card-pad`)으로만 정합니다.
