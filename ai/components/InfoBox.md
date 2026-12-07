# InfoBox

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/InfoBox.js`](../../iris-ds/components/InfoBox.js) · 계약 [`iris-ds/contracts/_화면변형-줄표.md`](../../iris-ds/contracts/_화면변형-줄표.md) · 쓰인 화면 4장 · 디자인 시스템 v1.0.20j

카드 안 회색 상자(div)

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-infobox` · 공통 동작 `없음`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `variant` | `rp-tile` → `iris-infobox--rp-tile` · `ribpv` → `iris-infobox--ribpv` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `InfoBox.Look` (`<div>`) `look`: `iris-infobox__pm-kvbox` · `iris-infobox__pm-kvbox--l` · `iris-infobox--msgbox` · `iris-infobox--pfull-box`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 카드 안 회색 상자(div)
> 모양: iris-components.css 클래스(.iris-infobox) + IRIS 토큰만 — 바탕 bg-subtle · r10 · 안쪽 16(문서 4-18).
> v1.0.19m OVR: variant="rp-tile"(리포트 요약 칸 = 바탕 bg-page · r10) · "ribpv"(리본 미리보기 상자 = bg-subtle · r10)
> v1.0.19l CMP2: 화면이 쓰던 .iris-infobox 클래스를 정식 부품으로(모양 그대로)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-infobox"><div class="iris-kv iris-kv--lined"><span class="iris-kv__key">고객센터</span><span class="iris-kv__value">1588-0000 · 평일 9시 – 18시</span></div></div>
```

## 계약 발췌 (`iris-ds/contracts/_화면변형-줄표.md`)

- 범위 변형 `.iris-table--set` = 설정 화면 칸(예전 `.iris-set`)에 붙어, 그 안 조직 · 권한 · 정책 · 법인카드 표를 설정 표 모양(머리 줄 14/600 회색 · 줄 높이 52 · 고른 줄 `fill-assistive`)으로.
- 새 정식 부품: InfoBox(`InfoBox.js`, `.iris-infobox` — 4-18 모양 그대로) · TextField.Required(`.iris-required`, 이름표 옆 필수 점 4×4 빨강).
- 글자만 있던 화면 클래스 39개는 Text 클래스로(4-34): `.iris-send-item__title`(body-strong) · `.iris-nc__lead`(secondary) · `.iris-nc__row`(label) · `.iris-nc__k`(secondary) · `.iris-nc__v`(medium) · `.iris-nc__pname`(semibold) · `.iris-nc__porg`(secondary) · `.iris-doc__ck`(normal) · `.iris-doc__val`(label · secondary) · `.iris-doc__title`(title-2 · semibold) · `.iris-doc__desc`(label · secondary) · `.iris-rps__h`(heading · normal) · `.iris-rps__frac`(label-strong · secondary) · `.iris-rps__sub`(label · secondary) · `.iris-rps__lb`(nav) · `.iris-rps__chev`(secondary) · `.iris-org__name`(body-strong) · `.iris-org__cname`(body) · `.iris-org__pname`(body-strong) · `.iris-org__addsub`(label · secondary) · `.iris-org__addnote`(label · secondary) · `.iris-perm__v`(body) · `.iris-rc__ok`(primary) · `.iris-rcp__pcount`(label · secondary) · `.iris-rcp__total`(body-strong) · `.iris-csv__file`(label · secondary) · `.iris-csv__k`(caption · secondary) · `.iris-csv__secn`(label-strong) · `.iris-csv__sub`(caption · regular · secondary) · `.iris-sd__first`(label · secondary) · `.iris-sd__rb`(body) · `.iris-rbx__h`(heading) · `.iris-rbx__sub`(label · secondary) · `.iris-rbx__name`(body) · `.iris-sd__ribk`(label-strong · secondary) · `.iris-sd__ribv`(body · normal) · `.iris-ntf__gl`(caption · semibold · secondary) · `.iris-ntf__sub`(label · secondary) · `.iris-ntf__none`(label · secondary). 글자 사이는 예전 값 그대로(화면 클래스 `--iris-ls` · 필요한 칸만 `inherit`). 창 안 `.iris-csv__sect` · `.iris-csv__name`은 창 글자 사이 규칙 때문에 Table 칸 클래스로.

| `.iris-row__sd-ribmap` | `.iris-sd__ribmap` | {border-radius: r-lg; background: bg-subtle} |
| `.iris-infobox--ribpv` (InfoBox 변형, v1.0.19m) | `.iris-sd__ribpv` | {border-radius: r-lg; background: bg-subtle} — 지금 화면 쓰임 0 |
| `.iris-row__sd-row` | `.iris-sd__row` | .iris-table--org > .iris-table__org-row:last-child {box-shadow: none} / {box-shadow: 선 -1px line-default} / .iris-row__sd-list > .iris-row__sd-row:first-child {box-shadow: 선 1px line-default, 선 -1px line-default} |
| `.iris-row__sd-wreath` | `.iris-sd__wreath` | {background: url('../assets/iris/iris-wreath-stand.png') center / contain no-repeat} |
| `.iris-table__rp-tbl` | `.iris-rp__tbl` | .iris-table__rp-tbl td:first-child {font-weight: semibold} |
| `.iris-infobox--rp-tile` (InfoBox 변형, v1.0.19m) | `.iris-rp__tile` | {border-radius: r-lg; background: bg-page} / 안 금액 bold · em 400 회색 |
| `.iris-table__rp-tilehead` | `.iris-rp__tilehead` | .iris-card__head.iris-table__rp-head p.iris-c-secondary {color: text-secondary} |
| `.iris-card--org-pane` | `.iris-org__pane` | .iris-card.iris-card--org-pane {box-shadow: inset 0 0 0 1px line-subtle} |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-page` | `#F4F4F5` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-weight-bold` | `700` |
| `--font-weight-regular` | `400` |
| `--radius-lg` | `10px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |

## 쓰인 화면

[승인 확인 창](../../prototype/screens/pc-02-approve.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-infobox { background: var(--color-bg-subtle); border-radius: var(--radius-lg); padding: var(--space-16) }
.iris-infobox--msgbox { border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
.iris-infobox.iris-rp__tile { display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-20) }
.iris-infobox--rp-tile { border-radius: var(--radius-lg); background: var(--color-bg-page); --rp-amt-fw: var(--font-weight-bold) }
.iris-infobox--rp-tile em, .iris-table__rp-desc em { font-style: normal }
.iris-infobox--rp-tile em { font-weight: var(--font-weight-regular); color: var(--color-text-secondary) }
.iris-card--paysum .iris-infobox.iris-rp__tile { gap: var(--space-2) }
.iris-infobox.iris-pfull__box { display: flex; flex-direction: column; gap: var(--space-12); padding: var(--space-24) }
.iris-infobox.iris-infobox--pfull-box { border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
.iris-infobox.iris-sd__ribpv { height: auto }
.iris-infobox.iris-sd__ribpv { display: flex; align-items: stretch; justify-content: center; gap: var(--space-16); padding: var(--space-16) }
.iris-infobox--ribpv { border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
.iris-infobox__pm-kvbox.iris-infobox__pm-kvbox--l { border-radius: var(--radius-lg) }
```
