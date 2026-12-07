# SideNav

> 분류 **6 화면 틀** · 소스 [`iris-ds/components/SideNav.js`](../../iris-ds/components/SideNav.js) · 계약 [`iris-ds/contracts/SideNav.md`](../../iris-ds/contracts/SideNav.md) · 쓰인 화면 62장 · 디자인 시스템 v1.0.20j

왼쪽 메뉴 `nav`. 메뉴 항목 · 섹션 이름 · 구분선 · 프로필 버튼 · 접힘 상태, 모바일 아래 탭 포함.

## 언제 쓰나
위 가로 띠는 `TopBar`, 오른쪽 도구는 `Rail`, 화면 안 탭은 `Tabs`.

## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)

- 태그 `<nav>` · 기본 클래스 `iris-snb` · 공통 동작 `없음`

| 켜고 끄는 속성 | 켜면 붙는 클래스 |
|---|---|
| `collapsed` | `iris-snb--collapsed` |

하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):

- `SideNav.Item` (`<button>`) 기본 `iris-nav-item`
- `SideNav.Section` (`<div>`) 기본 `iris-nav-section`
- `SideNav.Sep` (`<div>`) 기본 `iris-nav-sep`
- `SideNav.Profile` (`<button>`) 기본 `iris-profile`
- `SideNav.Mobile` (`<nav>`) 기본 `iris-m-tabbar`
- `SideNav.MobileItem` (`<button>`) 

소스 머리 설명(변경 기록 포함):

> 동작 · 접근성: nav + aria-label · 지금 메뉴 aria-current · 접힘(collapsed) · 회사 전환 · 프로필 · 모바일 아래 탭(Mobile)
> 모양: iris-components.css 클래스(.iris-snb, --collapsed, .iris-nav-item, .iris-nav-section, .iris-profile, .iris-m-tabbar) + IRIS 토큰만.

### 3. 속성 표
| Prop | 타입 | 넣을 수 있는 값 | 기본값 | 설명 | Figma 종류 |
|---|---|---|---|---|---|
| SideNav · collapsed | boolean | `true` \| `false` | `false` | 접힘(`iris-snb--collapsed`) | Boolean |
| SideNav.Item | — | `button`. `aria-current`(쓰는 쪽이 줌) |  | 메뉴 한 줄. 공통 Prop만 | Variant(selected 상태) |
| SideNav.Section | — |  |  | 섹션 이름 글 | Text |
| SideNav.Sep | — |  | role=`separator` 자동 | 구분선 | 없음 |
| SideNav.Profile | — | `button` |  | 계정 · 프로필 버튼 | Slot |
| SideNav.Mobile · MobileItem | — | `nav` · `button` |  | 모바일 아래 탭 | Variant(제안) |

공통: `as`(바탕 태그 바꾸기) · `className`(class-name) · `boxStyle`(box-style, 문자열 CSS 또는 객체) · `children`은 모든 부품 공통(_core.md 참고). 그 밖의 속성(aria-* · id · onClick 등)은 그대로 DOM에 전달됩니다.

## 쓰는 법

### 가져오는 곳
- 스크립트: `<script src="iris-ds/components/SideNav.js"></script>`
- 화면: `<x-import component-from-global-scope="IRIS.SideNav">` (하위 부품은 `IRIS.SideNav.Xxx`)
- 의존: _core, `Icon`, `CountBadge`(항목 오른쪽 숫자, 화면에서 사용)
- 모양: `iris-ds/iris-components.css` · `iris-ds/iris-tokens.css`
- 공통 규칙: [_core.md](../../iris-ds/contracts/_core.md)

### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)

```html
<nav aria-label="메뉴" class="iris-snb"><button class="iris-btn iris-btn--l iris-btn--primary iris-btn--block" type="button"><svg data-icon="i-plus"></svg>경조사 등록</button><button aria-current="page" class="iris-nav-item" type="button"><svg data-icon="i-home"></svg><span>홈</span><span class="iris-count">3</span></button><button class="iris-nav-item" type="button"><svg data-icon="i-cal"></svg><span>임직원 경조사</span><span class="iris-count iris-count--danger">2</span></button><button class="iris-nav-item" type="button"><svg data-icon="i-gift"></svg><span>거래처 화환 발송</span></button><button class="iris-nav-item" type="button"><svg data-icon="i-chart"></svg><span>리포트</span></button><div class="iris-nav-sep" role="separator"></div><div class="iris-nav-section">관리</div><button class="iris-nav-item" type="button"><svg data-icon="i-users"></svg><span>임직원</span></button><button class="iris-nav-item" type="button"><svg data-icon="i-building"></svg><span>거래처</span></button><button class="iris-nav-item" type="button"><svg data-icon="i-gear"></svg><span>설정</span></button><button class="iris-profile" type="button"><span class="iris-avatar">한</span><span class="iris-profile__text"><span class="iris-profile__name">한서연 팀장</span><span class="iris-profile__sub">대표 · 인사총무본부</span></span></button></nav>
```

### 6. 바른 예 · 반례
바른 예(index.html 96줄. 바깥은 79줄 `IRIS.SideNav aria-label="메뉴"`.)
```html
<x-import component-from-global-scope="IRIS.SideNav.Item" aria-current="{{ setNav.current }}" onClick="{{ setNav.go }}"><svg><use href="#i-gear"></use></svg><span>설정</span></x-import>
```
반례
- `<a style="color:#3366FF">` 로 메뉴 항목을 직접 만들기
- 지금 메뉴를 `class="active"` 로 직접 칠하기(`aria-current` 사용)
- 메뉴 폭을 `width:240px` 인라인으로 주기(`--layout-snb`)
- `.iris-nav-item[aria-current] { background:… !important }`
- 이 부품 CSS에 `!important`는 없음(전체 CSS 파일 주석에도 "!important 없음"). 덮어쓰기가 필요하면 부품 또는 토큰을 고침.

### 4. 동작 제어
값은 쓰는 쪽이 들고 있음: 지금 메뉴 = `aria-current`, 접힘 = `collapsed`. 이벤트: 각 `Item onClick`. 꺼짐 · 오류 없음(항목 `disabled`는 `Button` 계열 button 기본 속성으로 전달됨 — 확인 필요).

### 7. 제대로 썼는지 확인하는 법
- [ ] `nav`에 `aria-label`이 있나
- [ ] 지금 메뉴 하나에만 `aria-current`가 있나
- [ ] 구분선은 `SideNav.Sep`, 섹션 이름은 `SideNav.Section`인가
- [ ] 접힘은 `collapsed`로만 처리했나

### 8. 접근성
`nav` + `aria-label`, 지금 메뉴 `aria-current`. 항목은 `button`(Tab · Enter · Space). 방향키 이동은 소스에 없음 → 확인 필요. 접힘일 때 글자가 숨겨지므로 항목에 `aria-label` 필요(86줄 예). 긴 이름 말줄임 확인 필요.

### 9. Figma 속성 ↔ 코드 Prop 대응표
지금 원본은 Claude Design(이 프로젝트). 아래는 나중에 Figma 컴포넌트를 만들 때 쓸 이름 제안.
| Figma 이름(제안) | 종류 | 코드 Prop | 비고 |
|---|---|---|---|
| SideNav / Collapsed | Boolean | `collapsed` |  |
| NavItem / State | Variant | `aria-current` | Default · Selected(Prop 아님, 속성) |
| NavItem / Icon | Instance swap | 안의 `Icon` |  |
| NavItem / Label | Text | 안의 글 |  |

일대일이 아닌 이유: 선택 상태는 Prop이 아니라 `aria-current` 속성이라 Figma Variant와 일대일이 아님.

## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)

| 토큰 | 값 |
|---|---|
| `--color-bg-row-hover` | `#FAFAFB` |
| `--color-bg-surface` | `#FFFFFF` |
| `--color-fill-assistive` | `rgba(112, 115, 124, .12)` |
| `--color-fill-nav-selected` | `rgba(112, 115, 124, .10)` |
| `--color-line-default` | `rgba(112, 115, 124, .16)` |
| `--color-text-primary` | `#171719` |
| `--color-text-secondary` | `rgba(55, 56, 60, .74)` |
| `--font-weight-semibold` | `600` |
| `--layout-m-tabbar` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-snb` | `240px` |
| `--layout-snb-collapsed` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--layout-topbar` | `64px` |
| `--letter-spacing-body` | `-0.012em` |
| `--letter-spacing-caption` | `-0.004em` |
| `--letter-spacing-label` | `-0.008em` |
| `--motion-slow` | `220ms cubic-bezier(.2, 0, 0, 1)` |
| `--nav-dir` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-font` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-fw` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-gap` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-h` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-ic` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-justify` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-pad` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-pos` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-ta` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--nav-w` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--radius-lg` | `10px` |
| `--radius-sm` | `6px` |
| `--size-control-m` | `40px` |
| `--space-12` | `12px` |
| `--space-16` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-2` | `2px` |
| `--space-20` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-24` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-4` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--space-8` | `(iris-tokens.css에 없음 · 부품 지역 변수)` |
| `--text-body-strong` | `600 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-caption` | `600 12px/16px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label` | `400 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-label-strong` | `600 14px/20px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--text-nav` | `500 16px/24px "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif` |
| `--z-header` | `40` |

## 쓰인 화면

[오류 · 권한 없음(403)](../../prototype/screens/pc-00-err-403.html) · [오류 · 404](../../prototype/screens/pc-00-err-404.html) · [오류 · 500](../../prototype/screens/pc-00-err-500.html) · [오류 · 점검 중](../../prototype/screens/pc-00-err-maint.html) · [오류 · 네트워크 끊김](../../prototype/screens/pc-00-err-network.html) · [오류 · 로그인 만료](../../prototype/screens/pc-00-err-session.html) · [홈 · 대표](../../prototype/screens/pc-01-home.html) · [홈 · 일반(내 신청)](../../prototype/screens/pc-01-home-emp.html) · [홈 · 일반 · 빈 화면](../../prototype/screens/pc-01-home-emp-empty.html) · [홈 · 대표 · 빈 화면](../../prototype/screens/pc-01-home-empty.html) · [홈 · 첫 로그인(처음 설정)](../../prototype/screens/pc-01-home-first.html) · [승인 확인 창](../../prototype/screens/pc-02-approve.html) · [임직원 경조사 · 상세(승인 대기)](../../prototype/screens/pc-02-case-detail.html) · [임직원 경조사 · 크게 보기](../../prototype/screens/pc-02-case-full.html) · [임직원 경조사 · 처리 중 목록](../../prototype/screens/pc-02-cases.html) · [임직원 경조사 · 완료 목록](../../prototype/screens/pc-02-cases-done.html) · [서류 요청 창](../../prototype/screens/pc-02-doc-request.html) · [반려 창](../../prototype/screens/pc-02-reject.html) · [경조사 신청(일반) 1단계](../../prototype/screens/pc-03-apply1.html) · [내 신청 상세(일반)](../../prototype/screens/pc-03-my-detail.html) · [부고장 초안 수정 창](../../prototype/screens/pc-03-obit-edit.html) · [경조사 등록 · 확인 창](../../prototype/screens/pc-03-reg-confirm.html) · [경조사 등록 · 완료](../../prototype/screens/pc-03-reg-done.html) · [경조사 등록 1단계 · 빈 칸](../../prototype/screens/pc-03-reg1.html) · [경조사 등록 1단계 · 다 채움(부고)](../../prototype/screens/pc-03-reg1-filled.html) · [경조사 등록 1단계 · 장례식장 검색 결과](../../prototype/screens/pc-03-reg1-place.html) · [경조사 등록 1단계 · 결혼](../../prototype/screens/pc-03-reg1-wedding.html) · [경조사 등록 2단계 · 보낼 것 · 결제](../../prototype/screens/pc-03-reg2.html) · [주소 검색 창](../../prototype/screens/pc-04-address.html) · [거래처 화환 발송 · 처리 중 + 상세](../../prototype/screens/pc-04-flowers.html) · [거래처 화환 발송 · 완료](../../prototype/screens/pc-04-flowers-done.html) · [거래처 화환 발송 · 일반(내 요청)](../../prototype/screens/pc-04-flowers-emp.html) · [화환 보내기 1단계 · 근조](../../prototype/screens/pc-04-send1.html) · [화환 보내기 1단계 · 축하(배송 주소)](../../prototype/screens/pc-04-send1-wedding.html) · [활동 로그](../../prototype/screens/pc-05-activity.html) · [결제 내역](../../prototype/screens/pc-05-payments.html) · [리포트](../../prototype/screens/pc-05-report.html) · [임직원 등록 창](../../prototype/screens/pc-06-employee-add.html) · [임직원 상세](../../prototype/screens/pc-06-employee-detail.html) · [임직원 목록](../../prototype/screens/pc-06-employees.html) · [거래처 상세](../../prototype/screens/pc-06-partner-detail.html) · [거래처 정보 수정 창](../../prototype/screens/pc-06-partner-edit.html) · [거래처 목록](../../prototype/screens/pc-06-partners.html) · [설정 · 법인카드](../../prototype/screens/pc-07-card.html) · [설정 · 법인카드 ⋯ 메뉴](../../prototype/screens/pc-07-card-menu.html) · [설정 · 회사 정보](../../prototype/screens/pc-07-company.html) · [설정 · 일반(보기만)](../../prototype/screens/pc-07-emp.html) · [설정 · 조직](../../prototype/screens/pc-07-org.html) · [설정 · 조직 · 본부 상세](../../prototype/screens/pc-07-org-detail.html) · [설정 · 권한](../../prototype/screens/pc-07-perm.html) · [설정 · 복지 정책](../../prototype/screens/pc-07-policy.html) · [설정 · 복지 정책 수정 중](../../prototype/screens/pc-07-policy-edit.html) · [설정 · 발송 설정](../../prototype/screens/pc-07-send.html) · [캘린더 · 날짜 일정](../../prototype/screens/pc-08-calendar.html) · [가이드 패널](../../prototype/screens/pc-08-guide.html) · [로그아웃 확인 창](../../prototype/screens/pc-08-logout.html) · [알림 패널](../../prototype/screens/pc-08-notifications.html) · [프로필 창](../../prototype/screens/pc-08-profile.html) · [전체 찾기 결과](../../prototype/screens/pc-08-search.html) · [튜토리얼 1/3](../../prototype/screens/pc-08-tutorial-1.html) · [튜토리얼 2/3](../../prototype/screens/pc-08-tutorial-2.html) · [튜토리얼 3/3](../../prototype/screens/pc-08-tutorial-3.html)

## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)

```css
.iris-snb--collapsed .iris-count { --count-line: 0 0 0 2px var(--color-bg-surface) }
.iris-snb { width: var(--layout-snb); height: 100%; display: flex; flex-direction: column; background: var(--color-bg-surface); box-shadow: inset -1px 0 0 var(--color-line-default); transition: width var(--motion-slow); overflow-y: auto }
.iris-snb__body { flex: 1 1 auto; display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-16) var(--space-12) var(--space-8) }
.iris-snb__cta { margin-bottom: var(--space-12); flex: none }
.iris-snb__foot { flex: none; padding: var(--space-8) var(--space-16) var(--space-4) }
.iris-snb__prof { flex: none; padding: var(--space-12); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-nav-sep { flex: none; height: 1px; margin: var(--space-4) 0; background: var(--color-line-default) }
.iris-nav-item { display: flex; align-items: center; --nav-gap: var(--space-12); --nav-h: var(--size-control-m); --nav-pad: 0 var(--space-8); border: 0; border-radius: var(--radius-sm); background: transparent; --nav-font: var(--text-nav); --nav-fw: 500; color: var(--color-text-secondary); cursor: pointer; --nav-ta: left; --nav-w: 100%; flex: none }
.iris-nav-item { width: var(--nav-w, auto); height: var(--nav-h); flex-direction: var(--nav-dir, row); justify-content: var(--nav-justify, normal); gap: var(--nav-gap); padding: var(--nav-pad); font: var(--nav-font); font-weight: var(--nav-fw); text-align: var(--nav-ta); position: var(--nav-pos, static) }
.iris-nav-item svg { --nav-ic: 20px; width: var(--nav-ic); height: var(--nav-ic); flex: none }
.iris-nav-item > span:first-of-type { flex: 1 1 auto }
.iris-nav-item:hover { background: var(--color-bg-row-hover) }
.iris-nav-item[aria-current="page"] { background: var(--color-fill-assistive); --nav-fw: var(--font-weight-semibold); color: var(--color-text-primary) }
.iris-nav-section { flex: none; height: 32px; display: flex; align-items: flex-end; padding: var(--space-12) var(--space-8) var(--space-4); font: var(--text-caption); color: var(--color-text-secondary) }
.iris-snb--collapsed { width: var(--layout-snb-collapsed); padding: var(--space-12) var(--space-4) }
.iris-snb--collapsed .iris-nav-item { --nav-w: 64px; --nav-h: 56px; --nav-dir: column; --nav-justify: center; --nav-gap: var(--space-2); --nav-pad: 0; --nav-font: var(--text-caption); --nav-fw: 600; --nav-ta: center; --nav-pos: relative }
.iris-snb--collapsed .iris-nav-item svg { --nav-ic: 24px }
.iris-snb--collapsed .iris-count { --count-pos: absolute; --count-top: 4px; --count-left: 36px }
.iris-snb__company { flex: none; display: flex; align-items: center; gap: var(--space-8); height: var(--layout-topbar); padding: 0 var(--space-20); border: 0; border-radius: 0; background: transparent; box-shadow: inset 0 -1px 0 var(--color-line-default); font: var(--text-body-strong); color: var(--color-text-primary); cursor: pointer; width: 100%; text-align: left }
.iris-snb__name { flex: 1 1 auto; min-width: 0 }
.iris-snb__company .iris-snb__logo { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: var(--radius-sm); background: var(--color-line-default); font: var(--text-label-strong) }
.iris-snb__company:hover, .iris-profile:hover { background: var(--color-bg-row-hover) }
.iris-profile { display: flex; align-items: center; gap: var(--space-12); height: 56px; padding: 0 var(--space-12); border: 0; border-radius: var(--radius-lg); background: transparent; width: 100%; text-align: left; cursor: pointer }
.iris-profile > svg { color: var(--color-text-secondary); flex: none }
.iris-profile__text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column }
.iris-profile__text > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
.iris-profile[aria-expanded="true"] { background: var(--color-fill-nav-selected) }
.iris-profile__name { font: var(--text-label-strong); color: var(--color-text-primary) }
.iris-profile__sub { font: var(--text-label); color: var(--color-text-secondary) }
.iris-snb--collapsed .iris-snb__cta { align-self: center }
.iris-m-tabbar { position: sticky; bottom: 0; z-index: var(--z-header); display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; height: calc(var(--layout-m-tabbar) + env(safe-area-inset-bottom)); padding-bottom: env(safe-area-inset-bottom); background: var(--color-bg-surface); box-shadow: inset 0 1px 0 var(--color-line-default) }
.iris-m-tabbar button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-2); border: 0; background: transparent; font: var(--text-caption); font-weight: 500; color: var(--color-text-secondary); cursor: pointer }
.iris-m-tabbar button svg { width: 24px; height: 24px }
.iris-m-tabbar button[aria-current="page"] { color: var(--color-text-primary); font-weight: 600 }
.iris-snb__cta svg { width: 16px; height: 16px }
.iris-row__title, .iris-t-heading, .iris-t-body-strong, .iris-snb__company, .iris-calpanel__head h2 { --iris-ls: var(--letter-spacing-body) }
.iris-count, .iris-nav-section { --iris-ls: var(--letter-spacing-caption) }
.iris-nav-item, .iris-snb__company .iris-snb__logo { --iris-ls: var(--letter-spacing-label) }
.iris-snb__company .iris-snb__logo { line-height: var(--space-24) }
.iris-profile__sub, .iris-calpanel__legend, .iris-cal-grid--panel .dow, .iris-rail { --iris-ls: var(--letter-spacing-caption) }
```
