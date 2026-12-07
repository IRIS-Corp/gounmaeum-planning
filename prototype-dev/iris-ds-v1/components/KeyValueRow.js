/*! IRIS 부품 · KeyValueRow (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 이름 · 값 줄(넓은 카드 = wide)
 * 모양: iris-components.css 클래스(.iris-kv, --wide) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('KeyValueRow', { tag: 'div', base: 'iris-kv', bools: { wide: 'iris-kv--wide', lined: 'iris-kv--lined' } });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 5개 */
  IRIS.define('KeyValueRow.Look', { tag: 'div', base: '', enums: { look: { '--chief': 'iris-kv--chief', '__chief-help': 'iris-kv__chief-help', '__chief-read': 'iris-kv__chief-read', '__chief-self': 'iris-kv__chief-self', '__co-hist': 'iris-kv__co-hist' } } });
});
