# FileDropzone

> 계약 파일 · 소스: `iris-ds/components/FileDropzone.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.16t(12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

파일을 끌어다 놓거나 눌러서 올리는 **점선 칸**, 그리고 올린 파일 한 줄(`FileDropzone.File`).
- `Button`(파일 선택)과 함께 쓰는 칸 · 단독 칸(칸 전체를 누름) 두 가지가 있다(index.html).
- 쓰지 않는 때: 이미지 미리보기 갤러리, 업로드 진행 막대(→ `ProgressBar`).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/FileDropzone.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.FileDropzone">`
- 파일 줄: `IRIS.FileDropzone.File`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `Button` · 아이콘 `#i-up`

## 3. 속성(Prop) 표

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

## 4. 동작 제어

- 값 보관: 올린 파일 목록 · `over`는 화면이 가짐(controlled).
- 이벤트: `onDragOver/onDragLeave/onDrop`, `onClick`. 파일 선택 버튼은 안의 `Button onClick`.
- 꺼짐: 소스에 없음. 오류: `is-error`(클래스). 읽기 전용: 없음.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-drop` · `.is-over` · `.is-error` · `.iris-file` · `__name` · `__size`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--space-8`
- `--space-24`
- `--radius-xl`
- `--color-bg-subtle`
- `--color-line-control`
- `--text-label`
- `--color-text-secondary`
- `--color-action-primary`
- `--color-selected-bg`
- `--color-text-danger`
- `--space-12`
- `--space-16`
- `--color-bg-surface`
- `--border-control`
- `--text-body`
- `--space-40`
- `--space-2`
- `--radius-lg`


- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.FileDropzone" onClick="{{ ntProofToggle }}">
  <svg><use href="#i-up"></use></svg>
  <span><b>부고 증빙 추가</b> 또는 여기로 끌어오기 · JPG·PNG·PDF 10MB</span>
</x-import>
```

`index.html` 835행. 아이콘 + 안내 글만 넣고 점선 · 배경 · 여백은 부품에 맡김. (칸 전체를 누르게 할 때는 `role="button" tab-index="0"`을 줘야 함, 784행.)

### 반례 (시스템을 우회하는 예)

- `<input type="file">`의 브라우저 기본 모양을 그대로 노출 → `IRIS.FileDropzone`(+ 숨은 input).
- `style="border:2px dashed #999;background:#f5f5f5"`로 점선 칸을 새로 그림.
- 올린 파일 줄을 `<div style="height:50px">`로 새로 만듦 → `FileDropzone.File`(높이 56).
- 칸 안 여백 `padding:30px`처럼 임의 값.
- `!important`로 `.is-over` 색 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] 칸이 `IRIS.FileDropzone`이고 점선 · 배경은 부품 CSS뿐이다.
- [ ] 끌어오면 `over`로 테두리 · 배경이 바뀐다.
- [ ] 칸 전체를 누르는 쓰임이면 `role="button"` · `tab-index="0"`이 있다.
- [ ] 안내 글에 허용 형식 · 용량(예: JPG·PNG·PDF 10MB)이 있다.
- [ ] 올린 파일은 `FileDropzone.File`(아이콘 · 이름 · 크기 · 삭제 버튼)로 보인다.

## 8. 접근성

- 키보드: 칸 전체가 눌리는 쓰임이면 `role="button"` + `tab-index="0"`을 화면이 줘야 Tab · `Enter`가 닿음. `Enter`/`Space` 처리 코드는 부품에 **없음**(확인 필요).
- 포커스 표시: 전용 규칙 없음(확인 필요).
- 화면 읽기: 아이콘은 장식. 안내 글이 이름 역할. 필요하면 `aria-label`.
- 긴 글: 파일 이름은 `iris-file__name`이 말줄임(`text-overflow:ellipsis`), 크기는 `iris-file__size`.

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 끌어옴 | Variant | `over` | `상태=기본/끌어옴/오류`. 오류는 코드에 Prop이 없고 클래스 `is-error` |
| 안내 글 | Text | children의 `span` | — |
| 아이콘 | Instance swap | `svg`(`#i-up`) | — |
| 파일 줄 | Instance swap | `FileDropzone.File` | — |
| 파일 선택 버튼 | Slot | `Button` | — |

## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--drop-dir` | `column` |
| `--drop-wrap` | `nowrap` |
| `--drop-justify` | `normal` |
| `--drop-gap` | `var(--space-8` |
| `--drop-min` | `112px` |
| `--drop-mt` | `0` |
| `--drop-pad` | `var(--space-24` |
| `--drop-r` | `var(--radius-xl` |
| `--drop-cursor` | `auto` |
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
