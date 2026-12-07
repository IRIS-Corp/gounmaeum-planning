/*! IRIS 부품 · Badge (원본 ContentBadge)
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/content-badge/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: color(상태 3색) · 줄바꿈 금지 · Dot(처리 필요 점)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-badge, --danger/--warning/--neutral, .iris-dot) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Badge', { tag: 'span', base: 'iris-badge', enums: { color: { danger: 'iris-badge--danger', warning: 'iris-badge--warning', neutral: 'iris-badge--neutral', success: 'iris-badge--success' }, size: { small: 'iris-badge--sm' } } });
  IRIS.define('Badge.Dot', { tag: 'span', base: 'iris-dot' }, function (p, u, s) { var o = u.props(s, p); if (o['aria-hidden'] == null && !o['aria-label']) o['aria-hidden'] = 'true'; return u.h(p.as || s.tag, o, p.children); });
});
