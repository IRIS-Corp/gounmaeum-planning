/*! IRIS 부품 · ErrorState (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 오류 화면(EmptyState 계열 · 아이콘 상자 · 제목 · 코드 · 동작)
 * 모양: .iris-err · __head · __ic(--danger/--warning) · __box · __code + IRIS 토큰만.
 * v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('ErrorState', { tag: 'div', base: 'iris-err' });
  /* 칸 · 변형 클래스 11개(클래스 계약 — 화면 HTML에 바로 씀) */
  IRIS.define('ErrorState.Look', { tag: 'div', base: '', enums: { look: { 'err__acts': 'iris-err__acts', 'err__box': 'iris-err__box', 'err__code': 'iris-err__code', 'err__desc': 'iris-err__desc', 'err__head': 'iris-err__head', 'err__ic': 'iris-err__ic', 'err__ic--danger': 'iris-err__ic--danger', 'err__ic--warning': 'iris-err__ic--warning', 'err__main': 'iris-err__main', 'err__title': 'iris-err__title', 'err__tx': 'iris-err__tx' } } });
});
