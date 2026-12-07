/*! IRIS 부품 · Table
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/table/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: table · thead · tbody 구조 그대로 · 칸 폭(colWidths → colgroup) · 줄 고름(aria-selected) · 자동 폭(layout="auto")
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-table, --auto, .iris-table-wrap, .iris-table-footer) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Table', { tag: 'table', base: 'iris-table', enums: { layout: { auto: 'iris-table--auto', fixed: 'iris-table--fixed' }, density: { list: 'iris-table--list' } } }, function (p, u, s) {
    var o = u.props(s, p, ['colWidths']), cols = null;
    if (p.colWidths != null) cols = u.h('colgroup', null, String(p.colWidths).split(',').map(function (w, i) { w = w.trim(); return u.h('col', { key: i, style: w ? { width: w } : undefined }); }));
    return u.h(p.as || s.tag, o, cols, p.children);
  });
  IRIS.define('Table.Wrap', { tag: 'div', base: 'iris-table-wrap' });
  IRIS.define('Table.Footer', { tag: 'div', base: 'iris-table-footer' });
  /* v1.0.19l CMP2: 화면 줄 · 표 모양을 이 부품의 변형(--) · 칸(__)으로 가져옴 — 화면 클래스는 배치만, 모양은 아래 클래스(문서 4-16 · 4-14 표 '화면 변형').
   * 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 53개 */
  IRIS.define('Table.Look', { tag: 'div', base: '', enums: { look: { '__row--press': 'iris-table__row--press', '__pol-bar': 'iris-table__pol-bar', '__pol-name': 'iris-table__pol-name', '__pol-note': 'iris-table__pol-note', '__toolbar-count': 'iris-table__toolbar-count', '--org': 'iris-table--org', '--set': 'iris-table--set', '__csv-box': 'iris-table__csv-box', '__csv-head': 'iris-table__csv-head', '__csv-list': 'iris-table__csv-list', '__csv-name': 'iris-table__csv-name', '__csv-row': 'iris-table__csv-row', '__csv-sect': 'iris-table__csv-sect', '__csv-sms': 'iris-table__csv-sms', '__csv-stat': 'iris-table__csv-stat', '__csv-v': 'iris-table__csv-v', '__org-addb': 'iris-table__org-addb', '__org-cand': 'iris-table__org-cand', '__org-cands': 'iris-table__org-cands', '__org-chev': 'iris-table__org-chev', '__org-ini': 'iris-table__org-ini', '__org-mgr': 'iris-table__org-mgr', '__org-mgrs': 'iris-table__org-mgrs', '__org-n': 'iris-table__org-n', '__org-none': 'iris-table__org-none', '__org-none--in': 'iris-table__org-none--in', '__org-person': 'iris-table__org-person', '__org-pick': 'iris-table__org-pick', '__org-pn': 'iris-table__org-pn', '__org-pph': 'iris-table__org-pph', '__org-prow': 'iris-table__org-prow', '__org-pteam': 'iris-table__org-pteam', '__org-row': 'iris-table__org-row', '__org-row--head': 'iris-table__org-row--head', '__org-sec': 'iris-table__org-sec', '__org-sechead': 'iris-table__org-sechead', '__org-sms': 'iris-table__org-sms', '__org-tbtn': 'iris-table__org-tbtn', '__org-team': 'iris-table__org-team', '__org-teamlist': 'iris-table__org-teamlist', '__org-teams': 'iris-table__org-teams', '__org-warn': 'iris-table__org-warn', '__org-who': 'iris-table__org-who', '__pol-row': 'iris-table__pol-row', '__rc-grp': 'iris-table__rc-grp', '__rc-head': 'iris-table__rc-head', '__rc-no': 'iris-table__rc-no', '__rc-row': 'iris-table__rc-row', '__rp-amt': 'iris-table__rp-amt', '__rp-budhead': 'iris-table__rp-budhead', '__rp-desc': 'iris-table__rp-desc', '__rp-head': 'iris-table__rp-head', '__rp-tbl': 'iris-table__rp-tbl', '__rp-tilehead': 'iris-table__rp-tilehead' } } });
});
