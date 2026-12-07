# StatTile

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/StatTile.js`](../../iris-ds/components/StatTile.js) · 계약 [`iris-ds/contracts/StatTile.md`](../../iris-ds/contracts/StatTile.md) · 쓰인 화면 9장 · 디자인 시스템 v1.0.20j

이름 + 큰 숫자 + 오른쪽 그림이 있는, 누르면 이동하는 요약 칸(홈 상단 3칸).

## 언제 쓰나
숫자만 보여주고 누를 수 없는 값은 `KeyValueRow`, 한 줄 목록은 `ListRow`. 기본 StatTile은 button이라 누르는 칸으로 읽히므로, 누를 수 없는 값에는 아래 **정보형**만 씁니다.

- **정보형(누르지 않음)** — `class-name="iris-stat--info"` + `as="div"`(v1.0.17n): 회색 상자(`--color-bg-page`, 모서리 12 = `--radius-xl`, 안쪽 위아래 16 · 좌우 20, 높이는 내용만큼), 이름 14/600 회색, 숫자 24/700(`--text-role-page-title`), 그 아래 보조 글 `iris-stat__sub` 14 회색 **한 줄**(넘치면 …, 전체 글은 `title` 툴팁, v1.0.17v). 위험이면 `iris-stat--danger`를 더해 숫자만 빨강(`--color-text-danger`). 올림 효과 · 손 모양 커서 없음. 지금 쓰는 곳: 법인카드 요약 3칸(이번 달 사용 · 남은 한도 · 한도 도달), 묶음은 `iris-stat-row iris-stat-row--fit`(칸 최소 200, 좁으면 다음 줄).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<button>` · 기본 클래스 `iris-stat` · 공통 동작 `custom`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 누르는 요약 칸(button) · 이름 + 큰 숫자 + 오른쪽 그림(장식, alt="") · 숫자 0이면 그림 흐림(v3.9 0.4).
>   정보형(as="div", 법인카드 요약 칸)은 누르지 않음 → type 없음(v1.0.18h DSFIX1: type은 태그가 button일 때만).
> 모양: iris-components.css 클래스(.iris-stat, .iris-stat__label, .iris-stat__value, .iris-stat__img) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| label | string | 아무 글 | 없음 | 왼쪽 위 이름(`.iris-stat__label`) | Text |
| value | string \| number | 숫자 글 | 없음 | 큰 숫자(`.iris-stat__value iris-num`). `"0"`이면 그림이 흐려짐(`--zero`) | Text |
| image | string(URL) | 이미지 주소 | 없음(없으면 그림 없음) | 오른쪽 그림. `alt=""`(장식) | Instance swap |
| type | string | `button` | `button` | 직접 주면 그 값 | 없음 |
| children | slot | 추가 내용 | 없음 | 그림 뒤에 붙음 | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

정보형 보조 글은 Prop이 아니라 children으로 넣는 `<span class="iris-stat__sub iris-num" title="…">`이고, 정보형 · 위험은 `class-name`(`iris-stat--info` · `iris-stat--danger`)입니다. 소스 `enums`에 `variant`는 없음(만들어 쓰지 않음).

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/StatTile.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.StatTile">` (하위 부품은 `IRIS.StatTile.Xxx`)
- 의존: _core(IRIS.define · u.props)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<button class="iris-stat" type="button"><span class="iris-stat__label">승인 대기</span><span class="iris-stat__value iris-num">4</span><img class="iris-stat__img" src="../assets/iris/iris-doc-check.png" alt=""></button>
```

### 6. 바른 예 · 반례
바른 예(index.html 175줄(홈 요약).)
```html
<x-import component-from-global-scope="IRIS.StatTile" label="{{ t.label }}" value="{{ t.n }}" image="{{ t.img }}" class-name="{{ t.cls }}" onClick="{{ t.go }}"></x-import>
```
반례
- `<div style="background:#F7F7F8;border-radius:10px">` 로 요약 칸을 새로 그림
- 숫자를 `font-size:32px`로 덮기(`--text-display`)
- 0일 때 그림을 직접 `opacity:.4` 인라인으로 주기(부품이 자동 처리)
- `.iris-stat { padding:18px !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

바른 예 2(정보형, `index.html` 1352줄)

```html
<x-import component-from-global-scope="IRIS.StatTile" as="div" class-name="iris-stat--info" label="{{ t.label }}" value="{{ t.v }}"><span class="iris-stat__sub iris-num" title="{{ t.sub }}">{{ t.sub }}</span></x-import>
```

반례 추가: 누르지 않는 값에 기본 StatTile(button)을 그대로 씀 → `as="div"` + `iris-stat--info`. 보조 글을 두 줄로 흘림 → 한 줄 말줄임 + `title`.

### 4. 동작 제어
값은 쓰는 쪽이 `value`로 내려줌(보여주기만). 이벤트: `onClick`(이동). 꺼짐·읽기 전용·오류 상태 소스에 없음 → 확인 필요. 숫자 0이면 그림만 흐림(0.4).

- 정보형: 이벤트 없음(`onClick` 안 줌), 올림 · 누름 색 없음, 포커스 대상 아님(`as="div"`). 확인 필요: 소스가 `as="div"`에도 `type="button"` 속성을 붙임(StatTile.js: `o.type = 'button'`).

### 7. 제대로 썼는지 확인하는 법
- [ ] `label` · `value` 둘 다 넘겼나
- [ ] 0일 때 그림이 흐린가(`value`를 문자 `"0"` 또는 숫자 0으로)
- [ ] 모바일에서는 `aria-label`로 읽을 이름을 줬나(2280줄 예)
- [ ] 높이 최소 `--size-stat`(96) 유지, 임의 높이를 주지 않았나
- [ ] 누르지 않는 칸은 `as="div"` + `iris-stat--info`이고 `onClick`이 없는가
- [ ] 보조 글(`iris-stat__sub`)이 한 줄이고 넘치면 `title`로 전체가 보이는가 · 위험 숫자는 `iris-stat--danger`인가

### 8. 접근성
`button`이라 Tab으로 이동, Enter · Space로 실행. 포커스 표시는 공통 포커스 링(확인 필요: 이 부품 전용 규칙 없음). 읽기 이름 = 이름 + 숫자 글, 필요하면 `aria-label`. 그림은 `alt=""`로 읽지 않음. 긴 이름 말줄임 처리 확인 필요.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| StatTile / Label | Text | `label` |  |
| StatTile / Value | Text | `value` | 0이면 그림 흐림은 코드 자동 |
| StatTile / Image | Instance swap | `image` | URL → Figma에서는 이미지 교체 |
| StatTile / Zero | Boolean(제안) | (없음, `value`로 결정) | 코드 Prop 아님 |

일대일이 아닌 이유: `Zero` 상태는 코드에서 `value === "0"`로 자동 결정돼 따로 Prop이 없음.
| 정보형 | Variant(제안) | `as="div"` + `class-name` `iris-stat--info` | Prop이 아니라 조합. `종류=누름/정보` |
| 위험 | Boolean(제안) | `class-name` `iris-stat--danger` | 숫자 색만 빨강 |
| 보조 글 | Text | children `iris-stat__sub` | 정보형만 |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-page` | `#F4F4F5` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--letter-spacing-display` | `-0.02em` |
| `--motion-duration-opacity` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-xl` | `12px` |
| `--size-stat` | `96px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-display` | `700 28px/38px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-page-title` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 홈(내 신청)](../../prototype/screens/m-01-home.html) · [모바일 · 홈(대표 · 신청 없음)](../../prototype/screens/m-01-home-admin.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-stat { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-4); min-height: var(--size-stat); padding: var(--space-16) var(--space-20); border: 0; border-radius: var(--radius-lg); background: var(--color-bg-page); text-align: left; cursor: pointer; color: var(--color-text-primary) }
.iris-stat:hover { background-image: linear-gradient(rgba(23,23,25,.04), rgba(23,23,25,.04)) }
.iris-stat__label { font: var(--text-label-strong); color: var(--color-text-secondary) }
.iris-stat__value { font: var(--text-display) }
.iris-stat__img { position: absolute; top: calc(var(--space-24) + var(--space-4)); right: var(--space-20); width: 40px; height: 40px; object-fit: contain; transition: opacity var(--motion-duration-opacity, 120ms) ease }
.iris-stat__img--zero { opacity: .4 }
.iris-stat.iris-stat--info { min-height: 0; padding: var(--space-16) var(--space-20); border-radius: var(--radius-xl); cursor: default }
.iris-stat.iris-stat--info:hover { background-image: none }
.iris-stat--info .iris-stat__value { font: var(--text-role-page-title); --iris-ls: normal }
.iris-stat__sub { display: block; max-width: 100%; font: var(--text-role-label); color: var(--color-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.iris-stat.iris-stat--info > *, .iris-stat.iris-stat--info > :where(.sc-host-x) > * { min-width: 0 }
.iris-stat--danger .iris-stat__value { color: var(--color-text-danger) }
.iris-t-display, .iris-stat__value { --iris-ls: var(--letter-spacing-display) }
.iris-stat.is-zero .iris-stat__value { color: var(--color-text-secondary) }
.iris-stat.iris-stat--plain { min-height: 0; padding: 0; gap: var(--space-4); background: transparent; border-radius: var(--radius-md) }
```
