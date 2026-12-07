/*! IRIS 부품 · Radio
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/radio/index.tsx · radio-group/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: checked · onCheckedChange · name으로 묶음 · 방향키는 기본 radio · disabled
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-radio) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Radio', { tag: 'span', base: 'iris-radio' }, function (p, u, s) {
    var o = u.checkInput(u.rest(s, p, ['inputClassName']), p); o.type = 'radio'; if (p.inputClassName) o.className = p.inputClassName;
    var w = u.wrapExtra(p), c = u.cls(s, p), st = u.style(p.boxStyle); if (c) w.className = c; if (st) w.style = st;
    return u.h(p.as || s.tag, w, u.h('input', o), p.children);
  });
  /* v1.0.19o CMP4: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-37). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 6개 */
  IRIS.define('Radio.Look', { tag: 'div', base: '', enums: { look: { '__rgroup-label': 'iris-radio__rgroup-label', '__sp-bubble': 'iris-radio__sp-bubble', '__sp-list': 'iris-radio__sp-list', '__sp-name': 'iris-radio__sp-name', '__sp-pv': 'iris-radio__sp-pv', '__sp-row': 'iris-radio__sp-row' } } });
});
