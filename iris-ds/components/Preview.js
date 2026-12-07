/*! IRIS 부품 · Preview (IRIS 전용 · 그림 · 미리보기)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 그림 · 서류 · 부고장 · 리본 · 사진 미리보기 칸(div) — 꾸밈 그림은 aria-hidden, 글이 있는 미리보기는 그대로 읽힘
 * 모양: iris-components.css 클래스(.iris-preview--* 변형 · .iris-preview__* 칸) + IRIS 토큰만(문서 4-36).
 * v1.0.19n CMP3: 화면이 직접 그리던 썸네일 · 부고장 · 리본 · 서류 미리보기 · 사진 칸 모양을 이 부품으로(모양 그대로)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Preview', { tag: 'div', base: 'iris-preview' });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 21개 */
  IRIS.define('Preview.Look', { tag: 'div', base: '', enums: { look: { '--bubble': 'iris-preview--bubble', '--sms-bubble': 'iris-preview--sms-bubble', '--sms-preview': 'iris-preview--sms-preview', '__flpick-img': 'iris-preview__flpick-img', '--cm-img': 'iris-preview--cm-img', '--fl-photo': 'iris-preview--fl-photo', '--obit': 'iris-preview--obit', '--obit-dark': 'iris-preview--obit-dark', '--pvdoc': 'iris-preview--pvdoc', '--ribbon': 'iris-preview--ribbon', '--ribbon-celebrate': 'iris-preview--ribbon-celebrate', '--thumb': 'iris-preview--thumb', '--thumb-dark': 'iris-preview--thumb-dark', '--thumb-msg': 'iris-preview--thumb-msg', '__obit-lead': 'iris-preview__obit-lead', '__obit-mark': 'iris-preview__obit-mark', '__obit-row': 'iris-preview__obit-row', '__obit-rows': 'iris-preview__obit-rows', '__obit-title': 'iris-preview__obit-title', '__pvdoc-ph': 'iris-preview__pvdoc-ph', '__pvdoc-rule': 'iris-preview__pvdoc-rule' } } });
});
