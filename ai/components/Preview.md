# Preview

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/Preview.js`](../../iris-ds/components/Preview.js) · 계약 [`iris-ds/contracts/_화면변형-판카드미리보기상자.md`](../../iris-ds/contracts/_화면변형-판카드미리보기상자.md) · 쓰인 화면 5장 · 디자인 시스템 v1.0.20j

그림 · 서류 · 부고장 · 리본 · 사진 미리보기 칸(div) — 꾸밈 그림은 aria-hidden, 글이 있는 미리보기는 그대로 읽힘

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-preview` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Preview.Look` (`<div>`) `look`: `iris-preview--bubble` · `iris-preview--sms-bubble` · `iris-preview--sms-preview` · `iris-preview__flpick-img` · `iris-preview--cm-img` · `iris-preview--fl-photo` · `iris-preview--obit` · `iris-preview--obit-dark` · `iris-preview--pvdoc` · `iris-preview--ribbon` · `iris-preview--ribbon-celebrate` · `iris-preview--thumb` · `iris-preview--thumb-dark` · `iris-preview--thumb-msg` · `iris-preview__obit-lead` · `iris-preview__obit-mark` · `iris-preview__obit-row` · `iris-preview__obit-rows` · `iris-preview__obit-title` · `iris-preview__pvdoc-ph` · `iris-preview__pvdoc-rule`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 그림 · 서류 · 부고장 · 리본 · 사진 미리보기 칸(div) — 꾸밈 그림은 aria-hidden, 글이 있는 미리보기는 그대로 읽힘
> 모양: iris-components.css 클래스(.iris-preview--* 변형 · .iris-preview__* 칸) + IRIS 토큰만(문서 4-36).
> v1.0.19n CMP3: 화면이 직접 그리던 썸네일 · 부고장 · 리본 · 서류 미리보기 · 사진 칸 모양을 이 부품으로(모양 그대로)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-preview"><article class="iris-obit iris-preview--obit-dark"><span class="iris-obit__mark iris-preview__obit-mark">訃告</span><h4 class="iris-obit__title iris-preview__obit-title">故 박정호님</h4><p class="iris-obit__lead iris-preview__obit-lead">인사총무본부 박철수 차장의 부친께서 별세하셨기에 삼가 알려 드립니다.</p><div class="iris-obit__rows iris-preview__obit-rows"><div class="iris-obit__row iris-preview__obit-row"><span class="iris-obit__key iris-w-semibold">빈소</span><span>서울추모공원 장례식장 3호실</span></div><div class="iris-obit__row iris-preview__obit-row"><span class="iris-obit__key iris-w-semibold">발인</span><span>12/9 (수) 06:00</span></div></div></article></div>
```

## 계약 발췌 (`iris-ds/contracts/_화면변형-판카드미리보기상자.md`)

- 카드형 고르기: 상품 카드 `.iris-sfp`(바탕 · 모서리 · 선 · hover · 고름 outline) → RadioCard · 화환 보내기 요약 `.iris-sfd` · 보내기 확인 `.iris-scf` → Card.
- 그림 · 미리보기: 새 부품 **Preview**(`Preview.js`, 뿌리 `.iris-preview`) — 썸네일 `.iris-thumb` · 부고장 미리보기 `.iris-obit` · 리본 `.iris-ribbon` · 서류 미리보기 `.iris-pvdoc` · 사진 칸 `.iris-fl-photo` · 담당자 고르기 창 그림 `.iris-cm__img`. 사진 빈 칸 `.iris-fl-photoempty` → EmptyState.
- 상자: 문자 상자 `.iris-msgbox` → InfoBox · 상주 줄 `.iris-chief` · 회사 정보 `.iris-co` → KeyValueRow · 법인카드 `.iris-cd` → Card(`.iris-cd__warn` → Notice 변형 `cd-warn`) · 달력 일정 `.iris-calev` → CalendarPanel · 담당자 고르기 창 줄 `.iris-cm` → ListRow.
- 글자만 있던 화면 클래스 35개 → Text(4-34): `.iris-obit__key`(semibold) · `.iris-calev__time`(label) · `.iris-calev__t`(label-strong) · `.iris-calev__s`(label · secondary) · `.iris-msgbox__label`(label · secondary) · `.iris-msgbox__tpl`(label-strong) · `.iris-msgbox__text`(label) · `.iris-chief__label`(body-strong) · `.iris-period__mtitle`(body-strong) · `.iris-ppane__title`(title-2) · `.iris-ppane__sub`(label · secondary) · `.iris-ppane__h`(title-3) · `.iris-ppane__psub`(label · secondary) · `.iris-pfull__title`(title-1) · `.iris-pfull__k`(label · secondary) · `.iris-co__v`(body) · `.iris-cd__warntx`(label-strong · normal) · `.iris-cd__amt`(title-1) · `.iris-cd__pct`(label-strong · normal) · `.iris-cd__of`(body · secondary) · `.iris-cd__left`(label · secondary) · `.iris-cd__of1`(label · secondary) · `.iris-sfd__sumt`(heading) · `.iris-sfd__ribk`(label · secondary) · `.iris-sfd__ribv`(body) · `.iris-sfd__timeic`(secondary) · `.iris-fl-photoempty__t`(body-strong) · `.iris-fl-photoempty__s`(label · secondary) · `.iris-sfp__ok`(label · medium) · `.iris-sfp__name`(body-strong) · `.iris-sfp__price`(body-strong) · `.iris-pvdoc__kind`(label · secondary) · `.iris-pvdoc__title`(title-3 · normal) · `.iris-pvdoc__line`(label · secondary) · `.iris-scf__line`(label · secondary). 이미 다른 글자 단계가 붙은 칸(`.iris-fl-photo` · `.iris-chief__self` · `.iris-pf__ava`)과 창 글자 사이 규칙을 받는 `.iris-scf__who`는 부품 칸 클래스로.

Preview(새 부품 · 그림 · 미리보기) (17개)
| 부품 클래스 | 예전 화면 클래스(배치만 남음) | 모양(규칙) |
|---|---|---|
| `.iris-preview--cm-img` | `.iris-cm__img` | {border-radius: r-lg; background: bg-subtle} |
| `.iris-preview--fl-photo` | `.iris-fl-photo` | {font: label; color: text-secondary} |
| `.iris-preview--obit` | `.iris-obit` | {background: bg-surface; color: text-primary; font-family: var(--font-family-serif)} |
| `.iris-preview--obit-dark` | `.iris-obit--dark` | {background: var(--iris-ink-900); color: text-on-primary} |
| `.iris-preview--pvdoc` | `.iris-pvdoc` | {border-radius: r-sm; background: bg-surface; box-shadow: inset 0 0 0 1px line-default, var(--shadow-} |
| `.iris-preview--ribbon` | `.iris-ribbon` | {font: body-strong; color: text-primary; background: bg-surface; box-shadow: var(--border-control)} |
| `.iris-preview--ribbon-celebrate` | `.iris-ribbon--celebrate` | {background: ribbon-celebrate; box-shadow: none} |
| `.iris-preview--thumb` | `.iris-thumb` | {border-radius: r-md; background: bg-subtle} / .iris-preview--thumb.iris-preview--thumb-msg {color: text-secondary} |
| `.iris-preview--thumb-dark` | `.iris-thumb--dark` | {background-color: var(--iris-ink-900)} |
| `.iris-preview--thumb-msg` | `.iris-thumb--msg` | .iris-preview--thumb.iris-preview--thumb-msg {color: text-secondary} |
| `.iris-preview__obit-lead` | `.iris-obit__lead` | {font: body; font-family: var(--font-family-serif)} |
| `.iris-preview__obit-mark` | `.iris-obit__mark` | {font: label-strong; font-family: var(--font-family-serif)} |
| `.iris-preview__obit-row` | `.iris-obit__row` | {font: label; font-family: var(--font-family-serif)} |
| `.iris-preview__obit-rows` | `.iris-obit__rows` | {box-shadow: 선 1px line-default} |
| `.iris-preview__obit-title` | `.iris-obit__title` | {font: var(--text-title-1); font-family: var(--font-family-serif)} |
| `.iris-preview__pvdoc-ph` | `.iris-pvdoc__ph` | .iris-preview__pvdoc-ph > i {border-radius: r-sm; background: fill-assistive} |
| `.iris-preview__pvdoc-rule` | `.iris-pvdoc__rule` | {background: line-control} |
ListRow (9개)

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-line-control` | `rgba(112, 115, 124, .28)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-ribbon-celebrate` | `#FDE2EA` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-family-serif` | `"Noto Serif KR", "Nanum Myeongjo", serif` |
| `--iris-ink-900` | `#171719` |
| `--radius-2xl` | `16px` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-sm` | `6px` |
| `--radius-xl` | `12px` |
| `--shadow-floating` | `0 8px 24px rgba(23, 23, 25, .12)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-1` | `700 24px/32px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-preview--thumb { border-radius: var(--radius-md); background: var(--color-bg-subtle) }
.iris-preview--bubble { background: var(--color-bg-subtle); border-radius: var(--radius-lg); font: var(--text-label); color: var(--color-text-primary) }
.iris-preview--ribbon { font: var(--text-body-strong); color: var(--color-text-primary); background: var(--color-bg-surface); box-shadow: var(--border-control) }
.iris-preview--ribbon-celebrate { background: var(--color-ribbon-celebrate); box-shadow: none }
.iris-preview--thumb-dark { background-color: var(--iris-ink-900) }
.iris-preview--obit { background: var(--color-bg-surface); color: var(--color-text-primary); font-family: var(--font-family-serif) }
.iris-preview--obit-dark { background: var(--iris-ink-900); color: var(--color-text-on-primary) }
.iris-preview__obit-mark { font: var(--text-label-strong); font-family: var(--font-family-serif) }
.iris-preview__obit-title { font: var(--text-title-1); font-family: var(--font-family-serif) }
.iris-preview__obit-lead { font: var(--text-body); font-family: var(--font-family-serif) }
.iris-preview__obit-rows { box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-preview__obit-row { font: var(--text-label); font-family: var(--font-family-serif) }
.iris-preview--sms-preview { border-radius: var(--radius-xl); background: var(--color-bg-subtle) }
.iris-preview--sms-bubble { border-radius: var(--radius-2xl) var(--radius-2xl) var(--radius-2xl) var(--space-4); background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-line-divider); font: var(--text-label) }
.iris-preview--fl-photo { font: var(--text-label); color: var(--color-text-secondary) }
.iris-preview__flpick-img { border-radius: var(--radius-lg); background: var(--color-bg-subtle) url('assets/iris/iris-wreath.png') center / auto 100px no-repeat }
.iris-preview__flpick-img.is-stand { background-image: url('assets/iris/iris-wreath-stand.png') }
.iris-preview--thumb.iris-preview--thumb-msg { color: var(--color-text-secondary) }
.iris-preview--cm-img { border-radius: var(--radius-lg); background: var(--color-bg-subtle) }
.iris-preview--pvdoc { border-radius: var(--radius-sm); background: var(--color-bg-surface); box-shadow: inset 0 0 0 1px var(--color-line-default), var(--shadow-floating) }
.iris-preview__pvdoc-rule { background: var(--color-line-control) }
.iris-preview__pvdoc-ph > i { border-radius: var(--radius-sm); background: var(--color-fill-assistive) }
```
