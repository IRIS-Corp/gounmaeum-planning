/*! IRIS 부품 · Timeline (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 기록 목록(ol) · 위가 최근
 * 모양: iris-components.css 클래스(.iris-timeline, .iris-timeline__item, __text, __time) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Timeline', { tag: 'ol', base: 'iris-timeline' });
  IRIS.define('Timeline.Item', { tag: 'li', base: 'iris-timeline__item' }, function (p, u, s) {
    var o = u.props(s, p, ['time']);
    return u.h(p.as || s.tag, o, u.h('span', { className: 'iris-timeline__text' }, p.children), u.h('span', { className: 'iris-timeline__time' }, p.time));
  });
  /* v1.0.19o CMP4: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-37). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 1개 */
  IRIS.define('Timeline.Look', { tag: 'div', base: '', enums: { look: { '__loglist-row': 'iris-timeline__loglist-row' } } });
});
