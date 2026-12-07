/*! IRIS 부품 · Section (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 카드 · 패널 안 구역(div) + 구역 제목(h3) + 제목 옆 건수
 * 모양: iris-components.css 클래스(.iris-section, --h/--kv/--plain/--part/--fold, __title, __count) + IRIS 토큰만.
 *  기본 = 위 구역과 사이 24 + 위 선 1px(첫 구역 · 카드 머리 바로 아래 · plain은 선 없음) · 제목 16/700
 *  h = 제목 18/700 머리 구역 · kv = 이름 · 값 줄 구역(제목 아래 12)
 *  apart = 앞 칸과 간격 32로만 나눔(위 선 없음) — v1.0.19z 복지 정책 기본 화환
 * v1.0.19k CMP1: 화면이 쓰던 .iris-section 클래스를 정식 부품으로(모양 그대로)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Section', { tag: 'div', base: 'iris-section', bools: { h: 'iris-section--h', kv: 'iris-section--kv', plain: 'iris-section--plain', part: 'iris-section--part', fold: 'iris-section--fold', apart: 'iris-section--apart' } });
  IRIS.define('Section.Title', { tag: 'h3', base: 'iris-section__title' });
  IRIS.define('Section.Count', { tag: 'span', base: 'iris-section__count' });
});
