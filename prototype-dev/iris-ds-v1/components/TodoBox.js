/*! IRIS 부품 · TodoBox (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: '처리할 일 n' 상자 · role=group + 제목 연결(aria-labelledby) · 막힘(danger) / 주의(warning) 바탕
 * 모양: iris-components.css 클래스(.iris-todobox, --danger, --warning, .iris-todobox__title) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('TodoBox', { tag: 'div', base: 'iris-todobox', enums: { tone: { danger: 'iris-todobox--danger', warning: 'iris-todobox--warning', neutral: 'iris-todobox--neutral' } } }, function (p, u, s) {
    var id = u.useId('iris-todo'), o = u.props(s, p, ['title']); if (o.role == null) o.role = 'group'; o['aria-labelledby'] = id;
    return u.h(p.as || s.tag, o, u.h('div', { className: 'iris-todobox__title', id: id }, u.h('svg', null, u.h('use', { href: '#i-alert-fill' })), p.title), u.h('div', { className: 'iris-list' }, p.children));
  });
});
