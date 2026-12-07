# Pagination 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
쪽 이동(이전 · 숫자 · 다음). `nav` 역할, 좌우 방향키로 이동.

표 안 더 보기는 `Button`, 탭은 `Tabs`. 쪽 수가 정해진 목록 하단에만.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Pagination.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Pagination">` (하위 부품은 `IRIS.Pagination.Xxx`)
- 의존: _core(u.rove · u.compose), 아이콘 `#i-chev`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| Pagination | — | `div` | `role="navigation"` · `aria-label="쪽 이동"` 자동 | 공통 Prop만 | Slot |
| Pagination.Item | — | `button`. `disabled` · `aria-current="page"` · `aria-label`(쓰는 쪽이 줌) |  | 쪽 숫자 · 이전 · 다음 버튼 | Variant(current/disabled) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 4. 동작 제어
지금 쪽 = `aria-current="page"`를 쓰는 쪽이 들고 있음(controlled). 이벤트: `Item onClick`. 처음 · 끝에서는 `disabled`. 오류 없음.

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-text-primary`
- `--color-text-secondary`
- `--color-text-disabled`
- `--color-fill-hover-layer`
- `--color-fill-nav-selected`
- `--text-label` · label-strong
- `--size-control-s`
- `--space-4` · 8
- `--radius-md`

## 6. 바른 예 · 반례
바른 예(index.html 293줄(바깥 292줄 `IRIS.Pagination`). 숫자는 294줄.)
```html
<x-import component-from-global-scope="IRIS.Pagination.Item" aria-label="이전 쪽" disabled="{{ prevOff }}" onClick="{{ prevPage }}"><svg width="16" height="16" style="transform:scaleX(-1)"><use href="#i-chev"></use></svg></x-import>
```
반례
- `<a>`나 `<span onclick>` 로 쪽 숫자를 직접 만들기
- 지금 쪽을 `class="on"` 으로만 칠하기(`aria-current="page"` 사용)
- 이전 · 다음에 `aria-label` 없이 아이콘만 넣기
- `.iris-pager button { … !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] 지금 쪽 하나에만 `aria-current="page"`
- [ ] 이전 · 다음에 `aria-label`이 있나(“이전 쪽” · “다음 쪽”)
- [ ] 첫 · 끝 쪽에서 `disabled`인가
- [ ] 목록 하단에 하나만 있나

## 8. 접근성
`role="navigation"` · 기본 `aria-label="쪽 이동"`. 버튼 Tab · Enter · Space, 좌우 방향키 · Home · End로 이동(비활성 제외; 포커스만 이동, 누름은 Enter). 이전 · 다음은 아이콘뿐이라 `aria-label` 필수. 포커스 표시는 공통 포커스 링.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Pagination / Item State | Variant | `aria-current` · `disabled` | Default · Current · Disabled |
| Prev / Next | Instance swap | 안 `svg` |  |
| Number | Text | Item children |  |

일대일이 아닌 이유: 지금 쪽 · 꺼짐은 Prop이 아니라 HTML 속성이라 Figma Variant와 일대일이 아님.
