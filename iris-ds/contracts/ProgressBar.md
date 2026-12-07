# ProgressBar 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
가로 진행 막대. 값 0~100(%)을 채움 길이로 보여줌.

단계별 진행은 `ProgressSteps` · `Stepper`, 숫자 상태는 `Badge`.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/ProgressBar.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.ProgressBar">` (하위 부품은 `IRIS.ProgressBar.Xxx`)
- 의존: _core
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| value | string \| number | `"40%"` 같은 CSS 길이 글 또는 숫자 글 (접근성은 `parseFloat`로 0~100 반올림) | 없음(빈 막대) | 채움 길이(안 `<i>`의 width). 숫자만 주면 단위가 없어 길이로 안 먹을 수 있음 → 화면은 `"40%"`처럼 퍼센트 글을 넘김(확인 필요) | Text(Number) |
| thick | boolean | `true` \| `false` | `false` | 두꺼운 막대 | Boolean |
| over | boolean | `true` \| `false` | `false` | 넘침(빨강) | Boolean |
| role | string |  | `progressbar` | 자동 | 없음 |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
값을 쓰는 쪽이 `value`로 내려줌(controlled, 보여주기만). 이벤트 없음. 꺼짐 없음. 오류/넘침 = `over`.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-line-default`
- `--color-line-subtle`
- `--color-fill-assistive`
- `--color-action-primary`
- `--color-text-danger`
- `--radius-full`

## 6. 바른 예 · 반례
바른 예(index.html 1141줄. 한도 막대: 1340줄 `class-name="iris-cd__limbar"`.)
```html
<x-import component-from-global-scope="IRIS.ProgressBar" dc-props="{{ rpBarProps }}" value="{{ rpBarPct }}"></x-import>
```
반례
- `<div style="width:40%;height:6px;background:#3366FF">` 로 막대를 새로 그리기
- 채움 색을 `<i style="background:…">` 로 덮기
- 한도 초과를 색 인라인으로 표시(`over` 사용)
- `.iris-progress i { width:… !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `value`가 0~100 사이 퍼센트인가
- [ ] 한도를 넘으면 `over`를 켰나
- [ ] 옆 글(예 82%)을 막대와 따로 같이 보여주나
- [ ] `role="progressbar"`가 있는가(자동)

## 8. 접근성
`role="progressbar"` + `aria-valuemin=0` · `aria-valuemax=100` · `aria-valuenow`(자동). 키보드 없음. 읽기 이름은 쓰는 쪽에서 `aria-label` 또는 옆 글로 주어야 함(확인 필요: 부품이 이름을 자동 주지 않음).

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| ProgressBar / Value | Text(Number) | `value` | Figma는 Variable 길이로 대체 가능 |
| ProgressBar / Thick | Boolean | `thick` |  |
| ProgressBar / Over | Boolean | `over` |  |

일대일이 아닌 이유: `value`는 Figma에서 Prop이 아니라 채움 폭으로 표현해야 해 일대일이 아님.

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--progress-flex` | `0 1 auto` |
| `--progress-w` | `auto` |
| `--progress-mt` | `0` |
| `--progress-mw` | `auto` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
