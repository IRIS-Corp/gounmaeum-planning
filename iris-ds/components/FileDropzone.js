/*! IRIS 부품 · FileDropzone (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 끌어오면 over · 파일 줄(File)
 * 모양: iris-components.css 클래스(.iris-drop, .is-over, .iris-file) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('FileDropzone', { tag: 'div', base: 'iris-drop', bools: { over: 'is-over' } });
  IRIS.define('FileDropzone.File', { tag: 'div', base: 'iris-file' });
});
