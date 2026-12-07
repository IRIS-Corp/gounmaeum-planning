# SummaryPanel

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/SummaryPanel.js`](../../iris-ds/components/SummaryPanel.js) · 계약 [`iris-ds/contracts/SummaryPanel.md`](../../iris-ds/contracts/SummaryPanel.md) · 쓰인 화면 11장 · 디자인 시스템 v1.0.20j

오른쪽 주문 요약(`aside`). 보낼 것 줄(`Item`) · 승인하면 나가는 것 상자(`Box` · `Line`)를 담음.

## 언제 쓰나
상세 정보는 `DetailPanel`, 한 줄 값은 `KeyValueRow`. 금액을 계산 · 결제하는 기능은 이 시스템 범위 밖(보여주기만).

- 항목(`Item`) 글: 이름 16/600/24(`iris-summary__item-title`, `--text-role-row-title`) · 설명 14/400/20(`iris-summary__item-sub`, `--text-role-label`). 화환 항목은 설명 줄 없이 이름 + 오른쪽 값만(`index.html`에서 `hasSub: false`, v1.0.16y · v1.0.17a).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<aside>` · 기본 클래스 `iris-summary` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `SummaryPanel.Box` (`<div>`) 기본 `iris-outbox`
- `SummaryPanel.Line` (`<div>`) 기본 `iris-outbox__line`
- `SummaryPanel.Item` (`<div>`) 기본 `iris-summary__item` · `free` → `iris-summary__item--free` · `off` → `is-off`
- `SummaryPanel.Look` (`<div>`) `look`: `iris-summary--msum` · `iris-summary__msum-v`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 주문 요약(aside) · 보낼 것 줄(무료 줄 free · 끔 off)
> 모양: iris-components.css 클래스(.iris-summary, .iris-summary__item, --free, .is-off) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| SummaryPanel | — | `aside` |  | 공통 Prop만 | Slot |
| SummaryPanel.Item · free | boolean | `true` \| `false` | `false` | 무료 줄(`--free`) | Boolean |
| SummaryPanel.Item · off | boolean | `true` \| `false` | `false` | 끔(`is-off`) | Boolean |
| SummaryPanel.Box · title | string |  | 없음 | 상자 제목 | Text |
| SummaryPanel.Box · count | string |  | 없음 | 제목 옆 n건 | Text |
| SummaryPanel.Box · total | string |  | 없음 | 있으면 아래 “합계” 줄(`iris-num`) | Text |
| SummaryPanel.Line · label | string |  | 없음 | 구분 | Text |
| SummaryPanel.Line · title | string |  | 없음 | 이름 | Text |
| SummaryPanel.Line · amount | string | `숫자…` \| `₩…` \| 그 밖 글 | 없음 | 맨 앞이 숫자나 ₩가 아니면 무료 글(`is-free`)로 칠함. 있을 때만 표시 | Text |
| SummaryPanel.Line · desc | string |  | 없음 | 설명 글 | Text |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/SummaryPanel.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.SummaryPanel">` (하위 부품은 `IRIS.SummaryPanel.Xxx`)
- 의존: _core(u.useId), `Checkbox` · `Tooltip`(Item 안, 화면에서 사용)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-summary sheet-inline"><h3 class="iris-summary__title">주문 요약</h3><div class="iris-outbox" role="group" aria-labelledby="iris-out-5"><div class="iris-outbox__head"><span class="iris-outbox__title" id="iris-out-5">승인하면 나가는 것</span><span class="iris-outbox__count">2건</span></div><div class="iris-outbox__line"><span class="iris-outbox__label">화환</span><span class="iris-outbox__row"><span class="iris-outbox__name">근조 3단 화환</span><span class="iris-outbox__amt iris-num">₩120,000</span></span><span class="iris-outbox__desc">승인하면 바로 주문해요 · 빈소로 배송</span></div><div class="iris-outbox__line"><span class="iris-outbox__label">부고장</span><span class="iris-outbox__row"><span class="iris-outbox__name">사내 공지 · 거래처</span><span class="iris-outbox__amt iris-num is-free">무료</span></span><span class="iris-outbox__desc">승인하면 문자로 보내요</span></div><div class="iris-outbox__total"><span>합계</span><b class="iris-num">₩120,000</b></div></div></div>
```

### 6. 바른 예 · 반례
바른 예(index.html 672줄(795줄도 같은 모양). 줄임: 안 줄들.)
```html
<x-import component-from-global-scope="IRIS.SummaryPanel" aria-label="주문 요약">
  …
</x-import>
```
반례
- `<div style="width:400px;background:#fff">` 로 요약 칸을 새로 만들기
- 금액 글을 인라인 `color:red` 로 칠하기(`amount`가 자동으로 무료 색 처리)
- Box · Line을 쓰지 않고 `<table>` 로 직접 그리기
- `.iris-summary { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
보여주기만. 값 · 이벤트 없음(Item 안 `Checkbox`가 자기 이벤트). 꺼짐 = `off`. 오류 없음. 금액은 이미 만들어진 글을 받아 표시만 하며 계산 · 결제 기능은 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] `aside`에 `aria-label`이 있나
- [ ] 폼 720 + 간격 24 + 요약 400 = 1144(프로젝트 규칙)에 맞나
- [ ] Box는 `title`로 이름이 연결됐나
- [ ] 계산 · 결제 기능을 붙이지 않았나

### 8. 접근성
`aside` + `aria-label`. `Box`는 `role="group"` + `aria-labelledby`(제목 id 자동). 키보드는 안의 `Checkbox`만. 금액은 `iris-num`(숫자 정렬)로 보여줌. 긴 이름 줄바꿈 · 말줄임은 확인 필요.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Summary / Item | Variant | `free` · `off` | Boolean 둘 → Figma Variant 하나로 묶어도 됨 |
| Outbox / Title · Count · Total | Text | `title` · `count` · `total` |  |
| Line / Label · Title · Amount · Desc | Text | `label` · `title` · `amount` · `desc` |  |
| Item content | Slot | `children` |  |

일대일이 아닌 이유: `free` · `off`는 Boolean 둘이라 Figma에서는 Variant 한 개로 묶는 편이 편함(일대일 아님).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-focus` | `#005EEB` |
| `--color-status-warning-text` | `#A85000` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--layout-summary` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-caption` | `-0.004em` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-popover-title` | `-0.0107em` |
| `--radius-lg` | `10px` |
| `--radius-xl` | `12px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-heading` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-row-title` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-1` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-summary { width: var(--layout-summary); background: var(--color-bg-surface); border-radius: var(--radius-xl); padding: var(--space-24); position: sticky; top: var(--space-24) }
.iris-summary__title { font: var(--text-title-3); margin: 0 }
.iris-summary__line { display: flex; justify-content: space-between; gap: var(--space-12); font: var(--text-label); color: var(--color-text-secondary) }
.iris-summary__total { display: flex; justify-content: space-between; align-items: baseline; font: var(--text-heading) }
.iris-summary__total b { font: var(--text-title-1); font-variant-numeric: tabular-nums }
.iris-summary__item { display: flex; align-items: center; gap: var(--space-12); min-height: 64px }
.iris-summary__item--free { min-height: 48px }
.iris-summary__item .iris-check { --check-mh: 0 }
.iris-summary__item-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column }
.iris-summary__item-title { font: var(--text-role-row-title); color: var(--color-text-primary) }
.iris-summary__item-sub { font: var(--text-role-label); --iris-ls: var(--letter-spacing-caption); color: var(--color-text-secondary) }
.iris-summary__item-amt { font: var(--text-body-strong); text-align: right; white-space: nowrap }
.iris-summary__item.is-off .iris-summary__item-title, .iris-summary__item.is-off .iris-summary__item-amt { color: var(--color-text-disabled) }
.iris-outbox { margin: var(--space-16) 0 var(--space-32); padding: var(--space-16); border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
.iris-outbox__head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: calc(var(--space-4) * -1) }
.iris-outbox__title { font: var(--text-heading) }
.iris-outbox__count { font: var(--text-label); color: var(--color-text-secondary) }
.iris-outbox__line { display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-16) 0 }
.iris-outbox__label, .iris-outbox__desc { font: var(--text-label); color: var(--color-text-secondary) }
.iris-outbox__row { display: flex; align-items: center; gap: var(--space-16) }
.iris-outbox__name { flex: 1 1 auto; font: var(--text-body-strong) }
.iris-outbox__amt { font: var(--text-body-strong) }
.iris-outbox__amt.is-free { font: var(--text-label); color: var(--color-text-secondary) }
.iris-outbox__total { display: flex; align-items: center; justify-content: space-between; padding-top: var(--space-16); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-outbox__total > span { font: var(--text-heading) }
.iris-outbox__total > b { font: var(--text-title-2) }
.iris-summary__desc { font: var(--text-label-strong); margin-top: var(--space-4) }
.iris-summary__hint { font: var(--text-label); color: var(--color-text-secondary); margin-top: var(--space-4) }
.iris-summary__item-amt.is-muted { font: var(--text-body); color: var(--color-text-secondary) }
.iris-summary__pay { display: flex; align-items: baseline; justify-content: space-between; font: var(--text-body) }
.iris-summary__pay-for { font: var(--text-label); color: var(--color-text-secondary) }
.iris-summary__total.is-empty > b { font: var(--text-body); color: var(--color-text-secondary) }
.iris-summary__pay { margin-top: calc(var(--space-16) + var(--space-2)) }
.iris-summary__deadline { margin-top: var(--space-24); display: flex; align-items: flex-start; gap: var(--space-4) }
.iris-rrow.is-off { opacity: .4; cursor: default }
.iris-summary__title { --iris-ls: var(--letter-spacing-popover-title) }
.iris-summary__item-title { line-height: 24px }
.iris-summary__item--free .iris-summary__item-title, .iris-summary__pay, .iris-summary__total { --iris-ls: var(--letter-spacing-body) }
.iris-summary__item-amt, .iris-summary__item-amt.is-muted { font-variant-numeric: tabular-nums }
.iris-summary .iris-btn--s { --iris-ls: var(--letter-spacing-label) }
.iris-summary__deadline .iris-t-label { --iris-ls: normal }
.iris-summary__items { margin-top: var(--space-20) }
.iris-summary__pay-for { --iris-ls: var(--letter-spacing-label) }
.iris-summary__items + .iris-section, .iris-summary__items + :where(.sc-host-x) > .iris-section { margin-top: var(--space-16) }
.iris-summary__items + .iris-section.iris-section--part, .iris-summary__items + :where(.sc-host-x) > .iris-section.iris-section--part { margin-top: var(--space-24) }
.iris-table__pol-name.is-off { color: var(--color-text-secondary) }
.iris-rcard__sfp-tag.is-off { color: var(--color-status-warning-text) }
.iris-row__sd-pvv.is-off { color: var(--color-text-disabled) }
.iris-summary--msum { border: 0; background: transparent; font: inherit; color: var(--color-text-primary) }
.iris-summary--msum:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px }
.iris-summary__msum-v { font: var(--text-body-strong); font-weight: 700 }
.iris-summary.iris-summary--sheet { position: static; width: auto; padding: var(--space-8) 0 0; border-radius: 0 }
.iris-summary__desc--sub { margin-top: var(--space-6); font: var(--text-label); color: var(--color-text-secondary) }
.iris-summary__line--item { margin-top: var(--space-32); font: var(--text-body) }
.iris-summary__line--item > :first-child { font: var(--text-body-strong); color: var(--color-text-primary) }
.iris-summary__total--free b { font: var(--text-title-2) }
.iris-summary__line--item + .iris-section, .iris-summary__line--item + :where(.sc-host-x) > .iris-section { margin-top: calc(var(--space-24) + var(--space-4)) }
```
