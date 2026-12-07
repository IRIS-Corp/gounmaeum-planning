# ListRow

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/ListRow.js`](../../iris-ds/components/ListRow.js) · 계약 [`iris-ds/contracts/ListRow.md`](../../iris-ds/contracts/ListRow.md) · 쓰인 화면 24장 · 디자인 시스템 v1.0.20j

한 줄짜리 **목록 항목**(제목 + 부제 + 오른쪽 메타). 줄 사이에만 선(`box-shadow` 한 줄)이며 **마지막 줄 아래 선은 없다**(`:last-child`). 선택 가능한 줄은 `role="option"`/`button` + `tabIndex`로 키보드를 쓴다.

## 언제 쓰나
- `Table`과의 차이: 열 비교가 필요하면 Table, 단일 목록이면 ListRow.
- `MenuItem`과의 차이: Menu 항목은 동작 실행, ListRow는 보여 주기/고르기.
- `RadioRow`: 값을 고르는 폼 줄은 `RadioRow`.

- **선은 줄이 직접 그림**: `.iris-row`가 자기 `box-shadow`로 아래 선을 그리고, 올림 배경은 `::before`라 선을 가리지 않음. 목록 부모의 inset 그림자로 선을 그리지 않음(부모 선은 줄 올림 배경에 덮임, v1.0.17j).
- 맨 위 선이 필요한 화면 목록(발송 설정 `iris-sd__list` > `iris-sd__row`)은 **첫 줄이 위 선도 직접 그림**(줄이 하나뿐이면 위 선만). 이 `iris-sd__*`는 `IRIS.ListRow`가 아니라 화면 전용 클래스임(확인 필요: ListRow 변형으로 올릴지).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-row` · 공통 동작 `custom`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `press` | `iris-row--press` |
| `split` | `iris-row--split` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `ListRow.List` (`<div>`) 기본 `iris-list` · `end` → `iris-list--end`
- `ListRow.Look` (`<div>`) `look`: `iris-row__text` · `iris-row__meta--danger` · `iris-row__cm-allrow` · `iris-row__cm-cancel` · `iris-row__cm-extrow` · `iris-row__cm-lines` · `iris-row__cm-list` · `iris-row__cm-row` · `iris-row__cm-rowt` · `iris-row__cm-textbtn` · `iris-row__cm-total` · `iris-row--doc` · `iris-row--doc-last` · `iris-row--ntf` · `iris-row--send-item` · `iris-row__doc-cards` · `iris-row__doc-label` · `iris-row__doc-n` · `iris-row__doc-name` · `iris-row__doc-pend` · `iris-row__doc-pill` · `iris-row__nc-more` · `iris-row__nc-person` · `iris-row__nc-rows` · `iris-row__nc-smsbox` · `iris-row__nc-smsrow` · `iris-row__ntf-dot` · `iris-row__ntf-foot` · `iris-row__ntf-ic` · `iris-row__ntf-row` · `iris-row__ntf-t` · `iris-row__perm-body` · `iris-row__perm-who` · `iris-row__rbx-sec` · `iris-row__rcp-pick` · `iris-row__rcp-pname` · `iris-row__rps-bar` · `iris-row__rps-fill` · `iris-row__rps-ic` · `iris-row__rps-ic--1` · `iris-row__rps-ic--2` · `iris-row__rps-ic--3` · `iris-row__rps-ok` · `iris-row__rps-row` · `iris-row__sd-frame` · `iris-row__sd-list` · `iris-row__sd-list--under-tabs` · `iris-row__sd-pv` · `iris-row__sd-pvv` · `iris-row__sd-ribbon` · `iris-row__sd-ribimg` · `iris-row__sd-ribmap` · `iris-row__sd-row` · `iris-row__sd-wreath` · `iris-row__send-item-desc` · `iris-row__send-item-label` · `iris-row__smsm-col--info` · `iris-row__smsm-prop` · `iris-row__smsm-prop--top` · `iris-row__smsm-tabs`

소스 머리 설명(변경 기록 포함):

> 가져온 것: 고를 수 있는 줄(role="option" · tabIndex)은 Enter · Space로 누름 · 줄 묶음(List)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-row, .iris-list) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
> v1.0.19v BTN1: split = 줄 + 따로 누르는 행동 버튼(줄은 role 없음 · 제목 칸 <button class="iris-row__title iris-row__link">가 상세 열기 · 줄 전체로 늘린 누름 칸 · 행동 버튼은 .iris-row__act 칸 위)
> v1.0.19p HOME1: press = 줄 전체가 버튼(.iris-row--press: 높이 56 · 포커스 링) · 칸 .iris-row__text(한 줄 …) · .iris-row__meta--danger

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `ListRow` = `div`(`iris-row`) · `ListRow.List` = `div`(`iris-list`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `onClick` | 함수 | — | 없음 | 줄을 누르는 핸들러. `role`이 `option` · `button`이거나 `tabIndex`가 있으면 `Enter` · `Space`도 `onClick`을 호출 | 대응 없음(이벤트) |
| `role` | string | `option` · `button` | 없음 | 눌리는 줄이면 화면이 줌. `option`이면 `ListRow.List` 부모는 `listbox`여야 함 | 대응 없음 |
| `tabIndex` | number | `0` | 없음 | 눌리는 줄에 줌(index.html은 `tab-index="0"`) | 대응 없음 |
| `aria-selected` | `true` · `false` | — | 없음 | 선택 줄 배경(`--color-bg-row-selected`) | Variant `상태=선택` |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

안쪽 클래스(Prop 아님): `iris-row__main`(제목 · 부제 묶음) · `iris-row__title` · `iris-row__sub` · `iris-row__meta`(오른쪽) · `iris-row__main--tight` · `iris-row--inset`(index.html) · `iris-row__dot`(왼쪽 점).

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/ListRow.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.ListRow">`
- 줄 묶음: `IRIS.ListRow.List`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · (선택) `Badge` · `IconTile`

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-row iris-row--press iris-row--split"><div class="iris-row__main iris-row__main--tight"><button type="button" class="iris-row__title iris-row__link"><span class="iris-badge iris-badge--warning">승인 대기</span><span class="iris-row__text">최민석 부장 모친상</span></button></div><span class="iris-row__meta">D-2 발인</span><span class="iris-row__act"><button class="iris-btn iris-btn--s iris-btn--outlined" type="button">승인하기</button></span></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.ListRow">
  <div class="iris-row__main"><div class="iris-row__title">{{ h.title }}</div><div class="iris-row__sub">{{ h.sub }}</div></div>
  <span class="iris-row__meta">{{ h.at }}</span>
</x-import>
```

`index.html` 206행(처리 내역 목록). 눌리는 줄은 185행처럼 `role="button" tabIndex="0" onClick`을 같이 준다.

#### 반례 (시스템을 우회하는 예)

- `<div style="padding:15px 0;border-bottom:1px solid #eee">`로 줄을 새로 만듦 → `ListRow`.
- 마지막 줄 아래에도 `border-bottom`을 줘 카드 끝 선과 겹침(선 두 줄 쌓임).
- 제목 · 부제를 `style="font-size:15px;color:#888"` → `iris-row__title` · `iris-row__sub`.
- 후보 고르기 줄을 `<option>`(브라우저 기본 `<select>`)로 → `ListRow role="option"` + `Popover role="listbox"`.
- `!important`로 `.iris-row` 여백 · 선을 덮어씀.

### 4. 동작 제어

- 값 보관: 화면. 선택 표시는 `aria-selected`.
- 이벤트: `onClick`, `Enter` · `Space`(`e.target === e.currentTarget`일 때만, 안의 버튼이 눌릴 때는 호출하지 않음).
- 올림: `.iris-row:hover::before` 배경 `--color-bg-row-hover`(줄 바깥 8px까지 칠함).
- 규칙: 줄 사이에만 선(마지막 줄 선 없음), 선이 두 줄 쌓이지 않음.
- 꺼짐 · 읽기 전용 · 오류: 소스에 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 줄 구조는 `__main`(`__title` + `__sub`) + 오른쪽 `__meta`다.
- [ ] 눌리는 줄은 `role` + `tabIndex="0"` + `onClick`이 있고 `Enter`/`Space`로 눌린다.
- [ ] 마지막 줄 아래 선이 없다. 줄 위에 선이 한 줄만 쌓인다.
- [ ] `role="option"`을 쓰면 부모에 `role="listbox"`와 `aria-label`이 있다.
- [ ] 인라인 색 · 임의 px 여백이 없다.
- [ ] 선이 목록 부모가 아니라 줄이 그린 것인가(올림 때 선이 사라지지 않는가)

### 8. 접근성

- 키보드: 눌리는 줄은 Tab으로 이동, `Enter` · `Space` = `onClick`.
- 포커스 표시: `.iris-row`용 `:focus-visible` 규칙 없음(확인 필요).
- 화면 읽기: `option`/`button` + 줄 안 글(제목 · 부제 · 메타 순서로 읽힘).
- 긴 글: `iris-row__main { min-width:0 }`로 줄어들 수 있으나 말줄임 규칙은 소스에 없음(확인 필요).

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 줄 상태 | Variant | `aria-selected` · hover | `상태=기본/선택/올림` |
| 제목 · 부제 · 메타 | Text | `iris-row__title/__sub/__meta` 안의 글 | 클래스 안 글 |
| 앞뒤 요소 | Slot | children | 아이콘 · Badge 등 Instance swap |
| 눌림 | Boolean(제안) | `role`+`tabIndex`+`onClick` | Prop이 아니고 조합 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-page` | `#F4F4F5` |
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-row-selected` | `#F7F7F8` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-focus` | `#005EEB` |
| `--color-line-subtle` | `rgba(112, 115, 124, .16)` |
| `--color-status-success-text` | `rgb(0, 122, 41)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-family-serif` | `"Noto Serif KR", "Nanum Myeongjo", serif` |
| `--font-weight-bold` | `700` |
| `--font-weight-medium` | `500` |
| `--iris-gray-100` | `#F4F4F5` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-strong` | `0` |
| `--motion-base` | `150ms ease` |
| `--radius-2xl` | `16px` |
| `--radius-full` | `9999px` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-sm` | `6px` |
| `--radius-xl` | `12px` |
| `--row-last-pb` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-main-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-main-wrap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-pb` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--row-title-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-nav` | `500 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 홈(내 신청)](../../prototype/screens/m-01-home.html) · [모바일 · 거래처 발송 목록](../../prototype/screens/m-04-flowers.html) · [모바일 · 설정(보기만 · 도움)](../../prototype/screens/m-05-settings.html) · [모바일 · 설정(대표 · PC 안내)](../../prototype/screens/m-05-settings-admin.html) · [모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-list { display: flex; flex-direction: column }
.iris-row { position: relative; display: flex; align-items: center; gap: var(--space-12); --row-pad: var(--space-16) 0; --row-pb: var(--space-16); --row-line: inset 0 -1px 0 var(--color-line-divider) }
.iris-row { box-shadow: var(--row-line); padding: var(--row-pad); min-height: var(--row-min, auto); margin-top: var(--row-mt, 0) }
.iris-row:last-child:where(:not(.sc-host-x > *)) { --row-line: none }
:where(.sc-host-x):last-child > .iris-row { --row-line: none }
.iris-row:last-child:where(:not(.sc-host-x > *)), :where(.sc-host-x):last-child > .iris-row { padding-bottom: var(--row-last-pb, var(--row-pb)) }
.iris-list--end > :last-child { --row-last-pb: 0 }
.iris-row::before { content: ""; position: absolute; inset: 0 calc(var(--space-8) * -1); border-radius: var(--radius-md); background: transparent; z-index: 0; transition: background-color var(--motion-base) }
.iris-row > *, .iris-row > :where(.sc-host-x) > * { position: relative; z-index: 1 }
.iris-row:where(.iris-row--press, [role="button"], [role="option"]):hover::before { background: var(--color-bg-row-hover) }
.iris-row:where(.iris-row--press, .iris-row--split, [role="button"], [role="option"]) { isolation: isolate }
.iris-row:where(.iris-row--press, .iris-row--split, [role="button"], [role="option"])::before { z-index: -1 }
.iris-row:where([role="button"], [role="option"]) { cursor: pointer }
.iris-row[aria-selected="true"]::before { background: var(--color-bg-row-selected) }
.iris-row__main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; --row-main-gap: var(--space-4) }
.iris-row__main { gap: var(--row-main-gap); flex-wrap: var(--row-main-wrap, nowrap) }
.iris-row__title { --row-title-font: var(--text-body-strong); display: flex; align-items: center; gap: var(--space-8) }
.iris-row__title { font: var(--row-title-font) }
.iris-row__sub { font: var(--text-label); color: var(--color-text-secondary) }
.iris-row__dot { position: absolute; left: -12px; top: 50%; margin-top: -3px }
.iris-row.iris-row--nav > svg, .iris-row.iris-row--nav > :where(.sc-host-x) > svg { flex: none; width: 20px; height: 20px; color: var(--color-text-placeholder) }
.iris-row--press { cursor: pointer; --row-min: 56px }
.iris-row--press:focus-visible { outline: none }
.iris-row--press::before { inset: 0; border-radius: 0 }
.iris-row--press:focus-visible::before { box-shadow: inset 0 0 0 2px var(--color-line-focus) }
.iris-row__text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
.iris-row--split { --row-pad: var(--space-12) 0; --row-pb: var(--space-12) }
.iris-row--split > .iris-row__main, .iris-row--split > :where(.sc-host-x) > .iris-row__main { position: static; z-index: auto }
.iris-row__link { appearance: none; -webkit-appearance: none; margin: 0; padding: 0; border: 0; border-radius: 0; background: transparent; color: inherit; text-align: left; cursor: pointer; min-width: 0 }
.iris-row__link::after { content: ""; position: absolute; inset: 0; z-index: 2 }
.iris-row__link:focus { outline: none }
.iris-row--split:has(.iris-row__link:focus-visible)::before { box-shadow: inset 0 0 0 2px var(--color-line-focus) }
.iris-row--split > .iris-row__act, .iris-row--split > :where(.sc-host-x) > .iris-row__act { flex: none; display: flex; z-index: 3 }
.iris-row__main--tight { gap: var(--space-2) }
.iris-row__meta { flex: none; white-space: nowrap; font: var(--text-label); color: var(--color-text-secondary); font-variant-numeric: tabular-nums }
.iris-row__meta--date { font-weight: var(--font-weight-bold); color: var(--color-text-primary) }
.iris-row__meta--danger { color: var(--color-text-danger) }
.iris-t-label, .iris-t-label-strong, .iris-t-label-emphasis, .iris-row__sub, .iris-row__meta { --iris-ls: var(--letter-spacing-label) }
.iris-row__title, .iris-t-heading, .iris-t-body-strong, .iris-snb__company, .iris-calpanel__head h2 { --iris-ls: var(--letter-spacing-body) }
.iris-todobox .iris-row::before { display: none }
.iris-row--send-item { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-row__send-item-label, .iris-row__send-item-desc { font: var(--text-label); color: var(--color-text-secondary) }
.iris-row--send-item:last-child { box-shadow: none }
.iris-todobox .iris-row:last-child, .iris-todobox :where(.sc-host-x):last-child > .iris-row { --row-line: none }
.iris-row__main--tight > .iris-row__title, .iris-panel .iris-row__title, .iris-table__title, .iris-todobox__title, .iris-cf__h, .iris-cf__t { --iris-ls: var(--letter-spacing-strong) }
.iris .iris-num, .iris-count, .iris-chip__count, .iris-table-footer, .iris-timeline__time, .iris-cf__logat, .iris-cf__amt, .iris-calpanel__head .iris-t-heading, .iris-table .iris-t-label, .iris-table .iris-t-label-emphasis, .iris-table .iris-t-label-strong, .iris-row__title .iris-t-label-strong { font-variant-numeric: tabular-nums }
.iris-row__main--tight .iris-badge { --badge-pad: 0 var(--space-6) }
.iris-section--h > .iris-row, .iris-section--h > :where(.sc-host-x) > .iris-row { --row-pad: 0; --row-pb: 0; --row-min: 52px; --row-mt: var(--space-16) }
.iris-panel .iris-section--h .iris-row__title { --iris-ls: var(--letter-spacing-body) }
.iris-row__nc-rows { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-row__nc-person, .iris-row__nc-more { font: var(--text-label) }
.iris-row__nc-person { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-row__nc-smsrow { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-row__nc-smsbox { border-radius: var(--radius-lg); background: var(--color-bg-subtle); font: var(--text-label); line-height: 22px }
.iris-row__doc-name { font: var(--text-label-strong) }
.iris-row__doc-n { font: var(--text-label-strong); color: var(--color-text-disabled); font-variant-numeric: tabular-nums }
.iris-row__doc-pend .iris-row__doc-name { font-weight: var(--font-weight-medium); color: var(--color-text-disabled) }
.iris-row__doc-cards { border-radius: var(--radius-xl); background: var(--color-bg-surface) }
.iris-row__doc-label { font: var(--text-body-strong) }
.iris-row__doc-pill { border-radius: var(--radius-md); box-shadow: var(--border-control); font: var(--text-body) }
.iris-row__smsm-tabs { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-row__smsm-col--info { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-row__smsm-prop { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-row__smsm-prop.iris-row__smsm-prop--top { box-shadow: inset 0 1px 0 var(--color-line-divider) }
.iris-row__rps-bar { border-radius: 2px; background: var(--color-line-subtle) }
.iris-row__rps-fill { border-radius: 2px; background: var(--color-action-primary) }
.iris-row__rps-row { border: none; background: transparent; box-shadow: inset 0 -1px 0 var(--color-line-default); font-family: inherit; color: var(--color-text-primary) }
.iris-row__rps-row:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-row__rps-ic { background: center / contain no-repeat }
.iris-row__rps-ic--1 { background-image: url('assets/iris/iris-docs.png') }
.iris-row__rps-ic--2 { background-image: url('assets/iris/iris-doc-check.png') }
.iris-row__rps-ic--3 { background-image: url('assets/iris/iris-calendar.png') }
.iris-row__rps-ok { color: var(--color-status-success-text) }
.iris-co__hist .iris-row { align-items: flex-start }
.iris-co__hist .iris-row__title { --row-title-font: var(--text-nav) }
.iris-row__perm-body { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-table--org > .iris-table__org-row:last-child, .iris-row__perm-body:last-child, .iris-row__sd-list > .iris-row__sd-row:last-child { box-shadow: none }
.iris-row__perm-who > b { font: var(--text-body-strong) }
.iris-row__perm-who > span { font: var(--text-label); color: var(--color-text-secondary) }
.iris-row--doc.iris-row--doc-last { box-shadow: none }
.iris-row__rcp-pick { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-row__rcp-pname { font-weight: var(--font-weight-medium); color: var(--color-text-primary) }
.iris-row__cm-list { border-radius: var(--radius-lg); box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-row__cm-allrow, .iris-row__cm-row { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-row__cm-allrow { background: var(--color-bg-subtle) }
.iris-row__cm-row.is-group .iris-row__cm-rowt { font-weight: var(--font-weight-bold) }
.iris-row__cm-rowt { font: var(--text-body); font-weight: var(--font-weight-medium) }
.iris-row__cm-extrow { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-row__cm-total { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-row__cm-cancel .iris-row__cm-textbtn { color: var(--color-text-danger) }
.iris-row__sd-row { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-row__sd-list > .iris-row__sd-row:first-child, .iris-row__sd-list > :where(.sc-host-x):first-child > .iris-row__sd-row { box-shadow: inset 0 1px 0 var(--color-line-default), inset 0 -1px 0 var(--color-line-default) }
.iris-row__sd-list > .iris-row__sd-row:first-child:last-child, .iris-row__sd-list > :where(.sc-host-x):first-child:last-child > .iris-row__sd-row { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-row__sd-row:hover { background: var(--color-bg-row-hover) }
.iris-row__rbx-sec + .iris-row__rbx-sec { box-shadow: inset 0 1px 0 var(--color-line-divider) }
.iris-row__sd-list.iris-row__sd-list--under-tabs > .iris-row__sd-row:first-child, .iris-row__sd-list.iris-row__sd-list--under-tabs > :where(.sc-host-x):first-child > .iris-row__sd-row { box-shadow: inset 0 -1px 0 var(--color-line-default) }
.iris-row__sd-list.iris-row__sd-list--under-tabs > .iris-row__sd-row:first-child:last-child, .iris-row__sd-list.iris-row__sd-list--under-tabs > :where(.sc-host-x):first-child:last-child > .iris-row__sd-row { box-shadow: none }
.iris-row__sd-pv { border-radius: var(--radius-sm); box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-row__sd-frame { border-radius: var(--radius-2xl); box-shadow: 0 0 0 1px var(--color-line-subtle) }
.iris-row__sd-ribmap { border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
.iris-row__sd-ribimg { background: url('assets/iris/iris-wreath-stand.png') center / contain no-repeat }
.iris-row__sd-pvv { font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-row__sd-pvv.is-off { color: var(--color-text-disabled) }
.iris-row__sd-ribbon { background: var(--color-bg-surface); font: 600 14px/20px var(--font-family-serif); box-shadow: inset 0 0 0 1px var(--color-line-default) }
.iris-row__sd-wreath { background: url('assets/iris/iris-wreath-stand.png') center / contain no-repeat }
.iris-place__row .iris-row__main { --row-main-gap: var(--space-4) }
.iris-place__row .iris-row__title { --row-title-font: var(--text-body-strong) }
.iris-row--ntf { border-radius: var(--radius-2xl); background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-line-subtle), var(--shadow-floating) }
.iris-row__ntf-row { border: 0; background: var(--color-bg-surface); font-family: inherit }
.iris-row__ntf-row:hover { background: var(--color-bg-row-hover) }
.iris-row__ntf-row:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: -2px }
.iris-row__ntf-ic { border-radius: var(--radius-full); background: var(--iris-gray-100); color: var(--color-text-secondary) }
.iris-row__ntf-t { font: var(--text-label-strong); color: var(--color-text-secondary) }
.iris-row__ntf-t.is-unread { color: var(--color-text-primary) }
.iris-row__ntf-dot { border-radius: var(--radius-full); background: transparent }
.iris-row__ntf-dot.is-on { background: var(--color-action-primary) }
.iris-row__ntf-foot { box-shadow: inset 0 1px 0 var(--color-line-divider) }
.iris-row.iris-row--inset { padding-left: var(--space-16); padding-right: var(--space-16) }
.iris-row.iris-row--inset::before { inset: 0 }
.iris-row__cm-lines { border-radius: var(--radius-lg); background: var(--color-bg-page); font: var(--text-label); color: var(--color-text-primary) }
.iris-row__cm-lines > :first-child { font: var(--text-body-strong) }
.iris-row__rcp-pname { font: var(--text-nav) }
```
