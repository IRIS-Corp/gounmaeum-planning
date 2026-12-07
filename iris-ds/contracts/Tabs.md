# Tabs

> 계약 파일 · 소스: `iris-ds/components/Tabs.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.18f(12/4 반영, 원본 12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

같은 화면에서 **내용 구역을 바꾸는** 탭 줄. 규칙은 하나: **선택된 탭 = 글자색(`--color-text-primary`) + 아래 2px 밑줄(`--color-line-strong`)**, 선택 안 된 탭 = `--color-text-secondary`.
- `SegmentedControl`과의 차이: Segmented는 같은 내용을 보는 방식을 바꾸는 작은 통. Tabs는 화면 구역(예: 진행 중 · 완료)을 바꿈.
- `SideNav` · `TopBar`와의 차이: 페이지 이동은 내비게이션, 같은 페이지 안 구역은 Tabs.
- `TopBar.Sub variant="tabs"` 안에 넣으면 아래 선이 겹치지 않도록 `.iris-subbar--tabs .iris-tabs { box-shadow:none }`가 적용된다(선이 두 줄 쌓이지 않음).

- **글자는 모든 탭 16/600/24**(알림 패널 탭 포함, `--text-role-tab` 또는 `--text-body-strong`). 선택 표시는 글자색 + 밑줄뿐이고 굵기는 바뀌지 않음(v1.0.17a).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Tabs.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Tabs">`
- 탭: `<x-import component-from-global-scope="IRIS.Tabs.Tab">`
- 자주 같이 쓰는 곳: `IRIS.TopBar.Sub variant="tabs"`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.rove` · `u.pressable`

## 3. 속성(Prop) 표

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



## 4. 동작 제어

- 값 보관: **controlled**. 선택된 탭은 화면이 `aria-selected`로 알려 준다. 컴포넌트는 값을 들고 있지 않음.
- 이벤트: `Tab`의 `onClick`. 방향키 ← →/`Home`/`End`는 `u.rove(..., {activate:true})`로 다음 탭에 포커스를 옮기며 곧바로 `click()`(이동 = 선택).
- 꺼짐: `Tab disabled` → `aria-disabled=true`. 방향키 이동은 `disabled` 속성 버튼만 건너뜀.
- 읽기 전용 · 오류 상태: 없음.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-tabs` · `.iris-tab` · `.iris-subbar--tabs .iris-tabs`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-24`
- `--color-line-divider`
- `--text-body-strong`(화면 탭 16/600/24)
- `--text-role-tab`(알림 패널 탭 `iris-ntf__tabs`, 16/600/24)
- `--color-text-secondary`
- `--color-text-primary`
- `--color-line-strong`
- `--color-line-focus`
- `--layout-subbar-tabs`
- `--color-line-default`
- `--letter-spacing-body`
- `--space-6`
- `--text-tab-large`
- `--space-32`
- `--space-2`
- `--space-20`
- `--text-nav`
- `--text-heading`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.Tabs" role="tablist">
  <sc-for list="{{ caseTabs }}" as="tb"><x-import component-from-global-scope="IRIS.Tabs.Tab" role="tab" aria-selected="{{ tb.sel }}" onClick="{{ tb.pick }}">{{ tb.label }}</x-import></sc-for>
</x-import>
```

`index.html` 222행 근처(임직원 경조사의 진행 중 · 완료 탭). 선택 표시는 `aria-selected`만으로 한다.

### 반례 (시스템을 우회하는 예)

- 선택된 탭을 `style="border-bottom:2px solid #000"` · `style="color:#171719"`처럼 직접 칠함 → `aria-selected="true"`.
- 선택 표시를 배경색 채움 · 알약 모양 등 **다른 규칙**으로 만듦(탭 규칙은 색 + 밑줄 하나).
- `<div class="tab">`을 새로 만들어 같은 탭 줄을 다시 만듦.
- 탭 줄 아래에 따로 `border-bottom`을 한 줄 더 그려 선이 두 줄 쌓임(`TopBar.Sub` 안에서는 이미 겹침 방지됨).
- 탭이 많아 넘친다고 브라우저 기본 `<select>`로 대체 → `IRIS.Select` 또는 구성 재검토.
- `!important`로 `.iris-tab[aria-selected="true"]` 덮어쓰기.

## 7. 제대로 썼는지 확인하는 법

- [ ] `Tabs`에 `role="tablist"`, 각 `Tab`에 `role="tab"` + `aria-selected`가 있다.
- [ ] `aria-selected="true"`가 정확히 하나다.
- [ ] 선택 표시가 글자색 + 밑줄뿐이다(채움 · 테두리 상자 없음).
- [ ] 탭 높이는 48(소스 `.iris-tab { height:48px }`, 토큰 아님)이고 탭 간격은 `--space-24`다.
- [ ] 탭 줄 아래 선이 한 줄만 보인다(`TopBar.Sub` 안이면 `.iris-subbar--tabs`).
- [ ] 모든 탭 글자가 16/600이고 고른 탭도 굵기가 같은가(색 + 밑줄만 다름, 알림 패널 포함)

## 8. 접근성

- 키보드: 선택된 탭만 Tab 순서(`tabIndex=0`), 나머지는 -1. ← → · `Home` · `End`로 이동하며 선택. `Enter` · `Space`는 `button` 기본.
- 포커스 표시: `:focus-visible { outline:2px solid var(--color-line-focus); outline-offset:-2px }`(소스 `.iris-tab:focus-visible`). 마우스 클릭의 `:focus`는 윤곽선 없음.
- 포커스 돌아가기: 해당 없음(층이 아님).
- 화면 읽기: `tablist` · `tab` · `aria-selected`. 탭과 내용(`tabpanel`)을 잇는 `aria-controls`는 소스가 만들어 주지 않음(확인 필요).
- 긴 글: `white-space:nowrap`. 말줄임 규칙은 없음(탭 이름을 짧게).

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| Tab 상태 | Variant | `Tab aria-selected` | `상태=선택/기본`(필요하면 `포커스`는 상태 Variant로) |
| 라벨 | Text | `Tab` children | — |
| 꺼짐 | Boolean | `Tab disabled` | — |
| 탭 목록 | Slot | `Tabs` children | — |
| 탭 줄 이름 | Text | `aria-label` | 접근성 이름, 주석으로 |


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--tab-line` | `none` |
| `--tab-display` | `inline-block` |
| `--tab-align` | `normal` |
| `--tab-gap` | `normal` |

## 변경 기록
- 2026-12-04 v1.0.17a: 알림 패널 탭 700/500 → 화면 탭과 같게 16/600/24(`--text-role-tab`), 고름은 색 · 밑줄만. Prop 변화 없음.
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
