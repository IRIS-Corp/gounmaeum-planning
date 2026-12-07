/*! IRIS 부품 · FaqItem (IRIS 전용 · v1.0.10d)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 펼침 줄: 질문 줄(높이 44 · 아래 1px 선 · 오른쪽 꺾쇠 아래/위) 누르면 답(14 · 회색)이 0.2초로 펼쳐짐.
 * 속성: question · open(켜짐) · onToggle · children(답). 한 번에 하나만 펼치는 것은 쓰는 쪽이 open으로 정함.
 * 모양은 iris-components.css 클래스(.iris-faq) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('FaqItem', { tag: 'div', base: 'iris-faq', bools: { open: 'is-open' } }, function (p, u, s) {
    var o = u.props(s, p, ['question', 'onToggle']), on = !!p.open;
    var id = u.R().useRef('faq' + Math.random().toString(36).slice(2, 8)).current;
    return u.h(p.as || s.tag, o,
      u.h('button', { type: 'button', className: 'iris-faq__q', 'aria-expanded': String(on), 'aria-controls': id, onClick: p.onToggle },
        u.h('span', { className: 'iris-faq__qt' }, p.question),
        u.h('svg', { className: 'iris-faq__chev', 'aria-hidden': 'true' }, u.h('use', { href: '#i-chev-down' }))),
      u.h('div', { className: 'iris-faq__a', id: id, role: 'region', 'aria-hidden': String(!on) },
        u.h('div', { className: 'iris-faq__in' }, p.children)));
  });
});
