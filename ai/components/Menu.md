# Menu

> 분류 **5 떠 있는 층** · 소스 [`iris-ds/components/Menu.js`](../../iris-ds/components/Menu.js) · 계약 [`iris-ds/contracts/Menu.md`](../../iris-ds/contracts/Menu.md) · 쓰인 화면 1장 · 디자인 시스템 v1.0.20j

버튼이나 `⋯` 옆에 뜨는 **동작 목록**(예: 권한 설정 · 직접 추가 · 더보기). **폭 180 · 줄 높이 48(`--size-control-l`) · 글자 16(`--text-body`)**, 흰 바탕 + 1px 선 + `--shadow-floating` + 모서리 `--radius-lg`.

## 언제 쓰나
- 단독으로 쓴다(소스 v1.0.9d: Popover로 감싸지 않음). 위치는 쓰는 곳 `box-style`.
- `Popover`와의 차이: Popover는 제목 · 본문 · 버튼이 있는 큰 층(필터 · 기간 · 알림 · 프로필), Menu는 항목만 있는 목록.
- `Select`와의 차이: 값을 고르는 폼 칸은 `Select`(그 펼침 목록도 같은 `.iris-menu` 모양을 씀), 동작을 실행하는 목록은 Menu.
- 쓰지 않는 때: 위험한 동작을 확인 없이 바로 실행시키는 용도(위험 항목은 `danger`로 표시하고 확인 Modal을 따로 둔다).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-menu` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `width` | `s` → `iris-menu--s` · `m` → `iris-menu--m` · `l` → `iris-menu--l` · `xl` → `iris-menu--xl` |
| `place` | `below-end` → `iris-menu--below-end` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Menu.Item` (`<button>`) `danger` → `is-danger` · `stack` → `iris-menu__item--stack`

소스 머리 설명(변경 기록 포함):

> 가져온 것: 항목 role="menuitem"(menuitemradio도 됨) · 위아래 · Home · End로 이동 · Esc = onClose · 위험 항목(danger)
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-menu, button.is-danger) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
> v1.0.9d: Menu 자체가 떠 있는 층 겉모양(흰 바탕 · 1px 선 · shadow-floating · 모서리 12 · 안쪽 4 · 최소 폭 160)을 가짐 — Popover로 감싸지 않고 단독으로 씀. 위치는 쓰는 곳 box-style.

### 3. 속성(Prop) 표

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

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Menu.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Menu">`
- 항목: `<x-import component-from-global-scope="IRIS.Menu.Item">`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.layer`(Esc 닫기) · `u.rove` · `u.pressable`

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div role="menu" class="iris-menu iris-menu--l iris-menu--below-end"><button role="menuitem" type="button">카드 이름 · 용도 수정</button><button role="menuitem" type="button">월 사용 한도 바꾸기</button><button disabled="" role="menuitem" class="iris-menu__item--stack" type="button" aria-disabled="true"><span>카드 삭제</span><span class="iris-menu__sub">기본 카드는 삭제할 수 없어요</span></button></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<sc-if value="{{ moreOpen2 }}">
  <x-import component-from-global-scope="IRIS.Menu" data-pop="more" role="menu" box-style="position:absolute;top:calc(100% + var(--space-8));right:0">
    <x-import component-from-global-scope="IRIS.Menu.Item" role="menuitem" onClick="{{ goPerms }}">권한 설정</x-import>
  </x-import>
</sc-if>
```

`index.html` 994행. 위치만 `box-style`로 주고 폭 · 줄 높이 · 글자는 부품에 맡긴다(폭 180 · 줄 48 · 글자 16).

#### 반례 (시스템을 우회하는 예)

- `<ul style="width:200px;background:#fff;box-shadow:…">`로 메뉴를 새로 그림 → `IRIS.Menu`.
- `Menu`를 `Popover`로 한 번 더 감쌈(소스 v1.0.9d: 단독으로 씀).
- 항목에 `style="height:44px;font-size:15px"` → 줄 48 · 글자 16은 고정.
- 위험 항목을 `style="color:red"` → `danger="true"`.
- `<select>`로 동작 목록을 대신함.
- `!important`로 `.iris-menu button` 높이 · 색을 덮어씀.

### 4. 동작 제어

- 값 보관: 해당 없음(값을 고르는 부품이 아니라 동작 목록). 열림 · 닫힘은 화면이 들고 있다(예: `moreOpen2`).
- 이벤트: `Menu.Item onClick`, `Menu onClose`(Esc). 위 · 아래 방향키/`Home`/`End`는 `u.rove(..., {vertical:true})`로 항목 포커스 이동(선택은 하지 않음, `activate` 없음).
- 바깥을 눌러 닫기: 소스에는 없음. 화면의 `data-pop` 규칙에 맡김(Popover 주석의 `data-pop`/`data-pop-trigger`와 같음).
- 꺼짐: `Item disabled` → `aria-disabled`. 읽기 전용 · 오류: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 폭 180(별도 폭이 필요하면 `box-style="width:…"`, 예: 240은 소스에 있음), 항목 높이 48, 글자 16.
- [ ] 항목에 `role="menuitem"`이 있고 `Menu`에 `role="menu"`가 있다.
- [ ] 위험한 동작은 `danger`로 표시되었다.
- [ ] Esc로 닫히고 닫힌 뒤 포커스가 여는 버튼으로 돌아간다(돌아가기는 화면이 처리, 아래 8번).
- [ ] 항목 사이 선이 없다(소스에 항목 구분선 규칙 없음).

### 8. 접근성

- 키보드: ↑ ↓ · `Home` · `End`로 항목 이동, `Enter` · `Space`로 실행(`button`), `Esc` = `onClose`.
- 포커스 표시: 이 부품 전용 `:focus-visible` 규칙 없음(확인 필요). 마우스 올림은 `--color-bg-row-hover`.
- 포커스 돌아가기: `Menu` 자체는 `useScope`를 쓰지 않음 → 열 때 포커스 이동 · 닫을 때 되돌리기는 화면이 처리(확인 필요: 모든 화면에서 되돌리는지).
- 화면 읽기: `role="menu"` + `menuitem`. 이름이 필요하면 `aria-label`.
- 긴 글: 항목은 `display:flex` + 한 줄. 말줄임 규칙은 소스에 없음(항목 이름을 짧게).

### 9. Figma 속성 ↔ 코드 Prop 대응표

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

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--radius-lg` | `10px` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--size-control-l` | `48px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-popover` | `1000` |

## 쓰인 화면

[설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-menu.iris-menu--select { position: absolute; top: calc(100% + var(--space-4)); left: 0; right: 0; width: auto; max-height: 320px; overflow-y: auto; padding: var(--space-8) }
.iris-menu.iris-menu--select.is-up { top: auto; bottom: calc(100% + var(--space-4)) }
.iris-popover, .iris-menu { z-index: var(--z-popover); background: var(--color-bg-surface); color: var(--color-text-primary); border-radius: var(--radius-lg); box-shadow: var(--shadow-floating), inset 0 0 0 1px var(--color-line-default) }
.iris-menu { padding: 0; width: 180px; min-width: 160px; box-sizing: border-box; overflow: hidden }
.iris-menu--below-end { position: absolute; top: calc(100% + var(--space-4)); right: 0 }
.iris-menu--below-end.is-up { top: auto; bottom: calc(100% + var(--space-4)) }
.iris-menu.iris-menu--s { width: 160px }
.iris-menu.iris-menu--m { width: 180px }
.iris-menu.iris-menu--l { width: 200px }
.iris-menu.iris-menu--xl { width: 240px }
.iris-menu button { display: flex; width: 100%; align-items: center; gap: var(--space-8); height: var(--size-control-l); padding: 0 var(--space-16); border: 0; border-radius: 0; background: transparent; font: var(--text-body); color: var(--color-text-primary); cursor: pointer; text-align: left }
.iris-menu button:hover { background: var(--color-bg-row-hover) }
.iris-menu button.is-danger { color: var(--color-text-danger) }
.iris-menu button:disabled, .iris-menu button[aria-disabled="true"] { color: var(--color-text-disabled); cursor: default }
.iris-menu button:disabled:hover, .iris-menu button[aria-disabled="true"]:hover { background: transparent }
.iris-menu button.iris-menu__item--stack { flex-direction: column; align-items: flex-start; justify-content: center; gap: var(--space-2); height: auto; min-height: var(--size-control-l); padding-block: var(--space-12); white-space: normal }
.iris-menu__sub { font: var(--text-label); color: var(--color-text-secondary) }
```
