/*! IRIS 부품 · ProgressBar (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: role="progressbar" · aria-valuenow(0~100) · 두꺼움(thick) · 넘침(over)
 * 모양: iris-components.css 클래스(.iris-progress, --thick, --over) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('ProgressBar', { tag: 'div', base: 'iris-progress', bools: { thick: 'iris-progress--thick', over: 'iris-progress--over' } }, function (p, u, s) {
    var o = u.props(s, p, ['value']); if (o.role == null) o.role = 'progressbar';
    var n = parseFloat(p.value); if (!isNaN(n)) { o['aria-valuemin'] = 0; o['aria-valuemax'] = 100; o['aria-valuenow'] = Math.round(n); }
    return u.h(p.as || s.tag, o, u.h('i', p.value != null && p.value !== '' ? { style: { width: p.value } } : null), p.children);
  });
});
