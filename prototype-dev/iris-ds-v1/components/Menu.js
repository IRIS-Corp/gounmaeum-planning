/*! IRIS 부품 · Menu
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/menu/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: 항목 role="menuitem"(menuitemradio도 됨) · 위아래 · Home · End로 이동 · Esc = onClose · 위험 항목(danger)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-menu, button.is-danger) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 * v1.0.9d: Menu 자체가 떠 있는 층 겉모양(흰 바탕 · 1px 선 · shadow-floating · 모서리 12 · 안쪽 4 · 최소 폭 160)을 가짐 — Popover로 감싸지 않고 단독으로 씀. 위치는 쓰는 곳 box-style.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  /* v1.0.20a FIX6 place="below-end": 누른 버튼 아래 · 오른쪽 끝 맞춤(4 띄움). 아래 보이는 칸이 모자라고 위에 들어가면 위로(is-up). 화면 인라인 위치 값 대신. */
  function clipBox(el) {
    var top = 0, bottom = window.innerHeight, n = el && el.parentElement;
    while (n && n !== document.body) { var cs = getComputedStyle(n); if (/(auto|scroll|hidden|clip)/.test(cs.overflowY)) { var r = n.getBoundingClientRect(); top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); } n = n.parentElement; }
    return { top: top, bottom: bottom };
  }
  IRIS.define('Menu', { tag: 'div', base: 'iris-menu', enums: { width: { s: 'iris-menu--s', m: 'iris-menu--m', l: 'iris-menu--l', xl: 'iris-menu--xl' }, place: { 'below-end': 'iris-menu--below-end' } } }, function (p, u, s) {
    var R = u.R(), ref = R.useRef(null), us = R.useState(false), up = us[0], setUp = us[1], o = u.layer(p, u, s); o.ref = ref;
    R.useLayoutEffect(function () {
      var m = ref.current; if (!p.place || !m || !m.offsetParent) return;
      var a = m.offsetParent.getBoundingClientRect(), h = m.offsetHeight, c = clipBox(m), gap = 4;
      var want = a.bottom + gap + h > c.bottom && a.top - gap - h >= c.top;
      if (want !== up) setUp(want);
    });
    if (up) o.className = u.cx(o.className, 'is-up');
    o.onKeyDown = u.compose(o.onKeyDown || p.onKeyDown, function (e) { u.rove(e, ref.current, '[role^="menuitem"]', { vertical: true }); });
    return u.h(p.as || s.tag, o, p.children);
  });
  /* v1.0.20b FIX6b stack = 항목 이름 + 아래 보조 글(.iris-menu__sub, 예: 꺼진 이유) · 꺼짐(disabled) = 흐린 글 · 올림 없음 */
  IRIS.define('Menu.Item', { tag: 'button', base: '', bools: { danger: 'is-danger', stack: 'iris-menu__item--stack' } }, function (p, u, s) {
    var q = Object.assign({}, p); if (q.role == null) q.role = 'menuitem'; return u.pressable(q, u, s);
  });
});
