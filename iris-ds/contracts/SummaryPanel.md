# SummaryPanel 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
오른쪽 주문 요약(`aside`). 보낼 것 줄(`Item`) · 승인하면 나가는 것 상자(`Box` · `Line`)를 담음.

상세 정보는 `DetailPanel`, 한 줄 값은 `KeyValueRow`. 금액을 계산 · 결제하는 기능은 이 시스템 범위 밖(보여주기만).

- 항목(`Item`) 글: 이름 16/600/24(`iris-summary__item-title`, `--text-role-row-title`) · 설명 14/400/20(`iris-summary__item-sub`, `--text-role-label`). 화환 항목은 설명 줄 없이 이름 + 오른쪽 값만(`index.html`에서 `hasSub: false`, v1.0.16y · v1.0.17a).

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/SummaryPanel.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.SummaryPanel">` (하위 부품은 `IRIS.SummaryPanel.Xxx`)
- 의존: _core(u.useId), `Checkbox` · `Tooltip`(Item 안, 화면에서 사용)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| SummaryPanel | — | `aside` |  | 공통 Prop만 | Slot |
| SummaryPanel.Item · free | boolean | `true` \| `false` | `false` | 무료 줄(`--free`) | Boolean |
| SummaryPanel.Item · off | boolean | `true` \| `false` | `false` | 끔(`is-off`) | Boolean |
| SummaryPanel.Box · title | string |  | 없음 | 상자 제목 | Text |
| SummaryPanel.Box · count | string |  | 없음 | 제목 옆 n건 | Text |
| SummaryPanel.Box · total | string |  | 없음 | 있으면 아래 “합계” 줄(`iris-num`) | Text |
| SummaryPanel.Line · label | string |  | 없음 | 구분 | Text |
| SummaryPanel.Line · title | string |  | 없음 | 이름 | Text |
| SummaryPanel.Line · amount | string | `숫자…` \| `₩…` \| 그 밖 글 | 없음 | 맨 앞이 숫자나 ₩가 아니면 무료 글(`is-free`)로 칠함. 있을 때만 표시 | Text |
| SummaryPanel.Line · desc | string |  | 없음 | 설명 글 | Text |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
보여주기만. 값 · 이벤트 없음(Item 안 `Checkbox`가 자기 이벤트). 꺼짐 = `off`. 오류 없음. 금액은 이미 만들어진 글을 받아 표시만 하며 계산 · 결제 기능은 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--layout-summary`(400)
- `--color-bg-surface`
- `--color-bg-subtle`
- `--color-line-default`
- `--color-text-primary`
- `--color-text-secondary`
- `--color-text-disabled`
- `--text-title-1` · title-2 · title-3 · heading · body · body-strong · label · label-strong
- 역할 토큰: `--text-role-row-title`(항목 이름 16/600/24) · `--text-role-label`(항목 설명 14/400/20)
- `--letter-spacing-popover-title` · body · caption · label
- `--space-2` ~ 32
- `--radius-xl` · `--radius-lg`

## 6. 바른 예 · 반례
바른 예(index.html 672줄(795줄도 같은 모양). 줄임: 안 줄들.)
```html
<x-import component-from-global-scope="IRIS.SummaryPanel" aria-label="주문 요약">
  …
</x-import>
```
반례
- `<div style="width:400px;background:#fff">` 로 요약 칸을 새로 만들기
- 금액 글을 인라인 `color:red` 로 칠하기(`amount`가 자동으로 무료 색 처리)
- Box · Line을 쓰지 않고 `<table>` 로 직접 그리기
- `.iris-summary { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `aside`에 `aria-label`이 있나
- [ ] 폼 720 + 간격 24 + 요약 400 = 1144(프로젝트 규칙)에 맞나
- [ ] Box는 `title`로 이름이 연결됐나
- [ ] 계산 · 결제 기능을 붙이지 않았나

## 8. 접근성
`aside` + `aria-label`. `Box`는 `role="group"` + `aria-labelledby`(제목 id 자동). 키보드는 안의 `Checkbox`만. 금액은 `iris-num`(숫자 정렬)로 보여줌. 긴 이름 줄바꿈 · 말줄임은 확인 필요.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Summary / Item | Variant | `free` · `off` | Boolean 둘 → Figma Variant 하나로 묶어도 됨 |
| Outbox / Title · Count · Total | Text | `title` · `count` · `total` |  |
| Line / Label · Title · Amount · Desc | Text | `label` · `title` · `amount` · `desc` |  |
| Item content | Slot | `children` |  |

일대일이 아닌 이유: `free` · `off`는 Boolean 둘이라 Figma에서는 Variant 한 개로 묶는 편이 편함(일대일 아님).

## 변경 기록
- 2026-12-04 v1.0.16y · v1.0.17a: 항목 이름 16/600/24 · 설명 14/400/20(전에 18) · 화환 항목은 설명 줄 없음(화면 데이터 `hasSub: false`). Prop 변화 없음.
