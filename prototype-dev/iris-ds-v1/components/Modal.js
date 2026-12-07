/*! IRIS 부품 · Modal
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/modal/index.tsx · focus-scope/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: role="dialog" · aria-modal · 열면 창으로 포커스 · Tab 가둠(loop trapped) · 닫으면 연 버튼으로 되돌림 · Esc = onClose · Dim 누르면 닫힘
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-modal, --l, .iris-dim) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Modal', { tag: 'div', base: 'iris-modal', enums: { size: { large: 'iris-modal--l', medium: 'iris-modal--m' } } }, u.dialog);
  IRIS.define('Modal.Dim', { tag: 'div', base: 'iris-dim' });
  /* v1.0.19o CMP4: 변형(클래스 계약) — tut = 튜토리얼 창(넘치는 그림 자름) */
  IRIS.define('Modal.Look', { tag: 'div', base: '', enums: { look: { '--tut': 'iris-modal--tut' } } });
});
