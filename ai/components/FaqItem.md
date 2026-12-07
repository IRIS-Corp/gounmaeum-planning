# FaqItem

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/FaqItem.js`](../../iris-ds/components/FaqItem.js) · 계약 [`iris-ds/contracts/FaqItem.md`](../../iris-ds/contracts/FaqItem.md) · 쓰인 화면 5장 · 디자인 시스템 v1.0.20j

질문 줄을 누르면 답이 0.2초로 펼쳐지는 아코디언 한 줄.

## 언제 쓰나
탭처럼 화면을 바꾸는 것은 `Tabs`, 값 선택은 `Select`. 한 번에 하나만 펼치기는 쓰는 쪽이 `open`으로 정함.

- 모양 규칙(v1.0.17h): 질문 줄 높이 56(16/600, 위아래 16) · 줄 사이 가는 선(`--color-line-divider`, **펼친 줄도 같음**, 마지막 줄 아래는 없음) · 답 14/400/20 회색 · 답 아래 링크(`iris-faq__link`)는 답과 8 간격. 선은 부모가 아니라 각 `FaqItem`(줄)이 직접 그림.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-faq` · 공통 동작 `custom`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `open` | `is-open` |

소스 머리 설명(변경 기록 포함):

> 펼침 줄: 질문 줄(높이 44 · 아래 1px 선 · 오른쪽 꺾쇠 아래/위) 누르면 답(14 · 회색)이 0.2초로 펼쳐짐.
> 속성: question · open(켜짐) · onToggle · children(답). 한 번에 하나만 펼치는 것은 쓰는 쪽이 open으로 정함.
> 모양은 iris-components.css 클래스(.iris-faq) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| question | string | 아무 글 | 없음 | 질문 글(질문 줄 56 · 16/600/24 · 위아래 16) | Text |
| open | boolean | `true` \| `false` | `false` | 펼침. 켜지면 `is-open` 클래스 | Boolean |
| onToggle | function | 클릭 핸들러 | 없음 | 질문 줄을 누를 때 호출 | 없음(이벤트) |
| children | slot | 답 내용 | 없음 | 답 영역(`.iris-faq__in`) 안 | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/FaqItem.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.FaqItem">` (하위 부품은 `IRIS.FaqItem.Xxx`)
- 의존: _core, 아이콘 `#i-chev-down`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-faq is-open"><button type="button" class="iris-faq__q" aria-expanded="true" aria-controls="faqueoku6"><span class="iris-faq__qt">부고는 어떻게 등록하나요?</span><svg data-icon="i-chev-down" class="iris-faq__chev"></svg></button><div class="iris-faq__a" id="faqueoku6" role="region" aria-hidden="false"><div class="iris-faq__in"><p class="iris-faq__txt">왼쪽 위 [경조사 등록]에서 대상 임직원 · 관계 · 발인 일시 · 장례식장을 넣어요.</p></div></div></div>
```

### 6. 바른 예 · 반례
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

### 4. 동작 제어
controlled: `open` + `onToggle`을 쓰는 화면이 들고 있음. 비제어(uncontrolled) 상태는 소스에 없음. 꺼짐 · 읽기 전용 · 오류 상태 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] `question` · `onToggle` · `open`을 다 넘겼나
- [ ] 펼침 방식(하나씩/여럿)을 쓰는 쪽 상태로 처리했나
- [ ] 답 안 링크는 `TextButton`인가
- [ ] 질문 줄이 button이고 `aria-expanded`가 바뀌나
- [ ] 질문 줄 56 · 줄 사이 선(펼쳤을 때도 있음) · 마지막 줄 아래 선 없음인가
- [ ] 답이 14/400/20 회색이고 답 안 링크가 `TextButton`(`iris-faq__link`)으로 답 아래 8인가

### 8. 접근성
질문 줄 = `button`(Tab · Enter · Space). `aria-expanded` · `aria-controls`(답 id 자동) · 답 `role="region"` + `aria-hidden`. 포커스 표시: `--color-line-focus`. 긴 질문 줄바꿈 처리는 확인 필요.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| FaqItem / Open | Boolean | `open` |  |
| Question | Text | `question` |  |
| Answer | Slot | `children` |  |

일대일이 아닌 이유: `onToggle`은 이벤트라 Figma 속성 없음(프로토타입 연결로 표현).

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-line-divider` | `rgba(112, 115, 124, .12)` |
| `--color-line-focus` | `#005EEB` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--radius-sm` | `6px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-row-title` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-faq__txt { margin: 0; text-wrap: pretty }
.iris-faq__link { --btn-text-m: var(--space-8) 0 0 }
.iris-faq { box-shadow: inset 0 -1px 0 var(--color-line-divider) }
.iris-faq__q { display: flex; align-items: center; gap: var(--space-8); width: 100%; min-height: 56px; padding: var(--space-16) 0; border: 0; background: transparent; font: var(--text-label-strong); color: var(--color-text-primary); text-align: left; cursor: pointer }
.iris-faq__q:focus-visible { outline: 2px solid var(--color-line-focus); outline-offset: 2px; border-radius: var(--radius-sm) }
.iris-faq__qt { flex: 1 1 auto; min-width: 0; text-wrap: pretty }
.iris-faq__chev { flex: none; width: 16px; height: 16px; color: var(--color-text-secondary); transition: transform 200ms ease }
.iris-faq.is-open .iris-faq__chev { transform: rotate(180deg) }
.iris-faq__a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 200ms ease }
.iris-faq.is-open .iris-faq__a { grid-template-rows: 1fr }
.iris-faq__in { overflow: hidden; min-height: 0; font: var(--text-role-label); color: var(--color-text-secondary) }
.iris-faq.is-open .iris-faq__in { padding: 0 0 var(--space-16) }
.iris-faq__qt { font: var(--text-role-row-title); color: var(--color-text-primary) }
.iris-faq:last-child:where(:not(.sc-host-x > *)), :where(.sc-host-x):last-child > .iris-faq { box-shadow: none }
```
