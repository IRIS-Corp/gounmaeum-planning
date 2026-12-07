# KeyValueRow

> 계약 파일 · 소스: `iris-ds/components/KeyValueRow.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.16t(12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

**이름 : 값** 한 줄(예: 대상 · 일정 · 금액). 이름 칸 96px(넓은 카드 `wide` = 160px) + 값 칸.
- `lined`: 줄 사이 선이 필요한 목록형. **선은 줄 사이에만**(마지막 줄 아래 선 없음, `:last-child`).
- `Table`과의 차이: 열이 여러 개인 목록은 Table, 이름-값 쌍은 KeyValueRow.
- 쓰지 않는 때: 값 편집 입력 → `TextField` + 라벨.

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/KeyValueRow.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.KeyValueRow">`

- 의존: `_core.js`(`IRIS.define` · `u.props`)

## 3. 속성(Prop) 표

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

## 4. 동작 제어

- 값 보관: 없음(표시 전용). 읽기 전용이 기본.
- 이벤트 · 꺼짐 · 오류: 없음.
- 규칙: 기본 `iris-kv`는 줄 **위**에 선(`inset 0 1px 0 …`)을 그림, `lined`는 줄 **아래** 선으로 바뀌고 마지막 줄만 없음. 두 방식을 섞으면 선이 두 겹으로 쌓일 수 있으므로 한 목록 안에서는 한 방식으로 통일(확인 필요: 소스는 섞음을 막지 않음).

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-kv` · `--wide` · `--lined` · `__key` · `__value`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-12`
- `--color-line-divider`
- `--space-16`
- `--text-label`
- `--color-text-secondary`
- `--text-body`
- `--color-text-primary`
- `--space-24`
- `--letter-spacing-body`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<sc-for list="{{ d.info }}" as="kv">
  <x-import component-from-global-scope="IRIS.KeyValueRow" lined="{{ true }}"><span class="iris-kv__key">{{ kv.k }}</span><span class="iris-kv__value">{{ kv.v }}</span></x-import>
</sc-for>
```

`index.html` 350행(상세 정보). 이름 · 값을 `iris-kv__key` · `iris-kv__value`로 감싸고 `lined`로 선을 부품에 맡김.

### 반례 (시스템을 우회하는 예)

- `<div style="display:flex;border-bottom:1px solid #eee"><span style="width:100px">…`로 같은 줄을 새로 만듦 → `KeyValueRow`.
- 이름 칸 폭을 `width:120px`처럼 임의로 → 96(기본) · 160(`wide`).
- 마지막 줄에도 선을 그려 카드 끝 선과 두 줄이 쌓임.
- 값 색을 `style="color:#333"` → `iris-kv__value`(`--color-text-primary`).
- `!important`로 `.iris-kv` 높이를 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] 자식이 `iris-kv__key` + `iris-kv__value` 순서다.
- [ ] 한 목록 안에서 `lined` 여부가 통일되어 있다.
- [ ] 마지막 줄 아래에 선이 없다.
- [ ] 넓은 카드는 `wide`, 금액은 `iris-kv__value--amount`다.
- [ ] 이름은 14/400 · 값은 16/400이다(`--text-label` · `--text-body`).

## 8. 접근성

- 키보드: 해당 없음(표시 전용).
- 화면 읽기: 이름 · 값이 `div` 안 두 `span`이라 짝이 안 읽힐 수 있음. `dl/dt/dd` 구조가 아님 → 확인 필요.
- 긴 글: 값은 `overflow-wrap:anywhere`로 줄바꿈. 말줄임 없음.

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 폭 | Variant | `wide` | `폭=기본/넓음` |
| 선 | Boolean | `lined` | — |
| 이름 · 값 | Text | `iris-kv__key` · `iris-kv__value` 안의 글 | 클래스 안 글, Prop 아님 |
| 값 오른쪽 맞춤 | Variant(제안) | `iris-kv__value--amount` | 클래스 |

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--kv-key-w` | `96px` |
| `--kv-gap` | `var(--space-12` |
| `--kv-mt` | `0` |
| `--kv-key-lh` | `24px` |
| `--kv-key-pt` | `0` |
| `--kv-lined-min` | `56px` |
| `--kv-lined-pad` | `var(--space-12` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
