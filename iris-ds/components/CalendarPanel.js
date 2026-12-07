/*! IRIS 부품 · CalendarPanel (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: aside + aria-label · 날짜 아래 점(부고 kind="obit" · 경사)
 * 모양: iris-components.css 클래스(.iris-cal-dots, .iris-cal-dot, --obit (날짜 칸은 DatePicker.Grid · Day)) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('CalendarPanel', { tag: 'aside', base: 'iris-calpanel' });
  IRIS.define('CalendarPanel.Dots', { tag: 'span', base: 'iris-cal-dots' });
  IRIS.define('CalendarPanel.Dot', { tag: 'i', base: 'iris-cal-dot', enums: { kind: { obit: 'iris-cal-dot--obit' }, size: { large: 'iris-cal-dot--l' } } });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 1개 */
  IRIS.define('CalendarPanel.Look', { tag: 'div', base: '', enums: { look: { '--calev': 'iris-calpanel--calev' } } });
});
