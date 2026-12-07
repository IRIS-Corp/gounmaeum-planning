/*! IRIS 부품 · DatePicker (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 날짜 층 Esc = onClose · 날짜 칸 방향키(좌우 하루 · 위아래 한 주) · 다른 달 칸 건너뜀
 * 모양: iris-components.css 클래스(.iris-popover--date, .iris-cal-grid, .iris-day, 변형 .iris-day--grid/--panel/--range, .is-other/.is-sun/.is-today/.is-edge/.is-in-range) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('DatePicker', { tag: 'div', base: 'iris-popover iris-popover--date' }, function (p, u, s) { return u.h(p.as || s.tag, u.layer(p, u, s), p.children); });
  /* v1.0.18o OVR7: 판이 칸에 종류를 알려 줌 → 칸 변형(.iris-day--grid · --panel · --range). 판 안에서 칸 모양을 바꾸지 않음 */
  /* React가 늦게 올라와도 되도록 처음 쓸 때 만든다 */
  var GridCtx = null; function gridCtx() { return GridCtx || (GridCtx = u.R().createContext(null)); }
  IRIS.define('DatePicker.Grid', { tag: 'div', base: 'iris-cal-grid', bools: { panel: 'iris-cal-grid--panel', range: 'iris-cal-grid--range' } }, function (p, u, s) {
    var ref = u.R().useRef(null), o = u.props(s, p); o.ref = ref;
    o.onKeyDown = u.compose(p.onKeyDown, function (e) {
      var d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!d || !ref.current) return;
      var b = [].slice.call(ref.current.querySelectorAll('button.iris-day')), i = b.indexOf(document.activeElement); if (i < 0) return;
      var j = i + d; while (j >= 0 && j < b.length && b[j].classList.contains('is-other')) j += d > 0 ? 1 : -1;
      if (j < 0 || j >= b.length) return; e.preventDefault(); b[j].focus();
    });
    var mode = u.on(p.panel) ? 'panel' : u.on(p.range) ? 'range' : 'grid';
    return u.h(p.as || s.tag, o, u.h(gridCtx().Provider, { value: mode }, p.children));
  });
  IRIS.define('DatePicker.Day', { tag: 'button', base: 'iris-day', bools: { other: 'is-other', sun: 'is-sun', today: 'is-today', edge: 'is-edge', inRange: 'is-in-range', rangeStart: 'is-range-start', rangeEnd: 'is-range-end', picked: 'is-picked' } }, function (p, u, s) {
    var mode = u.R().useContext(gridCtx()), q = p;
    if (mode) { q = {}; for (var k in p) q[k] = p[k]; q.className = u.cx(p.className, 'iris-day--grid', mode !== 'grid' && 'iris-day--' + mode); }
    return u.pressable(q, u, s);
  });
});
