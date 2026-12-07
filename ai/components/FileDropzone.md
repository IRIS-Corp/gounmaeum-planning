# FileDropzone

> 분류 **1 기본 · 입력** · 소스 [`iris-ds/components/FileDropzone.js`](../../iris-ds/components/FileDropzone.js) · 계약 [`iris-ds/contracts/FileDropzone.md`](../../iris-ds/contracts/FileDropzone.md) · 쓰인 화면 0장 · 디자인 시스템 v1.0.20j

파일을 끌어다 놓거나 눌러서 올리는 **점선 칸**, 그리고 올린 파일 한 줄(`FileDropzone.File`).

## 언제 쓰나
- `Button`(파일 선택)과 함께 쓰는 칸 · 단독 칸(칸 전체를 누름) 두 가지가 있다(index.html).
- 쓰지 않는 때: 이미지 미리보기 갤러리, 업로드 진행 막대(→ `ProgressBar`).

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-drop` · 공통 동작 `없음`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `over` | `is-over` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `FileDropzone.File` (`<div>`) 기본 `iris-file`

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: 끌어오면 over · 파일 줄(File)
> 모양: iris-components.css 클래스(.iris-drop, .is-over, .iris-file) + IRIS 토큰만.

### 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `FileDropzone` = `div`(`iris-drop`) · `FileDropzone.File` = `div`(`iris-file`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `over` | boolean | `true` · `false` | `false` | 끌어온 상태(`is-over`): 테두리 `--color-action-primary` + 배경 `--color-selected-bg` | Variant `상태=끌어옴` |
| `onDragOver` · `onDragLeave` · `onDrop` | 함수 | — | 없음 | 끌어오기 이벤트(요소로 그대로 전달). 화면이 `over`를 바꿈 | 대응 없음(이벤트) |
| `onClick` | 함수 | — | 없음 | 칸 전체를 눌러 파일 선택을 여는 경우 | 대응 없음 |
| `role` · `tabIndex` | — | `button` · `0` | 없음 | 칸 전체를 누르는 쓰임이면 화면이 `role="button" tab-index="0"`을 줘야 키보드로 닿음(index.html 784행 방식) | 대응 없음 |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |

오류 모양: 클래스 `is-error`(테두리 `--color-text-danger`)가 CSS에 있으나 **Prop(bools)으로는 없음** → `className="is-error"`로 줘야 함(확인 필요: 공식 Prop으로 만들지).

## 쓰는 법

### 가져오는 곳

- 스크립트: `<script src="iris-ds/components/FileDropzone.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.FileDropzone">`
- 파일 줄: `IRIS.FileDropzone.File`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `Button` · 아이콘 `#i-up`

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-drop"><svg data-icon="i-up"></svg><button class="iris-btn iris-btn--s iris-btn--outlined" type="button">파일 선택</button><span>또는 여기로 끌어오기 · JPG · PNG · PDF 10MB</span></div>
```

### 6. 바른 예 · 반례

#### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.FileDropzone" onClick="{{ ntProofToggle }}">
  <svg><use href="#i-up"></use></svg>
  <span><b>부고 증빙 추가</b> 또는 여기로 끌어오기 · JPG·PNG·PDF 10MB</span>
</x-import>
```

`index.html` 835행. 아이콘 + 안내 글만 넣고 점선 · 배경 · 여백은 부품에 맡김. (칸 전체를 누르게 할 때는 `role="button" tab-index="0"`을 줘야 함, 784행.)

#### 반례 (시스템을 우회하는 예)

- `<input type="file">`의 브라우저 기본 모양을 그대로 노출 → `IRIS.FileDropzone`(+ 숨은 input).
- `style="border:2px dashed #999;background:#f5f5f5"`로 점선 칸을 새로 그림.
- 올린 파일 줄을 `<div style="height:50px">`로 새로 만듦 → `FileDropzone.File`(높이 56).
- 칸 안 여백 `padding:30px`처럼 임의 값.
- `!important`로 `.is-over` 색 덮어씀.

### 4. 동작 제어

- 값 보관: 올린 파일 목록 · `over`는 화면이 가짐(controlled).
- 이벤트: `onDragOver/onDragLeave/onDrop`, `onClick`. 파일 선택 버튼은 안의 `Button onClick`.
- 꺼짐: 소스에 없음. 오류: `is-error`(클래스). 읽기 전용: 없음.

### 7. 제대로 썼는지 확인하는 법

- [ ] 칸이 `IRIS.FileDropzone`이고 점선 · 배경은 부품 CSS뿐이다.
- [ ] 끌어오면 `over`로 테두리 · 배경이 바뀐다.
- [ ] 칸 전체를 누르는 쓰임이면 `role="button"` · `tab-index="0"`이 있다.
- [ ] 안내 글에 허용 형식 · 용량(예: JPG·PNG·PDF 10MB)이 있다.
- [ ] 올린 파일은 `FileDropzone.File`(아이콘 · 이름 · 크기 · 삭제 버튼)로 보인다.

### 8. 접근성

- 키보드: 칸 전체가 눌리는 쓰임이면 `role="button"` + `tab-index="0"`을 화면이 줘야 Tab · `Enter`가 닿음. `Enter`/`Space` 처리 코드는 부품에 **없음**(확인 필요).
- 포커스 표시: 전용 규칙 없음(확인 필요).
- 화면 읽기: 아이콘은 장식. 안내 글이 이름 역할. 필요하면 `aria-label`.
- 긴 글: 파일 이름은 `iris-file__name`이 말줄임(`text-overflow:ellipsis`), 크기는 `iris-file__size`.

### 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 끌어옴 | Variant | `over` | `상태=기본/끌어옴/오류`. 오류는 코드에 Prop이 없고 클래스 `is-error` |
| 안내 글 | Text | children의 `span` | — |
| 아이콘 | Instance swap | `svg`(`#i-up`) | — |
| 파일 줄 | Instance swap | `FileDropzone.File` | — |
| 파일 선택 버튼 | Slot | `Button` | — |

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--border-control` | `inset 0 0 0 1px rgba(112, 115, 124, .28)` |
| `--color-action-primary` | `#005EEB` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-line-control` | `rgba(112, 115, 124, .28)` |
| `--color-selected-bg` | `rgba(0, 94, 235, .08)` |
| `--color-text-danger` | `#C11717` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--drop-cursor` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-dir` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-ic` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-ic-display` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-justify` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-min` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-r` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--drop-wrap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-xl` | `12px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body` | `400 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-drop { display: flex; flex-direction: var(--drop-dir, column); flex-wrap: var(--drop-wrap, nowrap); justify-content: var(--drop-justify, normal); align-items: center; gap: var(--drop-gap, var(--space-8)); min-height: var(--drop-min, 112px); margin-top: var(--drop-mt, 0); padding: var(--drop-pad, var(--space-24)); border-radius: var(--drop-r, var(--radius-xl)); cursor: var(--drop-cursor, auto); background: var(--color-bg-subtle); border: 1px dashed var(--color-line-control); text-align: center; font: var(--text-label); color: var(--color-text-secondary) }
.iris-drop > svg { display: var(--drop-ic-display, inline); width: var(--drop-ic, 24px); height: var(--drop-ic, 24px); color: var(--color-text-secondary) }
.iris-drop.is-over { border-color: var(--color-action-primary); background: var(--color-selected-bg) }
.iris-drop.is-error { border-color: var(--color-text-danger) }
.iris-file { display: flex; align-items: center; gap: var(--space-12); height: 56px; padding: 0 var(--space-8) 0 var(--space-16); border-radius: var(--radius-xl); background: var(--color-bg-surface); box-shadow: var(--border-control) }
.iris-file > svg { width: 20px; height: 20px; color: var(--color-text-secondary) }
.iris-file__name { font: var(--text-body); flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
.iris-file__size { font: var(--text-label); color: var(--color-text-secondary) }
.iris-file__main { flex: 1 1 auto; min-width: 0; display: flex; align-items: baseline; gap: var(--space-8) }
.iris-file__main > .iris-file__name { flex: 0 1 auto }
```
