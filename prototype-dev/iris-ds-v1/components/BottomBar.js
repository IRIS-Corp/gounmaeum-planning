/*! IRIS 부품 · BottomBar (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 저장형 · 결제형(variant="pay") · 본문 칸 안 sticky
 * 모양: iris-components.css 클래스(.iris-bottombar, --pay) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('BottomBar', { tag: 'div', base: 'iris-bottombar', enums: { variant: { pay: 'iris-bottombar--pay' } } });
});
