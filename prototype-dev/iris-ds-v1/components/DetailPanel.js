/*! IRIS 부품 · DetailPanel (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: section + aria-label · 붙박이(fixed) · 상자형(boxes)
 * 모양: iris-components.css 클래스(.iris-panel, --fixed, --boxes) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('DetailPanel', { tag: 'section', base: 'iris-panel', bools: { fixed: 'iris-panel--fixed', boxes: 'iris-panel--boxes' } });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 2개 */
  IRIS.define('DetailPanel.Look', { tag: 'div', base: '', enums: { look: { '__pfull-v': 'iris-panel__pfull-v', '__ppane-prop': 'iris-panel__ppane-prop' } } });
});
