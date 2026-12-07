# Tabs

> 분류 **2 고르기** · 소스 [`iris-ds/components/Tabs.js`](../../iris-ds/components/Tabs.js) · 계약 [`iris-ds/contracts/Tabs.md`](../../iris-ds/contracts/Tabs.md) · 쓰인 화면 35장 · 디자인 시스템 v1.0.20j

같은 화면에서 **내용 구역을 바꾸는** 탭 줄. 규칙은 하나: **선택된 탭 = 글자색(`--color-text-primary`) + 아래 2px 밑줄(`--color-line-strong`)**, 선택 안 된 탭 = `--color-text-secondary`.

## 언제 쓰나
- `SegmentedControl`과의 차이: Segmented는 같은 내용을 보는 방식을 바꾸는 작은 통. Tabs는 화면 구역(예: 진행 중 · 완료)을 바꿈.
- `SideNav` · `TopBar`와의 차이: 페이지 이동은 내비게이션, 같은 페이지 안 구역은 Tabs.
- `TopBar.Sub variant="tabs"` 안에 넣으면 아래 선이 겹치지 않도록 `.iris-subbar--tabs .iris-tabs { box-shadow:none }`가 적용된다(선이 두 줄 쌓이지 않음).

- **글자는 모든 탭 16/600/24**(알림 패널 탭 포함, `--text-role-tab` 또는 `--text-body-strong`). 선택 표시는 글자색 + 밑줄뿐이고 굵기는 바뀌지 않음(v1.0.17a).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-tabs` · 공통 동작 `custom`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Tabs.Tab` (`<button>`) 기본 `iris-tab`

소스 머리 설명(변경 기록 포함):

> 가져온 것: role="tablist" · tab · aria-selected · 고른 탭만 Tab 순서(tabIndex 0) · 방향키 · Home · End로 옮기며 고름
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-tabs, .iris-tab) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `Tabs` = `div`(`iris-tabs`) · `Tabs.Tab` = `button`(`iris-tab`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `role`(Tabs) | string | 기본 `tablist` | `tablist` | 비어 있으면 `tablist`를 채움 | 대응 없음 |
| `aria-label`(Tabs) | string | 탭 줄 이름 | 없음 | 화면 읽기 이름(예: 설정) | Text |
| `Tab` `aria-selected` | `true` · `false` | 선택된 탭 = `true` | 없음 | 밑줄 + 글자색을 결정. 이 값이 있으면 `tabIndex`가 자동(`true`=0, 아니면 -1) | Variant `상태=선택/기본` |
| `Tab` `role` | string | 기본 `tab` | `tab` | 비어 있으면 `tab`을 채움 | 대응 없음 |
| `Tab` `tabIndex` | number | — | `aria-selected` 값이 있으면 0 또는 -1 | 직접 주면 그 값을 씀 | 대응 없음 |
| `Tab` `onClick` | 함수 | — | 없음 | 탭을 고르는 핸들러 | 대응 없음(이벤트) |
| `Tab` `disabled` · `loading` | boolean | `true` · `false` | `false` | `pressable` 공통: `aria-disabled` / `aria-busy` + 누름 막기 | Boolean `꺼짐` |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Tabs.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Tabs">`
- 탭: `<x-import component-from-global-scope="IRIS.Tabs.Tab">`
- 자주 같이 쓰는 곳: `IRIS.TopBar.Sub variant="tabs"`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.rove` · `u.pressable`

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div role="tablist" class="iris-tabs"><button role="tab" aria-selected="true" tabindex="0" class="iris-tab" type="button">처리 중 7</button><button role="tab" aria-selected="false" tabindex="-1" class="iris-tab" type="button">완료 33</button></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.Tabs" role="tablist">
  <sc-for list="{{ caseTabs }}" as="tb"><x-import component-from-global-scope="IRIS.Tabs.Tab" role="tab" aria-selected="{{ tb.sel }}" onClick="{{ tb.pick }}">{{ tb.label }}</x-import></sc-for>
</x-import>
```

`index.html` 222행 근처(임직원 경조사의 진행 중 · 완료 탭). 선택 표시는 `aria-selected`만으로 한다.

#### 반례 (시스템을 우회하는 예)

- 선택된 탭을 `style="border-bottom:2px solid #000"` · `style="color:#171719"`처럼 직접 칠함 → `aria-selected="true"`.
- 선택 표시를 배경색 채움 · 알약 모양 등 **다른 규칙**으로 만듦(탭 규칙은 색 + 밑줄 하나).
- `<div class="tab">`을 새로 만들어 같은 탭 줄을 다시 만듦.
- 탭 줄 아래에 따로 `border-bottom`을 한 줄 더 그려 선이 두 줄 쌓임(`TopBar.Sub` 안에서는 이미 겹침 방지됨).
- 탭이 많아 넘친다고 브라우저 기본 `<select>`로 대체 → `IRIS.Select` 또는 구성 재검토.
- `!important`로 `.iris-tab[aria-selected="true"]` 덮어쓰기.

### 4. 동작 제어

- 값 보관: **controlled**. 선택된 탭은 화면이 `aria-selected`로 알려 준다. 컴포넌트는 값을 들고 있지 않음.
- 이벤트: `Tab`의 `onClick`. 방향키 ← →/`Home`/`End`는 `u.rove(..., {activate:true})`로 다음 탭에 포커스를 옮기며 곧바로 `click()`(이동 = 선택).
- 꺼짐: `Tab disabled` → `aria-disabled=true`. 방향키 이동은 `disabled` 속성 버튼만 건너뜀.
- 읽기 전용 · 오류 상태: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] `Tabs`에 `role="tablist"`, 각 `Tab`에 `role="tab"` + `aria-selected`가 있다.
- [ ] `aria-selected="true"`가 정확히 하나다.
- [ ] 선택 표시가 글자색 + 밑줄뿐이다(채움 · 테두리 상자 없음).
- [ ] 탭 높이는 48(소스 `.iris-tab { height:48px }`, 토큰 아님)이고 탭 간격은 `--space-24`다.
- [ ] 탭 줄 아래 선이 한 줄만 보인다(`TopBar.Sub` 안이면 `.iris-subbar--tabs`).
- [ ] 모든 탭 글자가 16/600이고 고른 탭도 굵기가 같은가(색 + 밑줄만 다름, 알림 패널 포함)

### 8. 접근성

- 키보드: 선택된 탭만 Tab 순서(`tabIndex=0`), 나머지는 -1. ← → · `Home` · `End`로 이동하며 선택. `Enter` · `Space`는 `button` 기본.
- 포커스 표시: `:focus-visible { outline:2px solid var(--color-line-focus); outline-offset:-2px }`(소스 `.iris-tab:focus-visible`). 마우스 클릭의 `:focus`는 윤곽선 없음.
- 포커스 돌아가기: 해당 없음(층이 아님).
- 화면 읽기: `tablist` · `tab` · `aria-selected`. 탭과 내용(`tabpanel`)을 잇는 `aria-controls`는 소스가 만들어 주지 않음(확인 필요).
- 긴 글: `white-space:nowrap`. 말줄임 규칙은 없음(탭 이름을 짧게).

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| Tab 상태 | Variant | `Tab aria-selected` | `상태=선택/기본`(필요하면 `포커스`는 상태 Variant로) |
| 라벨 | Text | `Tab` children | — |
| 꺼짐 | Boolean | `Tab disabled` | — |
| 탭 목록 | Slot | `Tabs` children | — |
| 탭 줄 이름 | Text | `aria-label` | 접근성 이름, 주석으로 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-focus` | `#005EEB` |
| `--color-line-strong` | `#171719` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--letter-spacing-body` | `-0.012em` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-align` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-display` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tab-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--tabs-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-tab` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [모바일 · 설정(보기만 · 도움)](../../prototype/screens/m-05-settings.html) · [모바일 · 설정(대표 · PC 안내)](../../prototype/screens/m-05-settings-admin.html) · [모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-tabs { display: flex; gap: var(--space-24); --tabs-line: inset 0 -1px 0 var(--color-line-default) }
.iris-tabs { box-shadow: var(--tabs-line) }
.iris-tab { --tab-h: 48px; --tab-pad: 0; border: 0; background: transparent; --tab-font: var(--text-body-strong); --tab-color: var(--color-text-secondary); cursor: pointer; white-space: nowrap }
.iris-tab { height: var(--tab-h); padding: var(--tab-pad); font: var(--tab-font); color: var(--tab-color); box-shadow: var(--tab-line, none); display: var(--tab-display, inline-block); align-items: var(--tab-align, normal); gap: var(--tab-gap, normal) }
.iris-tab[aria-selected="true"] { --tab-color: var(--color-text-primary); --tab-line: inset 0 -2px 0 var(--color-line-strong) }
.iris-tab:focus { outline: none }
.iris-tab:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: -2px }
.iris-subbar--tabs .iris-tabs { --tabs-line: none }
.iris-tab { --iris-ls: var(--letter-spacing-body) }
.iris-smsm__tabs .iris-tab { --tab-display: inline-flex; --tab-align: center; --tab-gap: var(--space-6) }
.iris-tabs .iris-tab, .iris-card__title { --iris-ls: normal }
.iris-set__tabs .iris-tab { --tab-display: inline-flex; --tab-align: center; --tab-gap: var(--space-6) }
.iris-tabs.iris-set__tabs { min-height: 56px; margin-bottom: var(--space-32); --tabs-line: inset 0 -1px 0 var(--color-line-default) }
.iris-set__tabs .iris-tab { --tab-h: 56px; --tab-pad: 0; --tab-font: var(--text-body-strong); --tab-color: var(--color-text-secondary); --iris-ls: normal }
.iris-set__tabs .iris-tab[aria-selected="true"] { --tab-color: var(--color-text-primary); --tab-line: inset 0 -2px 0 var(--color-text-primary) }
.iris-tabs.iris-set__subtabs { gap: var(--space-24) }
.iris-set__subtabs .iris-tab { --tab-display: inline-flex; --tab-align: center; --tab-gap: var(--space-6) }
.iris-tabs.iris-set__tabs { gap: calc(var(--space-24) + var(--space-2) + var(--space-2) / 2) }
.iris-tabs.iris-ntf__tabs { flex: none; gap: var(--space-20); padding: 0 var(--space-20); --tabs-line: inset 0 -1px 0 var(--color-line-divider) }
.iris-ntf__tabs .iris-tab, .iris-ntf__tabs .iris-tab[aria-selected="true"] { --tab-h: 48px; --tab-font: var(--text-role-tab) }
```
