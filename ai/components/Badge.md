# Badge

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/Badge.js`](../../iris-ds/components/Badge.js) · 계약 [`iris-ds/contracts/Badge.md`](../../iris-ds/contracts/Badge.md) · 쓰인 화면 46장 · 디자인 시스템 v1.0.20j

상태를 짧은 글자로 보여 주는 작은 라벨(+ 처리가 필요하다는 점 `Badge.Dot`).

## 언제 쓰나
- 쓸 때: "신규" · "임박" · "기본" 같은 상태 · 구분 표시. 색은 뜻으로 고름: `danger` · `warning` · `neutral` · `success`.
- 쓰지 않을 때: 숫자 개수 → CountBadge. 눌러서 고르는 것 → Chip. 눌리지 않는 부품임.
- `Badge.Dot`: 처리해야 할 항목 옆 작은 점.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `iris-badge` · 공통 동작 `없음`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `color` | `danger` → `iris-badge--danger` · `warning` → `iris-badge--warning` · `neutral` → `iris-badge--neutral` · `success` → `iris-badge--success` |
| `size` | `small` → `iris-badge--sm` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Badge.Dot` (`<span>`) 기본 `iris-dot`

소스 머리 설명(변경 기록 포함):

> 가져온 것: color(상태 3색) · 줄바꿈 금지 · Dot(처리 필요 점)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-badge, --danger/--warning/--neutral, .iris-dot) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| color | enum | `danger` \| `warning` \| `neutral` \| `success` | 없음(색 클래스 없음) | 상태 색(바탕 + 글자 쌍). | Variant |
| size | enum | `small` | 없음(24) | `small` = 높이 20 · 둥글기 4(`iris-badge--sm`). | Variant |
| children | node | 짧은 글 | 없음 | 줄바꿈 금지(`white-space: nowrap`). | Text |
| Badge.Dot | 하위 부품 | — | — | `.iris-dot`. `aria-label`이 없으면 자동 `aria-hidden="true"`. 위치는 화면에서 클래스로 잡음. | Boolean(Show dot) 또는 별도 컴포넌트 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Badge.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Badge">` · `IRIS.Badge.Dot`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`. 하위 `Badge.Dot`도 같은 파일.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span class="iris-badge iris-badge--danger iris-rcard__badge">반입 제한</span>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 265행 · 점 + 배지 -->
<span style="position:relative;display:inline-flex"><sc-if value="{{ r.dot }}"><x-import component-from-global-scope="IRIS.Badge.Dot" class-name="iris-row__dot"></x-import></sc-if><x-import component-from-global-scope="IRIS.Badge" dc-props="{{ r.badgeProps }}">{{ r.badge }}</x-import></span>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Badge`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<span style="background:#FFE5E5;color:red">` 같은 색 라벨 → `color="danger"`.
- 숫자 알림을 Badge로 → CountBadge.

### 4. 동작 제어

- 값 · 이벤트 없음(보여 주기만). 꺼짐 · 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `color`가 상태 뜻과 맞는지(위험=danger, 주의=warning, 보통=neutral, 완료=success)
- [ ] 한 줄 짧은 글인지
- [ ] 숫자 개수면 CountBadge로 바꿨는지

### 8. 접근성

- 키보드: 해당 없음(포커스 안 받음).
- 화면 읽기: 글자가 그대로 읽힘. 색만으로 뜻을 전하지 않도록 글자를 꼭 넣음.
- Badge.Dot은 장식(`aria-hidden`). 뜻이 있으면 `aria-label`.
- 긴 글: 줄바꿈 금지, 길면 줄여 쓰기.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| color | Status | Variant | Danger/Warning/Neutral/Success |
| size | Size | Variant | Default(24)/Small(20) |
| children | Label | Text |  |
| Badge.Dot | Dot | 별도 컴포넌트(또는 Boolean) | 코드가 별도 하위 부품이라 일대일 아님 |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--badge-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--badge-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--badge-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--badge-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--badge-r` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-status-danger-bg` | `rgba(193, 23, 23, .08)` |
| `--color-status-danger-text` | `#C11717` |
| `--color-status-neutral-bg` | `rgba(112, 115, 124, .08)` |
| `--color-status-neutral-text` | `rgba(55, 56, 60, .74)` |
| `--color-status-success-bg` | `rgba(0, 150, 50, .08)` |
| `--color-status-success-text` | `rgb(0, 122, 41)` |
| `--color-status-warning-badge` | `#A85000` |
| `--color-status-warning-bg` | `rgba(255, 146, 0, .12)` |
| `--color-status-warning-text` | `#A85000` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--letter-spacing-badge` | `0.0252em` |
| `--letter-spacing-label` | `-0.008em` |
| `--radius-badge-s` | `4px` |
| `--radius-full` | `9999px` |
| `--radius-md` | `8px` |
| `--radius-sm` | `6px` |
| `--size-badge` | `24px` |
| `--size-count` | `20px` |
| `--space-2` | `2px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-badge` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 홈(내 신청)](../../prototype/screens/m-01-home.html) · [모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [로그인 · 회사 고르기](../../prototype/screens/pc-00-login-company.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-badge { display: inline-flex; align-items: center; height: var(--size-badge); --badge-pad: 0 var(--space-8); --badge-r: var(--radius-sm); --badge-font: var(--text-caption); white-space: nowrap }
.iris-badge { padding: var(--badge-pad); border-radius: var(--badge-r); font: var(--badge-font); color: var(--badge-color); margin-top: var(--badge-mt, 0) }
.iris-badge--danger { background: var(--color-status-danger-bg); --badge-color: var(--color-status-danger-text) }
.iris-badge--warning { background: var(--color-status-warning-bg); --badge-color: var(--color-status-warning-text) }
.iris-badge--neutral { background: var(--color-status-neutral-bg); --badge-color: var(--color-status-neutral-text) }
.iris-badge--success { background: var(--color-status-success-bg); --badge-color: var(--color-status-success-text) }
.iris-dot { display: inline-block; width: 6px; height: 6px; border-radius: var(--radius-full); background: var(--color-text-danger) }
.iris-calev__main .iris-badge { --badge-mt: var(--space-4); --badge-font: var(--text-role-badge) }
.iris-table--list .iris-badge--neutral { --badge-color: var(--color-text-primary) }
.iris-done .iris-badge { --badge-r: var(--radius-md) }
.iris-badge.iris-badge--sm { height: var(--size-count); --badge-pad: 0 var(--space-6); --badge-r: var(--radius-badge-s) }
.iris-badge.iris-badge--s { height: var(--size-count); --badge-pad: 0 var(--space-6) }
.iris-cf .iris-badge { --badge-pad: 0 var(--space-6) }
.iris-badge { --iris-ls: var(--letter-spacing-badge) }
.iris-table .iris-badge, .iris-panel .iris-badge { --iris-ls: var(--letter-spacing-label) }
.iris-row__main--tight .iris-badge { --badge-pad: 0 var(--space-6) }
.iris-split--side .iris-badge--warning { --badge-color: var(--color-status-warning-badge) }
.iris-table--after-bar-s .iris-badge--neutral { --badge-color: var(--color-text-secondary) }
.iris-table--people .iris-badge { --iris-ls: var(--letter-spacing-badge) }
.iris-table--list.iris-table--people .iris-badge--neutral { --badge-color: var(--color-text-secondary) }
.iris-co__hist .iris-badge { --badge-mt: calc(var(--space-2) * -1) }
```
