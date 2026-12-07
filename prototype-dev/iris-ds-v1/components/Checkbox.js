/*! IRIS 부품 · Checkbox
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/checkbox/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: checked · onCheckedChange · indeterminate(aria-checked="mixed") · disabled · locked · 누르는 칸 = 글까지(label)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-check, input.is-locked) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 * v1.0.19m OVR: variant="cand" = 담당자 후보 줄(글 16/400 · 줄 아래 선 line-divider · 꺼지면 회색 + 안쪽 소속 글 회색 = 변형 토큰 --org-who-sub)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Checkbox', { tag: 'span', base: 'iris-check', enums: { variant: { cand: 'iris-check--cand' } } }, function (p, u, s) {
    var R = u.R(), ref = R.useRef(null);
    var o = u.checkInput(u.rest(s, p, ['indeterminate', 'locked', 'inputClassName']), p); o.type = 'checkbox'; o.ref = ref;
    var ic = u.cx(u.on(p.locked) && 'is-locked', p.inputClassName); if (ic) o.className = ic;
    if (u.on(p.indeterminate)) o['aria-checked'] = 'mixed';
    R.useEffect(function () { if (ref.current) ref.current.indeterminate = u.on(p.indeterminate); });
    var w = u.wrapExtra(p), c = u.cls(s, p), st = u.style(p.boxStyle); if (c) w.className = c; if (st) w.style = st;
    return u.h(p.as || s.tag, w, u.h('input', o), p.children);
  });
});
