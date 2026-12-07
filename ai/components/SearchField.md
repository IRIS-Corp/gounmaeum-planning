# SearchField

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/SearchField.js`](../../iris-ds/components/SearchField.js) · 계약 [`iris-ds/contracts/SearchField.md`](../../iris-ds/contracts/SearchField.md) · 쓰인 화면 63장 · 디자인 시스템 v1.0.20j

앞에 돋보기가 있는 한 줄 검색칸. 높이 40 · 둥글기 10(작은 입력칸).

## 언제 쓰나
- 쓸 때: 목록 위 툴바 · 상단 전체 찾기 같은 가벼운 검색(글자 치면서 걸러냄).
- 쓰지 않을 때: 폼의 입력칸 → TextField(48). 결과 목록 + [검색] 버튼이 필요한 장례식장 찾기 → PlaceSearchField.
- 폭: 최소 120 · 최대 360.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `iris-search` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 가져온 것: 돋보기 아이콘 · 값 · onChange · Esc = onClear(있을 때)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-search) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표

| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| icon | string | 스프라이트 주소 | `#i-search` | 앞 아이콘 바꾸기. | Instance swap |
| onClear | function | Esc를 눌렀을 때 부를 함수 | 없음 | 있을 때만 Esc가 `onClear`를 부름. ⊗ 버튼은 그리지 않음. | 코드 전용 |
| inputClassName | string | 클래스 이름 | 없음 | `<input>`에 붙는 클래스. | 코드 전용 |
| value · onChange · placeholder · onKeyDown · aria-* · … | input 기본 속성 | — | — | 나머지 모두 `<input>`에 전달. | Text · Variant |
| children | node | 입력칸 뒤에 붙는 내용(예: 결과 목록) | 없음 | `<input>` 뒤에 그려짐. | Slot |
| wrap*(wrapOnClick · wrapRole · wrapId · …) | — | — | 없음 | 바깥 `span`에 붙는 속성. | 코드 전용 |
| as | string(태그 이름) | `button` 등 다른 태그 | 부품 기본 태그 | 태그만 바꿈(예: `as="label"`). | 코드 전용(피그마에 없음) |
| className (`class-name`) | string | CSS 클래스 이름 | 없음 | 자리 잡기용 클래스를 덧붙임. 모양을 덮어쓰는 용도 금지. | 코드 전용 |
| boxStyle (`box-style`) | string \| object | 인라인 style | 없음 | 위치 · 배치 같은 자리 잡기만. 색 · 크기 값 직접 쓰기 금지. | 코드 전용 |

> `dc-props="{{ … }}"`로 한꺼번에 넘길 수도 있음. 위 표에 없는 Prop은 소스에 없으므로 만들어 쓰지 않음. 기본값 칸의 "없음"은 소스에 기본값이 없다는 뜻.

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/SearchField.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 만들어짐. 불러오는 순서는 상관없음: `IRIS_QUEUE`에 등록됨)
- 화면에서: `<x-import component-from-global-scope="IRIS.SearchField">`
- 스타일: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 의존: `_core.js`(`rest` · `wrapExtra` · `compose`).

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span class="iris-search"><svg data-icon="i-search"></svg><input placeholder="이름 · 본부 · 장소 검색"></span>
```

### 6. 바른 예 · 반례

**바른 예**(실제 콘솔 화면 `index.html`에서)

```html
<!-- index.html 226행 -->
<x-import component-from-global-scope="IRIS.SearchField" placeholder="{{ searchPh }}" aria-label="경조사 찾기" value="{{ q }}" onChange="{{ setQ }}"></x-import>
```

**반례**

- 인라인 색 · 글자 크기: `<button style="background:#3366FF;color:#fff;height:44px">` → 색 · 크기는 부품 Prop과 토큰으로만.
- 임의 여백: `box-style="margin-left:13px"` → `var(--space-*)` 값만.
- 같은 부품 새로 만들기: `<button class="my-btn">`처럼 직접 그림 → `IRIS.SearchField`을 씀.
- `!important`로 부품 CSS 덮어쓰기 금지.
- `<input>` + 돋보기 svg를 직접 겹치기 → SearchField.
- 목록 툴바에서 TextField(48)를 검색칸으로 → SearchField(40).

### 4. 동작 제어

- 값은 부모가 들고 있음(controlled): `value` + `onChange`.
- 이벤트: `onChange`, `onKeyDown`, Esc → `onClear`.
- 꺼짐 · 오류 전용 모양: 소스에 없음(확인 필요). 포커스: `--border-focus`.

### 7. 제대로 썼는지 확인하는 법

- [ ] `aria-label`이 있는지(placeholder만으로는 이름이 안 됨)
- [ ] `value` + `onChange` 쌍
- [ ] 높이 40 / 둥글기 10을 바꾸지 않았는지
- [ ] [검색] 버튼이 필요한 경우 PlaceSearchField로 갈아탔는지

### 8. 접근성

- 키보드: Tab 이동, 입력. Esc = `onClear`(있을 때).
- 포커스 표시: 테두리 `--border-focus`.
- 화면 읽기 이름: `aria-label` 필수. 돋보기 `svg`는 장식.
- 긴 글: 한 줄, 넘치면 안에서 스크롤.

### 9. Figma 속성 ↔ 코드 Prop 대응표

| 코드 Prop | Figma 이름(제안) | 종류 | 비고 |
|---|---|---|---|
| icon | Leading icon | Instance swap |  |
| value / placeholder | Value · Placeholder | Text |  |
| children | Trailing / Results | Slot |  |
| onClear | — | — | 코드 전용(Esc 동작) |
| inputClassName · wrap* · className · boxStyle · as | — | 코드 전용 |

> 지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 "Figma 이름(제안)"으로만 적음. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나. 일대일이 아닌 것은 비고에 이유를 적음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--border-focus` | `inset 0 0 0 1px #005EEB, 0 0 0 4px rgba(0, 94, 235, .12)` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--layout-topbar-search` | `280px` |
| `--radius-lg` | `10px` |
| `--search-flex` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--search-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--search-max` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--search-pr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--search-r` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--search-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--size-control-m` | `40px` |
| `--space-12` | `12px` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-search { position: relative; display: flex; align-items: center; flex: var(--search-flex, 1 1 auto); width: var(--search-w, auto); min-width: 120px; max-width: var(--search-max, 360px) }
.iris-search > svg { position: absolute; left: var(--space-12); width: 20px; height: 20px; color: var(--color-text-secondary); pointer-events: none }
.iris-search > input { width: 100%; height: var(--search-h, var(--size-control-m)); padding: 0 var(--search-pr, var(--space-12)) 0 40px; border: 0; border-radius: var(--search-r, var(--radius-lg)); background: var(--color-bg-surface); box-shadow: var(--border-control); font: var(--text-body); color: var(--color-text-primary) }
.iris-search > input::placeholder { color: var(--color-text-placeholder) }
.iris-search > input:focus { outline: none; box-shadow: var(--border-focus) }
.iris-topbar .iris-search { flex: 0 0 var(--layout-topbar-search) }
.iris-list-toolbar--fl .iris-search { flex: 0 1 360px }
```
