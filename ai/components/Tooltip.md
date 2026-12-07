# Tooltip

> 분류 **5 떠 있는 층** · 소스 [`iris-ds/components/Tooltip.js`](../../iris-ds/components/Tooltip.js) · 계약 [`iris-ds/contracts/Tooltip.md`](../../iris-ds/contracts/Tooltip.md) · 쓰인 화면 62장 · 디자인 시스템 v1.0.20j

가리키거나 포커스하면 보이는 짧은 설명 말풍선(`Tooltip`) + 그것을 붙이는 감싸개(`Tooltip.Host`).

## 언제 쓰나
- 쓸 때: **잘린(말줄임) 글의 전체 내용**을 보여 줄 때(`Tooltip.Host truncated`: 실제로 잘렸을 때만 보임).
- 쓰지 않을 때: 중요한 안내 · 오류 문구 → 화면에 글자로 직접(Notice). 클릭해서 여는 내용 → Popover. 글이 안 잘렸는데 습관으로 붙이지 않음.
- 현재 소스 화면에는 IconButton 이름 보이기 · 잠긴 Checkbox 이유에도 쓰인 곳이 있음(index.html 103 · 112 · 631행). "잘린 글에만" 규칙과의 관계는 확인 필요.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `iris-tooltip` · 공통 동작 `custom`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Tooltip.Host` (`<span>`) 기본 `iris-tip-host` · `placement`: `is-below` · `block` → `iris-tip-host--block`

소스 머리 설명(변경 기록 포함):

> 가져온 것: role="tooltip" · 대상에 aria-describedby 연결 · 올림/포커스 때 보임 · 아래로(placement="bottom")
> 더한 것: truncated — 대상 글이 실제로 잘렸을 때만 보임(올릴 때 잼).
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-tooltip, .iris-tip-host, .is-below) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| (Tooltip) children | node | 짧은 글 | 없음 | `role="tooltip"` · `id`(자동 `iris-tip-N`)가 자동으로 붙음. 최대 폭 280. | Text |
| (Host) placement | enum | `bottom` | 없음(위쪽) | `bottom`이면 아래로 열림(`is-below`). | Variant |
| (Host) truncated | boolean | `true` \| `false` | false | `true`이면 올릴 때 대상 글이 실제로 잘렸을 때만(scrollWidth > clientWidth) 보임. | Boolean |
| (Host) children | node | 대상 요소 + `IRIS.Tooltip` | 없음 | 첫 비-Tooltip 자식 = 대상. 대상에 `aria-describedby` 자동 연결(Tooltip `id`). | Slot(대상) + Text(말풍선) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Tooltip.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Tooltip">` · `IRIS.Tooltip.Host`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`useId` · `compose`). 같은 파일에 `Tooltip.Host`.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span role="tooltip" class="iris-tooltip" id="iris-tip-6">대상 위 가운데 · 300ms 뒤</span>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 112행 -->
<x-import component-from-global-scope="IRIS.Tooltip.Host"><x-import component-from-global-scope="IRIS.IconButton" size="small" aria-label="메뉴 펼치기" onClick="{{ toggleSnb }}"><svg><use href="#i-sidebar"></use></svg></x-import><x-import component-from-global-scope="IRIS.Tooltip" role="tooltip">메뉴 펼치기</x-import></x-import>
```
잘린 글은 `<x-import component-from-global-scope="IRIS.Tooltip.Host" truncated="true">` 안에 글 요소 + Tooltip을 넣음.

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Tooltip`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `title="…"` 속성으로 대신하기 → Tooltip.Host.
- 말풍선을 `position:absolute` 직접 위치 지정 → Host가 위치를 잡음.
- 안 잘리는 글에 `truncated` 없이 Tooltip 붙이기 → 규칙상 잘린 글에만.

### 4. 동작 제어

- 값 · 이벤트 없음. 보임 여부는 CSS(올림 · 포커스) + `truncated` 계산으로만 결정(지연 `--motion-tooltip-delay`).
- 꺼짐 · 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] Tooltip이 `Tooltip.Host` 안에 있는지
- [ ] 잘린 글이면 `truncated`를 켰는지
- [ ] Tooltip 안 글이 짧은지(한두 줄)
- [ ] 대상이 포커스를 받을 수 있는지(키보드로도 보이게)
- [ ] Tooltip에만 있는 중요한 정보가 없는지

### 8. 접근성

- 키보드: 대상에 Tab 포커스가 오면 보임(`:focus-within`).
- 포커스 표시: Tooltip은 포커스를 받지 않음.
- 화면 읽기: Tooltip `role="tooltip"` + 대상 `aria-describedby`.
- Esc로 닫기: 소스에 없음 → 확인 필요.
- 긴 글: 최대 폭 280, 안에서 줄바꿈(말줄임 없음).

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| (Tooltip) children | Text | Text |  |
| (Host) placement | Placement | Variant | Top/Bottom |
| (Host) truncated | Only when truncated | Boolean | 피그마에는 동작이 없어 메모로만 둠(일대일 아님) |
| (Host) children | Target | Slot | 대상 컴포넌트를 끼움 |
| className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-text-on-primary` | `#FFFFFF` |
| `--font-weight-regular` | `400` |
| `--iris-ink-900` | `#171719` |
| `--motion-fast` | `120ms ease` |
| `--motion-tooltip-delay` | `300ms` |
| `--radius-sm` | `6px` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--tip-bottom` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-delay` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-display` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-host-min-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-left` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-op` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-pe` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-pos` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-tf` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-top` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-tr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-vis` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tip-z` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--z-popover` | `1000` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-tooltip { display: var(--tip-display, inline-block); position: var(--tip-pos, static); top: var(--tip-top, auto); bottom: var(--tip-bottom, auto); left: var(--tip-left, auto); transform: var(--tip-tf, none); width: var(--tip-w, auto); z-index: var(--tip-z, auto); opacity: var(--tip-op, 1); visibility: var(--tip-vis, visible); pointer-events: var(--tip-pe, auto); transition: var(--tip-tr, none); transition-delay: var(--tip-delay, 0s); max-width: 280px; padding: var(--space-6) var(--space-8); border-radius: var(--radius-sm); background: var(--iris-ink-900); color: var(--color-text-on-primary); font: var(--text-caption); font-weight: var(--font-weight-regular) }
.iris-tip-host { position: relative }
.iris-tip-host { --tip-pos: absolute; --tip-bottom: calc(100% + var(--space-8)); --tip-left: 50%; --tip-tf: translateX(-50%); --tip-w: max-content; --tip-z: var(--z-popover); --tip-op: 0; --tip-vis: hidden; --tip-pe: none; --tip-tr: opacity var(--motion-fast), visibility var(--motion-fast); min-width: var(--tip-host-min-w, auto) }
.iris-tip-host:hover, .iris-tip-host:focus-within { --tip-op: 1; --tip-vis: visible; --tip-delay: var(--motion-tooltip-delay) }
.iris-tip-host.is-below { --tip-bottom: auto; --tip-top: calc(100% + var(--space-8)) }
.iris-tip-host.is-full { --tip-display: none }
.iris-tip-host.iris-tip-host--block { display: block; min-width: 0; max-width: 100% }
```
