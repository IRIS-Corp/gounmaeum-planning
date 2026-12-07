/*! IRIS 부품 · Select
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/select/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: 고른 값 · onChange · disabled · 왼쪽 아이콘
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-select, .iris-input-wrap, .iris-menu) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 * v1.0.15g(개선 P03c): 줄 = v3.9 시간 목록(48 · 안쪽 12 · r10 · 목록 안쪽 8 · 고른 줄 = 회색 .08 + 500 + 체크 24 · 빈 값 안내 줄 없음).
 * v1.0.15f(개선 P03b): 펼침 목록 = 직접 그린 목록(떠 있는 층 공통 .iris-menu). 칸 = button role=combobox, 목록 = role=listbox/option.
 *   <option> 자식은 숨긴 기본 select에 그대로 두고(값 · onChange 원본), 고르면 그 select에 change를 보내 onChange가 지금과 같은 e.target.value로 불림.
 *   키보드: Enter · Space · ↓ · ↑ 열기 / ↑↓ · Home · End 이동 / Enter · Space 고르기 / Esc 닫고 칸에 포커스 / Tab 닫힘 / 바깥 누르면 닫힘.
 *   아래 자리가 모자라면 위로 열림(가장 가까운 잘리는 부모 · 화면 기준 — 폰 틀 · 창 안에서도 밖으로 안 나감).
 * v1.0.19y TIME1: 값이 비어 안내 글(value='' 첫 줄)이 보일 때 = .iris-sel__val--ph(자리표시 색 · TextField 자리표시와 같음) · 고르면 검정
 * v1.0.19n: 왼쪽 아이콘 감싼 칸 = .iris-sel--icon · plain(화살표 없음) = .iris-select--plain
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  var NATIVE = ['value', 'defaultValue', 'onChange', 'name', 'required', 'form'];
  /* v1.0.15g: 빈 값(value='') 안내 줄은 목록에 넣지 않음 · 값이 없으면 고른 줄 없음 (v3.9 시간 목록) */
  function readOpts(sel) {
    if (!sel) return { list: [], idx: -1 };
    var all = [].slice.call(sel.options), list = [], idx = -1;
    all.forEach(function (o, i) { if (o.value === '') return; if (i === sel.selectedIndex) idx = list.length; list.push({ v: o.value, t: o.text, d: o.disabled }); });
    return { list: list, idx: idx, ph: all.length && all[0].value === '' ? all[0].text : '' };
  }
  function clipBox(el) {
    var top = 0, bottom = window.innerHeight, n = el.parentElement;
    while (n && n !== document.body) {
      var cs = getComputedStyle(n);
      if (/(auto|scroll|hidden|clip)/.test(cs.overflowY + cs.overflow)) { var r = n.getBoundingClientRect(); top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); }
      n = n.parentElement;
    }
    return { top: top, bottom: bottom };
  }
  IRIS.define('Select', { tag: 'select', base: 'iris-select' }, function (p, u, s) {
    var R = u.R(), nat = R.useRef(null), btn = R.useRef(null), box = R.useRef(null), pop = R.useRef(null);
    var id = u.useId ? u.useId('iris-sel') : R.useRef('iris-sel-' + Math.random().toString(36).slice(2, 8)).current;
    var st = R.useState({ list: [], idx: -1 }), data = st[0], setData = st[1];
    var os = R.useState(false), open = os[0], setOpen = os[1];
    var as = R.useState(-1), act = as[0], setAct = as[1];
    var us = R.useState(false), up = us[0], setUp = us[1];
    R.useLayoutEffect(function () {
      var d = readOpts(nat.current);
      if (JSON.stringify(d) !== JSON.stringify(data)) setData(d);
    });
    R.useLayoutEffect(function () {
      if (!open || !pop.current || !btn.current) return;
      var b = btn.current.getBoundingClientRect(), h = pop.current.offsetHeight, c = clipBox(box.current);
      setUp(b.bottom + 4 + h > c.bottom && b.top - 4 - h >= c.top);
      var a = pop.current.querySelector('[data-act="1"]');
      if (a) { var pr = pop.current; if (a.offsetTop < pr.scrollTop) pr.scrollTop = a.offsetTop; else if (a.offsetTop + a.offsetHeight > pr.scrollTop + pr.clientHeight) pr.scrollTop = a.offsetTop + a.offsetHeight - pr.clientHeight; }
    }, [open, act]);
    R.useEffect(function () {
      if (!open) return;
      function down(e) { if (box.current && !box.current.contains(e.target)) setOpen(false); }
      document.addEventListener('mousedown', down, true);
      return function () { document.removeEventListener('mousedown', down, true); };
    }, [open]);
    var list = data.list, dis = u.on(p.disabled);
    function step(from, dir) { var i = from; for (var n = 0; n < list.length; n++) { i = (i + dir + list.length) % list.length; if (!list[i].d) return i; } return from; }
    function first() { for (var i = 0; i < list.length; i++) if (!list[i].d) return i; return -1; }
    function last() { for (var i = list.length - 1; i >= 0; i--) if (!list[i].d) return i; return -1; }
    function show() { if (dis || !list.length) return; setAct(data.idx >= 0 && !list[data.idx].d ? data.idx : first()); setOpen(true); }
    function pick(i) {
      var o = list[i], sel = nat.current; setOpen(false);
      if (!o || o.d || !sel) return;
      if (sel.value !== o.v) {
        var setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set; setter.call(sel, o.v);
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        setData(readOpts(sel));
      }
      if (btn.current) btn.current.focus({ preventScroll: true });
    }
    function key(e) {
      var k = e.key;
      if (!open) { if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') { e.preventDefault(); show(); } return; }
      if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); return; }
      if (k === 'Tab') { setOpen(false); return; }
      if (k === 'ArrowDown') { e.preventDefault(); setAct(step(act, 1)); }
      else if (k === 'ArrowUp') { e.preventDefault(); setAct(step(act < 0 ? 0 : act, -1)); }
      else if (k === 'Home') { e.preventDefault(); setAct(first()); }
      else if (k === 'End') { e.preventDefault(); setAct(last()); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); pick(act); }
    }
    var all = u.rest(s, p, ['leadingIcon', 'invalid', 'wrapClassName', 'inputClassName', 'inputStyle', 'plain']), no = { ref: nat, hidden: true, tabIndex: -1, 'aria-hidden': true, className: 'iris-sel__native' }, bo = {}, k;
    for (k in all) { if (NATIVE.indexOf(k) >= 0) no[k] = all[k]; else bo[k] = all[k]; }
    if (no.value != null && !no.onChange) no.onChange = function () {};
    var c = u.cx('iris-select', 'iris-sel__btn', u.on(p.plain) && 'iris-select--plain', p.inputClassName || (p.leadingIcon ? undefined : p.className));
    bo.className = c; bo.type = 'button'; bo.ref = btn; bo.role = 'combobox';
    bo['aria-haspopup'] = 'listbox'; bo['aria-expanded'] = open ? 'true' : 'false'; bo['aria-controls'] = id + '-list';
    if (open && act >= 0) bo['aria-activedescendant'] = id + '-o' + act;
    if (u.on(p.invalid) || all['aria-invalid'] === true || all['aria-invalid'] === 'true') bo['aria-invalid'] = 'true';
    if (dis) bo.disabled = true;
    bo.onClick = u.compose(all.onClick, function () { if (open) setOpen(false); else show(); });
    bo.onKeyDown = u.compose(all.onKeyDown, key);
    if (p.leadingIcon) { var is = u.style(p.inputStyle); if (is) bo.style = is; } else { var bs = u.style(p.boxStyle); if (bs) bo.style = bs; }
    var cur = data.idx >= 0 && list[data.idx] ? list[data.idx].t : (data.ph || '');
    var listEl = open ? u.h('div', { ref: pop, id: id + '-list', role: 'listbox', className: u.cx('iris-menu', 'iris-menu--select', 'iris-sel__pop', up && 'is-up'), 'aria-label': all['aria-label'] },
      list.map(function (o, i) {
        return u.h('div', { key: i, id: id + '-o' + i, role: 'option', 'aria-selected': i === data.idx ? 'true' : 'false', 'aria-disabled': o.d ? 'true' : undefined, 'data-act': i === act ? '1' : undefined,
          className: u.cx('iris-sel__opt', i === act && 'is-active', i === data.idx && 'is-selected'),
          onMouseDown: function (e) { e.preventDefault(); }, onMouseEnter: function () { if (!o.d) setAct(i); }, onClick: function () { pick(i); } },
          u.h('span', { className: 'iris-sel__optt' }, o.t), i === data.idx ? u.h('svg', { className: 'iris-sel__ck', 'aria-hidden': 'true' }, u.h('use', { href: '#i-check' })) : null);
      })) : null;
    var inner = [u.h('select', Object.assign({ key: 'n' }, no), p.children)];
    if (p.leadingIcon) inner.push(u.h('svg', { key: 'i' }, u.h('use', { href: p.leadingIcon })));
    inner.push(u.h('button', Object.assign({ key: 'b' }, bo), u.h('span', { className: u.cx('iris-sel__val', data.idx < 0 && 'iris-sel__val--ph') }, cur)));
    if (listEl) inner.push(R.cloneElement(listEl, { key: 'l' }));
    var w = p.leadingIcon ? u.wrap('iris-input-wrap iris-sel iris-sel--icon', p) : { className: u.cx('iris-sel', p.wrapClassName) };
    w.ref = box;
    return u.h('span', w, inner);
  });
});
