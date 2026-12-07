/*! IRIS 부품 · SearchField
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/search-field/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: 돋보기 아이콘 · 값 · onChange · Esc = onClear(있을 때)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-search) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('SearchField', { tag: 'span', base: 'iris-search' }, function (p, u, s) {
    var o = u.rest(s, p, ['icon', 'onClear', 'inputClassName']); if (p.inputClassName) o.className = p.inputClassName;
    if (p.onClear) o.onKeyDown = u.compose(p.onKeyDown, function (e) { if (e.key === 'Escape') { e.stopPropagation(); p.onClear(e); } });
    var w = u.wrapExtra(p), c = u.cls(s, p), st = u.style(p.boxStyle); if (c) w.className = c; if (st) w.style = st;
    return u.h(p.as || s.tag, w, u.icon(p.icon || '#i-search'), u.h('input', o), p.children);
  });
});
