# StatTile 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
이름 + 큰 숫자 + 오른쪽 그림이 있는, 누르면 이동하는 요약 칸(홈 상단 3칸).

숫자만 보여주고 누를 수 없는 값은 `KeyValueRow`, 한 줄 목록은 `ListRow`. 기본 StatTile은 button이라 누르는 칸으로 읽히므로, 누를 수 없는 값에는 아래 **정보형**만 씁니다.

- **정보형(누르지 않음)** — `class-name="iris-stat--info"` + `as="div"`(v1.0.17n): 회색 상자(`--color-bg-page`, 모서리 12 = `--radius-xl`, 안쪽 위아래 16 · 좌우 20, 높이는 내용만큼), 이름 14/600 회색, 숫자 24/700(`--text-role-page-title`), 그 아래 보조 글 `iris-stat__sub` 14 회색 **한 줄**(넘치면 …, 전체 글은 `title` 툴팁, v1.0.17v). 위험이면 `iris-stat--danger`를 더해 숫자만 빨강(`--color-text-danger`). 올림 효과 · 손 모양 커서 없음. 지금 쓰는 곳: 법인카드 요약 3칸(이번 달 사용 · 남은 한도 · 한도 도달), 묶음은 `iris-stat-row iris-stat-row--fit`(칸 최소 200, 좁으면 다음 줄).

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/StatTile.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.StatTile">` (하위 부품은 `IRIS.StatTile.Xxx`)
- 의존: _core(IRIS.define · u.props)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| label | string | 아무 글 | 없음 | 왼쪽 위 이름(`.iris-stat__label`) | Text |
| value | string \| number | 숫자 글 | 없음 | 큰 숫자(`.iris-stat__value iris-num`). `"0"`이면 그림이 흐려짐(`--zero`) | Text |
| image | string(URL) | 이미지 주소 | 없음(없으면 그림 없음) | 오른쪽 그림. `alt=""`(장식) | Instance swap |
| type | string | `button` | `button` | 직접 주면 그 값 | 없음 |
| children | slot | 추가 내용 | 없음 | 그림 뒤에 붙음 | Slot |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

정보형 보조 글은 Prop이 아니라 children으로 넣는 `<span class="iris-stat__sub iris-num" title="…">`이고, 정보형 · 위험은 `class-name`(`iris-stat--info` · `iris-stat--danger`)입니다. 소스 `enums`에 `variant`는 없음(만들어 쓰지 않음).

## 4. 동작 제어
값은 쓰는 쪽이 `value`로 내려줌(보여주기만). 이벤트: `onClick`(이동). 꺼짐·읽기 전용·오류 상태 소스에 없음 → 확인 필요. 숫자 0이면 그림만 흐림(0.4).

- 정보형: 이벤트 없음(`onClick` 안 줌), 올림 · 누름 색 없음, 포커스 대상 아님(`as="div"`). 확인 필요: 소스가 `as="div"`에도 `type="button"` 속성을 붙임(StatTile.js: `o.type = 'button'`).

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-bg-page`
- `--color-text-primary`
- `--color-text-secondary`
- `--text-label-strong`(이름)
- `--text-display`(숫자)
- `--letter-spacing-display`
- `--size-stat`
- `--space-4` · 12 · 16 · 20 · 24
- `--radius-lg` · `--radius-md` · `--radius-xl`(정보형)
- `--text-role-page-title`(정보형 숫자 24/700/32) · `--text-role-label`(보조 글 14/400/20) · `--color-text-danger`(위험 숫자)
- `--motion-duration-opacity`

## 6. 바른 예 · 반례
바른 예(index.html 175줄(홈 요약).)
```html
<x-import component-from-global-scope="IRIS.StatTile" label="{{ t.label }}" value="{{ t.n }}" image="{{ t.img }}" class-name="{{ t.cls }}" onClick="{{ t.go }}"></x-import>
```
반례
- `<div style="background:#F7F7F8;border-radius:10px">` 로 요약 칸을 새로 그림
- 숫자를 `font-size:32px`로 덮기(`--text-display`)
- 0일 때 그림을 직접 `opacity:.4` 인라인으로 주기(부품이 자동 처리)
- `.iris-stat { padding:18px !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

바른 예 2(정보형, `index.html` 1352줄)

```html
<x-import component-from-global-scope="IRIS.StatTile" as="div" class-name="iris-stat--info" label="{{ t.label }}" value="{{ t.v }}"><span class="iris-stat__sub iris-num" title="{{ t.sub }}">{{ t.sub }}</span></x-import>
```

반례 추가: 누르지 않는 값에 기본 StatTile(button)을 그대로 씀 → `as="div"` + `iris-stat--info`. 보조 글을 두 줄로 흘림 → 한 줄 말줄임 + `title`.

## 7. 제대로 썼는지 확인하는 법
- [ ] `label` · `value` 둘 다 넘겼나
- [ ] 0일 때 그림이 흐린가(`value`를 문자 `"0"` 또는 숫자 0으로)
- [ ] 모바일에서는 `aria-label`로 읽을 이름을 줬나(2280줄 예)
- [ ] 높이 최소 `--size-stat`(96) 유지, 임의 높이를 주지 않았나
- [ ] 누르지 않는 칸은 `as="div"` + `iris-stat--info`이고 `onClick`이 없는가
- [ ] 보조 글(`iris-stat__sub`)이 한 줄이고 넘치면 `title`로 전체가 보이는가 · 위험 숫자는 `iris-stat--danger`인가

## 8. 접근성
`button`이라 Tab으로 이동, Enter · Space로 실행. 포커스 표시는 공통 포커스 링(확인 필요: 이 부품 전용 규칙 없음). 읽기 이름 = 이름 + 숫자 글, 필요하면 `aria-label`. 그림은 `alt=""`로 읽지 않음. 긴 이름 말줄임 처리 확인 필요.

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| StatTile / Label | Text | `label` |  |
| StatTile / Value | Text | `value` | 0이면 그림 흐림은 코드 자동 |
| StatTile / Image | Instance swap | `image` | URL → Figma에서는 이미지 교체 |
| StatTile / Zero | Boolean(제안) | (없음, `value`로 결정) | 코드 Prop 아님 |

일대일이 아닌 이유: `Zero` 상태는 코드에서 `value === "0"`로 자동 결정돼 따로 Prop이 없음.
| 정보형 | Variant(제안) | `as="div"` + `class-name` `iris-stat--info` | Prop이 아니라 조합. `종류=누름/정보` |
| 위험 | Boolean(제안) | `class-name` `iris-stat--danger` | 숫자 색만 빨강 |
| 보조 글 | Text | children `iris-stat__sub` | 정보형만 |

## 변경 기록
- 2026-12-04 v1.0.17n · v1.0.17v: 정보형(누르지 않음) 변형 문서화 — `as="div"` + `iris-stat--info`(회색 상자 r12 · 이름 14/600 회색 · 숫자 24/700 · 보조 14 회색 한 줄 말줄임 + title), 위험 `iris-stat--danger`(숫자 빨강). 법인카드 요약 3칸에 사용. 소스 Prop 변화 없음(class-name).
- 2026-12-04 v1.0.18h: 태그가 button일 때만 type을 넣음 — 정보형(as="div", 법인카드 요약 칸)에는 type 없음(1600 확인). 앞의 '확인 필요' 해결.
