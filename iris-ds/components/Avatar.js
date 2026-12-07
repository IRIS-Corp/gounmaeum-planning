/*! IRIS 부품 · Avatar (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 이니셜 · 크기(large)
 * 모양: iris-components.css 클래스(.iris-avatar, --l) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Avatar', { tag: 'span', base: 'iris-avatar', enums: { size: { large: 'iris-avatar--l' } } });
});
