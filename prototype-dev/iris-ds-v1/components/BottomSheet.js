/*! IRIS 부품 · BottomSheet
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/modal/index.tsx (바닥 시트 모양) · focus-scope/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: Modal과 같은 동작(role="dialog" · 포커스 가둠/되돌리기 · Esc = onClose)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-sheet, __grab, __handle, __head, __title, __body, __foot) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 * v1.0.19e Q44(모바일 시트 하나의 모양): 손잡이를 부품이 그림(맨 위 잡는 칸) · 손잡이를 아래로 80px 넘게 끌면 onClose(끄는 동안 --sheet-drag 토큰만 바꿈).
 *   안에는 __head(제목 줄) → __body(내용, 길면 스크롤) → __foot(버튼 꽉 찬 폭)을 씁니다. 뒤 어둡게 = Modal.Dim(누르면 닫힘).
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('BottomSheet', { tag: 'div', base: 'iris-sheet' }, function (p, u, s) {
    var R = u.R(), ref = R.useRef(null), drag = R.useRef(null); u.useScope(ref, true);
    var o = u.props(s, p, ['onClose']); o.ref = ref;
    if (o.role == null) o.role = 'dialog';
    if (o['aria-modal'] == null) o['aria-modal'] = 'true';
    if (o.tabIndex == null) o.tabIndex = -1;
    o.onKeyDown = u.compose(p.onKeyDown, function (e) {
      if (e.key === 'Escape' && p.onClose) { e.stopPropagation(); p.onClose(e); return; }
      u.trap(e, ref.current);
    });
    var set = function (dy) { if (ref.current) ref.current.style.setProperty('--sheet-drag', dy + 'px'); };
    var down = function (e) { drag.current = { y: e.clientY, dy: 0 }; if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId); };
    var move = function (e) { if (!drag.current) return; drag.current.dy = Math.max(0, e.clientY - drag.current.y); set(drag.current.dy); };
    var up = function (e) { var d = drag.current ? drag.current.dy : 0; drag.current = null; set(0); if (d > 80 && p.onClose) p.onClose(e); };
    var grab = u.h('div', { className: 'iris-sheet__grab', 'aria-hidden': 'true', onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up }, u.h('span', { className: 'iris-sheet__handle' }));
    return u.h(p.as || s.tag, o, grab, p.children);
  });
});
