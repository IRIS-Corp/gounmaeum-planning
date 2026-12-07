/*! IRIS 부품 · RadioRow (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 창 안 '하나 고르기' 목록 줄(v3.9 화환 바꾸기 · 결제 수단 바꾸기). role="radio" · aria-checked · 꺼짐 aria-disabled(누르면 무시) · 묶음은 role="radiogroup" + 위아래 방향키.
 * 썸네일 변형(v1.0.18h DSFIX1 · thumb): 라디오 → 썸네일(children, aria-hidden) → 이름(label) · 설명(sub) → 설명 아래 보조 동작(actionLabel + onAction, 누르면 고름은 안 바뀜).
 *   보조 동작 버튼을 안에 두므로 줄은 div(role="radio") · Enter/Space = 고름. 쓰는 곳: 발송 설정 부고장 테마.
 * 모양: iris-components.css 클래스(.iris-rrow, .iris-rrow__dot, __name, __side, .is-off, .iris-rlist, .iris-rrow--thumb, __thumb, __act) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('RadioRow', { tag: 'button', base: 'iris-rrow', bools: { off: 'is-off' } }, function (p, u, s) {
    var on = u.on(p.checked), off = u.on(p.off), thumb = u.on(p.thumb), o = u.props(s, p, ['checked', 'side', 'badge', 'sub', 'thumb', 'label', 'actionLabel', 'actionAria', 'onAction']); if (p.sub && !thumb) o.className = u.cx(o.className, 'iris-rrow--sub');
    o.role = 'radio'; o['aria-checked'] = String(on); if (off) o['aria-disabled'] = 'true';
    o.tabIndex = on ? 0 : -1;
    if (off) o.onClick = function (e) { e.preventDefault(); };
    if (thumb) {
      o.className = u.cx(o.className, 'iris-rrow--thumb');
      var click = o.onClick;
      o.onKeyDown = u.compose(p.onKeyDown, function (e) { if (e.target !== e.currentTarget) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (click) click(e); } });
      var act = p.actionLabel ? u.h('span', { className: 'iris-rrow__act' }, u.h(IRIS.TextButton, { 'aria-label': p.actionAria, onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); if (p.onAction) p.onAction(e); } }, p.actionLabel)) : null;
      return u.h('div', o,
        u.h('span', { className: 'iris-rrow__dot' + (on ? ' is-on' : ''), 'aria-hidden': 'true' }),
        u.h('span', { className: 'iris-rrow__thumb', 'aria-hidden': 'true' }, p.children),
        u.h('span', { className: 'iris-rrow__main' }, u.h('span', { className: 'iris-rrow__name', 'aria-hidden': 'true' }, p.label), p.sub ? u.h('span', { className: 'iris-rrow__sub', 'aria-hidden': 'true' }, p.sub) : null, act));
    }
    o.type = 'button';
    return u.h(p.as || s.tag, o,
      u.h('span', { className: 'iris-rrow__dot' + (on ? ' is-on' : ''), 'aria-hidden': 'true' }),
      p.sub ? u.h('span', { className: 'iris-rrow__main' }, u.h('span', { className: 'iris-rrow__head' }, u.h('span', { className: 'iris-rrow__name' }, p.children), p.badge || null), u.h('span', { className: 'iris-rrow__sub' }, p.sub)) : u.h('span', { className: 'iris-rrow__name' }, p.children),
      p.sub ? null : (p.badge || null),
      p.side ? u.h('span', { className: 'iris-rrow__side' }, p.side) : null);
  });
  IRIS.define('RadioRow.List', { tag: 'div', base: 'iris-rlist' }, function (p, u, s) {
    var ref = u.R().useRef(null), o = u.props(s, p); o.ref = ref; if (o.role == null) o.role = 'radiogroup';
    o.onKeyDown = u.compose(p.onKeyDown, function (e) { u.rove(e, ref.current, '[role="radio"]:not([aria-disabled="true"])', { vertical: true, activate: true }); });
    return u.h(p.as || s.tag, o, p.children);
  });
});
