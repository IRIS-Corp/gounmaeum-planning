# CountBadge

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/CountBadge.js`](../../iris-ds/components/CountBadge.js) · 계약 [`iris-ds/contracts/CountBadge.md`](../../iris-ds/contracts/CountBadge.md) · 쓰인 화면 54장 · 디자인 시스템 v1.0.20j

숫자 개수를 동그란 알약으로 보여 주는 부품(99를 넘으면 `99+`).

## 언제 쓰나
- 쓸 때: 사이드 메뉴 항목 옆 처리할 건수. 처리 필요 = `color="danger"`(빨강).
- 쓰지 않을 때: 글자 상태 → Badge. 점만 → Badge.Dot.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `iris-count` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `color` | `danger` → `iris-count--danger` |

소스 머리 설명(변경 기록 포함):

> 가져온 것: maxCount(기본 99 → 99+) · color(처리 필요 = danger)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-count, --danger) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| color | enum | `danger` | 없음(회색) | 처리 필요 = 빨강 바탕 · 흰 글자. | Variant |
| maxCount | number \| string | 숫자 | `99` | 숫자 children이 이 값보다 크면 `{maxCount}+`로 표시. | Text(숫자 상한) 또는 코드 전용 |
| children | node | 숫자 · 글자 | 없음 | 숫자가 아니면 그대로 보임. | Text |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/CountBadge.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.CountBadge">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`. 다른 부품 의존 없음.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span class="iris-count">7</span>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 105행 · 사이드 메뉴 건수 -->
<sc-if value="{{ n.hasCount }}"><x-import component-from-global-scope="IRIS.CountBadge" dc-props="{{ n.countProps }}">{{ n.count }}</x-import></sc-if>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.CountBadge`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<span>`에 숫자를 넣고 `border-radius:50%`로 직접 만들기 → CountBadge.
- 건수를 `"100+"` 글자로 직접 적기 → 숫자를 넣고 `maxCount`에 맡김.

### 4. 동작 제어

- 값 · 이벤트 없음. 꺼짐 · 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 숫자가 `children`으로 들어가는지(글자 `"99+"` 직접 입력 아님)
- [ ] 처리 필요인 건수에만 `danger`를 썼는지
- [ ] 앞뒤 메뉴 글자가 있는 부모에서 읽기 이름이 자연스러운지

### 8. 접근성

- 키보드: 해당 없음.
- 화면 읽기: 숫자만 읽힘. 뜻이 부족하면 부모의 `aria-label`에 "처리할 건 3건"처럼 같이 적음(index.html 85행 방식).
- 긴 글: 해당 없음(`maxCount`로 자리 고정).

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| color | Type | Variant | Default(회색)/Danger |
| maxCount | Max count | Text(숫자) | 코드는 계산, 피그마는 "99+" 보기 하나로 둠(일대일 아님) |
| children | Count | Text |  |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-surface` | `#FFFFFF` |
| `--color-text-danger` | `#C11717` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--count-left` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--count-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--count-pos` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--count-top` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--iris-gray-150` | `#EAEBED` |
| `--iris-ink-700` | `#37383C` |
| `--letter-spacing-caption` | `-0.004em` |
| `--radius-full` | `9999px` |
| `--size-count` | `20px` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-count` | `600 12px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-count { display: inline-flex; align-items: center; justify-content: center; min-width: var(--size-count); height: var(--size-count); padding: 0 var(--space-6); border-radius: var(--radius-full); background: var(--iris-gray-150); color: var(--iris-ink-700); font: var(--text-count); flex: none }
.iris-count { box-shadow: var(--count-line, none); position: var(--count-pos, static); top: var(--count-top, auto); left: var(--count-left, auto) }
.iris-snb--collapsed .iris-count { --count-line: 0 0 0 2px var(--color-bg-surface) }
.iris-count--danger { background: var(--color-text-danger); color: var(--color-text-on-primary) }
.iris-snb--collapsed .iris-count { --count-pos: absolute; --count-top: 4px; --count-left: 36px }
.iris-count, .iris-nav-section { --iris-ls: var(--letter-spacing-caption) }
.iris .iris-num, .iris-count, .iris-chip__count, .iris-table-footer, .iris-timeline__time, .iris-cf__logat, .iris-cf__amt, .iris-calpanel__head .iris-t-heading, .iris-table .iris-t-label, .iris-table .iris-t-label-emphasis, .iris-table .iris-t-label-strong, .iris-row__title .iris-t-label-strong { font-variant-numeric: tabular-nums }
```
