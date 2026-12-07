/*! IRIS 부품 · SegmentedControl
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/segmented-control/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: role="group" · 칸 aria-pressed · 방향키 · Home · End로 옮기며 고름
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-seg) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('SegmentedControl', { tag: 'div', base: 'iris-seg', bools: { block: 'iris-seg--block', fill: 'iris-seg--fill' } }, function (p, u, s) {
    var ref = u.R().useRef(null), o = u.props(s, p); o.ref = ref; if (o.role == null) o.role = 'group';
    o.onKeyDown = u.compose(p.onKeyDown, function (e) { u.rove(e, ref.current, 'button', { activate: true }); });
    return u.h(p.as || s.tag, o, p.children);
  });
  IRIS.define('SegmentedControl.Item', { tag: 'button', base: '' });
});
