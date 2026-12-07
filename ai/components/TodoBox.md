# TodoBox

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/TodoBox.js`](../../iris-ds/components/TodoBox.js) · 계약 [`iris-ds/contracts/TodoBox.md`](../../iris-ds/contracts/TodoBox.md) · 쓰인 화면 1장 · 디자인 시스템 v1.0.20j

‘처리할 일 n’을 제목 + 목록으로 묶는 상자. 막힘(danger) · 주의(warning) · 중립(neutral) 바탕.

## 언제 쓰나
안내 문장 한 개는 `Notice`, 행 목록만은 `ListRow`. TodoBox는 제목이 있는 묶음 상자.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-todobox` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `tone` | `danger` → `iris-todobox--danger` · `warning` → `iris-todobox--warning` · `neutral` → `iris-todobox--neutral` |

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: '처리할 일 n' 상자 · role=group + 제목 연결(aria-labelledby) · 막힘(danger) / 주의(warning) 바탕
> 모양: iris-components.css 클래스(.iris-todobox, --danger, --warning, .iris-todobox__title) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| tone | enum | `danger` \| `warning` \| `neutral` | 없음 | 바탕색 | Variant |
| title | string | 아무 글 | 없음 | 상자 제목(앞에 경고 아이콘 자동) | Text |
| role | string |  | `group` | 제목과 `aria-labelledby`로 연결 | 없음 |
| children | slot | 행들 | 없음 | `.iris-list` 안에 들어감 | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/TodoBox.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.TodoBox">` (하위 부품은 `IRIS.TodoBox.Xxx`)
- 의존: _core(u.useId), `ListRow`(안 행) · `Badge`, 아이콘 `#i-alert-fill`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-todobox iris-todobox--warning" role="group" aria-labelledby="iris-todo-4"><div class="iris-todobox__title" id="iris-todo-4"><svg data-icon="i-alert-fill"></svg>처리할 일 1</div><div class="iris-list"><div class="iris-row"><div class="iris-row__main"><div class="iris-row__title">부고장 · 사내 공지 · 거래처</div><div class="iris-row__sub">빈소 정보가 채워진 초안이 준비돼 있어요</div></div><button class="iris-btn iris-btn--s iris-btn--outlined" type="button">부고장 보내기</button></div></div></div>
```

### 6. 바른 예 · 반례
바른 예(index.html 330~333줄(경조사 상세). 줄임: 행 내용.)
```html
<x-import component-from-global-scope="IRIS.TodoBox" tone="{{ d.todoTone }}" title="{{ d.todoTitle }}">
  <sc-for list="{{ d.todo }}" as="o">
    <x-import component-from-global-scope="IRIS.ListRow">…</x-import>
  </sc-for>
</x-import>
```
반례
- `<div style="background:#FFEDED;padding:15px">` 로 상자를 새로 만들기
- `tone="red"` 처럼 소스에 없는 값
- 행을 `<li>` 로 직접 그려 `ListRow`를 안 쓰기
- `.iris-todobox { background:… !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
보여주기만. 이벤트 없음(행의 onClick은 안의 `ListRow`가 가짐). 꺼짐 · 읽기 전용 · 오류 상태 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] `tone` 3종 중 하나인가
- [ ] `title`을 줬나(없으면 읽는 이름이 비어 있음)
- [ ] 행은 `ListRow`로 넣었나
- [ ] 제목 앞 아이콘을 따로 또 넣지 않았나

### 8. 접근성
`role="group"` + `aria-labelledby`(제목 id 자동). 키보드 없음(안 행의 Tab · Enter만). 제목은 장식 아이콘 + 글. 긴 글 처리는 안 `ListRow` 규칙을 따름(확인 필요).

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| TodoBox / Tone | Variant | `tone` | danger · warning · neutral |
| Title | Text | `title` |  |
| Rows | Slot | `children` | ListRow 인스턴스 |

일대일이 아닌 이유: 아이콘은 코드에서 고정이라 Figma Prop 없음.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-notice-warning-bg` | `rgba(255, 146, 0, .10)` |
| `--color-status-danger-soft` | `rgba(193, 23, 23, .06)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--letter-spacing-strong` | `0` |
| `--radius-lg` | `10px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[서류 요청 창](../../prototype/screens/pc-02-doc-request.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-todobox { margin-top: var(--space-16); padding: var(--space-16) var(--space-16) 0; border-radius: var(--radius-lg) }
.iris-todobox--danger { background: var(--color-status-danger-soft) }
.iris-todobox--warning { background: var(--color-notice-warning-bg) }
.iris-todobox__title { display: flex; align-items: center; gap: var(--space-8); font: var(--text-body-strong); margin-bottom: var(--space-8) }
.iris-todobox__title svg { width: 20px; height: 20px; color: var(--color-text-danger); flex: none }
.iris-todobox .iris-row::before { display: none }
.iris-todobox .iris-row:last-child, .iris-todobox :where(.sc-host-x):last-child > .iris-row { --row-line: none }
.iris-todobox--neutral { background: var(--color-bg-subtle) }
.iris-todobox--neutral .iris-todobox__title svg { color: var(--color-text-secondary) }
.iris-row__main--tight > .iris-row__title, .iris-panel .iris-row__title, .iris-table__title, .iris-todobox__title, .iris-cf__h, .iris-cf__t { --iris-ls: var(--letter-spacing-strong) }
```
