/*! IRIS 부품 · Stepper (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 지금 단계 aria-current="step" · 끝난 단계(done)
 * 모양: iris-components.css 클래스(.iris-stepper, --narrow, .iris-step, .is-done) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Stepper', { tag: 'ol', base: 'iris-stepper', bools: { narrow: 'iris-stepper--narrow' } });
  IRIS.define('Stepper.Step', { tag: 'li', base: 'iris-step', bools: { done: 'is-done' } });
});
