/*! IRIS 부품 · IconTile (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 알림 종류 아이콘 · 실패(color="danger")
 * 모양: iris-components.css 클래스(.iris-icontile, --danger, --line) + IRIS 토큰만.
 * v1.0.19a: size="line" = 줄 앞 아이콘 상자 40 · r12 · 회색 바탕 · 안 아이콘 20 · 상자 ↔ 글 16(모바일 내 신청 줄, v1.0.19b)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('IconTile', { tag: 'span', base: 'iris-icontile', enums: { color: { danger: 'iris-icontile--danger' }, size: { line: 'iris-icontile--line' } } });
});
