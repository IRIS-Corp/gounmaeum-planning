/*! IRIS 부품 · ResultCard (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 완료 결과(완료 표시 · 받은 항목 줄 · 동작)
 * 모양: .iris-done · __icon · __item(줄 선) · __name · __sub · __title · .iris-done-mark(48 파랑 원 + 흰 체크) + IRIS 토큰만.
 * v1.0.20g FIX10: 변형 card(.iris-done--card) = 완료 카드 위 · 아래 40(모바일 32) · 토큰 --done-pt · --done-pb
 * v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('ResultCard', { tag: 'div', base: 'iris-done' });
  IRIS.define('ResultCard.Mark', { tag: 'span', base: 'iris-done-mark' });
  /* 칸 · 변형 클래스 8개(클래스 계약 — 화면 HTML에 바로 씀) */
  IRIS.define('ResultCard.Look', { tag: 'div', base: '', enums: { look: { 'done__actions': 'iris-done__actions', '--card': 'iris-done--card', 'done__icon': 'iris-done__icon', 'done__item': 'iris-done__item', 'done__items': 'iris-done__items', 'done__name': 'iris-done__name', 'done__sub': 'iris-done__sub', 'done__text': 'iris-done__text', 'done__title': 'iris-done__title' } } });
});
