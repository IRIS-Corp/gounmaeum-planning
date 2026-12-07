# Timeline

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/Timeline.js`](../../iris-ds/components/Timeline.js) · 계약 [`iris-ds/contracts/Timeline.md`](../../iris-ds/contracts/Timeline.md) · 쓰인 화면 14장 · 디자인 시스템 v1.0.20j

처리 **이력**(예: 승인 · 발송)을 시간순 목록으로 보여 줌. **위가 최근**, 맨 위 점만 검정(`--color-text-primary`) · 나머지 점 `--color-line-default`. 점 사이를 1px 연결선(`--color-line-default`, 점 가운데)으로 이음, **마지막 항목 아래에는 없음**(v1.0.17b).

## 언제 쓰나
- `ListRow`와의 차이: ListRow는 고르는 목록, Timeline은 읽기 전용 순서 기록.
- `ProgressSteps`와의 차이: ProgressSteps는 현재 진행 단계, Timeline은 지난 기록.

- 참고: 상세의 전체 기록 줄(`iris-fd__row` > `iris-fd__lv`)은 제목 16/600/24 + 2 + 설명 14/400/20 + 위아래 16 = 줄 높이 78(v1.0.17b)로, `Timeline.Item`이 아니라 화면 전용 구조임. `Timeline.Item` 자체는 본문 16/400 + 시각 14/400(확인 필요: Item에 제목 굵기 · 설명 줄을 넣어 78에 맞출지).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<ol>` · 기본 클래스 `iris-timeline` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Timeline.Item` (`<li>`) 기본 `iris-timeline__item`
- `Timeline.Look` (`<div>`) `look`: `iris-timeline__loglist-row`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 기록 목록(ol) · 위가 최근
> 모양: iris-components.css 클래스(.iris-timeline, .iris-timeline__item, __text, __time) + IRIS 토큰만.

### 3. 속성(Prop) 표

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

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/Timeline.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.Timeline">`
- 항목: `IRIS.Timeline.Item`
- 의존: `_core.js`(`IRIS.define` · `u.props`)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<ol class="iris-timeline"><li class="iris-timeline__item"><span class="iris-timeline__text">한서연 팀장님이 승인했어요</span><span class="iris-timeline__time">12/7 09:30</span></li><li class="iris-timeline__item"><span class="iris-timeline__text">김도현 과장님이 등록했어요</span><span class="iris-timeline__time">12/7 09:12</span></li></ol>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.Timeline">
  <sc-for list="{{ d.hist }}" as="kv"><x-import component-from-global-scope="IRIS.Timeline.Item" time="{{ kv.k }}">{{ kv.v }}</x-import></sc-for>
</x-import>
```

`index.html` 358행(상세의 처리 이력). 시각은 `time`, 내용은 children.

#### 반례 (시스템을 우회하는 예)

- `<ul style="border-left:2px solid #ccc">`로 이력을 새로 그림 → `IRIS.Timeline`.
- 점 색을 `style="background:#2b5"`로 칠함 → 맨 위 점만 검정은 CSS가 처리.
- 항목 사이 간격을 `margin-bottom:13px` → `gap:var(--space-16)`.
- 시각을 자식으로 넣고(`<span>`) `time` Prop을 안 씀.
- `!important`로 점 색을 덮어씀.

### 4. 동작 제어

- 값 보관: 없음(표시 전용). 순서는 화면이 정함(위가 최근).
- 이벤트 · 꺼짐 · 읽기 전용 · 오류: 없음.
- 목록 구조: `ol` > `li`.

### 7. 제대로 썼는지 확인하는 법

- [ ] `Timeline`(ol) 안에 `Timeline.Item`(li)만 있다.
- [ ] 위가 가장 최근이다.
- [ ] 각 항목에 `time`이 있다.
- [ ] 맨 위 점만 검정이다.
- [ ] 이력이 0건이면 `EmptyState`를 쓰고 빈 `ol`만 두지 않는다.
- [ ] 점 사이 연결선 1px이 보이고 마지막 항목 아래에는 선이 없는가

### 8. 접근성

- 키보드: 해당 없음(읽기 전용).
- 화면 읽기: `ol`/`li` 네이티브. 시각은 본문 뒤 `span`이라 항목 끝에 읽힘. 점은 `::before` 장식.
- 긴 글: 본문 줄바꿈(기본). 말줄임 없음.

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 내용 | Text | children | — |
| 시각 | Text | `time` | — |
| 최근 여부 | Variant | 첫 항목 자동(`:first-child`) | Prop이 아님. Figma에서는 `최근=예/아니오` |
| 항목 목록 | Slot | `Timeline` children | — |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--letter-spacing-body` | `-0.012em` |
| `--radius-full` | `9999px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--timeline-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |

## 쓰인 화면

[모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-timeline { list-style: none; margin: var(--space-16) 0 0; padding: 0; display: flex; flex-direction: column; --timeline-gap: var(--space-16) }
.iris-timeline { gap: var(--timeline-gap) }
.iris-timeline__item { position: relative; display: flex; flex-direction: column; gap: var(--space-2); padding-left: var(--space-20) }
.iris-timeline__item::before { content: ""; position: absolute; left: 0; top: var(--space-8); width: 8px; height: 8px; border-radius: var(--radius-full); background: var(--color-line-default) }
.iris-timeline > .iris-timeline__item:first-child::before, .iris-timeline > :where(.sc-host-x):first-child > .iris-timeline__item::before { background: var(--color-text-primary) }
.iris-timeline__item::after { content: ""; position: absolute; left: 3.5px; top: calc(var(--space-16) + var(--space-6)); bottom: calc(-1 * (var(--space-16) + var(--space-2))); width: 1px; background: var(--color-line-default) }
.iris-timeline > .iris-timeline__item:last-child::after, .iris-timeline > :where(.sc-host-x):last-child > .iris-timeline__item::after { display: none }
.iris-timeline__text { font: var(--text-body) }
.iris-timeline__time { font: var(--text-label); color: var(--color-text-secondary) }
.iris-panel__title, .iris-kv__value, .iris-timeline__text, .iris-send-item__title { --iris-ls: var(--letter-spacing-body) }
.iris .iris-num, .iris-count, .iris-chip__count, .iris-table-footer, .iris-timeline__time, .iris-cf__logat, .iris-cf__amt, .iris-calpanel__head .iris-t-heading, .iris-table .iris-t-label, .iris-table .iris-t-label-emphasis, .iris-table .iris-t-label-strong, .iris-row__title .iris-t-label-strong { font-variant-numeric: tabular-nums }
.iris-split--side .iris-timeline { --timeline-gap: calc(var(--space-16) - 1px) }
.iris-timeline__loglist-row { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
```
