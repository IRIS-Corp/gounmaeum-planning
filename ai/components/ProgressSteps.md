# ProgressSteps

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/ProgressSteps.js`](../../iris-ds/components/ProgressSteps.js) · 계약 [`iris-ds/contracts/ProgressSteps.md`](../../iris-ds/contracts/ProgressSteps.md) · 쓰인 화면 17장 · 디자인 시스템 v1.0.20j

진행 단계 막대(기본 4칸). 끝난 단계 · 지금 단계를 막대 색과 글 굵기로 보여줌.

## 언제 쓰나
위 띠 단계 표시는 `Stepper`(번호 동그라미), 한 개 퍼센트는 `ProgressBar`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<ol>` · 기본 클래스 `iris-psteps` · 공통 동작 `없음`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `ProgressSteps.Step` (`<li>`) 기본 `iris-psteps__step` · `done` → `is-done` · `current` → `is-current`
- `ProgressSteps.Look` (`<div>`) `look`: `iris-psteps--mstep` · `iris-psteps__mstep-bar`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 진행 단계 막대(4칸) · 지금 단계 aria-current="step"
> 모양: iris-components.css 클래스(.iris-psteps, .iris-psteps__step, .is-done, .is-current) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| ProgressSteps | — | `ol`. class-name `iris-psteps--3`(3칸) · `iris-psteps--full`(꽉 찬 폭) | 4칸 | 칸 수 · 폭 변형은 class-name으로(소스에 Prop 없음) | Variant(제안) |
| ProgressSteps.Step · done | boolean | `true` \| `false` | `false` | 끝난 단계(`is-done`) | Boolean |
| ProgressSteps.Step · current | boolean | `true` \| `false` | `false` | 지금 단계(`is-current` + `aria-current="step"`) | Boolean |
| children(Step) | slot | 단계 이름 글 | 없음 |  | Text |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/ProgressSteps.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.ProgressSteps">` (하위 부품은 `IRIS.ProgressSteps.Xxx`)
- 의존: _core
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<ol class="iris-psteps"><li class="iris-psteps__step is-done"><span class="iris-psteps__bar" aria-hidden="true"></span><span>승인 대기</span></li><li class="iris-psteps__step is-done is-current" aria-current="step"><span class="iris-psteps__bar" aria-hidden="true"></span><span>진행 중</span></li><li class="iris-psteps__step"><span class="iris-psteps__bar" aria-hidden="true"></span><span>서류 대기</span></li><li class="iris-psteps__step"><span class="iris-psteps__bar" aria-hidden="true"></span><span>완료</span></li></ol>
```

### 6. 바른 예 · 반례
바른 예(index.html 325~326줄(경조사 상세). 3칸은 376줄, 꽉 찬 폭은 440줄.)
```html
<x-import component-from-global-scope="IRIS.ProgressSteps">
  <sc-for list="{{ d.steps4 }}" as="sp"><x-import component-from-global-scope="IRIS.ProgressSteps.Step" done="{{ sp.on }}" current="{{ sp.cur }}">{{ sp.label }}</x-import></sc-for>
</x-import>
```
반례
- `<div style="height:4px;background:#3366FF">` 로 단계 막대를 새로 만들기
- 지금 단계를 `font-weight:700` 인라인으로 굵게
- `current` 없이 클래스만 붙이기(`aria-current` 빠짐)
- `.iris-psteps__bar { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
보여주기만. 어느 단계인지는 쓰는 쪽이 `done` · `current`로 정함. 이벤트 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] 끝난 단계 `done`, 지금 단계 `current`가 하나인가
- [ ] 칸 수에 맞는 class-name(3칸 · full)을 줬나
- [ ] 단계 사이 `›` 규칙은 위 띠 단계 표시 `Stepper`(`iris-step__sep`) 몫이며 모든 흐름에 적용됨(v1.0.16v). 이 막대(`iris-psteps`)에는 `›`가 없음
- [ ] 단계 글이 `--text-label`인가

### 8. 접근성
`ol` + `li`, 지금 단계 `aria-current="step"`. 막대는 `aria-hidden`. 키보드 없음. 단계 글 줄바꿈. 이 목록 전체의 이름 `aria-label`은 화면이 줌(440줄 “진행 단계”).

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| ProgressSteps / Step State | Variant | `done` · `current` | Default · Done · Current |
| Step / Label | Text | Step children |  |
| Steps / Count | Variant(제안) | class-name `--3` | 코드 Prop 아님 |

일대일이 아닌 이유: 칸 수 · 폭 변형은 Prop이 아니라 class-name이고, `›` 구분은 `Stepper` 쪽에서 구현됨(모든 흐름 적용, v1.0.16v).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-text-on-primary` | `#FFFFFF` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-weight-regular` | `400` |
| `--font-weight-semibold` | `600` |
| `--letter-spacing-body` | `-0.012em` |
| `--psteps-mb` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--psteps-ml` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--psteps-mr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--psteps-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-full` | `9999px` |
| `--radius-xxs` | `2px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-step[aria-current="step"] .iris-step__no, .iris-step.is-done .iris-step__no { background: var(--color-action-primary); box-shadow: none; color: var(--color-text-on-primary) }
.iris-psteps { list-style: none; --psteps-mt: var(--space-16); --psteps-mr: 0; --psteps-mb: 0; --psteps-ml: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-8) }
.iris-psteps { margin-top: var(--psteps-mt); margin-right: var(--psteps-mr); margin-bottom: var(--psteps-mb); margin-left: var(--psteps-ml) }
.iris-psteps__step { display: flex; flex-direction: column; gap: var(--space-8); font: var(--text-label); color: var(--color-text-secondary) }
.iris-psteps__bar { display: block; height: 4px; border-radius: var(--radius-xxs); background: var(--color-line-default) }
.iris-psteps__step.is-done .iris-psteps__bar { background: var(--color-action-primary) }
.iris-psteps__step.is-current { font-weight: var(--font-weight-semibold); color: var(--color-text-primary) }
.iris-psteps.iris-psteps--full { --psteps-mt: var(--space-8); gap: var(--space-4) }
.iris-psteps--full .iris-psteps__bar { border-radius: var(--radius-full) }
.iris-psteps--full .iris-psteps__step.is-done .iris-psteps__bar { background: var(--color-text-primary) }
.iris-psteps--full .iris-psteps__step.is-current .iris-psteps__bar { background: var(--color-action-primary) }
.iris-panel .iris-psteps__step.is-current { --iris-ls: var(--letter-spacing-body) }
.iris-psteps.iris-psteps--3 { grid-template-columns: repeat(3, minmax(0, 1fr)) }
.iris-fl-eta + .iris-psteps, .iris-fl-eta + :where(.sc-host-x) > .iris-psteps { --psteps-mt: var(--space-16) }
.iris-psteps--3 .iris-psteps__step, .iris-psteps--3 .iris-psteps__step.is-done { color: var(--color-text-secondary); font-weight: var(--font-weight-regular) }
.iris-psteps--3 .iris-psteps__step.is-current { color: var(--color-text-primary); font-weight: var(--font-weight-semibold) }
.iris-psteps--mstep { background: var(--color-bg-surface) }
.iris-psteps__mstep-bar { border-radius: var(--radius-xxs); background: var(--color-line-default) }
.iris-psteps__mstep-bar > i { border-radius: var(--radius-xxs); background: var(--color-action-primary) }
```
