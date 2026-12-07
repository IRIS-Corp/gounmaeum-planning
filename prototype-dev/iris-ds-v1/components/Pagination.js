/*! IRIS 부품 · Pagination
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/pagination/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: 지금 쪽 aria-current="page" · 이전 · 다음 aria-label · 끝이면 disabled · 좌우 방향키 이동
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-pager) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Pagination', { tag: 'div', base: 'iris-pager' }, function (p, u, s) {
    var ref = u.R().useRef(null), o = u.props(s, p); o.ref = ref; if (o.role == null) o.role = 'navigation'; if (o['aria-label'] == null) o['aria-label'] = '쪽 이동';
    o.onKeyDown = u.compose(p.onKeyDown, function (e) { u.rove(e, ref.current, 'button'); });
    return u.h(p.as || s.tag, o, p.children);
  });
  IRIS.define('Pagination.Item', { tag: 'button', base: '' });
});
