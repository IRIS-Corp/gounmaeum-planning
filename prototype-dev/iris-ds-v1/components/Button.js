/*! IRIS 부품 · Button
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/button/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: variant · size(+xsmall) · fullWidth · disabled(aria-disabled) · loading(누름 막기 · aria-busy) · type="button" · as
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-btn, --l/--m/--s/--xs, --primary/--assistive/--negative/--outlined, --block) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Button', { tag: 'button', base: 'iris-btn', enums: { size: u.BTN_SIZE, variant: { primary: 'iris-btn--primary', assistive: 'iris-btn--assistive', negative: 'iris-btn--negative', outlined: 'iris-btn--outlined' } }, bools: { fullWidth: 'iris-btn--block', fit: 'iris-btn--fit' } }, u.pressable);
});
