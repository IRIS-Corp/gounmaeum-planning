/*! IRIS 부품 · TopBar (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: header · 탭 · 단계 띠(Sub) · 모바일 위 띠(Mobile)
 * 모양: iris-components.css 클래스(.iris-topbar, .iris-subbar, --tabs/--stepper, .iris-m-topbar) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('TopBar', { tag: 'header', base: 'iris-topbar' });
  IRIS.define('TopBar.Sub', { tag: 'div', base: 'iris-subbar', enums: { variant: { tabs: 'iris-subbar--tabs', stepper: 'iris-subbar--stepper' } } });
  IRIS.define('TopBar.Mobile', { tag: 'header', base: 'iris-m-topbar' });
  /* 종: 누르는 칸 48 · 숫자 배지(파랑 · 흰 테두리 2). 숫자 없으면 배지 없음 */
  IRIS.define('TopBar.Bell', { tag: 'button', base: 'iris-bell' }, function (p, u, s) {
    var q = u.omit(p, ['count']), c = p.count != null && p.count !== '' && String(p.count) !== '0' ? u.h('span', { className: 'iris-bell__count', 'aria-hidden': 'true' }, Number(p.count) > 99 ? '99+' : p.count) : null;
    q.children = [p.children, c]; return u.pressable(q, u, s);
  });
});
