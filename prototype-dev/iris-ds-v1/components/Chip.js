/*! IRIS 부품 · Chip
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/chip/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: active → aria-pressed · disabled · type="button" · 적용 칩(variant="applied")
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-chip, --applied, .iris-chips) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Chip', { tag: 'button', base: 'iris-chip', enums: { variant: { applied: 'iris-chip--applied', count: 'iris-chip--count' }, size: { large: 'iris-chip--l' } } }, function (p, u, s) {
    var q = u.omit(p, ['active']); if (p.active != null && q['aria-pressed'] == null) q['aria-pressed'] = String(u.on(p.active));
    return u.pressable(q, u, s);
  });
  IRIS.define('Chip.Group', { tag: 'div', base: 'iris-chips' });
});
