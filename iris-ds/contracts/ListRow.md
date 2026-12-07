# ListRow

> 계약 파일 · 소스: `iris-ds/components/ListRow.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.18f(12/4 반영, 원본 12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

한 줄짜리 **목록 항목**(제목 + 부제 + 오른쪽 메타). 줄 사이에만 선(`box-shadow` 한 줄)이며 **마지막 줄 아래 선은 없다**(`:last-child`). 선택 가능한 줄은 `role="option"`/`button` + `tabIndex`로 키보드를 쓴다.
- `Table`과의 차이: 열 비교가 필요하면 Table, 단일 목록이면 ListRow.
- `MenuItem`과의 차이: Menu 항목은 동작 실행, ListRow는 보여 주기/고르기.
- `RadioRow`: 값을 고르는 폼 줄은 `RadioRow`.

- **선은 줄이 직접 그림**: `.iris-row`가 자기 `box-shadow`로 아래 선을 그리고, 올림 배경은 `::before`라 선을 가리지 않음. 목록 부모의 inset 그림자로 선을 그리지 않음(부모 선은 줄 올림 배경에 덮임, v1.0.17j).
- 맨 위 선이 필요한 화면 목록(발송 설정 `iris-sd__list` > `iris-sd__row`)은 **첫 줄이 위 선도 직접 그림**(줄이 하나뿐이면 위 선만). 이 `iris-sd__*`는 `IRIS.ListRow`가 아니라 화면 전용 클래스임(확인 필요: ListRow 변형으로 올릴지).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/ListRow.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.ListRow">`
- 줄 묶음: `IRIS.ListRow.List`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · (선택) `Badge` · `IconTile`

## 3. 속성(Prop) 표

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

## 4. 동작 제어

- 값 보관: 화면. 선택 표시는 `aria-selected`.
- 이벤트: `onClick`, `Enter` · `Space`(`e.target === e.currentTarget`일 때만, 안의 버튼이 눌릴 때는 호출하지 않음).
- 올림: `.iris-row:hover::before` 배경 `--color-bg-row-hover`(줄 바깥 8px까지 칠함).
- 규칙: 줄 사이에만 선(마지막 줄 선 없음), 선이 두 줄 쌓이지 않음.
- 꺼짐 · 읽기 전용 · 오류: 소스에 없음.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-row` · `__main/__title/__sub/__meta` · `.iris-list`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-12`
- `--space-16`
- `--color-line-divider`
- `--space-8`
- `--radius-md`
- `--motion-base`
- `--color-bg-row-hover`
- `--color-bg-row-selected`
- `--space-4`
- `--text-body-strong`
- `--text-label`
- `--color-text-secondary`
- `--space-2`
- `--letter-spacing-label`
- `--letter-spacing-body`
- `--letter-spacing-strong`
- `--space-6`
- `--text-nav`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.ListRow">
  <div class="iris-row__main"><div class="iris-row__title">{{ h.title }}</div><div class="iris-row__sub">{{ h.sub }}</div></div>
  <span class="iris-row__meta">{{ h.at }}</span>
</x-import>
```

`index.html` 206행(처리 내역 목록). 눌리는 줄은 185행처럼 `role="button" tabIndex="0" onClick`을 같이 준다.

### 반례 (시스템을 우회하는 예)

- `<div style="padding:15px 0;border-bottom:1px solid #eee">`로 줄을 새로 만듦 → `ListRow`.
- 마지막 줄 아래에도 `border-bottom`을 줘 카드 끝 선과 겹침(선 두 줄 쌓임).
- 제목 · 부제를 `style="font-size:15px;color:#888"` → `iris-row__title` · `iris-row__sub`.
- 후보 고르기 줄을 `<option>`(브라우저 기본 `<select>`)로 → `ListRow role="option"` + `Popover role="listbox"`.
- `!important`로 `.iris-row` 여백 · 선을 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] 줄 구조는 `__main`(`__title` + `__sub`) + 오른쪽 `__meta`다.
- [ ] 눌리는 줄은 `role` + `tabIndex="0"` + `onClick`이 있고 `Enter`/`Space`로 눌린다.
- [ ] 마지막 줄 아래 선이 없다. 줄 위에 선이 한 줄만 쌓인다.
- [ ] `role="option"`을 쓰면 부모에 `role="listbox"`와 `aria-label`이 있다.
- [ ] 인라인 색 · 임의 px 여백이 없다.
- [ ] 선이 목록 부모가 아니라 줄이 그린 것인가(올림 때 선이 사라지지 않는가)

## 8. 접근성

- 키보드: 눌리는 줄은 Tab으로 이동, `Enter` · `Space` = `onClick`.
- 포커스 표시: `.iris-row`용 `:focus-visible` 규칙 없음(확인 필요).
- 화면 읽기: `option`/`button` + 줄 안 글(제목 · 부제 · 메타 순서로 읽힘).
- 긴 글: `iris-row__main { min-width:0 }`로 줄어들 수 있으나 말줄임 규칙은 소스에 없음(확인 필요).

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 줄 상태 | Variant | `aria-selected` · hover | `상태=기본/선택/올림` |
| 제목 · 부제 · 메타 | Text | `iris-row__title/__sub/__meta` 안의 글 | 클래스 안 글 |
| 앞뒤 요소 | Slot | children | 아이콘 · Badge 등 Instance swap |
| 눌림 | Boolean(제안) | `role`+`tabIndex`+`onClick` | Prop이 아니고 조합 |


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--row-min` | `auto` |
| `--row-mt` | `0` |
| `--row-main-wrap` | `nowrap` |

## 변경 기록
- 2026-12-04 v1.0.17j: 줄 선은 줄이 직접 그림(부모 inset 그림자는 올림 배경에 가려져 금지) · 맨 위 선이 필요한 화면 목록은 첫 줄이 위 선을 그림(`iris-sd__list`, 화면 전용). 줄 사이에만 선. Prop 변화 없음.
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).


## 변경 기록 (2026-12-06 · v1.0.19p ~ v)
- `press`(v1.0.19p): 줄 전체가 버튼(56 · 올림 바탕 · 포커스 링 · Enter/Space).
- 카드 안 목록 줄은 안쪽 0 · 글은 카드 기준선(PAD1). `--inset`(좌우 16)은 아래 시트 고르기 목록 전용.
- 올림 바탕 · 손가락 커서 · 포커스 링은 누를 수 있는 줄에만(PAD1b). 표는 `.iris-table__row--press`.
- `ListRow.List` 변형 `end`: 마지막 줄 아래 0(토큰 `--row-last-pb`, 목록의 마지막 아이에만) — 카드 맨 끝 목록(REC1, v3.9 값).
- `split`(BTN1): 제목 칸(상세 열기)과 행동 버튼(테두리 S)이 따로 눌림 — 버튼 안에 버튼 없음. 홈 처리할 일.
