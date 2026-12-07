# TodoBox 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
‘처리할 일 n’을 제목 + 목록으로 묶는 상자. 막힘(danger) · 주의(warning) · 중립(neutral) 바탕.

안내 문장 한 개는 `Notice`, 행 목록만은 `ListRow`. TodoBox는 제목이 있는 묶음 상자.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/TodoBox.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.TodoBox">` (하위 부품은 `IRIS.TodoBox.Xxx`)
- 의존: _core(u.useId), `ListRow`(안 행) · `Badge`, 아이콘 `#i-alert-fill`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| tone | enum | `danger` \| `warning` \| `neutral` | 없음 | 바탕색 | Variant |
| title | string | 아무 글 | 없음 | 상자 제목(앞에 경고 아이콘 자동) | Text |
| role | string |  | `group` | 제목과 `aria-labelledby`로 연결 | 없음 |
| children | slot | 행들 | 없음 | `.iris-list` 안에 들어감 | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
보여주기만. 이벤트 없음(행의 onClick은 안의 `ListRow`가 가짐). 꺼짐 · 읽기 전용 · 오류 상태 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-status-danger-soft`
- `--color-notice-warning-bg`
- `--color-bg-subtle`
- `--color-text-danger`
- `--color-text-secondary`
- `--text-body-strong`
- `--letter-spacing-strong`
- `--space-8` · 16
- `--radius-lg`

## 6. 바른 예 · 반례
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

## 7. 제대로 썼는지 확인하는 법
- [ ] `tone` 3종 중 하나인가
- [ ] `title`을 줬나(없으면 읽는 이름이 비어 있음)
- [ ] 행은 `ListRow`로 넣었나
- [ ] 제목 앞 아이콘을 따로 또 넣지 않았나

## 8. 접근성
`role="group"` + `aria-labelledby`(제목 id 자동). 키보드 없음(안 행의 Tab · Enter만). 제목은 장식 아이콘 + 글. 긴 글 처리는 안 `ListRow` 규칙을 따름(확인 필요).

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| TodoBox / Tone | Variant | `tone` | danger · warning · neutral |
| Title | Text | `title` |  |
| Rows | Slot | `children` | ListRow 인스턴스 |

일대일이 아닌 이유: 아이콘은 코드에서 고정이라 Figma Prop 없음.
