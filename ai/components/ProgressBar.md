# ProgressBar

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/ProgressBar.js`](../../iris-ds/components/ProgressBar.js) · 계약 [`iris-ds/contracts/ProgressBar.md`](../../iris-ds/contracts/ProgressBar.md) · 쓰인 화면 1장 · 디자인 시스템 v1.0.20j

가로 진행 막대. 값 0~100(%)을 채움 길이로 보여줌.

## 언제 쓰나
단계별 진행은 `ProgressSteps` · `Stepper`, 숫자 상태는 `Badge`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-progress` · 공통 동작 `custom`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `thick` | `iris-progress--thick` |
| `over` | `iris-progress--over` |

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: role="progressbar" · aria-valuenow(0~100) · 두꺼움(thick) · 넘침(over)
> 모양: iris-components.css 클래스(.iris-progress, --thick, --over) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| value | string \| number | `"40%"` 같은 CSS 길이 글 또는 숫자 글 (접근성은 `parseFloat`로 0~100 반올림) | 없음(빈 막대) | 채움 길이(안 `<i>`의 width). 숫자만 주면 단위가 없어 길이로 안 먹을 수 있음 → 화면은 `"40%"`처럼 퍼센트 글을 넘김(확인 필요) | Text(Number) |
| thick | boolean | `true` \| `false` | `false` | 두꺼운 막대 | Boolean |
| over | boolean | `true` \| `false` | `false` | 넘침(빨강) | Boolean |
| role | string |  | `progressbar` | 자동 | 없음 |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/ProgressBar.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.ProgressBar">` (하위 부품은 `IRIS.ProgressBar.Xxx`)
- 의존: _core
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="41"><i style="width: 41%;"></i></div>
```

### 6. 바른 예 · 반례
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

### 4. 동작 제어
값을 쓰는 쪽이 `value`로 내려줌(controlled, 보여주기만). 이벤트 없음. 꺼짐 없음. 오류/넘침 = `over`.

### 7. 제대로 썼는지 확인하는 법
- [ ] `value`가 0~100 사이 퍼센트인가
- [ ] 한도를 넘으면 `over`를 켰나
- [ ] 옆 글(예 82%)을 막대와 따로 같이 보여주나
- [ ] `role="progressbar"`가 있는가(자동)

### 8. 접근성
`role="progressbar"` + `aria-valuemin=0` · `aria-valuemax=100` · `aria-valuenow`(자동). 키보드 없음. 읽기 이름은 쓰는 쪽에서 `aria-label` 또는 옆 글로 주어야 함(확인 필요: 부품이 이름을 자동 주지 않음).

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| ProgressBar / Value | Text(Number) | `value` | Figma는 Variable 길이로 대체 가능 |
| ProgressBar / Thick | Boolean | `thick` |  |
| ProgressBar / Over | Boolean | `over` |  |

일대일이 아닌 이유: `value`는 Figma에서 Prop이 아니라 채움 폭으로 표현해야 해 일대일이 아님.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-line-subtle` | `rgba(112, 115, 124, .16)` |
| `--color-text-danger` | `#C11717` |
| `--progress-bg` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--progress-flex` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--progress-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--progress-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--progress-mw` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--progress-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-full` | `9999px` |
| `--space-12` | `12px` |

## 쓰인 화면

[리포트](../../prototype/screens/pc-05-report.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-progress { --progress-h: 4px; border-radius: var(--radius-full); --progress-bg: var(--color-line-default); overflow: hidden }
.iris-progress { flex: var(--progress-flex, 0 1 auto); width: var(--progress-w, auto); height: var(--progress-h); background: var(--progress-bg); margin-top: var(--progress-mt, 0); min-width: var(--progress-mw, auto) }
.iris-progress--thick { height: 6px }
.iris-progress > i { display: block; height: 100%; border-radius: inherit; background: var(--color-action-primary) }
.iris-progress--over > i { background: var(--color-text-danger) }
.iris-rp__bar .iris-progress { --progress-flex: none; --progress-w: 68px; --progress-h: 6px; --progress-bg: var(--color-line-subtle) }
.iris-cd__sum > .iris-progress, .iris-cd__sum > :where(.sc-host-x) > .iris-progress { --progress-mt: var(--space-12) }
.iris-progress.iris-cd__limbar { --progress-h: 8px; --progress-bg: var(--color-fill-assistive) }
.iris-cd__bar > .iris-progress, .iris-cd__bar > :where(.sc-host-x) > .iris-progress { --progress-flex: 0 1 200px; --progress-mw: 48px; --progress-h: 6px }
```
