# BottomBar

> 계약 파일 · 소스: `iris-ds/components/BottomBar.js` · `iris-ds/iris-components.css` · 소스 버전 v1.0.18f(12/4 반영, 원본 12/2)
> 기준: 지금 원본은 Claude Design(이 프로젝트). 'Figma'는 나중에 옮길 때 쓸 이름 · 구조를 뜻함.

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지

본문 칸 맨 아래에 붙는 **고정 행동 줄**. 두 가지: 저장형(메시지 + 취소 · 저장) · 결제형(`variant="pay"`, 필수 항목 안내 + 오른쪽 신청 버튼, 폭 `--layout-summary`).
- `Modal.foot`(창 안 버튼 줄)과의 차이: BottomBar는 화면 하단에 붙는 줄.
- 높이 `--layout-bottombar`(80). 쓰지 않는 때: 한 번 눌러 끝나는 단순 버튼은 줄 없이 `Button`.

- **카드형 변형** `iris-bottombar--card`(`class-name`): 좌우 여백 `--layout-bottombar-inset`(= 본문 여백 24 + 카드 안쪽 32) → 띠 글 · 버튼 끝이 카드 안 내용 끝과 맞음(설정 · 복지 정책 수정 띠, v1.0.17r).
- **왼쪽 안내(필수 항목)**: `필수 n개 남았어요`(`iris-bottombar__mn`, 14/600 검정) + 비어 있는 칸 이름을 **밑줄 바로가기 링크**(`iris-bottombar__mlink`, 14/400 회색, 밑줄 1px · 띄움 3, 올림 검정)로 ` · `로 이음. 3개까지 보이고 나머지는 ` 외 n개`. 파랑 `[입력 ›]` 버튼은 쓰지 않음(v1.0.18f).

## 2. 가져오는 곳

- 스크립트: `<script src="iris-ds/components/BottomBar.js"></script>` (먼저 `_core.js`가 있어야 `IRIS.define`이 부품을 만듦. 불러오는 순서는 상관없음: 부품 파일은 `IRIS_QUEUE`에 등록해 두고 `_core.js`가 나중에 만든다)
- 화면: `<x-import component-from-global-scope="IRIS.BottomBar">`
- 안쪽 구조(클래스): `iris-bottombar__inner` · `iris-bottombar__msg` · `iris-bottombar__actions`
- 의존: `_core.js`(`IRIS.define` · `u.props`) · `Button` · `TextButton`(안에서 씀)

## 3. 속성(Prop) 표

Prop은 소스(`IRIS.define`의 `enums` · `bools` · 렌더 함수가 읽는 값)에서만 옮겼다. 기본 태그: `BottomBar` = `div`(`iris-bottombar`, `position:sticky; bottom:0`)

| Prop 이름 | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 속성 종류 |
|---|---|---|---|---|---|
| `variant` | enum | `pay`(= `iris-bottombar--pay`) | 없음(저장형) | 결제형: `__actions` 폭이 `--layout-summary`이고 primary 버튼이 가로로 늘어남 | Variant `종류=저장/결제` |
| `aria-label` | string | 예: `저장` | 없음 | 화면 읽기 이름(index.html: 저장형) | Text |
| as | string(태그 이름) | 예: `div` · `button` · `section` | 부품마다 다름(2번 표의 기본 태그) | 그리는 HTML 태그를 바꿈. 일반 부품은 `as`를 받음 | Instance swap 아님 (코드 전용, Figma 대응 없음) |
| className | string | CSS 클래스 이름(공백으로 여러 개) | 없음 | 기본 클래스 뒤에 덧붙음. 화면 전용 모양 클래스에만 쓰고 색 · 여백을 새로 만들지 않음 | 대응 없음 |
| boxStyle | string 또는 object | `position:absolute;top:…` 같은 위치 · 크기 문장 | 없음 | 바깥쪽 위치 · 크기를 쓰는 곳에서 정함(안쪽 모양은 못 바꿈). 값은 토큰(`var(--space-8)`)으로 | 대응 없음 |
| children | 자식 요소 | — | 없음 | 안에 들어가는 내용 | Slot |
| 그 밖의 HTML 속성 | — | `aria-*` · `role` · `data-*` · `onClick` 등 | 없음 | 정해 둔 Prop 말고는 그대로 요소에 전달됨(`rest`) | 대응 없음 |
| `class-name` `iris-bottombar--card` | string | 클래스 | 없음 | 카드형: 좌우 `--layout-bottombar-inset`. Prop이 아니라 class-name(소스 `enums`에 없음) | Variant(제안) `종류=카드` |

## 4. 동작 제어

- 값 보관: 해당 없음(행동 줄). 안의 버튼이 이벤트를 낸다.
- 이벤트: 안의 `Button onClick`(취소 · 저장 · 신청).
- 꺼짐: 안의 `Button disabled`. 읽기 전용 · 오류: 없음. 필수 항목이 남았을 때는 `iris-bottombar__msg` 안에 `iris-bottombar__mn`(필수 n개 남았어요)과 `iris-bottombar__mlinks`를 두고, 각 이름은 `<button type="button" class="iris-bottombar__mlink" aria-label="… 입력하러 가기">`로 눌러 그 칸으로 이동(화면의 `jumpTo`). 최대 3개 + `외 n개`(화면 계산, `missing.slice(0, 3)`). 이전의 `TextButton iris-bottombar__miss`와 파랑 `[입력 ›]`는 없어짐.

## 5. 쓰는 토큰

`iris-components.css`에서 이 부품 클래스(`.iris-bottombar` · `--pay` · `__inner` · `__msg` · `__actions`)가 실제로 `var(...)`로 참조하는 CSS 사용자 지정 속성(현재 이름). 원시 값(`#hex` · `px` 직접 지정)은 이 목록에 넣지 않았다.

- `--z-sticky`
- `--layout-bottombar`
- `--color-bg-surface`
- `--color-line-default`
- `--space-16`
- `--text-body-strong`
- `--color-text-secondary`
- `--space-8`
- `--layout-summary`
- `--layout-main-padding`
- `--text-label`
- `--layout-bottombar-inset`(카드형 좌우 여백, `iris-tokens.css`: `--layout-main-padding` + `--space-32`)
- `--text-role-table-head`(`필수 n개 남았어요` 14/600/20) · `--text-role-label`(바로가기 14/400/20)
- `--color-line-focus` · `--radius-xs`(바로가기 포커스 링) · `--space-4`
- `--color-text-primary`
- `--letter-spacing-body`
- `--space-12`
- `--layout-m-padding`

- `.iris-order` 같은 쓰는 곳 변형 클래스(`__inner.iris-order`)는 주문 화면용(`--layout-main-padding`).
- 새 Semantic 이름과의 대응은 `docs/token-decisions.md`에 정리됨(이 파일에서는 현재 `iris-tokens.css` 이름 그대로 적음).

## 6. 바른 예 · 반례

### 바른 예 (실제 콘솔 화면 `index.html`)

```html
<x-import component-from-global-scope="IRIS.BottomBar" aria-label="저장">
  <div class="iris-bottombar__inner">
    <span class="…">저장하지 않은 변경 …</span>
    <div class="iris-bottombar__actions">
      <x-import component-from-global-scope="IRIS.Button" size="large" variant="assistive" onClick="{{ pol.cancel }}">취소</x-import>
      <x-import component-from-global-scope="IRIS.Button" size="large" variant="primary" onClick="{{ pol.save }}">저장</x-import>
    </div>
  </div>
</x-import>
```

`index.html` 1394행 근처(줄임). 저장형 띠는 이제 `class-name="iris-bottombar--card"`로 카드 글과 x를 맞추며 `BottomBar`에 좌우 padding 인라인 `style`이 없음(12/2 계약에 있던 인라인 여백 메모는 해소됨).

**필수 항목 안내 예**(`index.html` 1405행, 줄임)

```html
<span class="iris-bottombar__msg"><b class="iris-bottombar__mn">필수 {{ missingN }}개 남았어요</b><span class="iris-bottombar__mlinks"><button type="button" class="iris-bottombar__mlink" aria-label="{{ m.aria }}" onClick="{{ m.go }}">{{ m.label }}</button> … <span>{{ missMore }}</span></span></span>
```

### 반례 (시스템을 우회하는 예)

- `<div style="position:fixed;bottom:0;height:72px;background:#fff;border-top:1px solid #ddd">`로 줄을 새로 그림 → `IRIS.BottomBar`(높이 80 · 위 선 `--color-line-default`).
- `style="padding-left:24px"`처럼 임의 여백 → `--space-*` · `--layout-main-padding` · `--layout-m-padding`.
- 버튼을 `<button style="background:#2b5">`로 새로 만듦 → `IRIS.Button`.
- 저장 버튼을 두 줄로 쌓거나 줄 위에 선을 한 줄 더 그림(선이 두 줄 쌓임).
- `!important`로 `z-index`(`--z-sticky`)를 덮어씀.

## 7. 제대로 썼는지 확인하는 법

- [ ] `variant`는 `pay` 또는 없음이다.
- [ ] 안 구조가 `__inner` → `__msg` + `__actions`이고 버튼은 `IRIS.Button`이다.
- [ ] 위 선은 한 줄뿐이고 높이는 80이다.
- [ ] 인라인 색 · 임의 px 여백이 없다(위 바른 예 설명 참고).
- [ ] 결제형이면 primary 버튼이 `__actions` 폭에서 늘어난다.
- [ ] 카드 안에 있는 띠는 `iris-bottombar--card`로 카드 글 끝과 x가 맞는가(인라인 padding 없음)
- [ ] 필수 항목 안내가 `필수 n개 남았어요` + 밑줄 바로가기(3개까지 + ` 외 n개`)이고 파랑 `[입력 ›]` 버튼이 없는가

## 8. 접근성

- 키보드: 안의 버튼 Tab 순서(고정 줄이라 본문 뒤 Tab 순서가 마지막이 되도록 DOM 순서 확인).
- 포커스 표시: 안의 Button 규칙.
- 화면 읽기: `aria-label`(저장형은 `저장`). 결제형은 index.html에 `aria-label` 없음 → 확인 필요.
- 긴 글: `__msg`는 `flex-wrap:wrap`으로 줄바꿈(소스 700행).

## 9. Figma 속성 ↔ 코드 Prop 대응표

지금은 Figma 컴포넌트를 v4.0에 맞추기 전이라 'Figma 이름(제안)'으로 적는다. 종류는 Variant · Boolean · Text · Instance swap · Slot 중 하나.

| Figma 이름(제안) | 종류 | 코드 Prop / 클래스 | 일대일이 아닌 이유 · 비고 |
|---|---|---|---|
| 종류 | Variant | `variant` 없음/`pay` | — |
| 메시지 | Text/Slot | `iris-bottombar__msg` | 필수 항목 이동 링크가 들어가면 Slot |
| 버튼들 | Slot | `iris-bottombar__actions` 안의 `Button` | Instance swap(취소 · 저장) |
| 이름 | Text | `aria-label` | 주석으로 |
| 카드형 | Variant(제안) | `class-name` `iris-bottombar--card` | Prop 아님. `종류=저장/결제/카드` 중 하나로 |
| 필수 항목 안내 | Slot | `iris-bottombar__mn` + `__mlinks` 안 `__mlink` | 링크 개수(최대 3) · `외 n개`는 화면 계산 |

## 변경 기록
- 2026-12-04 v1.0.17r · v1.0.18f: 카드형 `iris-bottombar--card`(`--layout-bottombar-inset` = 24 + 32) 추가 · 왼쪽 안내를 `필수 n개 남았어요` + 밑줄 바로가기(최대 3 + 외 n개)로 바꾸고 파랑 [입력 ›] 제거. Prop 변화 없음(class-name 변형만).
