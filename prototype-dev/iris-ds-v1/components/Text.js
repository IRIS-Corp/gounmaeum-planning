/*! IRIS 부품 · Text (IRIS 전용 · 글자 유틸)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 글자 한 덩이(span, as로 p · h2 · h3 …) — 글 역할(role) · 색(tone) · 굵기(weight)만 정함
 * 모양: iris-components.css 클래스(.iris-t-* 글자 단계 · .iris-c-* 글자 색 · .iris-w-* 굵기) + IRIS 글자 · 색 토큰만.
 *  같은 클래스를 화면 HTML에 바로 써도 됩니다(유틸 클래스 계약, 문서 4-34).
 * v1.0.19o CMP4: srOnly(.iris-sr-only, 화면 읽기 프로그램에만 보임)
 * v1.0.19l CMP2: weight bold · medium · regular 더함
 * v1.0.19k CMP1: 글자 단계 · 색 클래스를 정식 부품으로 + c-normal · w-semibold 더함, 예전 .iris-c-primary(파랑)는 tone="accent"
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Text', { tag: 'span', base: '', enums: {
    role: { display: 'iris-t-display', 'title-1': 'iris-t-title-1', 'title-2': 'iris-t-title-2', 'title-3': 'iris-t-title-3', heading: 'iris-t-heading',
      'body-strong': 'iris-t-body-strong', body: 'iris-t-body', nav: 'iris-t-nav', 'label-strong': 'iris-t-label-strong', 'label-medium': 'iris-t-label-medium',
      label: 'iris-t-label', 'label-emphasis': 'iris-t-label-emphasis', caption: 'iris-t-caption' },
    tone: { normal: 'iris-c-normal', secondary: 'iris-c-secondary', warning: 'iris-c-warning', danger: 'iris-c-danger', accent: 'iris-c-primary' },
    weight: { semibold: 'iris-w-semibold', bold: 'iris-w-bold', medium: 'iris-w-medium', regular: 'iris-w-regular' } }, bools: { srOnly: 'iris-sr-only' } });
});
