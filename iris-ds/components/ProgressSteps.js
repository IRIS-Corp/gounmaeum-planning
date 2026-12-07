/*! IRIS 부품 · ProgressSteps (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 진행 단계 막대(4칸) · 지금 단계 aria-current="step"
 * 모양: iris-components.css 클래스(.iris-psteps, .iris-psteps__step, .is-done, .is-current) + IRIS 토큰만.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('ProgressSteps', { tag: 'ol', base: 'iris-psteps' });
  IRIS.define('ProgressSteps.Step', { tag: 'li', base: 'iris-psteps__step', bools: { done: 'is-done', current: 'is-current' } }, function (p, u, s) {
    var o = u.props(s, p); if (u.on(p.current) && o['aria-current'] == null) o['aria-current'] = 'step';
    return u.h(p.as || s.tag, o, u.h('span', { className: 'iris-psteps__bar', 'aria-hidden': 'true' }), u.h('span', null, p.children));
  });
  /* v1.0.19o CMP4: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-37). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 2개 */
  IRIS.define('ProgressSteps.Look', { tag: 'div', base: '', enums: { look: { '--mstep': 'iris-psteps--mstep', '__mstep-bar': 'iris-psteps__mstep-bar' } } });
});
