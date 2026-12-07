# FaqItem 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
질문 줄을 누르면 답이 0.2초로 펼쳐지는 아코디언 한 줄.

탭처럼 화면을 바꾸는 것은 `Tabs`, 값 선택은 `Select`. 한 번에 하나만 펼치기는 쓰는 쪽이 `open`으로 정함.

- 모양 규칙(v1.0.17h): 질문 줄 높이 56(16/600, 위아래 16) · 줄 사이 가는 선(`--color-line-divider`, **펼친 줄도 같음**, 마지막 줄 아래는 없음) · 답 14/400/20 회색 · 답 아래 링크(`iris-faq__link`)는 답과 8 간격. 선은 부모가 아니라 각 `FaqItem`(줄)이 직접 그림.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/FaqItem.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.FaqItem">` (하위 부품은 `IRIS.FaqItem.Xxx`)
- 의존: _core, 아이콘 `#i-chev-down`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| question | string | 아무 글 | 없음 | 질문 글(질문 줄 56 · 16/600/24 · 위아래 16) | Text |
| open | boolean | `true` \| `false` | `false` | 펼침. 켜지면 `is-open` 클래스 | Boolean |
| onToggle | function | 클릭 핸들러 | 없음 | 질문 줄을 누를 때 호출 | 없음(이벤트) |
| children | slot | 답 내용 | 없음 | 답 영역(`.iris-faq__in`) 안 | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
controlled: `open` + `onToggle`을 쓰는 화면이 들고 있음. 비제어(uncontrolled) 상태는 소스에 없음. 꺼짐 · 읽기 전용 · 오류 상태 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-line-divider`
- `--color-line-focus`
- `--color-text-primary`
- `--color-text-secondary`
- `--text-role-row-title`(질문 16/600/24)
- `--text-role-label`(답 14/400/20)
- `--space-8`(질문 줄 안 간격 · 링크 위) · `--space-16`(질문 위아래 · 답 아래)
- `--radius-sm`

## 6. 바른 예 · 반례
바른 예(index.html 1412줄(가이드). 줄임: 답 아래 링크 버튼.)
```html
<x-import component-from-global-scope="IRIS.FaqItem" question="{{ q.q }}" open="{{ q.open }}" onToggle="{{ q.toggle }}"><p class="iris-faq__txt">{{ q.a }}</p></x-import>
```
반례
- `<details>` 나 `<div onclick>` 로 아코디언을 새로 만들기
- 답을 `style="display:none"` 인라인으로 접기
- `open` 없이 클래스 `is-open`을 직접 붙이기
- `.iris-faq__a { height:auto !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `question` · `onToggle` · `open`을 다 넘겼나
- [ ] 펼침 방식(하나씩/여럿)을 쓰는 쪽 상태로 처리했나
- [ ] 답 안 링크는 `TextButton`인가
- [ ] 질문 줄이 button이고 `aria-expanded`가 바뀌나
- [ ] 질문 줄 56 · 줄 사이 선(펼쳤을 때도 있음) · 마지막 줄 아래 선 없음인가
- [ ] 답이 14/400/20 회색이고 답 안 링크가 `TextButton`(`iris-faq__link`)으로 답 아래 8인가

## 8. 접근성
질문 줄 = `button`(Tab · Enter · Space). `aria-expanded` · `aria-controls`(답 id 자동) · 답 `role="region"` + `aria-hidden`. 포커스 표시: `--color-line-focus`. 긴 질문 줄바꿈 처리는 확인 필요.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| FaqItem / Open | Boolean | `open` |  |
| Question | Text | `question` |  |
| Answer | Slot | `children` |  |

일대일이 아닌 이유: `onToggle`은 이벤트라 Figma 속성 없음(프로토타입 연결로 표현).

## 변경 기록
- 2026-12-04 v1.0.17h: 질문 줄 56(16/600 · 위아래 16) · 줄 사이 선(펼친 줄 포함, 마지막 줄 아래 없음) · 답 14/400/20 회색 · 링크는 답 아래 8. Prop 변화 없음.
