/*! IRIS 부품 · SummaryPanel (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 주문 요약(aside) · 보낼 것 줄(무료 줄 free · 끔 off)
 * 모양: iris-components.css 클래스(.iris-summary, .iris-summary__item, --free, .is-off) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('SummaryPanel', { tag: 'aside', base: 'iris-summary' });
  /* v1.0.8 '승인하면 나가는 것' 상자(v3.9): 머리(제목 + n건) · 줄(구분 · 이름 + 금액 · 설명) · 합계 */
  IRIS.define('SummaryPanel.Box', { tag: 'div', base: 'iris-outbox' }, function (p, u, s) {
    var id = u.useId('iris-out'), o = u.props(s, p, ['title', 'count', 'total']); if (o.role == null) o.role = 'group'; o['aria-labelledby'] = id;
    return u.h(p.as || s.tag, o, u.h('div', { className: 'iris-outbox__head' }, u.h('span', { className: 'iris-outbox__title', id: id }, p.title), u.h('span', { className: 'iris-outbox__count' }, p.count)), p.children, p.total ? u.h('div', { className: 'iris-outbox__total' }, u.h('span', null, '합계'), u.h('b', { className: 'iris-num' }, p.total)) : null);
  });
  IRIS.define('SummaryPanel.Line', { tag: 'div', base: 'iris-outbox__line' }, function (p, u, s) {
    var o = u.props(s, p, ['label', 'title', 'amount', 'desc']);
    return u.h(p.as || s.tag, o, u.h('span', { className: 'iris-outbox__label' }, p.label), u.h('span', { className: 'iris-outbox__row' }, u.h('span', { className: 'iris-outbox__name' }, p.title), p.amount ? u.h('span', { className: 'iris-outbox__amt iris-num' + (/^\d|₩/.test(p.amount) ? '' : ' is-free') }, p.amount) : null), p.desc ? u.h('span', { className: 'iris-outbox__desc' }, p.desc) : null);
  });
  IRIS.define('SummaryPanel.Item', { tag: 'div', base: 'iris-summary__item', bools: { free: 'iris-summary__item--free', off: 'is-off' } });
  /* v1.0.19o CMP4: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-37). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 2개 */
  IRIS.define('SummaryPanel.Look', { tag: 'div', base: '', enums: { look: { '--msum': 'iris-summary--msum', '__msum-v': 'iris-summary__msum-v' } } });
});
