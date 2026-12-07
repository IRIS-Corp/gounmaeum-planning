# IconTile

> 분류 **3 표시 · 목록** · 소스 [`iris-ds/components/IconTile.js`](../../iris-ds/components/IconTile.js) · 계약 [`iris-ds/contracts/IconTile.md`](../../iris-ds/contracts/IconTile.md) · 쓰인 화면 9장 · 디자인 시스템 v1.0.20j

알림 종류를 보여주는 32×32 동그란 아이콘 칸(실패는 빨강).

## 언제 쓰나
누르는 아이콘은 `IconButton`, 글자가 같이 있는 상태 표시는 `Badge`. 누르는 동작이 없는 장식 아이콘 바탕에만 씁니다.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<span>` · 기본 클래스 `iris-icontile` · 공통 동작 `없음`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `color` | `danger` → `iris-icontile--danger` |
| `size` | `line` → `iris-icontile--line` |

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 알림 종류 아이콘 · 실패(color="danger")
> 모양: iris-components.css 클래스(.iris-icontile, --danger, --line) + IRIS 토큰만.
> v1.0.19a: size="line" = 줄 앞 아이콘 상자 40 · r12 · 회색 바탕 · 안 아이콘 20 · 상자 ↔ 글 16(모바일 내 신청 줄, v1.0.19b)

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| color | enum | `danger` | 없음(회색 바탕) | `danger`이면 빨강 바탕 · 빨강 아이콘 | Variant |
| children | slot | `svg` | 없음 | 안 아이콘 | Instance swap |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/IconTile.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.IconTile">` (하위 부품은 `IRIS.IconTile.Xxx`)
- 의존: _core, 아이콘(안에 `svg` 16×16)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<span class="iris-icontile iris-icontile--line"><svg data-icon="i-home"></svg></span>
```

### 6. 바른 예 · 반례
바른 예(확인 필요: 현재 index.html에는 사용 줄이 없음(index_mc · index_err4 · home_ad 등이 스크립트만 불러옴). 위는 소스(IconTile.js)에서 만든 예시 — 실제 화면 줄이 생기면 교체.)
```html
<x-import component-from-global-scope="IRIS.IconTile" color="danger"><svg><use href="#i-alert"></use></svg></x-import>
```
반례
- `<span style="width:30px;height:30px;background:#FDE7E7">` 로 동그란 칸을 새로 만들기
- 아이콘 크기를 `width:20px` 인라인으로 덮기(16 고정)
- `color="red"` 같은 소스에 없는 값
- `.iris-icontile--danger { background:red !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
값 · 이벤트 없음(보여주기만). 꺼짐 · 읽기 전용 · 오류 상태 없음(실패 = `color="danger"`).

### 7. 제대로 썼는지 확인하는 법
- [ ] `color`는 `danger`이거나 아예 생략했나
- [ ] 안에 `svg` 하나만 넣었나
- [ ] 누르는 동작을 기대하며 쓰지 않았나(누르면 `IconButton`)

### 8. 접근성
`span`이라 포커스 · 키보드 없음. 아이콘은 장식 → 의미가 필요하면 옆 글자나 `aria-label`을 쓰는 쪽에서 붙임(확인 필요: 부품 자체는 role 없음).

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| IconTile / Color | Variant | `color` | neutral(기본) · danger |
| Icon | Instance swap | 안의 `svg` |  |

일대일이 아닌 이유: neutral은 코드에서 값이 아니라 “값 없음”이라 Figma에서만 이름을 붙임.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-fill-neutral` | `rgba(112, 115, 124, .08)` |
| `--color-fill-tile` | `#F4F4F5` |
| `--color-status-danger-bg` | `rgba(193, 23, 23, .08)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--radius-full` | `9999px` |
| `--radius-xl` | `12px` |
| `--size-line-tile` | `40px` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |

## 쓰인 화면

[모바일 · 홈(내 신청)](../../prototype/screens/m-01-home.html) · [모바일 · 설정(보기만 · 도움)](../../prototype/screens/m-05-settings.html) · [모바일 · 설정(대표 · PC 안내)](../../prototype/screens/m-05-settings-admin.html) · [모바일 · 알림 시트](../../prototype/screens/m-06-notifications.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-icontile { display: inline-grid; place-items: center; width: 32px; height: 32px; border-radius: var(--radius-full); background: var(--color-fill-neutral); color: var(--color-text-secondary); flex: none }
.iris-icontile svg { width: 16px; height: 16px }
.iris-icontile--danger { background: var(--color-status-danger-bg); color: var(--color-text-danger) }
.iris-icontile.iris-icontile--line { width: var(--size-line-tile); height: var(--size-line-tile); border-radius: var(--radius-xl); background: var(--color-fill-tile); color: var(--color-text-secondary); margin-inline-end: var(--space-4) }
.iris-icontile.iris-icontile--line svg { width: 20px; height: 20px }
```
