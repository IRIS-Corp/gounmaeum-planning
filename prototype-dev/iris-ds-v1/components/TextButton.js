/*! IRIS 부품 · TextButton
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/text-button/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: size · disabled(aria-disabled) · loading · type="button" · as
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-btn.iris-btn--text) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('TextButton', { tag: 'button', base: 'iris-btn iris-btn--text', enums: { size: u.BTN_SIZE, color: { primary: 'iris-btn--text-primary', assistive: 'iris-btn--text-assistive', danger: 'iris-btn--text-danger' } } }, u.pressable);
});
