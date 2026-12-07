# Notice

> 분류 **4 카드 · 안내** · 소스 [`iris-ds/components/Notice.js`](../../iris-ds/components/Notice.js) · 계약 [`iris-ds/contracts/Notice.md`](../../iris-ds/contracts/Notice.md) · 쓰인 화면 23장 · 디자인 시스템 v1.0.20j

제목 + 설명 + 오른쪽 버튼 자리가 있는 안내 상자(SectionMessage). 화면 안에 계속 보이는 안내·주의·막힘 알림에 씁니다.

## 언제 쓰나
잠깐 떴다 사라지는 알림은 `Toast`, 비어 있는 화면 안내는 `EmptyState`, 처리할 일 묶음은 `TodoBox`. 같은 안내 상자를 `div`로 새로 만들지 않습니다.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<div>` · 기본 클래스 `iris-notice` · 공통 동작 `custom`

| 속성 | 값 → 붙는 클래스 |
|---|---|
| `variant` | `info` → `iris-notice--info` · `danger` → `iris-notice--danger` · `warning` → `iris-notice--warning` · `neutral` → `iris-notice--neutral` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `Notice.Look` (`<div>`) `look`: `iris-notice--draft-strip` · `iris-notice--auth` · `iris-notice--cd-warn`

소스 머리 설명(변경 기록 포함):

> 가져온 것: variant(4색) · role(막힘 · 주의 = alert, 그 밖 = status) · 아이콘 + 제목 + 설명 + 오른쪽 버튼 자리
> 더한 것: info 아이콘 = 채운 원(#i-info-fill · v3.9 circle-info-fill).
> 바꾼 것: 모양은 iris-components.css 클래스(.iris-notice, --info/--danger/--warning/--neutral) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| variant | enum | `info` \| `danger` \| `warning` \| `neutral` | 없음(클래스 없이 기본 모양) | 색 4종. `info`이면 안의 첫 `svg` 아이콘을 `#i-info-fill`(채운 파란 원)로 자동 교체 | Variant |
| role | string | `alert` \| `status` 등 | `danger` · `warning` = `alert`, 그 밖 = `status` | 직접 주면 그 값 사용 | 없음(코드 자동) |
| children | slot | `svg` + `.iris-notice__body`(`__title` · `__desc`) + 오른쪽 버튼 | 없음 | 구조는 아래 6번 예시와 같게 | Slot · Text(제목, 설명) · Instance swap(아이콘) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

설명 글: 모든 Notice 14/400(`--text-role-label`). 홈 서류 띠(`iris-notice__desc--l`)는 전에 16/600이던 것을 14/400(색 `--color-text-primary`)으로 바꿈(v1.0.17a). Prop 변화 없음.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/Notice.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.Notice">` (하위 부품은 `IRIS.Notice.Xxx`)
- 의존: _core(IRIS.define · u.props), 아이콘 스프라이트(`#i-alert` · `#i-excl-fill` 등), 필요하면 `Button` / `TextButton`(오른쪽 버튼 자리)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<div class="iris-notice iris-notice--info" role="status"><svg data-icon="i-info-fill"></svg><div class="iris-notice__body"><div class="iris-notice__desc">발인 일시를 넣으면 주문 마감을 알려 드려요</div></div></div>
```

### 6. 바른 예 · 반례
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

### 4. 동작 제어
값을 들고 있지 않음(보여주기만). 이벤트 없음 — 버튼은 안에 넣은 `Button`이 자기 onClick을 가짐. 꺼짐·읽기 전용·오류 상태 없음(오류 느낌은 `variant="danger"`). 닫기 버튼 동작은 쓰는 화면이 정함(확인 필요: 닫기 전용 Prop은 소스에 없음).

### 7. 제대로 썼는지 확인하는 법
- [ ] `variant` 값이 4종 중 하나인가(안 쓰면 `neutral` 모양이 아님 → 의도한 것인지)
- [ ] 아이콘 `svg` + `.iris-notice__body` 구조를 지켰나(`info`는 아이콘이 자동 교체됨)
- [ ] 설명 글이 14/400(`--text-label`)이고 색·크기를 덮지 않았나
- [ ] 막힘 · 주의면 `role="alert"`가 자동으로 붙었나(직접 `role`을 줬다면 의도 확인)

### 8. 접근성
기본 `role`: `danger` · `warning` = `alert`, 나머지 = `status`(스크린리더가 바로 읽음). 키보드는 안 받음(안의 버튼만 Tab · Enter · Space). 아이콘은 장식이므로 읽는 이름은 제목 · 설명 글. 긴 글은 `.iris-notice__body`가 `min-width:0`이라 줄바꿈됨(말줄임 없음).

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| Notice / Variant | Variant | `variant` | info · danger · warning · neutral |
| Title | Text | `.iris-notice__title` 안 글 | Prop 아님(자식 구조) |
| Description | Text | `.iris-notice__desc` 안 글 | Prop 아님. 14/400 |
| Icon | Instance swap | 안의 `svg` | `info`는 코드가 `#i-info-fill`로 교체 |
| Action | Slot | 오른쪽 버튼 자리 | Prop 아님(자식) |

일대일이 아닌 이유: 제목 · 설명 · 아이콘 · 버튼은 코드에서 Prop이 아니라 자식 요소라서 Figma 쪽 Text/Slot과 일대일이 아님.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-action-primary` | `#005EEB` |
| `--color-bg-subtle` | `#F7F7F8` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-notice-danger-bg` | `rgba(193, 23, 23, .08)` |
| `--color-notice-info-bg` | `rgba(0, 94, 235, .08)` |
| `--color-notice-neutral-bg` | `#F7F7F8` |
| `--color-notice-warning-bg` | `rgba(255, 146, 0, .10)` |
| `--color-status-danger-soft` | `rgba(193, 23, 23, .06)` |
| `--color-status-warning-text` | `#A85000` |
| `--color-text-danger` | `#C11717` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--color-text-warning` | `#A85000` |
| `--notice-body-flex` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-body-mw` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-desc-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-mb` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-ml` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-mr` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-mt` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--notice-title-color` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-lg` | `10px` |
| `--radius-md` | `8px` |
| `--radius-xl` | `12px` |
| `--size-control-l` | `48px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-role-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |

## 쓰인 화면

[모바일 · 홈(내 신청)](../../prototype/screens/m-01-home.html) · [모바일 · 홈(대표 · 신청 없음)](../../prototype/screens/m-01-home-admin.html) · [모바일 · 내 신청 상세](../../prototype/screens/m-02-my-detail.html) · [모바일 · 거래처 화환 상세](../../prototype/screens/m-04-flower-detail.html) · [모바일 · 설정(대표 · PC 안내)](../../prototype/screens/m-05-settings-admin.html) · [로그인 · 오류(등록 안 된 번호)](../../prototype/screens/pc-00-login-error.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [리포트](../../prototype/screens/pc-05-report.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-notice { display: flex; --notice-gap: var(--space-12); align-items: flex-start; border-radius: var(--radius-lg); padding: var(--space-16) }
.iris-notice { gap: var(--notice-gap); margin-top: var(--notice-mt, 0); margin-right: var(--notice-mr, 0); margin-bottom: var(--notice-mb, 0); margin-left: var(--notice-ml, 0) }
.iris-notice > svg { flex: none; width: 20px; height: 20px; margin-top: 2px }
.iris-notice__body { --notice-body-flex: 1 1 auto; --notice-body-mw: 0 }
.iris-notice__body { flex: var(--notice-body-flex); min-width: var(--notice-body-mw) }
.iris-notice__title { font: var(--text-body-strong) }
.iris-notice__title { color: var(--notice-title-color) }
.iris-notice__desc { font: var(--text-label); --notice-desc-color: var(--color-text-secondary); margin-top: var(--space-4) }
.iris-notice__desc { color: var(--notice-desc-color) }
.iris-notice__desc:first-child { margin: var(--space-2) 0 }
.iris-notice--info { background: var(--color-notice-info-bg) }
.iris-notice--info > svg { color: var(--color-action-primary) }
.iris-notice--danger { background: var(--color-notice-danger-bg) }
.iris-notice--danger > svg { color: var(--color-text-danger) }
.iris-notice--warning { background: var(--color-notice-warning-bg) }
.iris-notice--warning > svg { color: var(--color-text-warning) }
.iris-notice--neutral { background: var(--color-notice-neutral-bg) }
.iris-notice--neutral > svg { color: var(--color-text-secondary) }
.iris-notice.iris-notice--detail { --notice-gap: var(--space-8); --notice-mt: var(--space-12); --notice-mr: 0; --notice-mb: calc(var(--space-4) * -1); --notice-ml: 0 }
.iris-notice__warn { font: var(--text-body-strong); color: var(--color-text-warning); margin-top: var(--space-2) }
.iris-notice--draft-strip { border-radius: var(--radius-md); background: var(--color-bg-subtle); font: var(--text-label); color: var(--color-text-secondary) }
.iris-modal .iris-notice__desc { --iris-ls: normal }
.iris-split--side .iris-notice.iris-notice--detail { --notice-mt: var(--space-16) }
.iris-split--side .iris-notice--detail .iris-notice__title { --notice-title-color: var(--color-status-warning-text) }
.iris-split--side .iris-notice.iris-notice--detail { --notice-gap: var(--space-12) }
.iris-notice.iris-rp__need { --notice-mt: var(--space-16) }
.iris-notice.iris-rp__need { --btn-text-m: calc(var(--space-8) - 1px) 0 0 }
.iris-notice.iris-notice--auth { align-items: center }
.iris-notice.iris-notice--auth .iris-notice__desc { --notice-desc-color: var(--color-text-danger) }
.iris-notice.iris-cd__warn { align-items: center; min-height: var(--size-control-l) }
.iris-notice.iris-notice--cd-warn { border-radius: var(--radius-xl); background: var(--color-status-danger-soft) }
.iris-notice.iris-cd__warn > svg { margin-top: 0 }
.iris-vwdoc .iris-notice__body { --notice-body-flex: 1 1 auto; --notice-body-mw: 0 }
.iris-vwdoc .iris-notice__desc { --notice-desc-color: var(--color-text-primary) }
.iris-notice--compact { align-items: center; padding: var(--space-12) var(--space-16) }
.iris-notice--compact > svg { margin-top: 0 }
.iris-notice__desc.iris-notice__desc--l { font: var(--text-role-label); --notice-desc-color: var(--color-text-primary); margin: 0 }
.iris-notice.iris-notice--rule { padding: var(--space-24) 0 0; border-radius: 0; background: transparent; box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-notice--rule .iris-notice__title { font: var(--text-body-strong) }
```
