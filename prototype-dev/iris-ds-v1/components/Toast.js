/*! IRIS 부품 · Toast
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/toast/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: role="status" · aria-live="polite" · 되돌리기 버튼 자리(children)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-toast) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Toast', { tag: 'div', base: 'iris-toast' }, function (p, u, s) {
    var o = u.props(s, p); if (o.role == null) o.role = 'status'; if (o['aria-live'] == null) o['aria-live'] = 'polite';
    /* v1.0.16x A2-1: 글(문자열)은 .iris-toast__msg로 감쌈 — 두 줄까지 줄바꿈, 버튼은 줄지 않음 */
    var kids = React.Children.toArray(p.children), msg = [], rest = [];
    /* 끝 자식이 글이 아니면 = 동작 자리(버튼 · 조건 묶음), 나머지는 모두 글 */
    var last = kids.length > 1 && typeof kids[kids.length - 1] !== 'string' && typeof kids[kids.length - 1] !== 'number';
    kids.forEach(function (k, i) { (last && i === kids.length - 1 ? rest : msg).push(k); });
    if (rest.length) o.className = u.cx(o.className, 'iris-toast--action');   /* v1.0.18k OVR3: 버튼 있음 = 변형 --action(오른쪽 12) */
    return u.h(p.as || s.tag, o, msg.length ? u.h('span', { className: 'iris-toast__msg' }, msg) : null, rest);
  });
});
