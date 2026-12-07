# PeriodFilter

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/PeriodFilter.js`](../../iris-ds/components/PeriodFilter.js) · 계약 [`iris-ds/contracts/PeriodFilter.md`](../../iris-ds/contracts/PeriodFilter.md) · 쓰인 화면 17장 · 디자인 시스템 v1.0.20j

**기간을 고르는 단 하나의 부품**(달력 아이콘 + 지금 기간 글 + 꺾쇠, Button medium outlined 높이 40). 누르면 화면의 '기간 고르기' 층(PeriodPicker)을 연다. 자리는 검색 칸 오른쪽 · [필터] 왼쪽.

## 언제 쓰나
- 기간 기본값 규칙(프로젝트): 임직원 경조사 **진행 중 탭 = '전체'**, **완료 탭 = '최근 3개월'**. 라벨은 화면이 `label`로 넘김(`index.html`: `s.period.preset || fmt(ps, pe)`).
- 새 기간 선택 부품을 만들지 않는다. `DatePicker`는 층 안의 달력일 뿐 버튼이 아님.
- 쓰지 않는 때: 날짜 하나 입력 → `DatePicker`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<button>` · 기본 클래스 `iris-btn iris-btn--m iris-btn--outlined iris-perf` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 기간 필터 버튼 하나 = 달력 아이콘 + 지금 기간 글('이번 달' 등) + 꺾쇠, Button medium outlined(높이 40).
> 누르면 화면의 '기간 고르기' 층(PeriodPicker)을 엶. 자리 = 검색 칸 오른쪽 · [필터] 왼쪽.
> 키보드: 버튼이라 Enter · Space로 열림. 층 Esc → 닫고 이 버튼으로 포커스(다른 떠 있는 층과 같음, data-pop-trigger="period").
> props: label · expanded('true'/'false') · onClick · aria-label

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `PeriodFilter` = `button`(`iris-btn iris-btn--m iris-btn--outlined iris-perf`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `label` | string | 지금 기간 글(예: `전체` · `최근 3개월` · 날짜 범위) | 빈 글 | 버튼 안 글. `aria-label` 기본값 `기간 · {label}`에도 쓰임 | Text `기간 글` |
| `expanded` | `'true'` · `'false'`(글자) | — | `false` | `aria-expanded`로 바뀜(`aria-haspopup="dialog"`은 항상) | Variant `열림=열림/닫힘` |
| `onClick` | 함수 | — | 없음 | 기간 층을 여는 핸들러(화면이 `s.pop="period"`로 전환) | 대응 없음(이벤트) |
| `aria-label` | string | — | `기간 · {label}` | 화면이 따로 줄 수 있음(`periodAria`) | Text |
| `data-pop-trigger` | string | — | `period` | 층 닫을 때 이 버튼으로 포커스를 돌려주는 규칙의 열쇠 | 대응 없음 |
| `type` | — | — | `button`(고정) | 소스가 고정 | 대응 없음 |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/PeriodFilter.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.PeriodFilter">`

- 의존: `_core.js`(`IRIS.define` · `u.props`) · 아이콘 스프라이트 `#i-cal` · `#i-chev-down` · `Button` 모양(`iris-btn` 클래스)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<button aria-label="기간 · 전체" class="iris-btn iris-btn--m iris-btn--outlined iris-perf" type="button" aria-haspopup="dialog" aria-expanded="false" data-pop-trigger="period"><svg data-icon="svg"></svg><span class="iris-perf__label">전체</span><svg data-icon="svg"></svg></button>  <!-- 화면: pc-02-approve.html -->
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.PeriodFilter" label="{{ periodLabel }}" aria-label="{{ periodAria }}" expanded="{{ periodOpenStr }}" onClick="{{ openPeriod }}"></x-import>
```

`index.html` 227행 근처(진행 중 · 완료 탭 공통). 열림 상태를 글자 `'true'/'false'`(`periodOpenStr`)로 넘김.

#### 반례 (시스템을 우회하는 예)

- `<select>`(브라우저 기본)로 '이번 달 · 지난 달'을 고르게 함 → `PeriodFilter` + 기간 층.
- `IRIS.Button`으로 달력 아이콘 버튼을 따로 만들어 같은 버튼을 새로 만듦.
- 화면마다 다른 기간 선택 UI(칩 줄 · 날짜 두 칸)를 만듦 → 기간은 이 부품 하나.
- `style="height:36px;border:1px solid #ccc"` 등 인라인 모양 → 높이 40은 `iris-btn--m`.
- `!important`로 `.iris-perf` 폭 · 글자를 덮어씀.

### 4. 동작 제어

- 값 보관: **controlled**. 기간 값은 화면(`s.period`)이 가지고, `label`로 보여 줄 글만 넘긴다.
- 이벤트: `onClick`. 키보드는 `button`이라 `Enter` · `Space`로 열림.
- 층 Esc → 닫고 이 버튼으로 포커스 돌아감(`data-pop-trigger="period"` 규칙, 화면 쪽 처리).
- 꺼짐 · 읽기 전용 · 오류: 소스에 없음(확인 필요: 기간 필터를 끄는 상태가 필요한지).

### 7. 제대로 썼는지 확인하는 법

- [ ] 기간 필터는 이 부품 하나다(다른 기간 UI가 없다).
- [ ] `label`이 지금 기간과 같다. 진행 중 탭 기본 = `전체`, 완료 탭 기본 = `최근 3개월`.
- [ ] `expanded` 값이 층 열림과 같이 바뀐다.
- [ ] 자리는 검색 칸 오른쪽 · [필터] 왼쪽이다.
- [ ] Esc로 층을 닫으면 이 버튼으로 포커스가 돌아온다.

### 8. 접근성

- 키보드: `Enter` · `Space`로 열기(`button`), 층에서 `Esc` → 이 버튼으로 포커스.
- 포커스 표시: `iris-btn` 규칙을 따름.
- 화면 읽기: `aria-haspopup="dialog"` · `aria-expanded` · `aria-label="기간 · 전체"`. 아이콘 svg는 `aria-hidden`.
- 긴 글: `iris-perf__label { white-space:nowrap }`. 범위 날짜 글이 길어도 줄바꿈 안 함.

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 지금 기간 글 | Text | `label` | — |
| 열림 | Variant | `expanded` | `열림=열림/닫힘`(Boolean도 가능). 글자 `'true'/'false'`이라 Figma Boolean과 일대일 아님 |
| 아이콘 · 꺾쇠 | Instance swap(고정) | `#i-cal` · `#i-chev-down` | 소스가 고정해서 바꿀 수 없음. Figma에서도 잠금 |
| 버튼 모양 | Instance swap | `Button` medium outlined | 모양은 `Button`을 따름, Prop 아님 |

## 쓰인 화면

[승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-perf { flex: none }
.iris-perf__label { white-space: nowrap }
.iris-perf__chev { width: 16px; height: 16px }
```
