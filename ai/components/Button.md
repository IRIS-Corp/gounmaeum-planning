# Button

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/Button.js`](../../iris-ds/components/Button.js) · 계약 [`iris-ds/contracts/Button.md`](../../iris-ds/contracts/Button.md) · 쓰인 화면 77장 · 디자인 시스템 v1.0.20j

채운 면 · 윤곽 · 약한 회색으로 "누르면 일이 일어나는" 동작을 하는 기본 버튼.

## 언제 쓰나
- 쓸 때: 저장 · 등록 · 확인 · 취소 · 삭제 같은 동작. 크기는 Large(48) · Medium(40) · Small(32) · XSmall(28).
- 파란 채움(`variant="primary"`)은 **한 화면에 하나**(그 화면의 주 동작). 예외: [검색] · [인증번호 받기]가 켜져 있을 때(글자가 있을 때)는 같이 써도 됨.
- 나머지 동작은 `outlined`(윤곽) 또는 `assistive`(약한 회색 면), 위험 동작은 `negative`.
- 쓰지 않을 때: 아이콘만 있는 버튼 → IconButton. 글자만 있는 약한 링크 · 더 보기 → TextButton. 값 고르기 → Chip · Select · Radio.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<button>` · 기본 클래스 `iris-btn` · 공통 동작 `pressable`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `size` | `large` → `iris-btn--l` · `medium` → `iris-btn--m` · `small` → `iris-btn--s` · `xsmall` → `iris-btn--xs` |
| `variant` | `primary` → `iris-btn--primary` · `assistive` → `iris-btn--assistive` · `negative` → `iris-btn--negative` · `outlined` → `iris-btn--outlined` |

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `fullWidth` | `iris-btn--block` |
| `fit` | `iris-btn--fit` |

소스 머리 설명(변경 기록 포함):

> 가져온 것: variant · size(+xsmall) · fullWidth · disabled(aria-disabled) · loading(누름 막기 · aria-busy) · type="button" · as
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-btn, --l/--m/--s/--xs, --primary/--assistive/--negative/--outlined, --block) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| size | enum | `large` \| `medium` \| `small` \| `xsmall` | 없음(크기 클래스가 안 붙음. 화면에서는 늘 지정) | 48 · 40 · 32 · 28 높이. large는 최소 폭 96. | Variant |
| variant | enum | `primary` \| `assistive` \| `negative` \| `outlined` | 없음 | 채운 파랑 / 약한 회색 면 / 위험(빨강) / 윤곽. | Variant |
| fullWidth | boolean | `true` \| `false` | false | 가로 100%(`iris-btn--block`). | Boolean |
| fit | boolean | `true` \| `false` | false | 최소 폭 없이 글 길이대로(`iris-btn--fit`). | Boolean |
| loading | boolean | `true` \| `false` | false | 누름 막기 + `aria-busy`. 도는 표시는 부품이 그리지 않음(필요하면 화면에서 안에 그림. PlaceSearchField 참고). | Boolean |
| disabled | boolean | `true` \| `false` | false | `disabled` + `aria-disabled`. 회색 꺼짐 모양. | Boolean |
| type | string | `button` \| `submit` 등 | `button`(태그가 button일 때) | 폼 안에서 실수로 제출되지 않게 기본 `button`. | 코드 전용 |
| onClick | function | 누를 때 부르는 함수 | 없음 | loading이면 막힘. | 코드 전용 |
| children | node | 글자 · 앞쪽 `<svg>` | 없음 | 버튼 안 내용. 아이콘은 16(Large 20)으로 자동 크기. | Text(라벨) + Instance swap(아이콘) |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Button.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.Button">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`) 하나뿐. 다른 부품 의존 없음.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<button class="iris-btn iris-btn--l iris-btn--primary" type="button">승인하기</button>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 163행 · 카드 안 주 동작(내용에 따라 variant가 정해짐) -->
<x-import component-from-global-scope="IRIS.Button" size="medium" variant="{{ st.variant }}" class-name="iris-btn--block" onClick="{{ st.go }}">{{ st.cta }}</x-import>

<!-- index.html 505행 · 약한 동작은 assistive, 비었으면 disabled -->
<x-import component-from-global-scope="IRIS.Button" size="medium" variant="assistive" disabled="{{ F.memoOff }}" onClick="{{ F.addMemo }}">남기기</x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.Button`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- 한 화면에 파란 채움 버튼 둘 이상 → 하나만 `primary`, 나머지는 `outlined` · `assistive`.
- 글자만 있는 링크를 Button으로 → `TextButton`.

### 4. 동작 제어

- 값 없음(누르는 부품). 동작은 `onClick`으로만 내보냄.
- 꺼짐: `disabled` → 회색 면 · 회색 글자, 포커스 못 받음, `aria-disabled="true"`.
- 로딩: `loading` → 클릭 · 마우스다운 · 포인터다운을 모두 막음, `aria-busy="true"`.
- 읽기 전용 · 오류 상태: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `<button>`을 직접 쓰지 않고 `IRIS.Button`인지
- [ ] `size`를 넣었는지(48 / 40 / 32 / 28 중 하나)
- [ ] 한 화면에 `variant="primary"`가 하나뿐인지([검색] · [인증번호 받기] 켜짐 상태 예외)
- [ ] 꺼짐은 `disabled`, 진행 중은 `loading`으로 처리했는지(클래스로 흉내 내지 않음)
- [ ] 색 · 높이를 인라인 / `!important`로 바꾸지 않았는지

### 8. 접근성

- 키보드: Tab으로 이동, Enter · Space로 누름(기본 button 동작).
- 포커스 표시: `:focus-visible` 2px `--color-line-focus` 바깥선(오프셋 2). 포커스 돌아가기는 열린 층(Modal 등) 쪽 책임.
- 화면 읽기 이름: 안의 글자. 아이콘만 넣으면 안 됨(IconButton + `aria-label`).
- 긴 글: 줄바꿈 없이 한 줄 기준. 잘리는 글이면 Tooltip.Host `truncated` 확인 필요(Button 자체는 말줄임 규칙을 갖고 있지 않음).

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| size | Size | Variant | Large/Medium/Small/XSmall ↔ large/medium/small/xsmall |
| variant | Type | Variant | Primary/Assistive/Negative/Outlined |
| fullWidth | Full width | Boolean |  |
| fit | Fit | Boolean | 피그마는 Auto layout 폭으로 대체 가능(일대일 아님) |
| loading | Loading | Boolean | 도는 표시는 코드가 안 그림 → 피그마에서는 아이콘 슬롯으로 별도 표현(일대일 아님) |
| disabled | State = Disabled | Variant | hover · pressed · focus는 CSS 상태라 피그마 State Variant로만 표현 |
| children(글자) | Label | Text |  |
| children(앞 아이콘) | Leading icon | Instance swap + Boolean(Show icon) | 코드는 children에 `<svg>`를 넣는 방식이라 일대일이 아님 |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--btn-align-self` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-flex` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-justify-self` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-lead-mr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-m` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-min-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-primary-flex` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-primary-min-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-px` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-size-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-m` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-ml` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-r` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-action-negative-bg` | `rgba(193, 23, 23, .08)` |
| `--color-action-negative-text` | `#C11717` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-disabled` | `#F4F4F5` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-fill-neutral` | `rgba(112, 115, 124, .08)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-family-sans` | `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--font-weight-semibold` | `600` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-text-btn` | `0.0145em` |
| `--motion-base` | `150ms ease` |
| `--pop-btn-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-sm` | `6px` |
| `--radius-xl` | `12px` |
| `--size-control-l` | `48px` |
| `--size-control-m` | `40px` |
| `--size-control-s` | `32px` |
| `--size-control-xs` | `28px` |
| `--size-touch-mobile` | `44px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-btn-l` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-btn-m` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 홈(내 신청)](../../prototype/screens/m-01-home.html) · [모바일 · 홈(대표 · 신청 없음)](../../prototype/screens/m-01-home-admin.html) · [모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html) · [오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [로그인](../../prototype/screens/pc-00-login.html) · [첫 로그인 · 인증번호 입력](../../prototype/screens/pc-00-login-code.html) · [로그인 · 회사 고르기](../../prototype/screens/pc-00-login-company.html) · [로그인 · 새 기기 확인(대표)](../../prototype/screens/pc-00-login-device.html) · [로그인 · 일반 임직원 안내](../../prototype/screens/pc-00-login-emp.html) · [로그인 · 오류(등록 안 된 번호)](../../prototype/screens/pc-00-login-error.html) · [첫 로그인 · 본인 확인(인증번호)](../../prototype/screens/pc-00-login-verify.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-btn { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-8); border: 0; cursor: pointer; white-space: nowrap; text-decoration: none; font-family: var(--font-family-sans); font-weight: var(--font-weight-semibold); transition: background-color var(--motion-base), color var(--motion-base); background-image: none; margin: var(--btn-m, 0); flex: var(--btn-flex, 0 1 auto); align-self: var(--btn-align-self, auto); justify-self: var(--btn-justify-self, auto); min-width: var(--btn-min-w, var(--btn-size-min, auto)) }
.iris-btn--l { height: var(--size-control-l); --btn-size-min: 96px; padding: 0 var(--btn-px, var(--space-20)); border-radius: var(--radius-xl); font: var(--text-role-btn-l) }
.iris-btn--m { height: var(--size-control-m); padding: 0 var(--space-16); border-radius: var(--radius-lg); font: var(--text-role-btn-m) }
.iris-btn--s { height: var(--size-control-s); padding: 0 var(--space-12); border-radius: var(--radius-md); font: var(--text-role-btn-m) }
.iris-btn--xs { height: var(--size-control-xs); padding: 0 10px; border-radius: var(--radius-sm); font-size: 12px; line-height: 16px; gap: var(--space-4) }
.iris-btn--primary { background-color: var(--color-action-primary); color: var(--color-text-on-primary); flex: var(--btn-primary-flex, var(--btn-flex, 0 1 auto)); min-width: var(--btn-primary-min-w, var(--btn-min-w, var(--btn-size-min, auto))) }
.iris-btn--assistive { background-color: var(--color-fill-assistive); color: var(--color-text-primary) }
.iris-btn--negative { background-color: var(--color-action-negative-bg); color: var(--color-action-negative-text) }
.iris-btn--negative:first-child:where(:not(.sc-host-x > *)), :where(.sc-host-x):first-child > .iris-btn--negative { margin-right: var(--btn-lead-mr, 0) }
.iris-btn--outlined.iris-btn--off-outlined:disabled { background-color: var(--color-bg-surface); color: var(--color-text-disabled); box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-btn--outlined { background-color: var(--color-bg-surface); color: var(--color-text-primary); box-shadow: var(--border-control) }
.iris-btn--text { background-color: transparent; color: var(--btn-text-color, var(--color-text-primary)); height: var(--size-control-s); padding: var(--btn-text-pad, 0 var(--space-8)); border-radius: var(--btn-text-r, var(--radius-sm)); font: var(--text-label-strong); gap: var(--btn-text-gap, var(--space-4)); --btn-size-min: 0; margin: var(--btn-text-m, var(--btn-m, 0)) }
.iris-btn--text.iris-btn--text-assistive { color: var(--btn-text-color, var(--color-text-secondary)) }
.iris-btn--block { width: 100% }
.iris-btn:hover:not(:disabled) { background-image: linear-gradient(rgba(23,23,25,.06), rgba(23,23,25,.06)) }
.iris-btn:active:not(:disabled) { background-image: linear-gradient(rgba(23,23,25,.12), rgba(23,23,25,.12)) }
.iris-btn:focus { outline: none }
.iris-btn:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-btn:disabled, .iris-btn[aria-disabled="true"] { background-color: var(--color-bg-disabled); color: var(--color-text-disabled); box-shadow: none; cursor: default }
.iris-btn--text:disabled { background-color: transparent }
.iris-btn--text:hover:not(:disabled) { background-image: none; background-color: var(--color-fill-neutral) }
.iris-btn--text:active:not(:disabled) { background-image: none; background-color: var(--color-fill-assistive) }
.iris-btn--text.iris-btn--text-assistive:hover:not(:disabled) { background-color: var(--color-fill-neutral) }
.iris-btn--text.iris-btn--text-assistive:active:not(:disabled) { background-color: var(--color-fill-assistive) }
.iris-btn svg { flex: none; width: 16px; height: 16px }
.iris-btn--l svg { width: 20px; height: 20px }
.iris-btn--fit { --btn-size-min: 0 }
.iris-btn { --iris-ls: normal }
.iris-btn--m.iris-btn--outlined[data-pop-trigger="period"], .iris-btn--m.iris-btn--outlined[data-pop-trigger="filter"] { padding: 0 calc(var(--space-12) + var(--space-2)); gap: var(--pop-btn-gap, var(--space-6)) }
.iris-btn--m.iris-btn--outlined[data-pop-trigger="filter"] { --pop-btn-gap: var(--space-4) }
.iris-btn--text { --iris-ls: var(--letter-spacing-text-btn) }
.iris-summary .iris-btn--s { --iris-ls: var(--letter-spacing-label) }
.iris-btn.iris-btn--block { width: 100% }
.iris-btn--text.iris-btn--text-primary { color: var(--color-action-primary) }
.iris-btn--text.iris-btn--text-danger { color: var(--color-text-danger) }
.iris-btn--text.iris-btn--flush { margin-left: var(--btn-text-ml, calc(var(--space-8) * -1)) }
.iris-btn.iris-btn--touch { height: var(--size-touch-mobile) }
```
