# TextButton

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/TextButton.js`](../../iris-ds/components/TextButton.js) · 계약 [`iris-ds/contracts/TextButton.md`](../../iris-ds/contracts/TextButton.md) · 쓰인 화면 42장 · 디자인 시스템 v1.0.20j

배경 없이 글자만 있는 약한 동작 버튼(파란 글자가 기본).

## 언제 쓰나
- 쓸 때: "전체 보기 ›" · "더 보기" · "되돌리기" · "지우기" 같은 보조 동작이나 이동 링크.
- 기본 = **파란 글자**. 오른쪽 `›`(chevron, `#i-chev`)은 **다른 화면으로 이동**할 때만 붙임.
- 약한 동작(지우기 · 해제 · 되돌리기)은 `color="assistive"`(회색 글자).
- 쓰지 않을 때: 주 동작 → Button. 아이콘만 → IconButton.

- 접는 줄(`더 입력하기 ⌄` / `접기 ⌃`, 2단계의 접힌 줄 `[변경 ⌄]` 등)은 이동이 아니므로 `color="assistive"`(회색)로 씀. `›`는 **다른 화면으로 이동**할 때만, 펼침 · 접힘은 `⌄`(`#i-chev-down`) · `⌃`(`#i-chev-up`).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<button>` · 기본 클래스 `iris-btn iris-btn--text` · 공통 동작 `pressable`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `size` | `large` → `iris-btn--l` · `medium` → `iris-btn--m` · `small` → `iris-btn--s` · `xsmall` → `iris-btn--xs` |
| `color` | `primary` → `iris-btn--text-primary` · `assistive` → `iris-btn--text-assistive` · `danger` → `iris-btn--text-danger` |

소스 머리 설명(변경 기록 포함):

> 가져온 것: size · disabled(aria-disabled) · loading · type="button" · as
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-btn.iris-btn--text) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| size | enum | `large` \| `medium` \| `small` \| `xsmall` | 없음 | CSS `.iris-btn--text`가 높이 32 · 글자 14/600으로 고정해서 실제 모양은 같음. 크기 클래스를 넣을 때의 효과는 확인 필요. | Variant |
| color | enum | `primary` \| `assistive` | `primary`(클래스 없이 파랑) | `assistive` = 회색 글자(`--color-text-secondary`). 올림 `--color-fill-neutral`(.08, 전에는 .05) · 누름 `--color-fill-assistive`(.12). 기본(파랑)은 올림 `--color-selected-bg` · 누름 `--color-selected-bg-strong`. | Variant |
| loading · disabled · type · onClick | Button과 같음 | — | — | `pressable` 공통 동작. 꺼짐은 투명 바탕 + 회색 글자. | Boolean / 코드 전용 |
| children | node | 글자 · `<svg>` | 없음 | 뒤 `›` 아이콘은 이동일 때만. | Text + Instance swap |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/TextButton.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.TextButton">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`pressable`). 다른 부품 의존 없음.

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<button class="iris-btn iris-btn--text" type="button">전체 보기<svg data-icon="i-chev"></svg></button>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 202행 · 이동 링크: 파랑 + › -->
<x-import component-from-global-scope="IRIS.TextButton" onClick="{{ goReport }}">전체 보기<svg><use href="#i-chev"></use></svg></x-import>

<!-- index.html 181행 · 약한 동작: 회색 -->
<x-import component-from-global-scope="IRIS.TextButton" color="assistive" onClick="{{ vwFClear }}">전체 보기</x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.TextButton`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- 이동이 아닌 동작에 `›`를 붙임 → `›`는 이동일 때만.
- 주 동작을 TextButton으로 숨김 → Button.

**바른 예 2**(접는 줄, `index.html` 626줄 근처 · 회색 + ⌄/⌃)

```html
<x-import component-from-global-scope="IRIS.TextButton" color="assistive" aria-expanded="{{ docOpenStr }}" onClick="{{ docFoldToggle }}">{{ docFoldLabel }}<svg><use href="#i-chev-down"></use></svg></x-import>
```

반례 추가: 접기 · 펼치기 버튼을 파랑(기본)으로 둠 → `color="assistive"`. 접는 줄에 `›`를 붙임 → ⌄/⌃.

### 4. 동작 제어

- 값 없음. `onClick`만 내보냄.
- 꺼짐: `disabled`(+`aria-disabled`) → 투명 바탕, 회색 글자.
- 로딩: Button과 같음(누름 막기 + `aria-busy`).

### 7. 제대로 썼는지 확인하는 법

- [ ] 기본(파랑) / `color="assistive"`(회색)를 뜻에 맞게 골랐는지
- [ ] `›` 아이콘이 화면 이동에만 쓰였는지
- [ ] 한 줄 글인지(길면 줄이거나 Tooltip.Host `truncated`)
- [ ] `<a>` · `<span onclick>` 대신 TextButton인지
- [ ] 접는 줄(더 입력하기 · 접기 · 변경 ⌄)이 `color="assistive"`이고 아이콘이 `⌄`/`⌃`인지
- [ ] 올림 · 누름 색이 부품 CSS 값(파랑: selected-bg, 회색: .08 / .12)인지(직접 칠하지 않았는지)

### 8. 접근성

- 키보드: Tab · Enter · Space.
- 포커스 표시: 2px `--color-line-focus` 바깥선.
- 화면 읽기 이름: 글자. 같은 이름("전체 보기")이 여러 번 나오면 `aria-label`로 구분 확인 필요.
- 긴 글: 한 줄. 잘림 안내는 Tooltip.Host.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| size | Size | Variant | CSS가 고정해서 사실상 한 크기(일대일 아님) |
| color | Color | Variant | Primary/Assistive |
| children(글자) | Label | Text |  |
| children(› 아이콘) | Trailing chevron | Boolean + Instance swap | 이동일 때만 켬 |
| loading · disabled | Loading · State=Disabled | Boolean / Variant |  |
| as · className · boxStyle · type · onClick | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--btn-m` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-px` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-m` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-ml` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--btn-text-r` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--color-action-primary` | `#005EEB` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-fill-neutral` | `rgba(112, 115, 124, .08)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-text-btn` | `0.0145em` |
| `--pop-btn-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-sm` | `6px` |
| `--radius-xl` | `12px` |
| `--size-control-l` | `48px` |
| `--size-control-m` | `40px` |
| `--size-control-s` | `32px` |
| `--size-control-xs` | `28px` |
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

[모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html) · [로그인](../../prototype/screens/pc-00-login.html) · [첫 로그인 · 인증번호 입력](../../prototype/screens/pc-00-login-code.html) · [로그인 · 회사 고르기](../../prototype/screens/pc-00-login-company.html) · [로그인 · 새 기기 확인(대표)](../../prototype/screens/pc-00-login-device.html) · [로그인 · 오류(등록 안 된 번호)](../../prototype/screens/pc-00-login-error.html) · [첫 로그인 · 본인 확인(인증번호)](../../prototype/screens/pc-00-login-verify.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [리포트](../../prototype/screens/pc-05-report.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-btn--l { height: var(--size-control-l); --btn-size-min: 96px; padding: 0 var(--btn-px, var(--space-20)); border-radius: var(--radius-xl); font: var(--text-role-btn-l) }
.iris-btn--m { height: var(--size-control-m); padding: 0 var(--space-16); border-radius: var(--radius-lg); font: var(--text-role-btn-m) }
.iris-btn--s { height: var(--size-control-s); padding: 0 var(--space-12); border-radius: var(--radius-md); font: var(--text-role-btn-m) }
.iris-btn--xs { height: var(--size-control-xs); padding: 0 10px; border-radius: var(--radius-sm); font-size: 12px; line-height: 16px; gap: var(--space-4) }
.iris-btn--text { background-color: transparent; color: var(--btn-text-color, var(--color-text-primary)); height: var(--size-control-s); padding: var(--btn-text-pad, 0 var(--space-8)); border-radius: var(--btn-text-r, var(--radius-sm)); font: var(--text-label-strong); gap: var(--btn-text-gap, var(--space-4)); --btn-size-min: 0; margin: var(--btn-text-m, var(--btn-m, 0)) }
.iris-btn--text.iris-btn--text-assistive { color: var(--btn-text-color, var(--color-text-secondary)) }
.iris-btn--text:disabled { background-color: transparent }
.iris-btn--text:hover:not(:disabled) { background-image: none; background-color: var(--color-fill-neutral) }
.iris-btn--text:active:not(:disabled) { background-image: none; background-color: var(--color-fill-assistive) }
.iris-btn--text.iris-btn--text-assistive:hover:not(:disabled) { background-color: var(--color-fill-neutral) }
.iris-btn--text.iris-btn--text-assistive:active:not(:disabled) { background-color: var(--color-fill-assistive) }
.iris-btn--l svg { width: 20px; height: 20px }
.iris-btn--m.iris-btn--outlined[data-pop-trigger="period"], .iris-btn--m.iris-btn--outlined[data-pop-trigger="filter"] { padding: 0 calc(var(--space-12) + var(--space-2)); gap: var(--pop-btn-gap, var(--space-6)) }
.iris-btn--m.iris-btn--outlined[data-pop-trigger="filter"] { --pop-btn-gap: var(--space-4) }
.iris-btn--text { --iris-ls: var(--letter-spacing-text-btn) }
.iris-summary .iris-btn--s { --iris-ls: var(--letter-spacing-label) }
.iris-btn--text.iris-btn--text-primary { color: var(--color-action-primary) }
.iris-btn--text.iris-btn--text-danger { color: var(--color-text-danger) }
.iris-btn--text.iris-btn--flush { margin-left: var(--btn-text-ml, calc(var(--space-8) * -1)) }
```
