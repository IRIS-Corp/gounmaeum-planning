/*! IRIS 부품 · Tooltip
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/tooltip/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: role="tooltip" · 대상에 aria-describedby 연결 · 올림/포커스 때 보임 · 아래로(placement="bottom")
 * 더한 것: truncated — 대상 글이 실제로 잘렸을 때만 보임(올릴 때 잼).
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-tooltip, .iris-tip-host, .is-below) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Tooltip', { tag: 'span', base: 'iris-tooltip' }, function (p, u, s) {
    var id = u.useId('iris-tip'), o = u.props(s, p); if (o.role == null) o.role = 'tooltip'; if (o.id == null) o.id = id;
    return u.h(p.as || s.tag, o, p.children);
  });
  /* v1.0.10u truncated: 대상 글이 실제로 잘렸을 때만(올릴 때 scrollWidth > clientWidth) 보임 */
  IRIS.define('Tooltip.Host', { tag: 'span', base: 'iris-tip-host', enums: { placement: { bottom: 'is-below' } }, bools: { block: 'iris-tip-host--block' } }, function (p, u, s) {
    var ref = u.R().useRef(null), o = u.props(s, p, ['truncated']); o.ref = ref;
    if (u.on(p.truncated)) {
      if (o.className) o.className += ' is-full'; else o.className = 'iris-tip-host is-full';
      o.onMouseEnter = u.compose(p.onMouseEnter, function () { var el = ref.current; if (!el) return; var t = null; for (var i = 0; i < el.children.length; i++) { var c = el.children[i]; if (c.classList.contains('sc-host-x') && c.firstElementChild) c = c.firstElementChild; if (!c.classList.contains('iris-tooltip')) { t = c; break; } } el.classList.toggle('is-full', !(t && t.scrollWidth > t.clientWidth + 1)); });
    }
    u.R().useEffect(function () {
      var el = ref.current; if (!el) return;
      var tip = null, trg = null;
      for (var i = 0; i < el.children.length; i++) { var c = el.children[i]; if (c.classList.contains('sc-host-x') && c.firstElementChild) c = c.firstElementChild; if (c.classList.contains('iris-tooltip')) tip = tip || c; else trg = trg || c; }
      if (trg && trg.tagName === 'LABEL') trg = trg.querySelector('input') || trg;
      if (tip && trg && tip.id) trg.setAttribute('aria-describedby', tip.id); else if (trg) trg.removeAttribute('aria-describedby');
    });
    return u.h(p.as || s.tag, o, p.children);
  });
});
