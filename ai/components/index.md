# 부품 62개 목록 (IRIS 디자인 시스템 v1.0.20j)

부품 하나 = 파일 하나. 화면을 만들 때는 이 목록에서 고르고, 그 부품 파일만 읽어요. 새 부품을 만들지 않아요.

## 1 기본 · 입력

| 부품 | 무엇 | 기본 클래스 | 쓰인 화면 |
|---|---|---|---|
| [Button](Button.md) | 채운 면 · 윤곽 · 약한 회색으로 "누르면 일이 일어나는" 동작을 하는 기본 버튼. | `iris-btn` | 77 |
| [TextButton](TextButton.md) | 배경 없이 글자만 있는 약한 동작 버튼(파란 글자가 기본). | `iris-btn iris-btn--text` | 42 |
| [IconButton](IconButton.md) | 글자 없이 아이콘 하나만 있는 정사각형 버튼. | `iris-icon-btn` | 67 |
| [Icon](Icon.md) | 스프라이트(`#i-이름`) 아이콘을 `<svg><use>`로 그리는 가장 작은 부품. | `-` | 0 |
| [Text](Text.md) | 글자 한 덩이(span, as로 p · h2 · h3 …) — 글 역할(role) · 색(tone) · 굵기(weight)만 정함 | `-` | 65 |
| [TextField](TextField.md) | 한 줄 글 입력칸(높이 48 · 둥글기 12). 앞 아이콘 · 뒤 내용 자리 포함. | `iris-input` | 12 |
| [TextArea](TextArea.md) | 여러 줄 글 입력칸(최소 높이 112 · 둥글기 12). | `iris-textarea` | 3 |
| [Select](Select.md) | IRIS 목록으로 하나 고르는 선택칸(높이 48 · 둥글기 12). **브라우저 기본 `<select>`는 쓰지 않음.** | `iris-select` | 12 |
| [SearchField](SearchField.md) | 앞에 돋보기가 있는 한 줄 검색칸. 높이 40 · 둥글기 10(작은 입력칸). | `iris-search` | 63 |
| [PlaceSearchField](PlaceSearchField.md) | 장례식장 찾기 전용 칸: 입력 + 오른쪽 [검색] 버튼 + 결과 펼침 목록 + 고른 뒤 보기 + 호실(선택). | `iris-place` | 8 |
| [Checkbox](Checkbox.md) | 여러 개 중 해당하는 것을 켜고 끄는 체크 칸(글자까지 누르는 영역). | `iris-check` | 13 |
| [Radio](Radio.md) | 같은 `name`끼리 묶여 하나만 고르는 동그란 선택칸(글자까지 누르는 영역). | `iris-radio` | 11 |
| [Switch](Switch.md) | 즉시 켜고 끄는 스위치(40×24). | `iris-switch` | 8 |
| [FileDropzone](FileDropzone.md) | 파일을 끌어다 놓거나 눌러서 올리는 **점선 칸**, 그리고 올린 파일 한 줄(`FileDropzone.File`). | `iris-drop` | 0 |
| [DatePicker](DatePicker.md) | 날짜 한 개 또는 기간을 고르는 **달력 층**. 층(`DatePicker`) + 날짜 칸 묶음(`Grid`) + 날짜 한 칸(`Day`)으로 이루어진다. | `iris-popover iris-popover--date` | 29 |
| [PeriodFilter](PeriodFilter.md) | **기간을 고르는 단 하나의 부품**(달력 아이콘 + 지금 기간 글 + 꺾쇠, Button medium outlined 높이 40). 누르면 화면의 '기간 고르기 | `iris-btn iris-btn--m iris-btn--outlined iris-perf` | 17 |

## 2 고르기

| 부품 | 무엇 | 기본 클래스 | 쓰인 화면 |
|---|---|---|---|
| [RadioCard](RadioCard.md) | 카드 전체를 눌러 하나 고르는 큰 선택 카드(제목 + 설명 · 그림형 가능). | `iris-rcard` | 11 |
| [RadioRow](RadioRow.md) | 목록 줄 하나가 곧 선택지(점 + 이름 + 배지 + 오른쪽 값). 창 안 "하나 고르기" 목록용. | `iris-rrow` | 1 |
| [SegmentedControl](SegmentedControl.md) | 같은 값을 여러 보기 방식 중 하나로 바꾸는 한 줄짜리 고르기 통(예: 화면 상태 · 권한 · 부고장 테마). 항상 한 칸이 눌린 상태다. | `iris-seg` | 0 |
| [Chip](Chip.md) | 누르면 값이 고르거나 풀리는 작은 알약 버튼(필터 · 적용된 조건 · 건수 필터). | `iris-chip` | 24 |
| [Tabs](Tabs.md) | 같은 화면에서 **내용 구역을 바꾸는** 탭 줄. 규칙은 하나: **선택된 탭 = 글자색(`--color-text-primary`) + 아래 2px 밑줄(`--c | `iris-tabs` | 35 |

## 3 표시 · 목록

| 부품 | 무엇 | 기본 클래스 | 쓰인 화면 |
|---|---|---|---|
| [Badge](Badge.md) | 상태를 짧은 글자로 보여 주는 작은 라벨(+ 처리가 필요하다는 점 `Badge.Dot`). | `iris-badge` | 46 |
| [CountBadge](CountBadge.md) | 숫자 개수를 동그란 알약으로 보여 주는 부품(99를 넘으면 `99+`). | `iris-count` | 54 |
| [Avatar](Avatar.md) | 이름의 이니셜을 담는 동그란 사람 표시(프로필 · 목록 앞). | `iris-avatar` | 62 |
| [IconTile](IconTile.md) | 알림 종류를 보여주는 32×32 동그란 아이콘 칸(실패는 빨강). | `iris-icontile` | 9 |
| [Table](Table.md) | 목록 데이터를 **표**로 보여 주는 부품(`thead` · `tbody` 그대로). 줄 사이 선은 `box-shadow` 한 줄이고 **마지막 줄 아래 선은 없 | `iris-table` | 26 |
| [Pagination](Pagination.md) | 쪽 이동(이전 · 숫자 · 다음). `nav` 역할, 좌우 방향키로 이동. | `iris-pager` | 8 |
| [ListRow](ListRow.md) | 한 줄짜리 **목록 항목**(제목 + 부제 + 오른쪽 메타). 줄 사이에만 선(`box-shadow` 한 줄)이며 **마지막 줄 아래 선은 없다**(`:last- | `iris-row` | 24 |
| [KeyValueRow](KeyValueRow.md) | **이름 : 값** 한 줄(예: 대상 · 일정 · 금액). 이름 칸 96px(넓은 카드 `wide` = 160px) + 값 칸. | `iris-kv` | 25 |
| [StatTile](StatTile.md) | 이름 + 큰 숫자 + 오른쪽 그림이 있는, 누르면 이동하는 요약 칸(홈 상단 3칸). | `iris-stat` | 9 |
| [Timeline](Timeline.md) | 처리 **이력**(예: 승인 · 발송)을 시간순 목록으로 보여 줌. **위가 최근**, 맨 위 점만 검정(`--color-text-primary`) · 나머지 점 | `iris-timeline` | 14 |
| [ProgressBar](ProgressBar.md) | 가로 진행 막대. 값 0~100(%)을 채움 길이로 보여줌. | `iris-progress` | 1 |
| [ProgressSteps](ProgressSteps.md) | 진행 단계 막대(기본 4칸). 끝난 단계 · 지금 단계를 막대 색과 글 굵기로 보여줌. | `iris-psteps` | 17 |
| [Stepper](Stepper.md) | 단계 번호 동그라미 + 이름이 이어지는 위 띠 단계 표시(폼 단계 · 인증 단계). | `iris-stepper` | 14 |
| [FaqItem](FaqItem.md) | 질문 줄을 누르면 답이 0.2초로 펼쳐지는 아코디언 한 줄. | `iris-faq` | 5 |
| [TodoBox](TodoBox.md) | ‘처리할 일 n’을 제목 + 목록으로 묶는 상자. 막힘(danger) · 주의(warning) · 중립(neutral) 바탕. | `iris-todobox` | 1 |

## 4 카드 · 안내

| 부품 | 무엇 | 기본 클래스 | 쓰인 화면 |
|---|---|---|---|
| [Card](Card.md) | 칸 묶음(div) · 머리(Head: 제목 + 설명 + 오른쪽 동작) · 제목은 h2(as로 바꿈) | `iris-card` | 65 |
| [Section](Section.md) | 카드 · 패널 안 구역(div) + 구역 제목(h3) + 제목 옆 건수 | `iris-section` | 29 |
| [InfoBox](InfoBox.md) | 카드 안 회색 상자(div) | `iris-infobox` | 4 |
| [Notice](Notice.md) | 제목 + 설명 + 오른쪽 버튼 자리가 있는 안내 상자(SectionMessage). 화면 안에 계속 보이는 안내·주의·막힘 알림에 씁니다. | `iris-notice` | 23 |
| [EmptyState](EmptyState.md) | 목록 · 카드가 **비었을 때** 보여 주는 안내 한 칸. **카드 하나에 하나**만. 구성: 아이콘 32 · 제목(16/600 `--text-body-stron | `iris-empty` | 30 |
| [ResultCard](ResultCard.md) | 완료 결과(완료 표시 · 받은 항목 줄 · 동작) | `iris-done` | 1 |
| [SetupCard](SetupCard.md) | 처음 설정 카드(띠 그림 · 단계 · 체크) | `iris-setup` | 1 |
| [Preview](Preview.md) | 그림 · 서류 · 부고장 · 리본 · 사진 미리보기 칸(div) — 꾸밈 그림은 aria-hidden, 글이 있는 미리보기는 그대로 읽힘 | `iris-preview` | 5 |
| [SummaryPanel](SummaryPanel.md) | 오른쪽 주문 요약(`aside`). 보낼 것 줄(`Item`) · 승인하면 나가는 것 상자(`Box` · `Line`)를 담음. | `iris-summary` | 11 |

## 5 떠 있는 층

| 부품 | 무엇 | 기본 클래스 | 쓰인 화면 |
|---|---|---|---|
| [Modal](Modal.md) | 화면을 덮고 **작업 하나를 끝내게 하는 창**(반려 사유 · 화환 선택 · 부고장 미리보기). | `iris-modal` | 12 |
| [BottomSheet](BottomSheet.md) | 모바일에서 **화면 아래에서 올라오는 창**(예: 신청 요약). 같은 동작을 하는 PC 쪽 부품이 `Modal`(좁은 화면에서는 `.iris-modal`이 숨겨지 | `iris-sheet` | 1 |
| [Popover](Popover.md) | 버튼 아래에 뜨는 **큰 떠 있는 층**(필터 · 기간 · 알림 · 프로필, 목록 후보). 머리(56) · 본문 · 버튼 줄 구조를 클래스(`iris-popove | `iris-popover` | 2 |
| [Menu](Menu.md) | 버튼이나 `⋯` 옆에 뜨는 **동작 목록**(예: 권한 설정 · 직접 추가 · 더보기). **폭 180 · 줄 높이 48(`--size-control-l`) ·  | `iris-menu` | 1 |
| [Toast](Toast.md) | 작업 결과를 잠깐 알려 주는 아래쪽 검은 알림 줄(되돌리기 버튼 자리 포함). | `iris-toast` | 0 |
| [Tooltip](Tooltip.md) | 가리키거나 포커스하면 보이는 짧은 설명 말풍선(`Tooltip`) + 그것을 붙이는 감싸개(`Tooltip.Host`). | `iris-tooltip` | 62 |

## 6 화면 틀

| 부품 | 무엇 | 기본 클래스 | 쓰인 화면 |
|---|---|---|---|
| [AppShell](AppShell.md) | 콘솔 바탕 틀(페이지 바탕 · 본문 칸 · 모바일 폰 틀) | `iris-console` | 62 |
| [SideNav](SideNav.md) | 왼쪽 메뉴 `nav`. 메뉴 항목 · 섹션 이름 · 구분선 · 프로필 버튼 · 접힘 상태, 모바일 아래 탭 포함. | `iris-snb` | 62 |
| [TopBar](TopBar.md) | 화면 위 `header`. 안에 탭 띠 · 단계 띠(`Sub`), 종(`Bell`), 모바일 위 띠(`Mobile`)가 있음. | `iris-topbar` | 62 |
| [Rail](Rail.md) | 화면 오른쪽 끝의 도구 줄(`aside`). 캘린더 · 가이드 같은 도구 버튼을 세로로 놓음. | `iris-rail` | 62 |
| [CalendarPanel](CalendarPanel.md) | 오른쪽에 펼쳐지는 캘린더 패널(`aside`). 날짜 칸 아래 점(부고 · 경사)과 범례를 제공. | `iris-calpanel` | 34 |
| [DetailPanel](DetailPanel.md) | 목록 옆에 펼쳐지는 상세 패널(`section`). 붙박이 · 상자형 변형 가능. | `iris-panel` | 18 |
| [BottomBar](BottomBar.md) | 본문 칸 맨 아래에 붙는 **고정 행동 줄**. 두 가지: 저장형(메시지 + 취소 · 저장) · 결제형(`variant="pay"`, 필수 항목 안내 + 오른쪽  | `iris-bottombar` | 15 |
| [AuthLayout](AuthLayout.md) | 로그인 · 인증 화면 틀(그림 칸 · 그늘 · 폼 칸 · 동의 줄) | `iris-auth` | 7 |
| [ErrorState](ErrorState.md) | 오류 화면(EmptyState 계열 · 아이콘 상자 · 제목 · 코드 · 동작) | `iris-err` | 6 |
| [GuidePanel](GuidePanel.md) | 사용 가이드 판(구역 · 튜토리얼 묶음 · 문의 줄) · 가이드 찾기(질문 칸 · 결과 판) | `iris-gd` | 5 |
| [Tutorial](Tutorial.md) | 튜토리얼 카드(그림 칸 · 단순 화면 막대 · 강조 링 · 진행 점) | `iris-tut` | 4 |
