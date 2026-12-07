# Pagination

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/Pagination.js`](../../iris-ds/components/Pagination.js) · 계약 [`iris-ds/contracts/Pagination.md`](../../iris-ds/contracts/Pagination.md) · 쓰인 화면 8장 · 디자인 시스템 v1.0.20j

쪽 이동(이전 · 숫자 · 다음). `nav` 역할, 좌우 방향키로 이동.

## 언제 쓰나
표 안 더 보기는 `Button`, 탭은 `Tabs`. 쪽 수가 정해진 목록 하단에만.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-pager` · 공통 동작 `custom`

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Pagination.Item` (`<button>`) 

소스 머리 설명(변경 기록 포함):

> 가져온 것: 지금 쪽 aria-current="page" · 이전 · 다음 aria-label · 끝이면 disabled · 좌우 방향키 이동
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-pager) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| Pagination | — | `div` | `role="navigation"` · `aria-label="쪽 이동"` 자동 | 공통 Prop만 | Slot |
| Pagination.Item | — | `button`. `disabled` · `aria-current="page"` · `aria-label`(쓰는 쪽이 줌) |  | 쪽 숫자 · 이전 · 다음 버튼 | Variant(current/disabled) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Pagination.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Pagination">` (하위 부품은 `IRIS.Pagination.Xxx`)
- 의존: _core(u.rove · u.compose), 아이콘 `#i-chev`
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-pager" role="navigation" aria-label="쪽 이동"><button disabled="" aria-label="이전 쪽" type="button" aria-disabled="true"><svg data-icon="i-chev-l"></svg></button><button aria-current="page" type="button">1</button><button type="button">2</button><button aria-label="다음 쪽" type="button"><svg data-icon="i-chev"></svg></button></div>
```

### 6. 바른 예 · 반례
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

### 4. 동작 제어
지금 쪽 = `aria-current="page"`를 쓰는 쪽이 들고 있음(controlled). 이벤트: `Item onClick`. 처음 · 끝에서는 `disabled`. 오류 없음.

### 7. 제대로 썼는지 확인하는 법
- [ ] 지금 쪽 하나에만 `aria-current="page"`
- [ ] 이전 · 다음에 `aria-label`이 있나(“이전 쪽” · “다음 쪽”)
- [ ] 첫 · 끝 쪽에서 `disabled`인가
- [ ] 목록 하단에 하나만 있나

### 8. 접근성
`role="navigation"` · 기본 `aria-label="쪽 이동"`. 버튼 Tab · Enter · Space, 좌우 방향키 · Home · End로 이동(비활성 제외; 포커스만 이동, 누름은 Enter). 이전 · 다음은 아이콘뿐이라 `aria-label` 필수. 포커스 표시는 공통 포커스 링.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Pagination / Item State | Variant | `aria-current` · `disabled` | Default · Current · Disabled |
| Prev / Next | Instance swap | 안 `svg` |  |
| Number | Text | Item children |  |

일대일이 아닌 이유: 지금 쪽 · 꺼짐은 Prop이 아니라 HTML 속성이라 Figma Variant와 일대일이 아님.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-fill-hover-layer` | `rgba(112, 115, 124, .05)` |
| `--color-fill-nav-selected` | `rgba(112, 115, 124, .10)` |
| `--color-text-disabled` | `rgba(55, 56, 60, .28)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--radius-md` | `8px` |
| `--size-control-s` | `32px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-pager { display: flex; gap: var(--space-4); align-items: center }
.iris-pager button { min-width: var(--size-control-s); height: var(--size-control-s); padding: 0 var(--space-8); border: 0; border-radius: var(--radius-md); background: transparent; font: var(--text-label-strong); color: var(--color-text-secondary); cursor: pointer; font-variant-numeric: tabular-nums }
.iris-pager button:hover:not(:disabled) { background: var(--color-fill-hover-layer) }
.iris-pager button[aria-current="page"] { background: var(--color-fill-nav-selected); color: var(--color-text-primary) }
.iris-pager button:disabled { color: var(--color-text-disabled); cursor: default }
.iris-pager { --iris-ls: normal }
.iris-pager__gap { display: inline-flex; align-items: center; justify-content: center; min-width: var(--size-control-s); color: var(--color-text-secondary); font: var(--text-label-strong) }
```
