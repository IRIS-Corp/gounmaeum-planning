# Timeline

> 계약 파일 · 소스: `iris-ds/components/Timeline.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.18f(12/4 반영, 원본 12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

처리 **이력**(예: 승인 · 발송)을 시간순 목록으로 보여 줌. **위가 최근**, 맨 위 점만 검정(`--color-text-primary`) · 나머지 점 `--color-line-default`. 점 사이를 1px 연결선(`--color-line-default`, 점 가운데)으로 이음, **마지막 항목 아래에는 없음**(v1.0.17b).
- `ListRow`와의 차이: ListRow는 고르는 목록, Timeline은 읽기 전용 순서 기록.
- `ProgressSteps`와의 차이: ProgressSteps는 현재 진행 단계, Timeline은 지난 기록.

- 참고: 상세의 전체 기록 줄(`iris-fd__row` > `iris-fd__lv`)은 제목 16/600/24 + 2 + 설명 14/400/20 + 위아래 16 = 줄 높이 78(v1.0.17b)로, `Timeline.Item`이 아니라 화면 전용 구조임. `Timeline.Item` 자체는 본문 16/400 + 시각 14/400(확인 필요: Item에 제목 굵기 · 설명 줄을 넣어 78에 맞출지).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Timeline.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Timeline">`
- 항목: `IRIS.Timeline.Item`
- 의존: `_core.js`(`IRIS.define` · `u.props`)

## 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `Timeline` = `ol`(`iris-timeline`) · `Timeline.Item` = `li`(`iris-timeline__item`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `Item` `time` | string | 시각 글(예: `11/09 14:20`) | 없음 | 항목 아래 보조 글(`iris-timeline__time`, 14/400 `--color-text-secondary`) | Text `시각` |
| `Item` children | 글 | — | 없음 | 본문(`iris-timeline__text`, 16/400) | Text `내용` |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |



## 4. 동작 제어

- 값 보관: 없음(표시 전용). 순서는 화면이 정함(위가 최근).
- 이벤트 · 꺼짐 · 읽기 전용 · 오류: 없음.
- 목록 구조: `ol` > `li`.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-timeline` · `__item` · `__text` · `__time`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-16`
- `--space-2`
- `--space-20`
- `--space-8`
- `--radius-full`
- `--color-line-default`
- `--color-text-primary`
- `--text-body`
- `--text-label`
- `--color-text-secondary`
- `--letter-spacing-body`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.Timeline">
  <sc-for list="{{ d.hist }}" as="kv"><x-import component-from-global-scope="IRIS.Timeline.Item" time="{{ kv.k }}">{{ kv.v }}</x-import></sc-for>
</x-import>
```

`index.html` 358행(상세의 처리 이력). 시각은 `time`, 내용은 children.

### 반례 (시스템을 우회하는 예)

- `<ul style="border-left:2px solid #ccc">`로 이력을 새로 그림 → `IRIS.Timeline`.
- 점 색을 `style="background:#2b5"`로 칠함 → 맨 위 점만 검정은 CSS가 처리.
- 항목 사이 간격을 `margin-bottom:13px` → `gap:var(--space-16)`.
- 시각을 자식으로 넣고(`<span>`) `time` Prop을 안 씀.
- `!important`로 점 색을 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] `Timeline`(ol) 안에 `Timeline.Item`(li)만 있다.
- [ ] 위가 가장 최근이다.
- [ ] 각 항목에 `time`이 있다.
- [ ] 맨 위 점만 검정이다.
- [ ] 이력이 0건이면 `EmptyState`를 쓰고 빈 `ol`만 두지 않는다.
- [ ] 점 사이 연결선 1px이 보이고 마지막 항목 아래에는 선이 없는가

## 8. 접근성

- 키보드: 해당 없음(읽기 전용).
- 화면 읽기: `ol`/`li` 네이티브. 시각은 본문 뒤 `span`이라 항목 끝에 읽힘. 점은 `::before` 장식.
- 긴 글: 본문 줄바꿈(기본). 말줄임 없음.

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 내용 | Text | children | — |
| 시각 | Text | `time` | — |
| 최근 여부 | Variant | 첫 항목 자동(`:first-child`) | Prop이 아님. Figma에서는 `최근=예/아니오` |
| 항목 목록 | Slot | `Timeline` children | — |

## 변경 기록
- 2026-12-04 v1.0.17b: 점 사이 1px 연결선(`--color-line-default`) 추가, 마지막 항목 아래 없음(전에는 선 없음). 줄 78 규칙은 화면 전용 `iris-fd__row`에서 구현돼 `Timeline.Item`과 별개. Prop 변화 없음.
