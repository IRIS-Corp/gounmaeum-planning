/*! IRIS 부품 · Tutorial (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 튜토리얼 카드(그림 칸 · 단순 화면 막대 · 강조 링 · 진행 점)
 * 모양: .iris-tut · __ill(--m) · __scr · __bar(--40/60/80) · __focus · __dots + IRIS 토큰만.
 * v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Tutorial', { tag: 'div', base: 'iris-tut' });
  /* 칸 · 변형 클래스 18개(클래스 계약 — 화면 HTML에 바로 씀) */
  IRIS.define('Tutorial.Look', { tag: 'div', base: '', enums: { look: { 'tut__bar': 'iris-tut__bar', 'tut__bar--40': 'iris-tut__bar--40', 'tut__bar--60': 'iris-tut__bar--60', 'tut__bar--80': 'iris-tut__bar--80', 'tut__body': 'iris-tut__body', 'tut__btns': 'iris-tut__btns', 'tut__card': 'iris-tut__card', 'tut__desc': 'iris-tut__desc', 'tut__dot': 'iris-tut__dot', 'tut__dots': 'iris-tut__dots', 'tut__focus': 'iris-tut__focus', 'tut__foot': 'iris-tut__foot', 'tut__ill': 'iris-tut__ill', 'tut__ill--m': 'iris-tut__ill--m', 'tut__lines': 'iris-tut__lines', 'tut__row': 'iris-tut__row', 'tut__scr': 'iris-tut__scr', 'tut__title': 'iris-tut__title' } } });
});
