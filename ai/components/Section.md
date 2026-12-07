# Section

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/Section.js`](../../iris-ds/components/Section.js) · 계약 [`iris-ds/contracts/Section.md`](../../iris-ds/contracts/Section.md) · 쓰인 화면 29장 · 디자인 시스템 v1.0.20j

카드 · 패널 안 구역(div) + 구역 제목(h3) + 제목 옆 건수

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-section` · 공통 동작 `없음`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `h` | `iris-section--h` |
| `kv` | `iris-section--kv` |
| `plain` | `iris-section--plain` |
| `part` | `iris-section--part` |
| `fold` | `iris-section--fold` |
| `apart` | `iris-section--apart` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Section.Title` (`<h3>`) 기본 `iris-section__title`
- `Section.Count` (`<span>`) 기본 `iris-section__count`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 카드 · 패널 안 구역(div) + 구역 제목(h3) + 제목 옆 건수
> 모양: iris-components.css 클래스(.iris-section, --h/--kv/--plain/--part/--fold, __title, __count) + IRIS 토큰만.
>  기본 = 위 구역과 사이 24 + 위 선 1px(첫 구역 · 카드 머리 바로 아래 · plain은 선 없음) · 제목 16/700
>  h = 제목 18/700 머리 구역 · kv = 이름 · 값 줄 구역(제목 아래 12)
>  apart = 앞 칸과 간격 32로만 나눔(위 선 없음) — v1.0.19z 복지 정책 기본 화환
> v1.0.19k CMP1: 화면이 쓰던 .iris-section 클래스를 정식 부품으로(모양 그대로)

## 쓰는 법

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-section iris-section--plain"><h3 class="iris-section__title">관계별 기준<span class="iris-section__count">6</span></h3><p class="iris-t-label iris-c-secondary">본인 부모 · 배우자 부모 · 조부모 …</p></div>
```

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-title-3` | `-0.012em` |
| `--section-line` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--section-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--section-pt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-32` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-48` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-section` | `700 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-title-3` | `700 18px/26px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 경조사 신청 1단계](../../prototype/screens/m-03-apply1.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [모바일 · 화환 보내기 1단계](../../prototype/screens/m-04-send1.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-section { margin-top: var(--section-mt, var(--space-24)); padding-top: var(--section-pt, var(--space-24)); box-shadow: var(--section-line, inset 0 1px 0 var(--color-line-default)) }
.iris-section:first-child, .iris-section--plain { padding-top: 0; box-shadow: none }
.iris-card__head + .iris-section, .iris-panel__head + .iris-section { --section-pt: 0; --section-line: none; --section-mt: var(--space-16) }
.iris-section:first-child { margin-top: 0 }
.iris-section--plain { margin-top: var(--space-16) }
.iris-section--apart { --section-mt: var(--space-32); --section-pt: 0; --section-line: none }
.iris-section__title { font: var(--text-role-section); margin: 0 0 var(--space-8) }
.iris-panel__box > .iris-section__title { margin-bottom: var(--space-8) }
.iris-section.iris-section--h { margin-top: var(--space-16); padding-top: var(--space-24); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-section--h > .iris-section__title { font: var(--text-title-3); --iris-ls: var(--letter-spacing-title-3); margin: 0 }
.iris-section--kv > .iris-section__title { margin-bottom: var(--space-12) }
.iris-section__count { margin-left: var(--space-6); font: var(--text-label); color: var(--color-text-secondary) }
.iris-section__title + .iris-send-item { padding-top: calc(var(--space-16) + var(--space-4)) }
.iris-order .iris-card__head + .iris-section--plain, .iris-order .iris-card__head + :where(.sc-host-x) > .iris-section--plain { margin-top: calc(var(--space-32) + var(--space-4)) }
.iris-order .iris-card__head:has(.iris-seg) + .iris-section--plain { margin-top: calc(var(--space-48) + var(--space-4)) }
.iris-section--h > .iris-row, .iris-section--h > :where(.sc-host-x) > .iris-row { --row-pad: 0; --row-pb: 0; --row-min: 52px; --row-mt: var(--space-16) }
.iris-panel .iris-section--h .iris-row__title { --iris-ls: var(--letter-spacing-body) }
.iris-summary__items + .iris-section, .iris-summary__items + :where(.sc-host-x) > .iris-section { margin-top: var(--space-16) }
.iris-summary__items + .iris-section.iris-section--part, .iris-summary__items + :where(.sc-host-x) > .iris-section.iris-section--part { margin-top: var(--space-24) }
.iris-split--side .iris-panel .iris-section.iris-section--h { margin-top: var(--space-24) }
.iris-split--side .iris-panel .iris-section--h:not(.iris-section--kv) { margin-top: var(--space-20) }
.iris-split--side .iris-section--kv > .iris-section__title { margin-bottom: calc(var(--space-12) + 1px) }
.iris-summary__line--item + .iris-section, .iris-summary__line--item + :where(.sc-host-x) > .iris-section { margin-top: calc(var(--space-24) + var(--space-4)) }
```
