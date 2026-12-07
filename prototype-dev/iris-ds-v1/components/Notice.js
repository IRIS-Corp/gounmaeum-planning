/*! IRIS 부품 · Notice (원본 SectionMessage)
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/section-message/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: variant(4색) · role(막힘 · 주의 = alert, 그 밖 = status) · 아이콘 + 제목 + 설명 + 오른쪽 버튼 자리
 * 더한 것: info 아이콘 = 채운 원(#i-info-fill · v3.9 circle-info-fill).
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-notice, --info/--danger/--warning/--neutral) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Notice', { tag: 'div', base: 'iris-notice', enums: { variant: { info: 'iris-notice--info', danger: 'iris-notice--danger', warning: 'iris-notice--warning', neutral: 'iris-notice--neutral' } } }, function (p, u, s) {
    var o = u.props(s, p); if (o.role == null) o.role = (p.variant === 'danger' || p.variant === 'warning') ? 'alert' : 'status';
    // v1.0.10z 안내(info) 아이콘 = v3.9 circle-info-fill(채운 파란 원 + 흰 i): 아이콘 자리 svg의 #i-info를 부품에서 바꿈
    var kids = p.children;
    if (p.variant === 'info') { var R = u.R(); kids = R.Children.map(p.children, function (c) { if (c && c.type === 'svg') return R.cloneElement(c, null, u.h('use', { href: '#i-info-fill' })); return c; }); }
    return u.h(p.as || s.tag, o, kids);
  });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 2개 */
  IRIS.define('Notice.Look', { tag: 'div', base: '', enums: { look: { '--draft-strip': 'iris-notice--draft-strip', '--auth': 'iris-notice--auth', '--cd-warn': 'iris-notice--cd-warn' } } });
});
