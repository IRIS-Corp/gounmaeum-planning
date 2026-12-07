/*! IRIS 부품 · CountBadge (원본 PushBadge)
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/push-badge/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: maxCount(기본 99 → 99+) · color(처리 필요 = danger)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-count, --danger) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('CountBadge', { tag: 'span', base: 'iris-count', enums: { color: { danger: 'iris-count--danger' } } }, function (p, u, s) {
    var o = u.props(s, p, ['maxCount']), max = p.maxCount != null ? Number(p.maxCount) : 99, c = p.children, n = Number(c);
    if (c !== '' && c != null && !isNaN(n) && n > max) c = max + '+';
    return u.h(p.as || s.tag, o, c);
  });
});
