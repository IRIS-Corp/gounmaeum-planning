/*! IRIS 부품 · AppShell (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 콘솔 바탕 틀(페이지 바탕 · 본문 칸 · 모바일 폰 틀)
 * 모양: .iris-app · .iris-console(--m) · .iris-main(--plain) · .iris-m-frame(폰 틀 390×844 · 모서리 · 그늘) + IRIS 토큰만.
 * v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('AppShell', { tag: 'div', base: 'iris-console' });
  IRIS.define('AppShell.App', { tag: 'div', base: 'iris-app' });
  IRIS.define('AppShell.Main', { tag: 'main', base: 'iris-main' });
  IRIS.define('AppShell.Frame', { tag: 'div', base: 'iris-m-frame' });
  /* 칸 · 변형 클래스 5개(클래스 계약 — 화면 HTML에 바로 씀) */
  IRIS.define('AppShell.Look', { tag: 'div', base: '', enums: { look: { 'console--m': 'iris-console--m', 'console__body': 'iris-console__body', 'console__col': 'iris-console__col', 'console__scroll': 'iris-console__scroll', 'main--plain': 'iris-main--plain' } } });
});
