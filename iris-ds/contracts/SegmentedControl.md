# SegmentedControl

> 계약 파일 · 소스: `iris-ds/components/SegmentedControl.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.16t(12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

같은 값을 여러 보기 방식 중 하나로 바꾸는 한 줄짜리 고르기 통(예: 화면 상태 · 권한 · 부고장 테마). 항상 한 칸이 눌린 상태다.
- `Tabs`와의 차이: Tabs는 **화면 내용(구역) 전체를 바꾸는** 탭(밑줄), SegmentedControl은 **같은 내용을 보는 방식 · 옵션**을 바꾸는 작은 통(채움 배경). 카드 머리 오른쪽 · 창 머리 안에 쓴다.
- `RadioRow` · `Chip`과의 차이: 폼 값 제출용 단일 선택은 Radio 계열, 필터 켜고 끄기는 Chip.
- 쓰지 않는 때: 칸이 5개를 넘거나 글이 길 때(칸이 넘침) → `Select`.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/SegmentedControl.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.SegmentedControl">`
- 칸: `<x-import component-from-global-scope="IRIS.SegmentedControl.Item">`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `u.rove`(방향키 이동) · `u.compose`

## 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `SegmentedControl` = `div`(`iris-seg`) · `SegmentedControl.Item` = `button`(클래스 없음, 부모 `.iris-seg > button` 규칙을 받음)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| fill · block | boolean | true · false | false | fill = 글 폭 + 최소 꽉, block = 꽉 (v1.0.18q, 시연 설정 창) | Variant `Width=Hug/Fill/Block` |
| `aria-label`(통) | string | 이 묶음이 무엇을 고르는지 적은 글 | 없음 | 화면 읽기 이름. 소스에서 따로 읽지는 않고 요소로 전달됨(`rest`) | Text |
| `role`(통) | string | 기본 `group` | `group` | 소스가 비어 있으면 `group`을 채움 | 대응 없음 |
| `Item` `aria-pressed` | `true` · `false`(글자도 됨) | 눌린 칸 = `true` | 없음 | 눌린 칸 표시 = 배경 `--color-bg-surface` + 글자 `--color-text-primary`. 값은 쓰는 곳이 줌 | Variant `상태=선택/기본` |
| `Item` `onClick` | 함수 | — | 없음 | 칸을 고르는 핸들러(`button`이므로 `type="button"`이 자동) | 대응 없음(이벤트) |
| `Item` `disabled` | boolean | `true` · `false` | `false` | `aria-disabled`가 붙음(`pressable`). 방향키 이동은 `disabled` 속성 있는 버튼을 건너뜀 | Boolean `꺼짐` |
| `Item` `loading` | boolean | `true` · `false` | `false` | 누름 막기 + `aria-busy`(`pressable` 공통) | Boolean `로딩` |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |



## 4. 동작 제어

- 값 보관: **controlled**. 컴포넌트는 값을 들고 있지 않고, 화면이 각 `Item`의 `aria-pressed`를 정해 준다.
- 이벤트: `Item`의 `onClick`. 통에서 방향키(← →)/`Home`/`End`를 누르면 `u.rove(..., {activate:true})`가 다음 칸으로 포커스를 옮기며 **곧바로 `click()`** 해서 고른다.
- 꺼짐: `Item disabled` → `aria-disabled=true` · 방향키 이동은 `disabled` 속성이 있는 버튼만 건너뜀(`aria-disabled`만 있는 칸은 건너뛰지 않음 → 확인 필요).
- 읽기 전용 · 오류 상태: 없음.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-seg`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--size-control-m`
- `--space-4`
- `--radius-lg`
- `--color-fill-neutral`
- `--size-control-s`
- `--space-12`
- `--radius-md`
- `--text-label-strong`
- `--color-text-secondary`
- `--color-bg-surface`
- `--color-text-primary`
- `--size-seg-item`
- `--space-48`
- `--space-40`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.SegmentedControl" aria-label="화면 상태" box-style="display:flex;width:max-content;min-width:100%">
  <sc-for list="{{ demoHomeSeg }}" as="sg">
    <x-import component-from-global-scope="IRIS.SegmentedControl.Item" aria-pressed="{{ sg.on }}" onClick="{{ sg.pick }}" box-style="flex:1 1 0;white-space:nowrap">{{ sg.label }}</x-import>
  </sc-for>
</x-import>
```

`index.html` 1462행 근처. 통에 `aria-label`, 칸마다 `aria-pressed`와 `onClick`만 쓰고 모양은 부품 CSS에 맡긴다.

### 반례 (시스템을 우회하는 예)

- 칸에 `style="background:#fff"` · `style="color:#171719"` 같은 인라인 색을 넣어 눌린 칸을 직접 칠함 → `aria-pressed="true"`만 바꾼다.
- `<button class="my-seg">`를 다시 만들어 같은 통을 새로 그림 → `IRIS.SegmentedControl` + `.Item`을 쓴다.
- 칸 사이 여백을 `style="margin-left:7px"`처럼 임의 값으로 → 통은 `gap:0`이고 폭은 `box-style`로만.
- 칸이 많아 넘치는데 브라우저 기본 `<select>`로 바꿈 → `IRIS.Select`.
- `!important`로 `.iris-seg > button[aria-pressed="true"]` 색을 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] 통에 `aria-label`(또는 보이는 이름)이 있고 `role="group"`이 유지된다.
- [ ] 정확히 한 칸만 `aria-pressed="true"`다.
- [ ] 칸 폭은 `--size-seg-item`(92px)을 카드 머리에서만 쓰고, 그 외에는 `box-style`로 정한다.
- [ ] 인라인 색 · 임의 px 여백이 없다.
- [ ] ← → · Home · End로 칸이 옮겨지고 바로 선택된다.

## 8. 접근성

- 키보드: Tab으로 통에 들어오고, ← → · `Home` · `End`로 칸 이동(이동하자마자 선택). `Enter` · `Space`는 `button` 기본 동작.
- 포커스 표시: 이 부품 CSS에는 `:focus-visible` 전용 규칙이 없음 → 브라우저 기본 표시(확인 필요: 전역 규칙이 있는지).
- 화면 읽기: 통 `role="group"` + `aria-label`, 칸 `aria-pressed`.
- 긴 글: 칸은 `white-space:nowrap`을 `box-style`로 줌. 줄바꿈 · 말줄임 규칙은 소스에 없음(확인 필요).

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| Segment Item 상태 | Variant | `Item aria-pressed` | Figma에서는 칸 하나를 `상태=기본/선택` Variant로, 통은 Auto layout 그룹으로 |
| 라벨 | Text | `Item` children | — |
| 꺼짐 | Boolean | `Item disabled` | — |
| 칸 목록 | Slot | `SegmentedControl` children | 칸 개수는 Slot에 `Item`을 끼움. 개수를 Variant로 만들지 않음 |
| 통 이름 | Text | `aria-label` | 디자인에는 안 보이는 접근성 이름. 주석으로 남김 |
- 2026-12-04 v1.0.18q: 화면 인라인 모양 값을 이 부품 변형으로 옮김(위 표 맨 윗줄).
