# Notice 계약

## 1. 한 줄 설명 · 언제 쓰고 언제 쓰지 않는지
제목 + 설명 + 오른쪽 버튼 자리가 있는 안내 상자(SectionMessage). 화면 안에 계속 보이는 안내·주의·막힘 알림에 씁니다.

잠깐 떴다 사라지는 알림은 `Toast`, 비어 있는 화면 안내는 `EmptyState`, 처리할 일 묶음은 `TodoBox`. 같은 안내 상자를 `div`로 새로 만들지 않습니다.

## 2. 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Notice.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Notice">` (하위 부품은 `IRIS.Notice.Xxx`)
- 의존: _core(IRIS.define · u.props), 아이콘 스프라이트(`#i-alert` · `#i-excl-fill` 등), 필요하면 `Button` / `TextButton`(오른쪽 버튼 자리)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](_core.md)

## 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| variant | enum | `info` \| `danger` \| `warning` \| `neutral` | 없음(클래스 없이 기본 모양) | 색 4종. `info`이면 안의 첫 `svg` 아이콘을 `#i-info-fill`(채운 파란 원)로 자동 교체 | Variant |
| role | string | `alert` \| `status` 등 | `danger` · `warning` = `alert`, 그 밖 = `status` | 직접 주면 그 값 사용 | 없음(코드 자동) |
| children | slot | `svg` + `.iris-notice__body`(`__title` · `__desc`) + 오른쪽 버튼 | 없음 | 구조는 아래 6번 예시와 같게 | Slot · Text(제목, 설명) · Instance swap(아이콘) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

설명 글: 모든 Notice 14/400(`--text-role-label`). 홈 서류 띠(`iris-notice__desc--l`)는 전에 16/600이던 것을 14/400(색 `--color-text-primary`)으로 바꿈(v1.0.17a). Prop 변화 없음.

## 4. 동작 제어
값을 들고 있지 않음(보여주기만). 이벤트 없음 — 버튼은 안에 넣은 `Button`이 자기 onClick을 가짐. 꺼짐·읽기 전용·오류 상태 없음(오류 느낌은 `variant="danger"`). 닫기 버튼 동작은 쓰는 화면이 정함(확인 필요: 닫기 전용 Prop은 소스에 없음).

## 5. 쓰는 토큰
이 부품 CSS가 실제로 참조하는 CSS 변수(현재 이름). 원시 값 0. 새 Semantic 이름 대응은 `docs/token-decisions.md` 참고.
- `--color-notice-info-bg`
- `--color-notice-danger-bg`
- `--color-notice-warning-bg`
- `--color-notice-neutral-bg`
- `--color-action-primary`
- `--color-text-danger`
- `--color-text-warning`
- `--color-status-warning-text`
- `--color-status-danger-soft`
- `--color-text-primary`
- `--color-text-secondary`
- `--color-line-default`
- `--text-body-strong`(제목)
- `--text-label`(설명 = 14/400) · `--text-role-label`(홈 서류 띠 설명 `iris-notice__desc--l`)
- `--space-2` · 4 · 8 · 12 · 16 · 24
- `--radius-lg` · `--radius-xl`
- `--size-control-l`

## 6. 바른 예 · 반례
바른 예(index.html 323줄(경조사 상세). 줄임: 안의 3번째 줄 · 버튼 자리 생략.)
```html
<x-import component-from-global-scope="IRIS.Notice" variant="warning" class-name="iris-notice--detail"><svg><use href="#i-alert"></use></svg><div class="iris-notice__body"><div class="iris-notice__title">{{ d.wn0 }}</div><div class="iris-notice__desc">{{ d.wn1 }}</div></div></x-import>
```
반례
- `<div style="background:#FFF4E5">` 처럼 인라인 색으로 안내 상자를 직접 만들기(같은 부품 새로 만들기 + 원시 값)
- `box-style="margin-top:13px"` 같은 임의 여백(토큰 `var(--space-*)`만)
- 설명 글을 `font-size:13px`로 덮기(설명은 `--text-label` 14/400 고정)
- `.iris-notice__desc { color:red !important }` 덮어쓰기
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

## 7. 제대로 썼는지 확인하는 법
- [ ] `variant` 값이 4종 중 하나인가(안 쓰면 `neutral` 모양이 아님 → 의도한 것인지)
- [ ] 아이콘 `svg` + `.iris-notice__body` 구조를 지켰나(`info`는 아이콘이 자동 교체됨)
- [ ] 설명 글이 14/400(`--text-label`)이고 색·크기를 덮지 않았나
- [ ] 막힘 · 주의면 `role="alert"`가 자동으로 붙었나(직접 `role`을 줬다면 의도 확인)

## 8. 접근성
기본 `role`: `danger` · `warning` = `alert`, 나머지 = `status`(스크린리더가 바로 읽음). 키보드는 안 받음(안의 버튼만 Tab · Enter · Space). 아이콘은 장식이므로 읽는 이름은 제목 · 설명 글. 긴 글은 `.iris-notice__body`가 `min-width:0`이라 줄바꿈됨(말줄임 없음).

## 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Notice / Variant | Variant | `variant` | info · danger · warning · neutral |
| Title | Text | `.iris-notice__title` 안 글 | Prop 아님(자식 구조) |
| Description | Text | `.iris-notice__desc` 안 글 | Prop 아님. 14/400 |
| Icon | Instance swap | 안의 `svg` | `info`는 코드가 `#i-info-fill`로 교체 |
| Action | Slot | 오른쪽 버튼 자리 | Prop 아님(자식) |

일대일이 아닌 이유: 제목 · 설명 · 아이콘 · 버튼은 코드에서 Prop이 아니라 자식 요소라서 Figma 쪽 Text/Slot과 일대일이 아님.


## 변형 토큰 (2026-12-04 · 덮어쓰기 0)
바깥(화면 · 다른 부품)은 이 부품의 모양 속성을 직접 바꾸지 않고, 아래 토큰 값만 정합니다(부품 CSS가 읽음, `@property … inherits: false` — 그 요소에만 적용). 값을 안 정하면 오른쪽 기본값.
| 토큰 | 기본값 |
|---|---|
| `--notice-mt` | `0` |
| `--notice-mr` | `0` |
| `--notice-mb` | `0` |
| `--notice-ml` | `0` |

## 변경 기록
- 2026-12-04 v1.0.17a: 설명 글 14/400로 통일(홈 서류 띠 `iris-notice__desc--l` 16/600 → 14/400). Prop 변화 없음.
- 2026-12-04 v1.0.18i~q: 화면 · 다른 부품이 이 부품을 직접 칠하던 규칙을 없애고 위 변형 토큰 · 변형 클래스로 옮김(1600 화면 20곳 전후 사진 바뀐 점 0).
