/*! IRIS 부품 · Rail (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: aside + aria-label · 켜진 도구 aria-pressed
 * 모양: iris-components.css 클래스(.iris-rail) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Rail', { tag: 'aside', base: 'iris-rail' });
  IRIS.define('Rail.Item', { tag: 'button', base: 'iris-rail__item' });   /* v1.0.18k OVR3: 줄 = 자기 클래스(.iris-rail__item) */
  IRIS.define('Rail.Sep', { tag: 'div', base: 'iris-rail__sep' }, function (p, u, s) { var o = u.props(s, p); if (o.role == null) o.role = 'separator'; return u.h(p.as || s.tag, o); });
});
