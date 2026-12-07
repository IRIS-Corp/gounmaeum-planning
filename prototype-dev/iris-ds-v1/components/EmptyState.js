/*! IRIS 부품 · EmptyState (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 아이콘 · 제목 · 설명 · 버튼 하나 자리
 * 모양: iris-components.css 클래스(.iris-empty) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('EmptyState', { tag: 'div', base: 'iris-empty' });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 1개 */
  IRIS.define('EmptyState.Look', { tag: 'div', base: '', enums: { look: { '--fl-photoempty': 'iris-empty--fl-photoempty' } } });
});
