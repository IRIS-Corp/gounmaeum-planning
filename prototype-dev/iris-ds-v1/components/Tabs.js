/*! IRIS 부품 · Tabs (원본 Tab)
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/tab/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: role="tablist" · tab · aria-selected · 고른 탭만 Tab 순서(tabIndex 0) · 방향키 · Home · End로 옮기며 고름
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-tabs, .iris-tab) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Tabs', { tag: 'div', base: 'iris-tabs' }, function (p, u, s) {
    var ref = u.R().useRef(null), o = u.props(s, p); o.ref = ref; if (o.role == null) o.role = 'tablist';
    o.onKeyDown = u.compose(p.onKeyDown, function (e) { u.rove(e, ref.current, '[role="tab"]', { activate: true }); });
    return u.h(p.as || s.tag, o, p.children);
  });
  IRIS.define('Tabs.Tab', { tag: 'button', base: 'iris-tab' }, function (p, u, s) {
    var q = Object.assign({}, p); if (q.role == null) q.role = 'tab';
    if (q.tabIndex == null && q['aria-selected'] != null) q.tabIndex = String(q['aria-selected']) === 'true' ? 0 : -1;
    return u.pressable(q, u, s);
  });
});
