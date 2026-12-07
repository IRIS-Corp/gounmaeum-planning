# DetailPanel

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/DetailPanel.js`](../../iris-ds/components/DetailPanel.js) · 계약 [`iris-ds/contracts/DetailPanel.md`](../../iris-ds/contracts/DetailPanel.md) · 쓰인 화면 18장 · 디자인 시스템 v1.0.20j

목록 옆에 펼쳐지는 상세 패널(`section`). 붙박이 · 상자형 변형 가능.

## 언제 쓰나
작은 팝업은 `Modal`, 오른쪽 요약은 `SummaryPanel`, 말풍선은 `Popover`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<section>` · 기본 클래스 `iris-panel` · 공통 동작 `없음`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `fixed` | `iris-panel--fixed` |
| `boxes` | `iris-panel--boxes` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `DetailPanel.Look` (`<div>`) `look`: `iris-panel__pfull-v` · `iris-panel__ppane-prop`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: section + aria-label · 붙박이(fixed) · 상자형(boxes)
> 모양: iris-components.css 클래스(.iris-panel, --fixed, --boxes) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| fixed | boolean | `true` \| `false` | `false` | 붙박이(`iris-panel--fixed`) | Boolean |
| boxes | boolean | `true` \| `false` | `false` | 상자형(`iris-panel--boxes`) | Boolean |
| children | slot | 상세 내용 | 없음 |  | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/DetailPanel.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.DetailPanel">` (하위 부품은 `IRIS.DetailPanel.Xxx`)
- 의존: _core, 안에 `Notice` · `ProgressSteps` · `TodoBox` 등
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-panel iris-panel--boxes sheet-inline"><div class="iris-panel__box"><div class="iris-panel__head"><div class="iris-panel__headtext"><h3 class="iris-panel__title">최민석 부장 모친상<span class="iris-badge iris-badge--warning">승인 대기</span></h3><div class="iris-panel__sub">D-2 발인 · 12/7 등록</div></div><button aria-label="닫기" class="iris-icon-btn iris-icon-btn--s" type="button"><svg data-icon="i-x"></svg></button></div><div class="iris-panel__actions"><button class="iris-btn iris-btn--m iris-btn--primary" type="button">승인하기</button><button class="iris-btn iris-btn--m iris-btn--negative" type="button">반려</button></div></div><div class="iris-panel__box"><h3 class="iris-section__title">경조 정보</h3><div class="iris-kv"><span class="iris-kv__key">관계</span><span class="iris-kv__value">본인 부모</span></div><div class="iris-kv"><span class="iris-kv__key">장소</span><span class="iris-kv__value">한빛병원 장례식장 1호실</span></div></div></div>
```

### 6. 바른 예 · 반례
바른 예(index.html 314줄. 줄임: 안 내용.)
```html
<x-import component-from-global-scope="IRIS.DetailPanel" aria-label="경조사 상세" box-style="min-width:0">…</x-import>
```
반례
- `<div style="border:1px solid #ddd;border-radius:12px">` 로 상세 패널을 새로 만들기
- 목록과 상세 윗선을 `margin-top:7px` 로 맞추기(프로젝트 규칙: 두 칸 윗선 y 176 · 1600폭)
- `aria-label` 없이 `section` 쓰기
- `.iris-panel { width:… !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
보여주기만. 값 · 이벤트 없음. 열고 닫기는 쓰는 화면이 정함. 꺼짐 · 오류 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] `aria-label`을 줬나
- [ ] 목록과 윗선이 같은가(y 176 at 1600)
- [ ] `fixed` · `boxes`는 필요할 때만 켰나
- [ ] 일반 계정 화면도 관리자와 같은 폭인가

### 8. 접근성
`section` + `aria-label`(이름 없으면 랜드마크 아님). 키보드는 안의 요소가 받음. 닫기 · 포커스 이동은 쓰는 화면 몫 → 확인 필요(소스에 없음). 긴 글은 `min-width:0`으로 줄바꿈.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| DetailPanel / Fixed | Boolean | `fixed` |  |
| DetailPanel / Boxes | Boolean | `boxes` |  |
| Content | Slot | `children` |  |

일대일이 아닌 이유: 없음(일대일).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-page` | `#F4F4F5` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--layout-detail-panel` | `440px` |
| `--layout-m-padding` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-label` | `-0.008em` |
| `--letter-spacing-strong` | `0` |
| `--panel-actions-top` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--panel-box-p` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--panel-box-r` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--panel-head-align` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--panel-head-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--panel-p` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--panel-pl` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--panel-stack-pt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-xl` | `12px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-2` | `700 20px/28px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-card__head + .iris-section, .iris-panel__head + .iris-section { --section-pt: 0; --section-line: none; --section-mt: var(--space-16) }
.iris-panel { background: var(--color-bg-surface); border-radius: var(--radius-xl); --panel-p: var(--space-24) }
.iris-panel { padding: var(--panel-p); padding-left: var(--panel-pl, var(--space-24)) }
.iris-panel--fixed { width: var(--layout-detail-panel); flex: none }
.iris-panel__head { display: flex; --panel-head-align: flex-start; --panel-head-gap: var(--space-8) }
.iris-panel__head { align-items: var(--panel-head-align); gap: var(--panel-head-gap) }
.iris-panel__title { font: var(--text-title-2); margin: 0; display: flex; align-items: center; gap: var(--space-8); flex: 1 1 auto }
.iris-panel__sub { font: var(--text-label); color: var(--color-text-secondary); margin-top: var(--space-4) }
.iris-panel--boxes { background: var(--color-bg-page); padding: 0; display: flex; flex-direction: column; gap: var(--space-12) }
.iris-panel__box { background: var(--color-bg-surface); --panel-box-r: var(--radius-xl); --panel-box-p: var(--space-20) }
.iris-panel__box { padding: var(--panel-box-p); border-radius: var(--panel-box-r) }
.iris-panel__box > .iris-section__title { margin-bottom: var(--space-8) }
.iris-panel__actions { display: flex; flex-wrap: wrap; gap: var(--space-8); margin-top: var(--space-16) }
.iris-panel__headtext { flex: 1 1 auto; min-width: 0 }
.iris-panel__head--stack { position: relative; --panel-stack-pt: var(--space-24); padding-right: 76px }
.iris-panel__head--stack { padding-top: var(--panel-stack-pt) }
.iris-panel__head--stack > .iris-panel__actions { position: absolute; --panel-actions-top: calc(var(--space-24) - var(--space-2)); right: 0; display: flex; gap: var(--space-4); margin: 0 }
.iris-panel__actions { top: var(--panel-actions-top) }
.iris-split--side .iris-panel__head--stack > .iris-panel__actions { --panel-actions-top: calc(var(--space-2) * -1) }
.iris-topbar__date, .iris-panel__sub { --iris-ls: normal }
.iris-table .iris-badge, .iris-panel .iris-badge { --iris-ls: var(--letter-spacing-label) }
.iris-row__main--tight > .iris-row__title, .iris-panel .iris-row__title, .iris-table__title, .iris-todobox__title, .iris-cf__h, .iris-cf__t { --iris-ls: var(--letter-spacing-strong) }
.iris-panel__title, .iris-kv__value, .iris-timeline__text, .iris-send-item__title { --iris-ls: var(--letter-spacing-body) }
.iris-panel .iris-psteps__step.is-current { --iris-ls: var(--letter-spacing-body) }
.iris-panel .iris-section--h .iris-row__title { --iris-ls: var(--letter-spacing-body) }
.iris-split--side .iris-panel { --panel-pl: var(--space-16) }
.iris-split--side .iris-panel__head--stack { --panel-stack-pt: 0 }
.iris-split--side .iris-panel .iris-section.iris-section--h { margin-top: var(--space-24) }
.iris-split--side .iris-panel .iris-section--h:not(.iris-section--kv) { margin-top: var(--space-20) }
.iris-panel.iris-ppane { gap: var(--space-12) }
.iris-ppane .iris-panel__box { --panel-box-p: var(--space-20); --panel-box-r: var(--radius-xl) }
.iris-ppane__head .iris-panel__head { --panel-head-align: flex-start; --panel-head-gap: var(--space-8) }
.iris-panel__ppane-prop { box-shadow: inset 0 -1px 0 var(--color-line-divider); font: var(--text-body) }
.iris-panel__ppane-prop:last-child { box-shadow: none }
.iris-panel__ppane-prop > :first-child { font: var(--text-label); color: var(--color-text-secondary) }
.iris-panel__pfull-v { font: var(--text-label); color: var(--color-text-primary) }
.iris-org__pane .iris-panel__head { --panel-head-align: flex-start; --panel-head-gap: var(--space-8) }
.iris-panel.iris-panel--m { --panel-p: var(--layout-m-padding); --panel-pl: var(--layout-m-padding) }
```
