# KeyValueRow

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/KeyValueRow.js`](../../iris-ds/components/KeyValueRow.js) · 계약 [`iris-ds/contracts/KeyValueRow.md`](../../iris-ds/contracts/KeyValueRow.md) · 쓰인 화면 25장 · 디자인 시스템 v1.0.20j

**이름 : 값** 한 줄(예: 대상 · 일정 · 금액). 이름 칸 96px(넓은 카드 `wide` = 160px) + 값 칸.

## 언제 쓰나
- `lined`: 줄 사이 선이 필요한 목록형. **선은 줄 사이에만**(마지막 줄 아래 선 없음, `:last-child`).
- `Table`과의 차이: 열이 여러 개인 목록은 Table, 이름-값 쌍은 KeyValueRow.
- 쓰지 않는 때: 값 편집 입력 → `TextField` + 라벨.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-kv` · 공통 동작 `없음`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `wide` | `iris-kv--wide` |
| `lined` | `iris-kv--lined` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `KeyValueRow.Look` (`<div>`) `look`: `iris-kv--chief` · `iris-kv__chief-help` · `iris-kv__chief-read` · `iris-kv__chief-self` · `iris-kv__co-hist`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 이름 · 값 줄(넓은 카드 = wide)
> 모양: iris-components.css 클래스(.iris-kv, --wide) + IRIS 토큰만.

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `KeyValueRow` = `div`(`iris-kv`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `wide` | boolean | `true` · `false` | `false` | 넓은 카드: 이름 칸 160px · 최소 높이 56 · 위아래 `--space-16`(`iris-kv--wide`) | Variant `폭=기본/넓음` |
| `lined` | boolean | `true` · `false` | `false` | 줄 선(`iris-kv--lined`): 최소 높이 56 · 아래 선, 마지막 줄 선 없음 | Boolean `선` |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

안쪽 클래스(Prop 아님): `iris-kv__key` · `iris-kv__value` · `iris-kv__value--amount`(오른쪽 맞춤 · 숫자 폭 고정).

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/KeyValueRow.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.KeyValueRow">`

- 의존: `_core.js`(`IRIS.define` · `u.props`)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-kv"><span class="iris-kv__key">상품</span><span class="iris-kv__value">근조 3단 화환</span></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<sc-for list="{{ d.info }}" as="kv">
  <x-import component-from-global-scope="IRIS.KeyValueRow" lined="{{ true }}"><span class="iris-kv__key">{{ kv.k }}</span><span class="iris-kv__value">{{ kv.v }}</span></x-import>
</sc-for>
```

`index.html` 350행(상세 정보). 이름 · 값을 `iris-kv__key` · `iris-kv__value`로 감싸고 `lined`로 선을 부품에 맡김.

#### 반례 (시스템을 우회하는 예)

- `<div style="display:flex;border-bottom:1px solid #eee"><span style="width:100px">…`로 같은 줄을 새로 만듦 → `KeyValueRow`.
- 이름 칸 폭을 `width:120px`처럼 임의로 → 96(기본) · 160(`wide`).
- 마지막 줄에도 선을 그려 카드 끝 선과 두 줄이 쌓임.
- 값 색을 `style="color:#333"` → `iris-kv__value`(`--color-text-primary`).
- `!important`로 `.iris-kv` 높이를 덮어씀.

### 4. 동작 제어

- 값 보관: 없음(표시 전용). 읽기 전용이 기본.
- 이벤트 · 꺼짐 · 오류: 없음.
- 규칙: 기본 `iris-kv`는 줄 **위**에 선(`inset 0 1px 0 …`)을 그림, `lined`는 줄 **아래** 선으로 바뀌고 마지막 줄만 없음. 두 방식을 섞으면 선이 두 겹으로 쌓일 수 있으므로 한 목록 안에서는 한 방식으로 통일(확인 필요: 소스는 섞음을 막지 않음).

### 7. 제대로 썼는지 확인하는 법

- [ ] 자식이 `iris-kv__key` + `iris-kv__value` 순서다.
- [ ] 한 목록 안에서 `lined` 여부가 통일되어 있다.
- [ ] 마지막 줄 아래에 선이 없다.
- [ ] 넓은 카드는 `wide`, 금액은 `iris-kv__value--amount`다.
- [ ] 이름은 14/400 · 값은 16/400이다(`--text-label` · `--text-body`).

### 8. 접근성

- 키보드: 해당 없음(표시 전용).
- 화면 읽기: 이름 · 값이 `div` 안 두 `span`이라 짝이 안 읽힐 수 있음. `dl/dt/dd` 구조가 아님 → 확인 필요.
- 긴 글: 값은 `overflow-wrap:anywhere`로 줄바꿈. 말줄임 없음.

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 폭 | Variant | `wide` | `폭=기본/넓음` |
| 선 | Boolean | `lined` | — |
| 이름 · 값 | Text | `iris-kv__key` · `iris-kv__value` 안의 글 | 클래스 안 글, Prop 아님 |
| 값 오른쪽 맞춤 | Variant(제안) | `iris-kv__value--amount` | 클래스 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-text-placeholder` | `rgba(55, 56, 60, .61)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-weight-medium` | `500` |
| `--font-weight-regular` | `400` |
| `--kv-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--kv-key-lh` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--kv-key-pt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--kv-key-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--kv-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--kv-lined-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--kv-lined-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--kv-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-body` | `-0.012em` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [로그인 · 일반 임직원 안내](../../prototype/screens/pc-00-login-emp.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-kv { display: grid; grid-template-columns: var(--kv-key-w, 96px) minmax(0, 1fr); column-gap: var(--kv-gap, var(--space-12)); align-items: start; min-height: 48px; padding: var(--space-12) 0; --kv-line: inset 0 1px 0 var(--color-line-divider) }
.iris-kv { box-shadow: var(--kv-line); margin-top: var(--kv-mt, 0) }
.iris-kv--wide { grid-template-columns: 160px minmax(0, 1fr); min-height: 56px; padding: var(--space-16) 0 }
.iris-kv__key { font: var(--text-role-label); line-height: var(--kv-key-lh, 20px); padding-top: var(--kv-key-pt, var(--space-2)); color: var(--color-text-secondary) }
.iris-kvs--flush-top > .iris-kv:first-child, .iris-kvs--flush-top > :where(.sc-host-x):first-child > .iris-kv { --kv-line: none }
.iris-kvs--flush-bottom > .iris-kv:last-child, .iris-kvs--flush-bottom > :where(.sc-host-x):last-child > .iris-kv { --kv-line: none }
.iris-kv__value.iris-kv__value--stack { display: flex; flex-direction: column; gap: var(--space-2) }
.iris-kv__value { font: var(--text-body); color: var(--color-text-primary); overflow-wrap: anywhere }
.iris-kv__value--amount { text-align: right; font-variant-numeric: tabular-nums }
.iris-kv--lined .iris-kv__key { line-height: var(--kv-key-lh, 20px) }
.iris-kv.iris-kv--lined { min-height: var(--kv-lined-min, 56px); padding: var(--kv-lined-pad, var(--space-12) 0); align-items: center; --kv-line: inset 0 -1px 0 var(--color-line-divider) }
.iris-kv.iris-kv--lined:last-child:where(:not(.sc-host-x > *)) { --kv-line: none }
:where(.sc-host-x):last-child > .iris-kv.iris-kv--lined { --kv-line: none }
.iris-kv__chief-self { font: var(--text-label) }
.iris-kv__chief-read { border-radius: var(--radius-md); background: var(--color-bg-subtle); font: var(--text-label); font-weight: var(--font-weight-medium) }
.iris-kv__chief-help { font: var(--text-caption); font-weight: var(--font-weight-regular); line-height: 18px; color: var(--color-text-placeholder) }
.iris-order .iris-card__head + .iris-kv, .iris-order .iris-card__head + :where(.sc-host-x) > .iris-kv { --kv-mt: var(--space-24) }
.iris-panel__title, .iris-kv__value, .iris-timeline__text, .iris-send-item__title { --iris-ls: var(--letter-spacing-body) }
.iris-kv--chief + .iris-kv--chief { box-shadow: inset 0 1px 0 var(--color-line-divider) }
.iris-kv__co-hist { border-radius: var(--radius-lg); box-shadow: inset 0 0 0 1px var(--color-line-default) }
```
