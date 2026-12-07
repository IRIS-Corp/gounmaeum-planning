/*! IRIS 부품 · GuidePanel (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 사용 가이드 판(구역 · 튜토리얼 묶음 · 문의 줄) · 가이드 찾기(질문 칸 · 결과 판)
 * 모양: .iris-gd(__h · __sec · __ask) · .iris-gq(__pop · __row · __clear) + IRIS 토큰만.
 * v1.0.19x FIX4b: 옛 튜토리얼 상자(__foot · __tut · __tutic · __tutt · __tuts · __auto) 뺌 — 튜토리얼 = ListRow 목록 두 줄
 * v1.0.19o CMP4: 화면이 쓰던 클래스를 그대로 이 부품의 클래스로(모양 그대로 · 문서 4-37)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('GuidePanel', { tag: 'div', base: 'iris-gd' });
  IRIS.define('GuidePanel.Search', { tag: 'div', base: 'iris-gq' });
  /* 칸 · 변형 클래스 14개(클래스 계약 — 화면 HTML에 바로 씀) */
  IRIS.define('GuidePanel.Look', { tag: 'div', base: '', enums: { look: { 'gd__ask': 'iris-gd__ask', 'gd__chev': 'iris-gd__chev', 'gd__faqs': 'iris-gd__faqs', 'gd__h': 'iris-gd__h', 'gd__sec': 'iris-gd__sec', 'gd__tile': 'iris-gd__tile', 'gd__tiles': 'iris-gd__tiles', 'gq__clear': 'iris-gq__clear', 'gq__none': 'iris-gq__none', 'gq__pop': 'iris-gq__pop', 'gq__row': 'iris-gq__row', 'gq__sub': 'iris-gq__sub', 'gq__t': 'iris-gq__t', 'gq__tx': 'iris-gq__tx' } } });
});
