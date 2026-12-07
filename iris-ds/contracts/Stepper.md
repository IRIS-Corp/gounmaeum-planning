# Stepper 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
단계 번호 동그라미 + 이름이 이어지는 위 띠 단계 표시(폼 단계 · 인증 단계).

막대 모양 진행은 `ProgressSteps`. Stepper는 번호 · 체크 표시.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Stepper.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Stepper">` (하위 부품은 `IRIS.Stepper.Xxx`)
- 의존: _core, 아이콘 `#i-check`, `TopBar.Sub variant="stepper"`(안에 넣음)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| Stepper · narrow | boolean | `true` \| `false` | `false` | 좁은 모양(`iris-stepper--narrow`, 인증 화면) | Boolean |
| Stepper.Step · done | boolean | `true` \| `false` | `false` | 끝난 단계(`is-done`) | Boolean |
| Stepper.Step · aria-current | string | `step` | 없음 | 지금 단계(쓰는 쪽이 직접 줌, 소스는 자동으로 안 붙임) | Variant(current) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
보여주기만. 단계 값은 쓰는 쪽. 이벤트 없음. 번호 / 체크 / `›` 구분(`iris-step__sep`)은 화면이 안에 직접 그림.
- 모양 규칙(v1.0.16v): **모든 흐름**(경조사 등록 · 신청 · 화환 보내기 · 부고장 보내기)의 단계 사이에 `›`(`iris-step__sep`, 회색 `--color-text-secondary`, 16×16)를 둠(`TopBar.Sub variant="stepper"` 안). 단계 글은 16/600/24(`--text-role-row-title`), 번호 안 글자는 `--text-label-strong`. 단계 글 → 12 → `›` → 12 → 다음 단계. `narrow`(인증)는 글 14/600 · 간격 4.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-bg-surface`
- `--color-text-primary`
- `--color-text-secondary`
- `--color-text-on-primary`
- `--color-action-primary`
- `--border-control`
- `--text-role-row-title`(단계 글 16/600/24) · `--text-label-strong`(번호 · narrow) · `--text-caption`
- `--letter-spacing-body`
- `--space-4` · 6 · 8 · 12 · 40
- `--radius-full`
- `--layout-form` · `--layout-form-gap` · `--layout-summary`(위 띠 폭 정렬)

## 6. 바른 예 · 반례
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

## 7. 제대로 썼는지 확인하는 법
- [ ] 지금 단계에 `aria-current="step"`인가
- [ ] 끝난 단계는 `done`이고 체크가 보이나
- [ ] 모든 흐름에서 단계 사이에 회색 16 `›`(`iris-step__sep`)가 있고, 단계 글이 16/600/24인가
- [ ] 내용 폭이 264~1164(캘린더 열림) / 264~1492(닫힘) 안인가

## 8. 접근성
`ol` + `li`, 지금 단계 `aria-current="step"`. 키보드 없음(보여주기만). 번호 · 체크는 시각 표시라 글 이름(단계 이름)이 읽힘. 긴 이름 줄바꿈 확인 필요.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Stepper / Narrow | Boolean | `narrow` |  |
| Step / State | Variant | `done` · `aria-current` | Todo · Current · Done |
| Step / Label · Number | Text | Step children | 번호 · 체크는 화면에서 그림 |
| Separator | Instance swap | `iris-step__sep` | 모든 흐름에 적용(v1.0.16v), 회색 16 `›` |

일대일이 아닌 이유: 지금 단계는 Prop이 아니라 `aria-current`, 번호 · `›`는 자식 요소라 일대일 아님.


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--stepper-w` | `auto` |

## 변경 기록
- 2026-12-04 v1.0.16v: 모든 흐름(경조사 등록 · 신청 · 화환 보내기 · 부고장 보내기) 단계 사이 `›` 회색 16 · 단계 글 16/600/24(`--text-role-row-title`). 전에 '진행 중'이던 부분 완료. Prop 변화 없음.
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
