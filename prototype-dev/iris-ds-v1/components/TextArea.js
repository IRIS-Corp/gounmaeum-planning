/*! IRIS 부품 · TextArea
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/text-area/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: 값 · onChange · invalid(aria-invalid) · disabled
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-textarea) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('TextArea', { tag: 'textarea', base: 'iris-textarea' }, function (p, u, s) {
    var o = u.props(s, p, ['invalid']); if (u.on(p.invalid)) o['aria-invalid'] = true;
    return u.h('textarea', o);
  });
});
