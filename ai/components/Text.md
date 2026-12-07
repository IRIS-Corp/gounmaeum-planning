# Text

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/Text.js`](../../iris-ds/components/Text.js) · 계약 [`iris-ds/contracts/Text.md`](../../iris-ds/contracts/Text.md) · 쓰인 화면 65장 · 디자인 시스템 v1.0.20j

글자 한 덩이(span, as로 p · h2 · h3 …) — 글 역할(role) · 색(tone) · 굵기(weight)만 정함

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `(없음 · 클래스 계약만)` · 공통 동작 `없음`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `role` | `display` → `iris-t-display` · `title-1` → `iris-t-title-1` · `title-2` → `iris-t-title-2` · `title-3` → `iris-t-title-3` · `heading` → `iris-t-heading` · `body-strong` → `iris-t-body-strong` · `body` → `iris-t-body` · `nav` → `iris-t-nav` · `label-strong` → `iris-t-label-strong` · `label-medium` → `iris-t-label-medium` · `label` → `iris-t-label` · `label-emphasis` → `iris-t-label-emphasis` · `caption` → `iris-t-caption` |
| `tone` | `normal` → `iris-c-normal` · `secondary` → `iris-c-secondary` · `warning` → `iris-c-warning` · `danger` → `iris-c-danger` · `accent` → `iris-c-primary` |
| `weight` | `semibold` → `iris-w-semibold` · `bold` → `iris-w-bold` · `medium` → `iris-w-medium` · `regular` → `iris-w-regular` |

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `srOnly` | `iris-sr-only` |

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 글자 한 덩이(span, as로 p · h2 · h3 …) — 글 역할(role) · 색(tone) · 굵기(weight)만 정함
> 모양: iris-components.css 클래스(.iris-t-* 글자 단계 · .iris-c-* 글자 색 · .iris-w-* 굵기) + IRIS 글자 · 색 토큰만.
>  같은 클래스를 화면 HTML에 바로 써도 됩니다(유틸 클래스 계약, 문서 4-34).
> v1.0.19o CMP4: srOnly(.iris-sr-only, 화면 읽기 프로그램에만 보임)
> v1.0.19l CMP2: weight bold · medium · regular 더함
> v1.0.19k CMP1: 글자 단계 · 색 클래스를 정식 부품으로 + c-normal · w-semibold 더함, 예전 .iris-c-primary(파랑)는 tone="accent"

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span class="iris-t-title-1">임직원 경조사</span>
```

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--color-text-warning` | `#A85000` |
| `--font-weight-bold` | `700` |
| `--font-weight-medium` | `500` |
| `--font-weight-regular` | `400` |
| `--font-weight-semibold` | `600` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-display` | `-0.02em` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-title-3` | `-0.012em` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-display` | `700 28px/38px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-heading` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-emphasis` | `700 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-medium` | `500 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-nav` | `500 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-1` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [모바일 · 설정(보기만 · 도움)](../../prototype/screens/m-05-settings.html) · [모바일 · 설정(대표 · PC 안내)](../../prototype/screens/m-05-settings-admin.html) · [모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html) · [오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-t-display { font: var(--text-display) }
.iris-t-title-1 { font: var(--text-title-1) }
.iris-t-title-2 { font: var(--text-title-2) }
.iris-t-title-3 { font: var(--text-title-3) }
.iris-t-heading { font: var(--text-heading) }
.iris-t-body-strong { font: var(--text-body-strong) }
.iris-t-body { font: var(--text-body) }
.iris-t-nav { font: var(--text-nav) }
.iris-t-label-strong { font: var(--text-label-strong) }
.iris-t-label { font: var(--text-label) }
.iris-t-label-emphasis { font: var(--text-label-emphasis) }
.iris-t-caption { font: var(--text-caption) }
.iris-c-secondary { color: var(--color-text-secondary) }
.iris-c-warning { color: var(--color-text-warning) }
.iris-c-normal { color: var(--color-text-primary) }
.iris-w-semibold { font-weight: var(--font-weight-semibold) }
.iris-w-bold { font-weight: var(--font-weight-bold) }
.iris-w-medium { font-weight: var(--font-weight-medium) }
.iris-w-regular { font-weight: var(--font-weight-regular) }
.iris-c-danger { color: var(--color-text-danger) }
.iris-t-label, .iris-t-label-strong, .iris-t-label-emphasis, .iris-row__sub, .iris-row__meta { --iris-ls: var(--letter-spacing-label) }
.iris-t-display, .iris-stat__value { --iris-ls: var(--letter-spacing-display) }
.iris-t-title-3 { --iris-ls: var(--letter-spacing-title-3) }
.iris-row__title, .iris-t-heading, .iris-t-body-strong, .iris-snb__company, .iris-calpanel__head h2 { --iris-ls: var(--letter-spacing-body) }
.iris-card__head--send .iris-t-heading { white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris .iris-num, .iris-count, .iris-chip__count, .iris-table-footer, .iris-timeline__time, .iris-cf__logat, .iris-cf__amt, .iris-calpanel__head .iris-t-heading, .iris-table .iris-t-label, .iris-table .iris-t-label-emphasis, .iris-table .iris-t-label-strong, .iris-row__title .iris-t-label-strong { font-variant-numeric: tabular-nums }
.iris-modal .iris-t-body-strong, .iris-modal .iris-field:has(.iris-select) > .iris-field__label { --iris-ls: var(--letter-spacing-body) }
.iris-period__foot .iris-t-label-strong { --iris-ls: var(--letter-spacing-label) }
.iris-summary__deadline .iris-t-label { --iris-ls: normal }
.iris-c-primary { color: var(--color-action-primary) }
.iris-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0 }
.iris-t-label-medium { font: var(--text-label-medium) }
```
