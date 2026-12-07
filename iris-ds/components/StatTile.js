/*! IRIS 부품 · StatTile (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 누르는 요약 칸(button) · 이름 + 큰 숫자 + 오른쪽 그림(장식, alt="") · 숫자 0이면 그림 흐림(v3.9 0.4).
 *   정보형(as="div", 법인카드 요약 칸)은 누르지 않음 → type 없음(v1.0.18h DSFIX1: type은 태그가 button일 때만).
 * 모양: iris-components.css 클래스(.iris-stat, .iris-stat__label, .iris-stat__value, .iris-stat__img) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('StatTile', { tag: 'button', base: 'iris-stat' }, function (p, u, s) {
    var tag = p.as || s.tag, o = u.props(s, p, ['label', 'value', 'image']); if (tag === 'button') { if (o.type == null) o.type = 'button'; } else delete o.type;
    return u.h(tag, o, u.h('span', { className: 'iris-stat__label' }, p.label), u.h('span', { className: 'iris-stat__value iris-num' }, p.value), p.image ? u.h('img', { className: 'iris-stat__img' + (String(p.value) === '0' ? ' iris-stat__img--zero' : ''), src: p.image, alt: '' }) : null, p.children);
  });
});
