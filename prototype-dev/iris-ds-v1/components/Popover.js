/*! IRIS 부품 · Popover
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/popover/index.tsx · dismissable-layer/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: Esc = onClose · 바깥 누르면 닫힘(화면의 data-pop · data-pop-trigger 규칙) · role은 쓰는 곳이 정함(dialog · listbox · menu)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-popover, --filter/--period/--notice/--profile) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Popover', { tag: 'div', base: 'iris-popover', enums: { variant: { filter: 'iris-popover--filter', period: 'iris-popover--period', notice: 'iris-popover--notice', profile: 'iris-popover--profile', place: 'iris-popover--place' } }, bools: { padded: 'iris-popover--pad' } }, function (p, u, s) {
    return u.h(p.as || s.tag, u.layer(p, u, s), p.children);
  });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 6개 */
  IRIS.define('Popover.Look', { tag: 'div', base: '', enums: { look: { '--pf': 'iris-popover--pf', '__period-foot': 'iris-popover__period-foot', '__pf-ava': 'iris-popover__pf-ava', '__pf-item': 'iris-popover__pf-item', '__pf-row': 'iris-popover__pf-row', '__pf-sep': 'iris-popover__pf-sep' } } });
});
