/*! IRIS 부품 · PeriodFilter (v1.0.15h, 개선 P04)
 * 기간 필터 버튼 하나 = 달력 아이콘 + 지금 기간 글('이번 달' 등) + 꺾쇠, Button medium outlined(높이 40).
 * 누르면 화면의 '기간 고르기' 층(PeriodPicker)을 엶. 자리 = 검색 칸 오른쪽 · [필터] 왼쪽.
 * 키보드: 버튼이라 Enter · Space로 열림. 층 Esc → 닫고 이 버튼으로 포커스(다른 떠 있는 층과 같음, data-pop-trigger="period").
 * props: label · expanded('true'/'false') · onClick · aria-label
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('PeriodFilter', { tag: 'button', base: 'iris-btn iris-btn--m iris-btn--outlined iris-perf' }, function (p, u, s) {
    var o = u.props(s, p, ['label', 'expanded']); o.type = 'button';
    o['aria-haspopup'] = 'dialog'; o['aria-expanded'] = String(p.expanded) === 'true' ? 'true' : 'false';
    if (o['data-pop-trigger'] == null) o['data-pop-trigger'] = 'period';
    if (o['aria-label'] == null) o['aria-label'] = '기간 · ' + (p.label || '');
    return u.h('button', o,
      u.h('svg', { 'aria-hidden': 'true' }, u.h('use', { href: '#i-cal' })),
      u.h('span', { className: 'iris-perf__label' }, p.label || ''),
      u.h('svg', { 'aria-hidden': 'true', className: 'iris-perf__chev' }, u.h('use', { href: '#i-chev-down' })));
  });
});
