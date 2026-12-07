/*! IRIS 부품 공통 (_core.js)
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/{focus-scope, dismissable-layer, with-interaction} · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: 포커스 가둠/되돌리기(FocusScope loop trapped), Esc 닫기(DismissableLayer), 방향키 이동(RovingFocusGroup), 제어/비제어 값.
 * 바꾼 것: 모양은 iris-components.css 클래스 + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 * 쓰는 법: 각 부품 파일은 IRIS_QUEUE에 등록하고, 이 파일이 IRIS.define으로 window.IRIS.<이름>을 만듭니다(불러오는 순서 상관없음).
 */
(function () {
  'use strict';
  var IRIS = window.IRIS = window.IRIS || {};
  IRIS.SPEC = IRIS.SPEC || {};
  IRIS.version = '1.0.7';
  function R() { return window.React; }
  function h() { var r = R(); return r.createElement.apply(r, arguments); }
  function cx() { var o = []; for (var i = 0; i < arguments.length; i++) { var a = arguments[i]; if (Array.isArray(a)) a = cx.apply(null, a); if (a) o.push(String(a)); } return o.join(' '); }
  function on(v) { return v === true || v === 'true'; }
  function style(s) {
    if (s == null || s === '') return undefined;
    if (typeof s === 'object') return s;
    var o = {}, n = 0;
    String(s).split(/;(?![^(]*\))/).forEach(function (d) {
      var i = d.indexOf(':'); if (i < 0) return;
      var k = d.slice(0, i).trim(), v = d.slice(i + 1).trim(); if (!k || v === '') return;
      if (k.slice(0, 2) !== '--') k = k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
      o[k] = v; n++;
    });
    return n ? o : undefined;
  }
  function cls(spec, p) {
    var out = [spec.base], k, v, en = spec.enums || {}, bo = spec.bools || {};
    for (k in en) { v = p[k] != null ? p[k] : (spec.defaults || {})[k]; if (v != null && en[k][v]) out.push(en[k][v]); }
    for (k in bo) if (on(p[k])) out.push(bo[k]);
    out.push(p.className);
    return cx(out) || undefined;
  }
  var OWN = ['as', 'className', 'boxStyle', 'children'];
  function omit(p, keys) { var o = {}; for (var k in p) if (keys.indexOf(k) < 0) o[k] = p[k]; return o; }
  function rest(spec, p, extra) { var o = omit(p, OWN.concat(Object.keys(spec.enums || {}), Object.keys(spec.bools || {}), extra || [])); for (var k in o) if (/^wrap[A-Z]/.test(k)) delete o[k]; return o; }
  /* 감싼 칸(label · span)에 붙일 속성: wrapOnClick · wrapRole · wrapId · wrapTabIndex · wrapData* · wrapAria* */
  function wrapExtra(p) { var o = {}, k, m; for (k in p) { if (k === 'wrapOnClick') o.onClick = p[k]; else if (k === 'wrapRole') o.role = p[k]; else if (k === 'wrapId') o.id = p[k]; else if (k === 'wrapTabIndex') o.tabIndex = p[k]; else if ((m = /^wrap(Data|Aria)([A-Z].*)$/.exec(k))) o[m[1].toLowerCase() + '-' + m[2].replace(/[A-Z]/g, function (c, i) { return (i ? '-' : '') + c.toLowerCase(); })] = p[k]; } return o; }
  function props(spec, p, extra) { var o = rest(spec, p, extra), c = cls(spec, p), st = style(p.boxStyle); if (c) o.className = c; if (st) o.style = st; return o; }
  function wrap(base, p) { var o = wrapExtra(p), c = cx(base, p.wrapClassName || p.className), st = style(p.boxStyle); if (c) o.className = c; if (st) o.style = st; return o; }
  function icon(href) { return h('svg', null, h('use', { href: href })); }
  function compose(a, b) { return function (e) { if (a) a(e); if (b && !(e && e.isPropagationStopped && e.isPropagationStopped() && b.respectStop)) b(e); }; }
  /* Button 계열: type="button", 꺼짐 = disabled + aria-disabled, loading = 누름 막기 + aria-busy (montage button/index.tsx) */
  function pressable(p, u, spec) {
    var o = props(spec, p, ['loading']), tag = p.as || spec.tag;
    if (tag === 'button' && o.type == null) o.type = 'button';
    if (on(p.disabled)) o['aria-disabled'] = true;
    if (on(p.loading)) { o['aria-busy'] = true; var stop = function (e) { e.preventDefault(); e.stopPropagation(); }; o.onClick = stop; o.onMouseDown = stop; o.onPointerDown = stop; }
    return h(tag, o, p.children);
  }
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function tabbables(el) { return [].slice.call(el.querySelectorAll(FOCUSABLE)).filter(function (n) { return n.getClientRects().length > 0; }); }
  /* FocusScope loop trapped: Tab · Shift+Tab이 창 안에서만 돎 */
  function trap(e, el) {
    if (e.key !== 'Tab' || !el) return;
    var f = tabbables(el); if (!f.length) { e.preventDefault(); el.focus(); return; }
    var a = document.activeElement, first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (a === first || a === el)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }
  /* 열 때 창으로 포커스, 닫을 때 연 버튼으로 되돌림 */
  function useScope(ref, active) {
    R().useEffect(function () {
      if (!active || !ref.current) return;
      var prev = document.activeElement, el = ref.current;
      if (!el.contains(document.activeElement)) el.focus({ preventScroll: true });
      return function () { if (prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true }); };
    }, [active]);
  }
  /* RovingFocusGroup: 방향키 · Home · End로 항목 사이 이동 (activate = 이동하면서 고름) */
  function rove(e, root, sel, o) {
    o = o || {};
    var pk = o.vertical ? 'ArrowUp' : 'ArrowLeft', nk = o.vertical ? 'ArrowDown' : 'ArrowRight';
    if ([pk, nk, 'Home', 'End'].indexOf(e.key) < 0 || !root) return;
    var items = [].slice.call(root.querySelectorAll(sel)).filter(function (b) { return !b.disabled; });
    if (!items.length) return;
    var i = items.indexOf(document.activeElement);
    var n = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : e.key === pk ? (i <= 0 ? items.length - 1 : i - 1) : (i < 0 || i === items.length - 1 ? 0 : i + 1);
    e.preventDefault(); items[n].focus(); if (o.activate) items[n].click();
  }
  var seq = 0;
  function useId(prefix) { var r = R().useRef(null); if (!r.current) { seq += 1; r.current = (prefix || 'iris') + '-' + seq; } return r.current; }
  /* Modal · BottomSheet 공통: role=dialog · aria-modal · Esc → onClose · 포커스 가둠/되돌리기 */
  function dialog(p, u, spec) {
    var ref = R().useRef(null); useScope(ref, true);
    var o = props(spec, p, ['onClose']); o.ref = ref;
    if (o.role == null) o.role = 'dialog';
    if (o['aria-modal'] == null) o['aria-modal'] = 'true';
    if (o.tabIndex == null) o.tabIndex = -1;
    o.onKeyDown = compose(p.onKeyDown, function (e) {
      if (e.key === 'Escape' && p.onClose) { e.stopPropagation(); p.onClose(e); return; }
      trap(e, ref.current);
    });
    return h(p.as || spec.tag, o, p.children);
  }
  /* Popover · Menu 공통: Esc → onClose (DismissableLayer) */
  function layer(p, u, spec, extra) {
    var o = props(spec, p, ['onClose'].concat(extra || []));
    if (p.onClose) o.onKeyDown = compose(p.onKeyDown, function (e) { if (e.key === 'Escape') { e.stopPropagation(); p.onClose(e); } });
    return o;
  }
  /* 체크 · 라디오 · 스위치 input: onCheckedChange(checked) 지원 (montage useControllableState) */
  function checkInput(o, p) {
    if (p.onCheckedChange) { var f = o.onChange; o.onChange = function (e) { if (f) f(e); p.onCheckedChange(e.target.checked); }; delete o.onCheckedChange; }
    /* v1.0.16f X01b: 글자 'false' · 'true'(템플릿 값)도 참/거짓으로 — input checked = aria-checked 늘 같게 */
    if (p.checked != null) { o.checked = on(p.checked) || p.checked === ''; if (!o.onChange) o.readOnly = true; }
    if (p.defaultChecked != null) o.defaultChecked = on(p.defaultChecked) || p.defaultChecked === '';
    return o;
  }
  var U = { R: R, h: h, cx: cx, wrapExtra: wrapExtra, on: on, style: style, cls: cls, omit: omit, rest: rest, props: props, wrap: wrap, icon: icon, compose: compose,
    pressable: pressable, trap: trap, useScope: useScope, rove: rove, useId: useId, dialog: dialog, layer: layer, checkInput: checkInput, tabbables: tabbables,
    BTN_SIZE: { large: 'iris-btn--l', medium: 'iris-btn--m', small: 'iris-btn--s', xsmall: 'iris-btn--xs' } };
  function setPath(path, C) { var parts = path.split('.'), o = IRIS; for (var i = 0; i < parts.length - 1; i++) { if (!o[parts[i]]) o[parts[i]] = {}; o = o[parts[i]]; } o[parts[parts.length - 1]] = C; }
  IRIS.define = function (path, spec, render) {
    IRIS.SPEC[path] = spec;
    var r = render || (spec.tag === 'button' ? pressable : null);
    var C = r ? function (p) { return r(p, U, spec); } : function (p) { return h(p.as || spec.tag, props(spec, p), p.children); };
    C.displayName = 'IRIS.' + path;
    var prev = path.split('.').reduce(function (o, k) { return o && o[k]; }, IRIS);
    if (prev && typeof prev === 'object') for (var k in prev) C[k] = prev[k];
    setPath(path, C);
    return C;
  };
  IRIS.util = U;
  var q = window.IRIS_QUEUE || [];
  window.IRIS_QUEUE = { push: function (f) { f(IRIS, U); } };
  for (var i = 0; i < q.length; i++) q[i](IRIS, U);
})();
