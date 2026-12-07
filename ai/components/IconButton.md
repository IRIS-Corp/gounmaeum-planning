# IconButton

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/IconButton.js`](../../iris-ds/components/IconButton.js) · 계약 [`iris-ds/contracts/IconButton.md`](../../iris-ds/contracts/IconButton.md) · 쓰인 화면 67장 · 디자인 시스템 v1.0.20j

글자 없이 아이콘 하나만 있는 정사각형 버튼.

## 언제 쓰나
- 쓸 때: 닫기 · 메뉴 접기 · 크게 보기 · 입력칸 안 ✕ 같이 뜻이 아이콘으로 충분한 동작. **`aria-label` 필수**.
- 쓰지 않을 때: 글자가 필요한 동작 → Button. 링크처럼 보이는 약한 동작 → TextButton. 파란 채움(`primary`)은 Button과 같은 "한 화면 하나" 규칙을 따름.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<button>` · 기본 클래스 `iris-icon-btn` · 공통 동작 `pressable`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `size` | `medium` → `iris-icon-btn--m` · `small` → `iris-icon-btn--s` |
| `variant` | `primary` → `iris-icon-btn--primary` · `assistive` → `iris-icon-btn--assistive` · `outlined` → `iris-icon-btn--outlined` |

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `smallIcon` | `iris-icon-btn--icon-s` |
| `back` | `iris-icon-btn--back` |
| `subtle` | `iris-icon-btn--subtle` |

소스 머리 설명(변경 기록 포함):

> 가져온 것: variant · size · disabled · type="button" · aria-label 필수(문서 4-2)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-icon-btn, --m/--s, --primary/--assistive) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| size | enum | `medium` \| `small` | 없음 | `medium`=40(모서리 10 = `--radius-lg`, 둥글기 사다리), `small`=32(모서리 `--radius-md`). 아이콘은 20. | Variant |
| variant | enum | `primary` \| `assistive` \| `outlined` | 없음(투명 바탕) | 파랑 채움 / 약한 회색 면 / 윤곽(둥글기 10). | Variant |
| smallIcon | boolean | `true` \| `false` | false | 아이콘 14(`iris-icon-btn--icon-s`). | Boolean |
| back | boolean | `true` \| `false` | false | 뒤로가기 모양(원형 · 왼쪽 음수 여백). | Boolean |
| subtle | boolean | `true` \| `false` | false | 회색 아이콘(`--color-text-secondary`). | Boolean |
| aria-label | string | 화면 읽기 이름 | 없음(필수로 쓰기) | 소스는 필수라고 주석만 있고 코드로 막지는 않음. | Text |
| loading · disabled · type · onClick | Button과 같음 | — | — | `pressable` 공통 동작. | Boolean / 코드 전용 |
| children | node | `<svg><use href="#i-…"></svg>` | 없음 | 아이콘. | Instance swap |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/IconButton.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.IconButton">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`). 아이콘은 `<svg><use href="#i-…"></svg>`로 넣음(Icon 부품 · 스프라이트).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<button aria-label="알림" class="iris-icon-btn iris-icon-btn--m" type="button"><svg data-icon="i-bell"></svg></button>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 112행 · 아이콘 버튼 + Tooltip.Host -->
<x-import component-from-global-scope="IRIS.Tooltip.Host"><x-import component-from-global-scope="IRIS.IconButton" size="small" aria-label="메뉴 펼치기" onClick="{{ toggleSnb }}"><svg><use href="#i-sidebar"></use></svg></x-import><x-import component-from-global-scope="IRIS.Tooltip" role="tooltip">메뉴 펼치기</x-import></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.IconButton`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `aria-label` 없이 아이콘만 → 화면 읽기가 "버튼"으로만 읽음.
- `<div onclick>`에 아이콘 얹기 → `IRIS.IconButton`.

### 4. 동작 제어

- 값 없음. `onClick`만 내보냄.
- 꺼짐 `disabled`(+`aria-disabled`), 로딩 `loading`은 Button과 같음.
- 꺼짐 모양 전용 CSS는 확인 필요(.iris-icon-btn:disabled 규칙은 따로 보이지 않음).

- 상태 색(투명 바탕 기본): 올림 `--color-fill-assistive`(.12, 전에는 .05 `--color-fill-hover-layer`라 흰 바탕에서 안 보였음) · 누름 `--color-line-default`(.16).
- 채운 변형은 바탕을 그대로 두고 어두운 층을 얹음: `primary` 올림 검정 .06 · 누름 .12, `assistive` 올림 검정 .06 · 누름 .12. `outlined`는 전용 상태 규칙이 없고 위 기본 규칙(올림 .12 · 누름 .16)을 따름.
- 종 버튼(`TopBar.Bell`, `.iris-bell`)도 올림 `--color-fill-assistive` · 누름 `--color-line-default`로 같음. 단 종은 크기 `--size-control-l` · 모서리 `--radius-sm`이라 위 크기 · 모서리 규칙(40 · 10)은 해당 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `aria-label`이 있는지
- [ ] `size`가 medium(40) / small(32) 중 하나인지
- [ ] 아이콘 크기를 `svg` 인라인 width로 바꾸지 않고 `smallIcon`으로 했는지
- [ ] 글자가 필요하면 Button / TextButton으로 바꿨는지
- [ ] 투명 바탕 IconButton의 올림이 `--color-fill-assistive`(.12), 누름이 `--color-line-default`(.16)인지(인라인으로 .05 같은 값을 만들지 않았는지)
- [ ] `size` 없음/`medium`일 때 모서리가 10인지(직접 `border-radius`를 주지 않았는지)

### 8. 접근성

- 키보드: Tab · Enter · Space(기본 button).
- 포커스 표시: 2px `--color-line-focus` 바깥선.
- 화면 읽기 이름: `aria-label`이 유일한 이름.
- 긴 글: 해당 없음. 아이콘 뜻 설명이 필요하면 옆의 Tooltip.Host 사용 규칙은 Tooltip 계약 참고.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| size | Size | Variant | Medium/Small |
| variant | Type | Variant |  |
| smallIcon | Small icon | Boolean |  |
| back | Back | Boolean |  |
| subtle | Subtle | Boolean |  |
| aria-label | Accessibility name | Text(속성 설명용) | 피그마에서는 레이어 이름으로 대신. 일대일 아님 |
| children | Icon | Instance swap |  |
| loading · disabled | Loading · State=Disabled | Boolean / Variant |  |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--icon-btn-size` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--motion-base` | `150ms ease` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--size-control-m` | `40px` |
| `--size-control-s` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |

## 쓰인 화면

[모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: var(--icon-btn-size, auto); height: var(--icon-btn-size, auto); border: 0; padding: 0; cursor: pointer; background: transparent; color: var(--color-text-primary); transition: background-color var(--motion-base) }
.iris-icon-btn--m { width: var(--icon-btn-size, var(--size-control-m)); height: var(--icon-btn-size, var(--size-control-m)); border-radius: var(--radius-lg) }
.iris-icon-btn--s { width: var(--icon-btn-size, var(--size-control-s)); height: var(--icon-btn-size, var(--size-control-s)); border-radius: var(--radius-md) }
.iris-icon-btn--assistive { background: var(--color-fill-assistive) }
.iris-icon-btn--subtle { color: var(--color-text-secondary) }
.iris-icon-btn--primary { background: var(--color-action-primary); color: var(--color-text-on-primary) }
.iris-icon-btn--primary:hover { background-color: var(--color-action-primary); background-image: linear-gradient(rgba(23,23,25,.06), rgba(23,23,25,.06)) }
.iris-icon-btn:hover { background-color: var(--color-fill-assistive) }
.iris-icon-btn:active { background-color: var(--color-line-default) }
.iris-icon-btn--primary:active { background-color: var(--color-action-primary); background-image: linear-gradient(rgba(23,23,25,.12), rgba(23,23,25,.12)) }
.iris-icon-btn--assistive:active { background-color: var(--color-fill-assistive); background-image: linear-gradient(rgba(23,23,25,.12), rgba(23,23,25,.12)) }
.iris-icon-btn--assistive:hover { background-image: linear-gradient(rgba(23,23,25,.06), rgba(23,23,25,.06)) }
.iris-icon-btn:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-icon-btn svg { width: 20px; height: 20px }
.iris-icon-btn--s svg { width: 20px; height: 20px }
.iris-icon-btn--icon-s svg { width: 14px; height: 14px }
.iris-icon-btn--icon-m svg { width: 16px; height: 16px }
.iris-icon-btn--outlined { background: var(--color-bg-surface); box-shadow: var(--border-control); border-radius: var(--radius-lg) }
.iris-icon-btn--back { border-radius: var(--radius-full); margin: 0 var(--space-4) 0 calc(var(--space-8) * -1) }
.iris-icon-btn--back svg { width: 24px; height: 24px }
```
