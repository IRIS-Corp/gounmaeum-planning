/*! IRIS 부품 · RadioCard (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 안에 Radio(checked · onChange · name) · 줄형(twoLine) · 그림형(media) · 누르는 칸 = 카드 전체(label)
 * 모양: iris-components.css 클래스(.iris-rcard, --two-line, --media, .iris-radio) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('RadioCard', { tag: 'label', base: 'iris-rcard', bools: { twoLine: 'iris-rcard--two-line', media: 'iris-rcard--media' } }, function (p, u, s) {
    var o = u.checkInput(u.rest(s, p, ['inputClassName']), p); o.type = 'radio'; if (p.inputClassName) o.className = p.inputClassName;
    var w = u.wrapExtra(p), c = u.cls(s, p), st = u.style(p.boxStyle); if (c) w.className = c; if (st) w.style = st;
    return u.h(p.as || s.tag, w, u.h('span', { className: 'iris-radio' }, u.h('input', o)), p.children);
  });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 6개 */
  IRIS.define('RadioCard.Look', { tag: 'div', base: '', enums: { look: { '--gpick': 'iris-rcard--gpick', '--auth-co': 'iris-rcard--auth-co', '__sfp-card': 'iris-rcard__sfp-card', '__sfp-grid': 'iris-rcard__sfp-grid', '__sfp-img': 'iris-rcard__sfp-img', '__sfp-tag': 'iris-rcard__sfp-tag', '__sfp-zoom': 'iris-rcard__sfp-zoom' } } });
});
