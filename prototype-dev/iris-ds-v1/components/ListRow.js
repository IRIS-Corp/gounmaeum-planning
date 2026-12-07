/*! IRIS 부품 · ListRow (원본 ListCell)
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/list/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: 고를 수 있는 줄(role="option" · tabIndex)은 Enter · Space로 누름 · 줄 묶음(List)
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-row, .iris-list) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 * v1.0.19v BTN1: split = 줄 + 따로 누르는 행동 버튼(줄은 role 없음 · 제목 칸 <button class="iris-row__title iris-row__link">가 상세 열기 · 줄 전체로 늘린 누름 칸 · 행동 버튼은 .iris-row__act 칸 위)
 * v1.0.19p HOME1: press = 줄 전체가 버튼(.iris-row--press: 높이 56 · 포커스 링) · 칸 .iris-row__text(한 줄 …) · .iris-row__meta--danger
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('ListRow', { tag: 'div', base: 'iris-row', bools: { press: 'iris-row--press', split: 'iris-row--split' } }, function (p, u, s) {
    var o = u.props(s, p);
    if (p.onClick && (o.role === 'option' || o.role === 'button' || o.tabIndex != null)) o.onKeyDown = u.compose(p.onKeyDown, function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); p.onClick(e); } });
    return u.h(p.as || s.tag, o, p.children);
  });
  IRIS.define('ListRow.List', { tag: 'div', base: 'iris-list', bools: { end: 'iris-list--end' } });   // v1.0.19s REC1 end = 카드 맨 끝 목록: 마지막 줄 아래 안쪽 여백 0(카드 안쪽 24만)
  /* v1.0.19n CMP3: 알림 · 담당자 고르기 창 줄 등 더함.
   * v1.0.19l CMP2: 화면 줄 · 표 모양을 이 부품의 변형(--) · 칸(__)으로 가져옴 — 화면 클래스는 배치만, 모양은 아래 클래스(문서 4-16 · 4-14 표 '화면 변형').
   * 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 58개 */
  IRIS.define('ListRow.Look', { tag: 'div', base: '', enums: { look: { '__text': 'iris-row__text', '__meta--danger': 'iris-row__meta--danger', '__cm-allrow': 'iris-row__cm-allrow', '__cm-cancel': 'iris-row__cm-cancel', '__cm-extrow': 'iris-row__cm-extrow', '__cm-lines': 'iris-row__cm-lines', '__cm-list': 'iris-row__cm-list', '__cm-row': 'iris-row__cm-row', '__cm-rowt': 'iris-row__cm-rowt', '__cm-textbtn': 'iris-row__cm-textbtn', '__cm-total': 'iris-row__cm-total', '--doc': 'iris-row--doc', '--doc-last': 'iris-row--doc-last', '--ntf': 'iris-row--ntf', '--send-item': 'iris-row--send-item', '__doc-cards': 'iris-row__doc-cards', '__doc-label': 'iris-row__doc-label', '__doc-n': 'iris-row__doc-n', '__doc-name': 'iris-row__doc-name', '__doc-pend': 'iris-row__doc-pend', '__doc-pill': 'iris-row__doc-pill', '__nc-more': 'iris-row__nc-more', '__nc-person': 'iris-row__nc-person', '__nc-rows': 'iris-row__nc-rows', '__nc-smsbox': 'iris-row__nc-smsbox', '__nc-smsrow': 'iris-row__nc-smsrow', '__ntf-dot': 'iris-row__ntf-dot', '__ntf-foot': 'iris-row__ntf-foot', '__ntf-ic': 'iris-row__ntf-ic', '__ntf-row': 'iris-row__ntf-row', '__ntf-t': 'iris-row__ntf-t', '__perm-body': 'iris-row__perm-body', '__perm-who': 'iris-row__perm-who', '__rbx-sec': 'iris-row__rbx-sec', '__rcp-pick': 'iris-row__rcp-pick', '__rcp-pname': 'iris-row__rcp-pname', '__rps-bar': 'iris-row__rps-bar', '__rps-fill': 'iris-row__rps-fill', '__rps-ic': 'iris-row__rps-ic', '__rps-ic--1': 'iris-row__rps-ic--1', '__rps-ic--2': 'iris-row__rps-ic--2', '__rps-ic--3': 'iris-row__rps-ic--3', '__rps-ok': 'iris-row__rps-ok', '__rps-row': 'iris-row__rps-row', '__sd-frame': 'iris-row__sd-frame', '__sd-list': 'iris-row__sd-list', '__sd-list--under-tabs': 'iris-row__sd-list--under-tabs', '__sd-pv': 'iris-row__sd-pv', '__sd-pvv': 'iris-row__sd-pvv', '__sd-ribbon': 'iris-row__sd-ribbon', '__sd-ribimg': 'iris-row__sd-ribimg', '__sd-ribmap': 'iris-row__sd-ribmap', '__sd-row': 'iris-row__sd-row', '__sd-wreath': 'iris-row__sd-wreath', '__send-item-desc': 'iris-row__send-item-desc', '__send-item-label': 'iris-row__send-item-label', '__smsm-col--info': 'iris-row__smsm-col--info', '__smsm-prop': 'iris-row__smsm-prop', '__smsm-prop--top': 'iris-row__smsm-prop--top', '__smsm-tabs': 'iris-row__smsm-tabs' } } });
});
