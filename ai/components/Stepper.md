# Stepper

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/Stepper.js`](../../iris-ds/components/Stepper.js) · 계약 [`iris-ds/contracts/Stepper.md`](../../iris-ds/contracts/Stepper.md) · 쓰인 화면 14장 · 디자인 시스템 v1.0.20j

단계 번호 동그라미 + 이름이 이어지는 위 띠 단계 표시(폼 단계 · 인증 단계).

## 언제 쓰나
막대 모양 진행은 `ProgressSteps`. Stepper는 번호 · 체크 표시.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<ol>` · 기본 클래스 `iris-stepper` · 공통 동작 `없음`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `narrow` | `iris-stepper--narrow` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Stepper.Step` (`<li>`) 기본 `iris-step` · `done` → `is-done`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 지금 단계 aria-current="step" · 끝난 단계(done)
> 모양: iris-components.css 클래스(.iris-stepper, --narrow, .iris-step, .is-done) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| Stepper · narrow | boolean | `true` \| `false` | `false` | 좁은 모양(`iris-stepper--narrow`, 인증 화면) | Boolean |
| Stepper.Step · done | boolean | `true` \| `false` | `false` | 끝난 단계(`is-done`) | Boolean |
| Stepper.Step · aria-current | string | `step` | 없음 | 지금 단계(쓰는 쪽이 직접 줌, 소스는 자동으로 안 붙임) | Variant(current) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Stepper.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Stepper">` (하위 부품은 `IRIS.Stepper.Xxx`)
- 의존: _core, 아이콘 `#i-check`, `TopBar.Sub variant="stepper"`(안에 넣음)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<ol class="iris-stepper"><li class="iris-step is-done"><span class="iris-step__no"><svg data-icon="i-check"></svg></span>경조사 정보</li><svg data-icon="i-chev" class="iris-step__sep"></svg><li aria-current="step" class="iris-step"><span class="iris-step__no">2</span>보낼 것 · 결제</li><svg data-icon="i-chev" class="iris-step__sep"></svg><li class="iris-step"><span class="iris-step__no">3</span>완료</li></ol>
```

### 6. 바른 예 · 반례
바른 예(index.html 142줄(바깥 139줄 `IRIS.Stepper`). 줄임: 번호/체크 안쪽.)
```html
<x-import component-from-global-scope="IRIS.Stepper.Step" done="{{ st.done }}" aria-current="{{ st.cur }}"><span class="iris-step__no">…</span>{{ st.label }}</x-import>
```
반례
- `<div style="border-radius:50%;background:#3366FF">1</div>` 로 번호 동그라미를 새로 만들기
- 지금 단계를 클래스로만 표시(`aria-current` 빠짐)
- 단계 사이 `›`를 텍스트 글자로 직접 쓰기(`iris-step__sep` 아이콘 + `--sep`)
- `.iris-step.is-done { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
보여주기만. 단계 값은 쓰는 쪽. 이벤트 없음. 번호 / 체크 / `›` 구분(`iris-step__sep`)은 화면이 안에 직접 그림.
- 모양 규칙(v1.0.16v): **모든 흐름**(경조사 등록 · 신청 · 화환 보내기 · 부고장 보내기)의 단계 사이에 `›`(`iris-step__sep`, 회색 `--color-text-secondary`, 16×16)를 둠(`TopBar.Sub variant="stepper"` 안). 단계 글은 16/600/24(`--text-role-row-title`), 번호 안 글자는 `--text-label-strong`. 단계 글 → 12 → `›` → 12 → 다음 단계. `narrow`(인증)는 글 14/600 · 간격 4.

### 7. 제대로 썼는지 확인하는 법
- [ ] 지금 단계에 `aria-current="step"`인가
- [ ] 끝난 단계는 `done`이고 체크가 보이나
- [ ] 모든 흐름에서 단계 사이에 회색 16 `›`(`iris-step__sep`)가 있고, 단계 글이 16/600/24인가
- [ ] 내용 폭이 264~1164(캘린더 열림) / 264~1492(닫힘) 안인가

### 8. 접근성
`ol` + `li`, 지금 단계 `aria-current="step"`. 키보드 없음(보여주기만). 번호 · 체크는 시각 표시라 글 이름(단계 이름)이 읽힘. 긴 이름 줄바꿈 확인 필요.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Stepper / Narrow | Boolean | `narrow` |  |
| Step / State | Variant | `done` · `aria-current` | Todo · Current · Done |
| Step / Label · Number | Text | Step children | 번호 · 체크는 화면에서 그림 |
| Separator | Instance swap | `iris-step__sep` | 모든 흐름에 적용(v1.0.16v), 회색 16 `›` |

일대일이 아닌 이유: 지금 단계는 Prop이 아니라 `aria-current`, 번호 · `›`는 자식 요소라 일대일 아님.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-weight-regular` | `400` |
| `--layout-form` | `720px` |
| `--layout-form-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-summary` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--letter-spacing-body` | `-0.012em` |
| `--radius-full` | `9999px` |
| `--space-12` | `12px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-6` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--step-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--step-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--step-lh` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--step-no-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--stepper-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--stepper-m` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--stepper-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-row-title` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[첫 로그인 · 인증번호 입력](../../prototype/screens/pc-00-login-code.html) · [첫 로그인 · 본인 확인(인증번호)](../../prototype/screens/pc-00-login-verify.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-stepper { display: flex; align-items: center; --stepper-gap: var(--space-12); list-style: none; --stepper-m: 0; padding: 0; white-space: nowrap }
.iris-stepper { width: var(--stepper-w, auto); margin: var(--stepper-m); gap: var(--stepper-gap) }
.iris-step { display: inline-flex; align-items: center; --step-gap: var(--space-8); --step-font: var(--text-role-row-title); --step-lh: 24px; --iris-ls: var(--letter-spacing-body); color: var(--color-text-secondary) }
.iris-step { gap: var(--step-gap); font: var(--step-font); line-height: var(--step-lh) }
.iris-step__no { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: var(--radius-full); background: var(--color-bg-surface); box-shadow: var(--border-control); --step-no-font: var(--text-caption); color: var(--color-text-secondary) }
.iris-step__no { font: var(--step-no-font) }
.iris-step[aria-current="step"] { color: var(--color-text-primary) }
.iris-step[aria-current="step"] .iris-step__no, .iris-step.is-done .iris-step__no { background: var(--color-action-primary); box-shadow: none; color: var(--color-text-on-primary) }
.iris-step__no svg { flex: none; fill: currentColor }
.iris-step__sep { width: 16px; height: 16px; color: var(--color-text-secondary) }
.iris-stepper--narrow { gap: var(--space-4) }
.iris-stepper--narrow .iris-step { --step-gap: var(--space-6); --step-font: var(--text-label-strong); --step-lh: 20px }
.iris-psteps__step.is-done .iris-psteps__bar { background: var(--color-action-primary) }
.iris-subbar--stepper > .iris-stepper, .iris-subbar--stepper > :where(.sc-host-x) > .iris-stepper { --stepper-w: min(100%, calc(var(--layout-form) + var(--layout-form-gap) + var(--layout-summary))); --stepper-m: 0 auto; --stepper-gap: var(--space-12) }
.iris-subbar--stepper .iris-step__sep { display: block; flex: none }
.iris-subbar--stepper .iris-step { --step-lh: 24px }
.iris-subbar--stepper .iris-step__no { --step-no-font: var(--text-label-strong) }
.iris-psteps--full .iris-psteps__step.is-done .iris-psteps__bar { background: var(--color-text-primary) }
.iris-psteps--3 .iris-psteps__step, .iris-psteps--3 .iris-psteps__step.is-done { color: var(--color-text-secondary); font-weight: var(--font-weight-regular) }
```
