# ProgressSteps 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
진행 단계 막대(기본 4칸). 끝난 단계 · 지금 단계를 막대 색과 글 굵기로 보여줌.

위 띠 단계 표시는 `Stepper`(번호 동그라미), 한 개 퍼센트는 `ProgressBar`.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/ProgressSteps.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.ProgressSteps">` (하위 부품은 `IRIS.ProgressSteps.Xxx`)
- 의존: _core
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| ProgressSteps | — | `ol`. class-name `iris-psteps--3`(3칸) · `iris-psteps--full`(꽉 찬 폭) | 4칸 | 칸 수 · 폭 변형은 class-name으로(소스에 Prop 없음) | Variant(제안) |
| ProgressSteps.Step · done | boolean | `true` \| `false` | `false` | 끝난 단계(`is-done`) | Boolean |
| ProgressSteps.Step · current | boolean | `true` \| `false` | `false` | 지금 단계(`is-current` + `aria-current="step"`) | Boolean |
| children(Step) | slot | 단계 이름 글 | 없음 |  | Text |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
보여주기만. 어느 단계인지는 쓰는 쪽이 `done` · `current`로 정함. 이벤트 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-line-default`
- `--color-action-primary`
- `--color-text-primary`
- `--color-text-secondary`
- `--text-label`
- `--font-weight-semibold` · regular
- `--letter-spacing-body`
- `--space-4` · 8 · 16
- `--radius-xxs` · `--radius-full`

## 6. 바른 예 · 반례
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

## 7. 제대로 썼는지 확인하는 법
- [ ] 끝난 단계 `done`, 지금 단계 `current`가 하나인가
- [ ] 칸 수에 맞는 class-name(3칸 · full)을 줬나
- [ ] 단계 사이 `›` 규칙은 위 띠 단계 표시 `Stepper`(`iris-step__sep`) 몫이며 모든 흐름에 적용됨(v1.0.16v). 이 막대(`iris-psteps`)에는 `›`가 없음
- [ ] 단계 글이 `--text-label`인가

## 8. 접근성
`ol` + `li`, 지금 단계 `aria-current="step"`. 막대는 `aria-hidden`. 키보드 없음. 단계 글 줄바꿈. 이 목록 전체의 이름 `aria-label`은 화면이 줌(440줄 “진행 단계”).

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| ProgressSteps / Step State | Variant | `done` · `current` | Default · Done · Current |
| Step / Label | Text | Step children |  |
| Steps / Count | Variant(제안) | class-name `--3` | 코드 Prop 아님 |

일대일이 아닌 이유: 칸 수 · 폭 변형은 Prop이 아니라 class-name이고, `›` 구분은 `Stepper` 쪽에서 구현됨(모든 흐름 적용, v1.0.16v).

## 변경 기록
- 2026-12-04 v1.0.16v: 7번 · 9번의 '`›` 진행 중' 문구를 정정(`›` 규칙은 `Stepper` 몫, 모든 흐름 적용). 막대 자체 CSS · Prop 변화 없음.
