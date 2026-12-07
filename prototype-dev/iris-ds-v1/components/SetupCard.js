/*! IRIS 부품 · SetupCard (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 처음 설정 카드(띠 그림 · 단계 · 체크)
 * 모양: .iris-setup · __banner(--1/2/3) · __card · __step · __check + IRIS 토큰만.
 * v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('SetupCard', { tag: 'div', base: 'iris-setup' });
  /* 칸 · 변형 클래스 12개(클래스 계약 — 화면 HTML에 바로 씀) */
  IRIS.define('SetupCard.Look', { tag: 'div', base: '', enums: { look: { 'setup__banner': 'iris-setup__banner', 'setup__banner--1': 'iris-setup__banner--1', 'setup__banner--2': 'iris-setup__banner--2', 'setup__banner--3': 'iris-setup__banner--3', 'setup__body': 'iris-setup__body', 'setup__card': 'iris-setup__card', 'setup__check': 'iris-setup__check', 'setup__grid': 'iris-setup__grid', 'setup__head': 'iris-setup__head', 'setup__step': 'iris-setup__step', 'setup__text': 'iris-setup__text', 'setup__tt': 'iris-setup__tt' } } });
});
