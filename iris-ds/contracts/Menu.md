# Menu

> 계약 파일 · 소스: `iris-ds/components/Menu.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.16t(12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

버튼이나 `⋯` 옆에 뜨는 **동작 목록**(예: 권한 설정 · 직접 추가 · 더보기). **폭 180 · 줄 높이 48(`--size-control-l`) · 글자 16(`--text-body`)**, 흰 바탕 + 1px 선 + `--shadow-floating` + 모서리 `--radius-lg`.
- 단독으로 쓴다(소스 v1.0.9d: Popover로 감싸지 않음). 위치는 쓰는 곳 `box-style`.
- `Popover`와의 차이: Popover는 제목 · 본문 · 버튼이 있는 큰 층(필터 · 기간 · 알림 · 프로필), Menu는 항목만 있는 목록.
- `Select`와의 차이: 값을 고르는 폼 칸은 `Select`(그 펼침 목록도 같은 `.iris-menu` 모양을 씀), 동작을 실행하는 목록은 Menu.
- 쓰지 않는 때: 위험한 동작을 확인 없이 바로 실행시키는 용도(위험 항목은 `danger`로 표시하고 확인 Modal을 따로 둔다).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Menu.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Menu">`
- 항목: `<x-import component-from-global-scope="IRIS.Menu.Item">`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.layer`(Esc 닫기) · `u.rove` · `u.pressable`

## 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `Menu` = `div`(`iris-menu`) · `Menu.Item` = `button`(클래스 없음, `.iris-menu button` 규칙을 받음)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| width | enum | `s` \| `m` \| `l` \| `xl` (160 · 180 · 200 · 240) | m(180) | 메뉴 폭 단계. 화면 인라인 폭 대신 이것만 씀 (v1.0.18q) | Variant `Width` |
| `onClose` | 함수 | — | 없음 | Esc를 누르면 호출됨. `onClose`가 있을 때만 키 처리가 붙음. 닫는 것(숨김)은 화면 몫 | 대응 없음(이벤트) |
| `role`(Menu) | string | `menu` | 없음(소스가 채우지 않음) | 화면이 `role="menu"`를 직접 줌(예: index.html). 방향키는 `[role^="menuitem"]` 항목만 대상 | 대응 없음 |
| `Item` `role` | string | `menuitem`(`menuitemradio`도 됨) | `menuitem` | 비어 있으면 `menuitem`을 채움 | 대응 없음 |
| `Item` `danger` | boolean | `true` · `false` | `false` | 위험 항목: 글자색 `--color-text-danger`(`is-danger`) | Boolean `위험` |
| `Item` `onClick` | 함수 | — | 없음 | 항목 실행 | 대응 없음(이벤트) |
| `Item` `disabled` · `loading` | boolean | `true` · `false` | `false` | `pressable` 공통: `aria-disabled` / `aria-busy` | Boolean `꺼짐` |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |



## 4. 동작 제어

- 값 보관: 해당 없음(값을 고르는 부품이 아니라 동작 목록). 열림 · 닫힘은 화면이 들고 있다(예: `moreOpen2`).
- 이벤트: `Menu.Item onClick`, `Menu onClose`(Esc). 위 · 아래 방향키/`Home`/`End`는 `u.rove(..., {vertical:true})`로 항목 포커스 이동(선택은 하지 않음, `activate` 없음).
- 바깥을 눌러 닫기: 소스에는 없음. 화면의 `data-pop` 규칙에 맡김(Popover 주석의 `data-pop`/`data-pop-trigger`와 같음).
- 꺼짐: `Item disabled` → `aria-disabled`. 읽기 전용 · 오류: 없음.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-menu` · `.iris-menu button` · `button.is-danger`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--z-popover`
- `--color-bg-surface`
- `--color-text-primary`
- `--radius-lg`
- `--shadow-floating`
- `--color-line-default`
- `--space-8`
- `--size-control-l`
- `--space-16`
- `--text-body`
- `--color-bg-row-hover`
- `--color-text-danger`

- 폭 180 · 최소 160은 CSS에 직접 쓰인 값(`.iris-menu { width:180px; min-width:160px }`), 토큰이 아님. 이 값을 Semantic 토큰으로 둘지는 확인 필요.
- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<sc-if value="{{ moreOpen2 }}">
  <x-import component-from-global-scope="IRIS.Menu" data-pop="more" role="menu" box-style="position:absolute;top:calc(100% + var(--space-8));right:0">
    <x-import component-from-global-scope="IRIS.Menu.Item" role="menuitem" onClick="{{ goPerms }}">권한 설정</x-import>
  </x-import>
</sc-if>
```

`index.html` 994행. 위치만 `box-style`로 주고 폭 · 줄 높이 · 글자는 부품에 맡긴다(폭 180 · 줄 48 · 글자 16).

### 반례 (시스템을 우회하는 예)

- `<ul style="width:200px;background:#fff;box-shadow:…">`로 메뉴를 새로 그림 → `IRIS.Menu`.
- `Menu`를 `Popover`로 한 번 더 감쌈(소스 v1.0.9d: 단독으로 씀).
- 항목에 `style="height:44px;font-size:15px"` → 줄 48 · 글자 16은 고정.
- 위험 항목을 `style="color:red"` → `danger="true"`.
- `<select>`로 동작 목록을 대신함.
- `!important`로 `.iris-menu button` 높이 · 색을 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] 폭 180(별도 폭이 필요하면 `box-style="width:…"`, 예: 240은 소스에 있음), 항목 높이 48, 글자 16.
- [ ] 항목에 `role="menuitem"`이 있고 `Menu`에 `role="menu"`가 있다.
- [ ] 위험한 동작은 `danger`로 표시되었다.
- [ ] Esc로 닫히고 닫힌 뒤 포커스가 여는 버튼으로 돌아간다(돌아가기는 화면이 처리, 아래 8번).
- [ ] 항목 사이 선이 없다(소스에 항목 구분선 규칙 없음).

## 8. 접근성

- 키보드: ↑ ↓ · `Home` · `End`로 항목 이동, `Enter` · `Space`로 실행(`button`), `Esc` = `onClose`.
- 포커스 표시: 이 부품 전용 `:focus-visible` 규칙 없음(확인 필요). 마우스 올림은 `--color-bg-row-hover`.
- 포커스 돌아가기: `Menu` 자체는 `useScope`를 쓰지 않음 → 열 때 포커스 이동 · 닫을 때 되돌리기는 화면이 처리(확인 필요: 모든 화면에서 되돌리는지).
- 화면 읽기: `role="menu"` + `menuitem`. 이름이 필요하면 `aria-label`.
- 긴 글: 항목은 `display:flex` + 한 줄. 말줄임 규칙은 소스에 없음(항목 이름을 짧게).

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| Menu 폭 | Variant | CSS 폭 180(고정) · `box-style`로 예외 | Figma는 Auto layout 고정 폭 180. 코드 Prop이 아님 |
| Menu Item | Instance swap | `Menu.Item` children | 항목은 인스턴스를 목록에 쌓음 |
| 위험 | Boolean | `Item danger` | — |
| 꺼짐 | Boolean | `Item disabled` | — |
| 항목 라벨 | Text | `Item` children | — |
| 항목 목록 | Slot | `Menu` children | — |
- 2026-12-04 v1.0.18q: 화면 인라인 모양 값을 이 부품 변형으로 옮김(위 표 맨 윗줄).
