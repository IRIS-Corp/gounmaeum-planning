/*! IRIS 부품 · SideNav (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: nav + aria-label · 지금 메뉴 aria-current · 접힘(collapsed) · 회사 전환 · 프로필 · 모바일 아래 탭(Mobile)
 * 모양: iris-components.css 클래스(.iris-snb, --collapsed, .iris-nav-item, .iris-nav-section, .iris-profile, .iris-m-tabbar) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('SideNav', { tag: 'nav', base: 'iris-snb', bools: { collapsed: 'iris-snb--collapsed' } });
  IRIS.define('SideNav.Item', { tag: 'button', base: 'iris-nav-item' });
  IRIS.define('SideNav.Section', { tag: 'div', base: 'iris-nav-section' });
  IRIS.define('SideNav.Sep', { tag: 'div', base: 'iris-nav-sep' }, function (p, u, s) { var o = u.props(s, p); if (o.role == null) o.role = 'separator'; return u.h(p.as || s.tag, o); });
  IRIS.define('SideNav.Profile', { tag: 'button', base: 'iris-profile' });
  IRIS.define('SideNav.Mobile', { tag: 'nav', base: 'iris-m-tabbar' });
  IRIS.define('SideNav.MobileItem', { tag: 'button', base: '' });
});
