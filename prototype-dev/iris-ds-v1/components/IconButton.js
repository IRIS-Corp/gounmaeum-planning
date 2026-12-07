/*! IRIS 부품 · IconButton
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/icon-button/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: variant · size · disabled · type="button" · aria-label 필수(문서 4-2)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-icon-btn, --m/--s, --primary/--assistive) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('IconButton', { tag: 'button', base: 'iris-icon-btn', enums: { size: { medium: 'iris-icon-btn--m', small: 'iris-icon-btn--s' }, variant: { primary: 'iris-icon-btn--primary', assistive: 'iris-icon-btn--assistive', outlined: 'iris-icon-btn--outlined' } }, bools: { smallIcon: 'iris-icon-btn--icon-s', back: 'iris-icon-btn--back', subtle: 'iris-icon-btn--subtle' } }, u.pressable);
});
