/*! IRIS 부품 · Icon (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 아이콘 원본(v1.0.9j): 콘솔 v3.9가 쓰던 SVG path 그대로 — iris-ds/iris-bundle.js의 ICON_DATA(기반 디자인 시스템 아이콘 묶음, iris-ds/NOTICE.md의 라이선스 · 출처를 따름)
 *   + v3.9 소스 _regIcons()의 IRIS 전용 아이콘(iris-cal-heart · iris-gift · iris-folder · iris-funnel · iris-sliders) + v3.9 ext 필터 '초기화' 아이콘(reset). 새로 그린 아이콘 없음.
 *   스프라이트 이름 → 원본 이름은 문서 아이콘 절의 표를 봅니다. viewBox 24 · 채운 면(fill currentColor) 또는 선 1.8.
 * 동작 · 접근성: 스프라이트 기호(#i-*)를 그림. 이름이 비어 있으면 <use>를 그리지 않음(빈 href 불러오기 0). 장식용이면 aria-hidden.
 * 모양: 부모 부품의 svg 규칙(크기 · 색 = currentColor)을 그대로 받음.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Icon', { tag: 'svg', base: '' }, function (p, u, s) {
    var o = u.props(s, p, ['name']), href = p.name ? (String(p.name).charAt(0) === '#' ? p.name : '#i-' + p.name) : '';
    if (o['aria-label'] == null && o['aria-hidden'] == null) o['aria-hidden'] = 'true';
    return u.h('svg', o, href ? u.h('use', { href: href }) : null);
  });
});
