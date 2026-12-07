/*! IRIS 부품 · Switch
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/switch/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: role="switch" · aria-checked · checked · onCheckedChange · disabled · Space로 켜고 끔
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-switch) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Switch', { tag: 'input', base: 'iris-switch' }, function (p, u, s) {
    var o = u.checkInput(u.props(s, p), p); o.type = 'checkbox'; if (o.role == null) o.role = 'switch';
    var v = p.checked != null ? p.checked : p.defaultChecked; if (v != null && o['aria-checked'] == null) o['aria-checked'] = String(u.on(v) || v === '');
    return u.h('input', o);
  });
});
