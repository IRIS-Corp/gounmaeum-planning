# 화면 79장 (prototype/screens/)

한 장 = 정적 HTML 한 파일(자바스크립트 없음, 부품 CSS를 그대로 씀). 그림은 `prototype/screens/img/`. PC = 1600×1000, 모바일 = 390 폰 틀.
눌러 보는 원본은 `prototype/iris-console-v0.4.0.html`(시연 설정에서 역할 · 기기 바꾸기).


## 01 홈

- **홈 · 대표** — [`pc-01-home.html`](../prototype/screens/pc-01-home.html) · [그림](../prototype/screens/img/pc-01-home.jpg)
  - 부품: ListRow×8, Button×7, Badge×5, TextButton×3, IconButton×3, CountBadge×3, StatTile×3, Card×3, Text×1, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
  - 12/7 손봄: 처리할 일 줄에 마우스를 올려도 글이 흐려지지 않음 / [n건 더 보기 ⌄] / [접기 ⌃] 꺾쇠 · 눌러지지 않던 것 고침
- **홈 · 대표 · 빈 화면** — [`pc-01-home-empty.html`](../prototype/screens/pc-01-home-empty.html) · [그림](../prototype/screens/img/pc-01-home-empty.jpg)
  - 부품: IconButton×3, StatTile×3, Card×3, EmptyState×3, Button×2, TextButton×1, Text×1, SearchField×1, DatePicker×1, Avatar×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **홈 · 첫 로그인(처음 설정)** — [`pc-01-home-first.html`](../prototype/screens/pc-01-home-first.html) · [그림](../prototype/screens/img/pc-01-home-first.jpg)
  - 부품: Button×5, IconButton×3, Text×2, SearchField×1, DatePicker×1, Avatar×1, Card×1, EmptyState×1, SetupCard×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **홈 · 일반(내 신청)** — [`pc-01-home-emp.html`](../prototype/screens/pc-01-home-emp.html) · [그림](../prototype/screens/img/pc-01-home-emp.jpg)
  - 부품: Button×3, IconButton×3, Badge×3, ListRow×3, StatTile×3, Card×2, Text×1, SearchField×1, DatePicker×1, Avatar×1, Notice×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **홈 · 일반 · 빈 화면** — [`pc-01-home-emp-empty.html`](../prototype/screens/pc-01-home-emp-empty.html) · [그림](../prototype/screens/img/pc-01-home-emp-empty.jpg)
  - 부품: Button×3, IconButton×3, StatTile×3, Card×2, EmptyState×2, Text×1, SearchField×1, DatePicker×1, Avatar×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1

## 00 로그인 · 오류

- **오류 · 404** — [`pc-00-err-404.html`](../prototype/screens/pc-00-err-404.html) · [그림](../prototype/screens/img/pc-00-err-404.jpg)
  - 부품: Button×4, IconButton×3, CountBadge×3, Text×1, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, ErrorState×1
- **오류 · 권한 없음(403)** — [`pc-00-err-403.html`](../prototype/screens/pc-00-err-403.html) · [그림](../prototype/screens/img/pc-00-err-403.jpg)
  - 부품: Button×4, IconButton×3, CountBadge×3, Text×1, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, ErrorState×1
- **오류 · 500** — [`pc-00-err-500.html`](../prototype/screens/pc-00-err-500.html) · [그림](../prototype/screens/img/pc-00-err-500.jpg)
  - 부품: Button×4, IconButton×3, CountBadge×3, Text×1, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, ErrorState×1
- **오류 · 네트워크 끊김** — [`pc-00-err-network.html`](../prototype/screens/pc-00-err-network.html) · [그림](../prototype/screens/img/pc-00-err-network.jpg)
  - 부품: Button×3, IconButton×3, CountBadge×3, Text×1, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, ErrorState×1
- **오류 · 로그인 만료** — [`pc-00-err-session.html`](../prototype/screens/pc-00-err-session.html) · [그림](../prototype/screens/img/pc-00-err-session.jpg)
  - 부품: Button×3, IconButton×3, CountBadge×3, Text×1, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, ErrorState×1
- **오류 · 점검 중** — [`pc-00-err-maint.html`](../prototype/screens/pc-00-err-maint.html) · [그림](../prototype/screens/img/pc-00-err-maint.jpg)
  - 부품: Button×3, IconButton×3, CountBadge×3, Text×1, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, ErrorState×1
- **로그인** — [`pc-00-login.html`](../prototype/screens/pc-00-login.html) · [그림](../prototype/screens/img/pc-00-login.jpg)
  - 부품: Button×7, TextButton×2, Checkbox×1, AuthLayout×1
- **첫 로그인 · 본인 확인(인증번호)** — [`pc-00-login-verify.html`](../prototype/screens/pc-00-login-verify.html) · [그림](../prototype/screens/img/pc-00-login-verify.jpg)
  - 부품: Button×2, TextButton×1, Stepper×1, AuthLayout×1
- **첫 로그인 · 인증번호 입력** — [`pc-00-login-code.html`](../prototype/screens/pc-00-login-code.html) · [그림](../prototype/screens/img/pc-00-login-code.jpg)
  - 부품: Button×2, TextButton×1, Stepper×1, AuthLayout×1
- **로그인 · 새 기기 확인(대표)** — [`pc-00-login-device.html`](../prototype/screens/pc-00-login-device.html) · [그림](../prototype/screens/img/pc-00-login-device.jpg)
  - 부품: TextButton×2, Button×1, Checkbox×1, AuthLayout×1
- **로그인 · 회사 고르기** — [`pc-00-login-company.html`](../prototype/screens/pc-00-login-company.html) · [그림](../prototype/screens/img/pc-00-login-company.jpg)
  - 부품: Radio×2, RadioCard×2, Badge×2, Button×1, TextButton×1, AuthLayout×1
- **로그인 · 오류(등록 안 된 번호)** — [`pc-00-login-error.html`](../prototype/screens/pc-00-login-error.html) · [그림](../prototype/screens/img/pc-00-login-error.jpg)
  - 부품: Button×7, TextButton×2, Checkbox×1, Notice×1, AuthLayout×1
- **로그인 · 일반 임직원 안내** — [`pc-00-login-emp.html`](../prototype/screens/pc-00-login-emp.html) · [그림](../prototype/screens/img/pc-00-login-emp.jpg)
  - 부품: KeyValueRow×3, Button×1, AuthLayout×1

## 02 임직원 경조사

- **임직원 경조사 · 처리 중 목록** — [`pc-02-cases.html`](../prototype/screens/pc-02-cases.html) · [그림](../prototype/screens/img/pc-02-cases.jpg)
  - 부품: Badge×12, KeyValueRow×7, Button×5, IconButton×4, Chip×4, Section×4, CountBadge×3, SearchField×2, Tooltip×2, TextButton×1, Tabs×1, Avatar×1, Table×1, ListRow×1, Timeline×1, ProgressSteps×1, Card×1, Notice×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1
  - 12/7 손봄: 일정 칸 날짜 모두 굵게(다가오는 날 검정 · 지난 날 회색)
- **임직원 경조사 · 상세(승인 대기)** — [`pc-02-case-detail.html`](../prototype/screens/pc-02-case-detail.html) · [그림](../prototype/screens/img/pc-02-case-detail.jpg)
  - 부품: Badge×12, KeyValueRow×7, Button×5, IconButton×4, Chip×4, Section×4, CountBadge×3, SearchField×2, Tooltip×2, TextButton×1, Tabs×1, Avatar×1, Table×1, ListRow×1, Timeline×1, ProgressSteps×1, Card×1, Notice×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1
- **승인 확인 창** — [`pc-02-approve.html`](../prototype/screens/pc-02-approve.html) · [그림](../prototype/screens/img/pc-02-approve.jpg)
  - 부품: Badge×12, KeyValueRow×10, Button×7, IconButton×4, Chip×4, Section×4, Text×3, CountBadge×3, SearchField×2, Notice×2, Tooltip×2, TextButton×1, Tabs×1, Avatar×1, Table×1, ListRow×1, Timeline×1, ProgressSteps×1, Card×1, InfoBox×1, Modal×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1
- **반려 창** — [`pc-02-reject.html`](../prototype/screens/pc-02-reject.html) · [그림](../prototype/screens/img/pc-02-reject.jpg)
  - 부품: Badge×12, Button×7, KeyValueRow×7, IconButton×5, Chip×4, Section×4, CountBadge×3, Select×2, SearchField×2, Notice×2, Tooltip×2, TextButton×1, TextArea×1, Tabs×1, Avatar×1, Table×1, ListRow×1, Timeline×1, ProgressSteps×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1
- **임직원 경조사 · 크게 보기** — [`pc-02-case-full.html`](../prototype/screens/pc-02-case-full.html) · [그림](../prototype/screens/img/pc-02-case-full.jpg)
  - 부품: Text×15, Badge×6, Card×6, Button×5, CountBadge×3, IconButton×2, SearchField×1, Avatar×1, ProgressSteps×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, AppShell×1
- **임직원 경조사 · 완료 목록** — [`pc-02-cases-done.html`](../prototype/screens/pc-02-cases-done.html) · [그림](../prototype/screens/img/pc-02-cases-done.jpg)
  - 부품: Badge×10, Button×4, IconButton×3, CountBadge×3, SearchField×2, Text×1, Tabs×1, DatePicker×1, Avatar×1, Table×1, Pagination×1, Card×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, PeriodFilter×1
  - 12/7 손봄: 일정 칸 날짜 굵기 통일
- **서류 요청 창** — [`pc-02-doc-request.html`](../prototype/screens/pc-02-doc-request.html) · [그림](../prototype/screens/img/pc-02-doc-request.jpg)
  - 부품: Badge×12, KeyValueRow×10, Button×5, IconButton×5, Chip×4, Section×4, CountBadge×3, TextButton×2, SearchField×2, ListRow×2, Tooltip×2, TextArea×1, Tabs×1, Avatar×1, Table×1, TodoBox×1, Timeline×1, ProgressSteps×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1

## 03 경조사 등록 · 신청

- **경조사 등록 1단계 · 빈 칸** — [`pc-03-reg1.html`](../prototype/screens/pc-03-reg1.html) · [그림](../prototype/screens/img/pc-03-reg1.jpg)
  - 부품: Chip×11, Button×4, Section×4, Checkbox×3, CountBadge×3, IconButton×2, Text×2, TextField×2, Select×2, Radio×2, RadioCard×2, Card×2, TextButton×1, SearchField×1, PlaceSearchField×1, Avatar×1, Stepper×1, SummaryPanel×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
  - 12/7 손봄: 필수 빨간 점 글 가운데 · 사이 4 / ‘시각 선택’ → ‘시간 선택’(회색 안내 글)
- **경조사 등록 1단계 · 결혼** — [`pc-03-reg1-wedding.html`](../prototype/screens/pc-03-reg1-wedding.html) · [그림](../prototype/screens/img/pc-03-reg1-wedding.jpg)
  - 부품: Chip×6, Button×4, Section×4, CountBadge×3, IconButton×2, Text×2, TextField×2, Select×2, Radio×2, RadioCard×2, Card×2, TextButton×1, SearchField×1, PlaceSearchField×1, Checkbox×1, Avatar×1, Stepper×1, SummaryPanel×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
  - 12/7 손봄: 예식장 = 칸 + [검색](장례식장과 같은 모양) / 필수 점 맞춤
- **경조사 등록 1단계 · 장례식장 검색 결과** — [`pc-03-reg1-place.html`](../prototype/screens/pc-03-reg1-place.html) · [그림](../prototype/screens/img/pc-03-reg1-place.jpg)
  - 부품: Chip×11, Button×4, Section×4, IconButton×3, Checkbox×3, CountBadge×3, ListRow×3, Text×2, TextField×2, Select×2, Radio×2, RadioCard×2, Card×2, TextButton×1, SearchField×1, PlaceSearchField×1, Avatar×1, Stepper×1, SummaryPanel×1, Popover×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
  - 12/7 손봄: 필수 점 맞춤
- **경조사 등록 1단계 · 다 채움(부고)** — [`pc-03-reg1-filled.html`](../prototype/screens/pc-03-reg1-filled.html) · [그림](../prototype/screens/img/pc-03-reg1-filled.jpg)
  - 부품: Chip×11, IconButton×4, Section×4, Button×3, Text×3, Checkbox×3, CountBadge×3, TextField×2, Select×2, Radio×2, RadioCard×2, Card×2, TextButton×1, SearchField×1, PlaceSearchField×1, Avatar×1, Stepper×1, SummaryPanel×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
  - 12/7 손봄: ‘시간’ 칸 · 필수 점
- **경조사 등록 2단계 · 보낼 것 · 결제** — [`pc-03-reg2.html`](../prototype/screens/pc-03-reg2.html) · [그림](../prototype/screens/img/pc-03-reg2.jpg)
  - 부품: Text×14, TextButton×7, Checkbox×6, KeyValueRow×6, Card×5, Button×4, CountBadge×3, Section×3, IconButton×2, SearchField×1, Badge×1, Avatar×1, Stepper×1, SummaryPanel×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
  - 12/7 손봄: 부고장 [변경] → 그 자리에서 고치기(전에는 ‘등록 뒤 상세에서’ 안내만)
- **부고장 초안 수정 창** — [`pc-03-obit-edit.html`](../prototype/screens/pc-03-obit-edit.html) · [그림](../prototype/screens/img/pc-03-obit-edit.jpg)
  - 부품: Text×14, Button×8, TextButton×7, KeyValueRow×7, Checkbox×6, Card×5, IconButton×3, CountBadge×3, Section×3, Select×2, ListRow×2, TextArea×1, SearchField×1, Badge×1, Avatar×1, Notice×1, Stepper×1, SummaryPanel×1, Modal×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
  - 12/7 손봄: 새로: 등록 중 부고장 초안 수정 창
- **경조사 등록 · 확인 창** — [`pc-03-reg-confirm.html`](../prototype/screens/pc-03-reg-confirm.html) · [그림](../prototype/screens/img/pc-03-reg-confirm.jpg)
  - 부품: Text×17, KeyValueRow×11, TextButton×7, Button×6, Checkbox×6, Card×5, CountBadge×3, Section×3, IconButton×2, SearchField×1, Badge×1, Avatar×1, InfoBox×1, Notice×1, Stepper×1, SummaryPanel×1, Modal×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
- **경조사 등록 · 완료** — [`pc-03-reg-done.html`](../prototype/screens/pc-03-reg-done.html) · [그림](../prototype/screens/img/pc-03-reg-done.jpg)
  - 부품: Button×3, Badge×3, CountBadge×3, IconButton×2, Text×1, SearchField×1, Avatar×1, Card×1, Stepper×1, ResultCard×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, AppShell×1
  - 12/7 손봄: 완료 카드 위 · 아래 여백 40
- **경조사 신청(일반) 1단계** — [`pc-03-apply1.html`](../prototype/screens/pc-03-apply1.html) · [그림](../prototype/screens/img/pc-03-apply1.jpg)
  - 부품: Chip×11, KeyValueRow×5, Section×4, Button×3, Text×3, IconButton×2, Select×2, Radio×2, RadioCard×2, Card×2, TextButton×1, TextField×1, SearchField×1, PlaceSearchField×1, Avatar×1, Stepper×1, SummaryPanel×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1
  - 12/7 손봄: ‘시간 선택’ · 필수 점
- **내 신청 상세(일반)** — [`pc-03-my-detail.html`](../prototype/screens/pc-03-my-detail.html) · [그림](../prototype/screens/img/pc-03-my-detail.jpg)
  - 부품: Text×13, Card×6, Button×4, Badge×3, IconButton×2, Notice×2, TextButton×1, SearchField×1, Avatar×1, ProgressSteps×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, AppShell×1

## 04 거래처 화환 발송

- **거래처 화환 발송 · 처리 중 + 상세** — [`pc-04-flowers.html`](../prototype/screens/pc-04-flowers.html) · [그림](../prototype/screens/img/pc-04-flowers.jpg)
  - 부품: KeyValueRow×7, Button×4, IconButton×4, Badge×4, CountBadge×3, SearchField×2, Section×2, Tooltip×2, Text×1, Tabs×1, Avatar×1, Table×1, Timeline×1, ProgressSteps×1, Card×1, Notice×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, Preview×1
  - 12/7 손봄: [+ 화환 보내기] 파랑 채움 / 날짜 굵기 통일
- **거래처 화환 발송 · 완료** — [`pc-04-flowers-done.html`](../prototype/screens/pc-04-flowers-done.html) · [그림](../prototype/screens/img/pc-04-flowers-done.jpg)
  - 부품: Badge×7, Button×5, IconButton×3, CountBadge×3, SearchField×2, Text×1, Tabs×1, DatePicker×1, Avatar×1, Table×1, Card×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, PeriodFilter×1
  - 12/7 손봄: [+ 화환 보내기] 파랑 채움
- **화환 보내기 1단계 · 근조** — [`pc-04-send1.html`](../prototype/screens/pc-04-send1.html) · [그림](../prototype/screens/img/pc-04-send1.jpg)
  - 부품: Chip×11, Button×6, Section×4, TextField×3, CountBadge×3, Text×2, Select×2, Radio×2, RadioCard×2, Card×2, IconButton×1, SearchField×1, PlaceSearchField×1, Avatar×1, Stepper×1, SummaryPanel×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1, Preview×1
  - 12/7 손봄: 장례식장 [검색] · ‘시간 선택’
- **화환 보내기 1단계 · 축하(배송 주소)** — [`pc-04-send1-wedding.html`](../prototype/screens/pc-04-send1-wedding.html) · [그림](../prototype/screens/img/pc-04-send1-wedding.jpg)
  - 부품: Chip×9, Button×5, Section×4, CountBadge×3, Text×2, TextField×2, Select×2, Radio×2, RadioCard×2, Card×2, IconButton×1, SearchField×1, Avatar×1, Stepper×1, SummaryPanel×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1, Preview×1
  - 12/7 손봄: 배송 주소 = 칸 + [검색](전 [주소 찾기])
- **주소 검색 창** — [`pc-04-address.html`](../prototype/screens/pc-04-address.html) · [그림](../prototype/screens/img/pc-04-address.jpg)
  - 부품: Chip×9, ListRow×6, Button×5, Section×4, CountBadge×3, Text×2, TextField×2, Select×2, Radio×2, RadioCard×2, Card×2, IconButton×1, SearchField×1, Avatar×1, Stepper×1, SummaryPanel×1, Popover×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, BottomBar×1, AppShell×1, Preview×1
  - 12/7 손봄: 주소 검색 창 · 자리표시 ‘도로명 · 건물명 · 지번’
- **거래처 화환 발송 · 일반(내 요청)** — [`pc-04-flowers-emp.html`](../prototype/screens/pc-04-flowers-emp.html) · [그림](../prototype/screens/img/pc-04-flowers-emp.jpg)
  - 부품: Button×4, IconButton×3, SearchField×2, Text×1, Tabs×1, DatePicker×1, Badge×1, Avatar×1, Table×1, Card×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
  - 12/7 손봄: [+ 화환 보내기] 파랑 채움

## 05 리포트 · 내역

- **리포트** — [`pc-05-report.html`](../prototype/screens/pc-05-report.html) · [그림](../prototype/screens/img/pc-05-report.jpg)
  - 부품: Text×15, ProgressBar×6, Button×4, IconButton×3, CountBadge×3, Card×3, Table×2, InfoBox×2, TextButton×1, SearchField×1, Tabs×1, DatePicker×1, Avatar×1, Notice×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **결제 내역** — [`pc-05-payments.html`](../prototype/screens/pc-05-payments.html) · [그림](../prototype/screens/img/pc-05-payments.jpg)
  - 부품: Text×8, Button×6, Badge×6, IconButton×3, CountBadge×3, InfoBox×3, SearchField×2, Card×2, Tabs×1, DatePicker×1, Avatar×1, Table×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, PeriodFilter×1
- **활동 로그** — [`pc-05-activity.html`](../prototype/screens/pc-05-activity.html) · [그림](../prototype/screens/img/pc-05-activity.jpg)
  - 부품: Text×9, Badge×8, Button×5, IconButton×3, CountBadge×3, SearchField×2, Tabs×1, DatePicker×1, Avatar×1, Table×1, Pagination×1, Card×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, PeriodFilter×1

## 06 임직원 · 거래처

- **임직원 목록** — [`pc-06-employees.html`](../prototype/screens/pc-06-employees.html) · [그림](../prototype/screens/img/pc-06-employees.jpg)
  - 부품: Badge×14, Checkbox×11, Button×4, IconButton×4, CountBadge×3, SearchField×2, Tooltip×2, Text×1, DatePicker×1, Avatar×1, Table×1, Pagination×1, Card×1, EmptyState×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **임직원 상세** — [`pc-06-employee-detail.html`](../prototype/screens/pc-06-employee-detail.html) · [그림](../prototype/screens/img/pc-06-employee-detail.jpg)
  - 부품: Badge×16, Checkbox×11, KeyValueRow×6, IconButton×5, Button×4, CountBadge×3, Tooltip×3, Text×2, SearchField×2, Avatar×1, Table×1, Pagination×1, Card×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1
  - 12/7 손봄: ‘n건 더 보기 / 접기’ 꺾쇠
- **임직원 등록 창** — [`pc-06-employee-add.html`](../prototype/screens/pc-06-employee-add.html) · [그림](../prototype/screens/img/pc-06-employee-add.jpg)
  - 부품: Badge×16, Checkbox×11, Button×6, IconButton×6, Select×6, KeyValueRow×6, CountBadge×3, Tooltip×3, Text×2, SearchField×2, TextField×1, Avatar×1, Table×1, Pagination×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1
- **거래처 목록** — [`pc-06-partners.html`](../prototype/screens/pc-06-partners.html) · [그림](../prototype/screens/img/pc-06-partners.jpg)
  - 부품: Button×4, IconButton×3, CountBadge×3, SearchField×2, Text×1, DatePicker×1, Avatar×1, Table×1, Pagination×1, Card×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **거래처 상세** — [`pc-06-partner-detail.html`](../prototype/screens/pc-06-partner-detail.html) · [그림](../prototype/screens/img/pc-06-partner-detail.jpg)
  - 부품: KeyValueRow×6, Button×4, IconButton×4, CountBadge×3, Text×2, SearchField×2, Tooltip×2, Badge×1, Avatar×1, Table×1, Pagination×1, Card×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1
  - 12/7 손봄: ‘n건 더 보기 / 접기’ 꺾쇠
- **거래처 정보 수정 창** — [`pc-06-partner-edit.html`](../prototype/screens/pc-06-partner-edit.html) · [그림](../prototype/screens/img/pc-06-partner-edit.jpg)
  - 부품: Button×7, KeyValueRow×6, IconButton×5, Text×4, Select×4, CountBadge×3, SearchField×2, Tooltip×2, TextButton×1, TextField×1, Switch×1, Badge×1, Avatar×1, Table×1, Pagination×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1
  - 12/7 손봄: 기본 배송지 = 칸 + [검색] + 상세 주소(전: 그냥 글 칸)

## 07 설정

- **설정 · 조직** — [`pc-07-org.html`](../prototype/screens/pc-07-org.html) · [그림](../prototype/screens/img/pc-07-org.jpg)
  - 부품: Tooltip×13, Button×3, IconButton×3, CountBadge×3, Text×2, SearchField×1, Tabs×1, DatePicker×1, Avatar×1, Card×1, EmptyState×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **설정 · 권한** — [`pc-07-perm.html`](../prototype/screens/pc-07-perm.html) · [그림](../prototype/screens/img/pc-07-perm.jpg)
  - 부품: Text×10, IconButton×6, Badge×4, Button×3, CountBadge×3, TextButton×1, SearchField×1, Tabs×1, DatePicker×1, Avatar×1, Card×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **설정 · 복지 정책** — [`pc-07-policy.html`](../prototype/screens/pc-07-policy.html) · [그림](../prototype/screens/img/pc-07-policy.jpg)
  - 부품: Text×7, Button×6, IconButton×3, CountBadge×3, Card×2, Section×2, TextButton×1, SearchField×1, Tabs×1, DatePicker×1, Badge×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
  - 12/7 손봄: 기본 화환을 표 밖 따로(사진 없음) + [변경] / 카드 [수정] 버튼 다시 보임
- **설정 · 발송 설정** — [`pc-07-send.html`](../prototype/screens/pc-07-send.html) · [그림](../prototype/screens/img/pc-07-send.jpg)
  - 부품: Text×27, IconButton×14, Switch×5, Button×4, Card×4, TextButton×3, Badge×3, CountBadge×3, RadioRow×2, Tabs×2, SearchField×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **설정 · 법인카드** — [`pc-07-card.html`](../prototype/screens/pc-07-card.html) · [그림](../prototype/screens/img/pc-07-card.jpg)
  - 부품: Tooltip×6, IconButton×5, Text×4, Button×3, TextButton×3, Badge×3, CountBadge×3, StatTile×3, SearchField×1, Tabs×1, DatePicker×1, Avatar×1, Card×1, EmptyState×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
  - 12/7 손봄: 이번 달 사용 금액 두 줄(꺾임 없음)
- **설정 · 회사 정보** — [`pc-07-company.html`](../prototype/screens/pc-07-company.html) · [그림](../prototype/screens/img/pc-07-company.jpg)
  - 부품: Text×7, Button×5, KeyValueRow×5, IconButton×3, CountBadge×3, Card×2, SearchField×1, Tabs×1, DatePicker×1, Badge×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
  - 12/7 손봄: 본사 주소 [검색]
- **설정 · 복지 정책 수정 중** — [`pc-07-policy-edit.html`](../prototype/screens/pc-07-policy-edit.html) · [그림](../prototype/screens/img/pc-07-policy-edit.jpg)
  - 부품: Text×13, Button×7, Switch×6, IconButton×3, CountBadge×3, Card×2, Section×2, TextButton×1, SearchField×1, Tabs×1, DatePicker×1, Badge×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, BottomBar×1, AppShell×1
  - 12/7 손봄: 수정 중 화면(스위치 · 휴가 칸)
- **설정 · 법인카드 ⋯ 메뉴** — [`pc-07-card-menu.html`](../prototype/screens/pc-07-card-menu.html) · [그림](../prototype/screens/img/pc-07-card-menu.jpg)
  - 부품: Tooltip×6, IconButton×5, Text×4, Button×3, TextButton×3, Badge×3, CountBadge×3, StatTile×3, SearchField×1, Tabs×1, DatePicker×1, Avatar×1, Card×1, EmptyState×1, Menu×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
  - 12/7 손봄: ⋯ 메뉴가 잘리지 않고 보임 · 카드 삭제 · 기본 카드로 쓰기 확인 창
- **설정 · 조직 · 본부 상세** — [`pc-07-org-detail.html`](../prototype/screens/pc-07-org-detail.html) · [그림](../prototype/screens/img/pc-07-org-detail.jpg)
  - 부품: Tooltip×7, IconButton×5, Chip×5, Button×4, Text×3, CountBadge×3, SearchField×2, Badge×2, Card×2, Tabs×1, Avatar×1, SideNav×1, TopBar×1, Rail×1, AppShell×1
- **설정 · 일반(보기만)** — [`pc-07-emp.html`](../prototype/screens/pc-07-emp.html) · [그림](../prototype/screens/img/pc-07-emp.jpg)
  - 부품: Tooltip×13, IconButton×3, Button×2, Text×2, SearchField×1, Tabs×1, DatePicker×1, Avatar×1, Card×1, EmptyState×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1

## 08 떠 있는 것

- **알림 패널** — [`pc-08-notifications.html`](../prototype/screens/pc-08-notifications.html) · [그림](../prototype/screens/img/pc-08-notifications.jpg)
  - 부품: Text×11, ListRow×8, Button×7, TextButton×5, Badge×5, IconButton×3, CountBadge×3, StatTile×3, Card×3, SearchField×1, Tabs×1, DatePicker×1, Avatar×1, EmptyState×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1
- **전체 찾기 결과** — [`pc-08-search.html`](../prototype/screens/pc-08-search.html) · [그림](../prototype/screens/img/pc-08-search.jpg)
  - 부품: Badge×13, KeyValueRow×7, Button×5, IconButton×4, Chip×4, Section×4, CountBadge×3, TextButton×2, SearchField×2, Notice×2, Tooltip×2, Tabs×1, Avatar×1, Table×1, ListRow×1, Timeline×1, ProgressSteps×1, Card×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1
- **프로필 창** — [`pc-08-profile.html`](../prototype/screens/pc-08-profile.html) · [그림](../prototype/screens/img/pc-08-profile.jpg)
  - 부품: Badge×10, KeyValueRow×7, Button×5, IconButton×4, Chip×4, Section×4, CountBadge×3, TextButton×2, SearchField×2, Avatar×2, Notice×2, Tooltip×2, Text×1, Tabs×1, Table×1, ListRow×1, Timeline×1, ProgressSteps×1, Card×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1
  - 12/7 손봄: ‘내 계정 설정’ 삭제 · 로그인 방식 ‘휴대폰 인증’ · [로그아웃]만
- **로그아웃 확인 창** — [`pc-08-logout.html`](../prototype/screens/pc-08-logout.html) · [그림](../prototype/screens/img/pc-08-logout.jpg)
  - 부품: Badge×10, Button×7, KeyValueRow×7, IconButton×4, Chip×4, Section×4, CountBadge×3, TextButton×2, SearchField×2, Notice×2, Tooltip×2, Text×1, Tabs×1, Avatar×1, Table×1, ListRow×1, Timeline×1, ProgressSteps×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, DetailPanel×1, AppShell×1, PeriodFilter×1
  - 12/7 손봄: 로그아웃 확인 창
- **가이드 패널** — [`pc-08-guide.html`](../prototype/screens/pc-08-guide.html) · [그림](../prototype/screens/img/pc-08-guide.jpg)
  - 부품: Badge×10, KeyValueRow×7, TextButton×6, Button×5, IconButton×4, Chip×4, FaqItem×4, Section×4, CountBadge×3, ListRow×3, SearchField×2, Tabs×2, Notice×2, Tooltip×2, Text×1, Switch×1, Avatar×1, IconTile×1, Table×1, Timeline×1, ProgressSteps×1, Card×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, DetailPanel×1, AppShell×1, GuidePanel×1, PeriodFilter×1
  - 12/7 손봄: 튜토리얼 다시 보기 = 한 줄 + 스위치 따로
- **튜토리얼 1/3** — [`pc-08-tutorial-1.html`](../prototype/screens/pc-08-tutorial-1.html) · [그림](../prototype/screens/img/pc-08-tutorial-1.jpg)
  - 부품: Badge×10, TextButton×7, KeyValueRow×7, Button×6, IconButton×4, Chip×4, FaqItem×4, Section×4, CountBadge×3, ListRow×3, SearchField×2, Tabs×2, Notice×2, Tooltip×2, Text×1, Switch×1, Avatar×1, IconTile×1, Table×1, Timeline×1, ProgressSteps×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, DetailPanel×1, AppShell×1, GuidePanel×1, Tutorial×1, PeriodFilter×1
- **튜토리얼 2/3** — [`pc-08-tutorial-2.html`](../prototype/screens/pc-08-tutorial-2.html) · [그림](../prototype/screens/img/pc-08-tutorial-2.jpg)
  - 부품: Badge×10, Button×8, TextButton×7, KeyValueRow×7, IconButton×4, Chip×4, FaqItem×4, Section×4, CountBadge×3, ListRow×3, SearchField×2, Tabs×2, Notice×2, Tooltip×2, Text×1, Switch×1, Avatar×1, IconTile×1, Table×1, Timeline×1, ProgressSteps×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, DetailPanel×1, AppShell×1, GuidePanel×1, Tutorial×1, PeriodFilter×1
- **튜토리얼 3/3** — [`pc-08-tutorial-3.html`](../prototype/screens/pc-08-tutorial-3.html) · [그림](../prototype/screens/img/pc-08-tutorial-3.jpg)
  - 부품: Badge×10, Button×8, TextButton×7, KeyValueRow×7, IconButton×4, Chip×4, FaqItem×4, Section×4, CountBadge×3, ListRow×3, SearchField×2, Tabs×2, Notice×2, Tooltip×2, Text×1, Switch×1, Avatar×1, IconTile×1, Table×1, Timeline×1, ProgressSteps×1, Card×1, Modal×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, DetailPanel×1, AppShell×1, GuidePanel×1, Tutorial×1, PeriodFilter×1
- **캘린더 · 날짜 일정** — [`pc-08-calendar.html`](../prototype/screens/pc-08-calendar.html) · [그림](../prototype/screens/img/pc-08-calendar.jpg)
  - 부품: Badge×7, Button×6, TextButton×5, Chip×4, FaqItem×4, CountBadge×3, SearchField×2, Tabs×2, ListRow×2, IconButton×1, Text×1, Switch×1, Avatar×1, IconTile×1, Table×1, Card×1, Modal×1, Tooltip×1, SideNav×1, TopBar×1, Rail×1, CalendarPanel×1, AppShell×1, GuidePanel×1, Tutorial×1, PeriodFilter×1

## 09 모바일 390

- **모바일 · 홈(내 신청)** — [`m-01-home.html`](../prototype/screens/m-01-home.html) · [그림](../prototype/screens/img/m-01-home.jpg) · 모바일 390
  - 부품: Badge×3, IconTile×3, ListRow×3, StatTile×3, Card×2, Button×1, Notice×1
- **모바일 · 내 신청 상세** — [`m-02-my-detail.html`](../prototype/screens/m-02-my-detail.html) · [그림](../prototype/screens/img/m-02-my-detail.jpg) · 모바일 390
  - 부품: Text×13, Card×6, Button×3, Badge×3, Notice×2, TextButton×1, IconButton×1, ProgressSteps×1, BottomBar×1
- **모바일 · 경조사 신청 1단계** — [`m-03-apply1.html`](../prototype/screens/m-03-apply1.html) · [그림](../prototype/screens/img/m-03-apply1.jpg) · 모바일 390
  - 부품: Chip×11, Button×2, Radio×2, RadioCard×2, Card×2, Section×2, TextButton×1, IconButton×1, Text×1, TextField×1, PlaceSearchField×1, KeyValueRow×1, BottomBar×1
  - 12/7 손봄: 예식장 [검색] · ‘시간 선택’
- **모바일 · 거래처 발송 목록** — [`m-04-flowers.html`](../prototype/screens/m-04-flowers.html) · [그림](../prototype/screens/img/m-04-flowers.jpg) · 모바일 390
  - 부품: Button×1, IconButton×1, Text×1, SearchField×1, Tabs×1, Badge×1, ListRow×1, Card×1
- **모바일 · 화환 보내기 1단계** — [`m-04-send1.html`](../prototype/screens/m-04-send1.html) · [그림](../prototype/screens/img/m-04-send1.jpg) · 모바일 390
  - 부품: Chip×11, Button×4, TextField×3, Radio×2, RadioCard×2, Card×2, Section×2, IconButton×1, Text×1, PlaceSearchField×1, BottomBar×1
  - 12/7 손봄: 배송 주소 [검색](60×48)
- **모바일 · 거래처 화환 상세** — [`m-04-flower-detail.html`](../prototype/screens/m-04-flower-detail.html) · [그림](../prototype/screens/img/m-04-flower-detail.jpg) · 모바일 390
  - 부품: KeyValueRow×6, Section×2, Button×1, IconButton×1, Text×1, Badge×1, Timeline×1, ProgressSteps×1, Notice×1, DetailPanel×1, Preview×1
- **모바일 · 설정(보기만 · 도움)** — [`m-05-settings.html`](../prototype/screens/m-05-settings.html) · [그림](../prototype/screens/img/m-05-settings.jpg) · 모바일 390
  - 부품: ListRow×8, Text×7, Card×3, Tabs×1, IconTile×1
  - 12/7 손봄: 도움 › 튜토리얼 다시 보기 한 줄
- **모바일 · 알림 시트** — [`m-06-notifications.html`](../prototype/screens/m-06-notifications.html) · [그림](../prototype/screens/img/m-06-notifications.jpg) · 모바일 390
  - 부품: Text×12, ListRow×8, Card×3, Tabs×2, Button×1, TextButton×1, IconTile×1, BottomSheet×1
- **모바일 · 홈(대표 · 신청 없음)** — [`m-01-home-admin.html`](../prototype/screens/m-01-home-admin.html) · [그림](../prototype/screens/img/m-01-home-admin.jpg) · 모바일 390
  - 부품: StatTile×3, Card×2, Button×1, Notice×1, EmptyState×1
- **모바일 · 설정(대표 · PC 안내)** — [`m-05-settings-admin.html`](../prototype/screens/m-05-settings-admin.html) · [그림](../prototype/screens/img/m-05-settings-admin.jpg) · 모바일 390
  - 부품: ListRow×8, Text×7, Card×3, Tabs×1, IconTile×1, Notice×1
