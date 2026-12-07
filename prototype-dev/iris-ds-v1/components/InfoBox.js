/*! IRIS 부품 · InfoBox (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 카드 안 회색 상자(div)
 * 모양: iris-components.css 클래스(.iris-infobox) + IRIS 토큰만 — 바탕 bg-subtle · r10 · 안쪽 16(문서 4-18).
 * v1.0.19m OVR: variant="rp-tile"(리포트 요약 칸 = 바탕 bg-page · r10) · "ribpv"(리본 미리보기 상자 = bg-subtle · r10)
 * v1.0.19l CMP2: 화면이 쓰던 .iris-infobox 클래스를 정식 부품으로(모양 그대로)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('InfoBox', { tag: 'div', base: 'iris-infobox', enums: { variant: { 'rp-tile': 'iris-infobox--rp-tile', ribpv: 'iris-infobox--ribpv' } } });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 4개 */
  IRIS.define('InfoBox.Look', { tag: 'div', base: '', enums: { look: { '__pm-kvbox': 'iris-infobox__pm-kvbox', '__pm-kvbox--l': 'iris-infobox__pm-kvbox--l', '--msgbox': 'iris-infobox--msgbox', '--pfull-box': 'iris-infobox--pfull-box' } } });
});
