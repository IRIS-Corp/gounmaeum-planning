/*! IRIS 부품 · PlaceSearchField (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * v1.0.20d FIX8: 예식장도 이 칸(aria-label · placeholder로 이름) — 빈 결과 · 오류 글도 aria-label 이름으로
 * 장례식장 칸 = v3.9 칸 그대로(왼쪽 돋보기 · 글이 있으면 안쪽 오른쪽 ⊗) + 칸 밖 오른쪽 [검색] 버튼(48).
 * 글자만 칠 때는 찾지 않고, [검색] · Enter에서만 onSearch. 결과는 창 없이 칸 바로 아래 펼침 목록(Popover):
 *   '"서울" 검색 결과 n건' + 줄(이름 16/600 · 주소 12 회색) / 찾는 중 · 결과 없음 · 연결 오류는 같은 자리 한 줄. 직접 입력 없음.
 * [검색] 상태: 비었을 때 꺼짐(회색) · 글자가 있으면 primary 채움(파랑 바탕 · 흰 글씨) · 찾는 중 = primary 채움 + 흰 도는 표시(누름 막힘). (개선 12/1 10:35)
 * 고른 뒤(picked) = 흰 칸에 이름(굵게) + 안쪽 오른쪽 ✕ · (onRoomChange가 있으면) 바로 아래 '호실 (선택)' 칸. 주소는 화면에 안 보이고 aria-label에만(개선 12/1).
 * props: value · onChange · onSearch · onClear(⊗) · loading · status(idle|loading|done|empty|error) · count · hits[{name, addr, pick, key}]
 *        onRetry · onClose(Esc) · onArrowDown · picked · name · addr · onReset(✕) · roomValue · onRoomChange · placeholder · id · invalid · searchLabel
 *        sheet(v1.0.19e · 모바일) = 결과를 칸 아래 펼침 대신 아래 시트로
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('PlaceSearchField', { tag: 'div', base: 'iris-place' }, function (p, u, s) {
    var B = IRIS.Button, TF = IRIS.TextField, st = u.style(p.boxStyle), al = p['aria-label'] || '장례식장';
    var cls = u.cx('iris-place', p.className, u.on(p.picked) && 'is-picked');
    if (u.on(p.picked)) {
      return u.h('div', { className: cls, style: st },
        u.h(TF, { id: p.id, className: 'iris-input--static', readOnly: true, value: p.name || '', 'aria-label': al + (p.addr ? ' · ' + p.addr : '') },
          u.h(IRIS.IconButton, { size: 'small', subtle: true, className: 'iris-icon-btn--icon-m', boxStyle: 'position:absolute;right:var(--space-16)', 'aria-label': al + ' 지우고 다시 고르기', onClick: p.onReset }, u.icon('#i-x'))),
        p.note ? u.h('span', { className: 'iris-field__help iris-place__note' }, p.note) : null,   /* v1.0.17e UX04 주소로 넣은 장례식장 = 회색 안내 */
        p.onRoomChange ? u.h(TF, { placeholder: '호실 (선택)', 'aria-label': '호실', value: p.roomValue || '', onChange: p.onRoomChange }) : null);
    }
    var v = p.value == null ? '' : String(p.value), empty = !v.trim(), busy = u.on(p.loading), stt = p.status || 'idle';
    var key = function (e) {
      if (e.key === 'ArrowDown' && p.onArrowDown && stt === 'done') { e.preventDefault(); p.onArrowDown(e); return; }
      if (e.key === 'Escape' && stt !== 'idle' && p.onClose) { e.preventDefault(); e.stopPropagation(); p.onClose(e); return; }
      if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); if (!empty && !busy && p.onSearch) p.onSearch(e); }
    };
    var tf = { id: p.id, type: 'text', autoComplete: 'off', leadingIcon: '#i-search', placeholder: p.placeholder || '장례식장 이름 · 지역', value: v,
      onChange: p.onChange, onKeyDown: key, 'aria-label': al, invalid: p.invalid, 'aria-expanded': String(stt !== 'idle') };
    var pop = null;
    if (stt !== 'idle') {
      var body;
      if (stt === 'loading') body = u.h('div', { className: 'iris-place__line', role: 'status', 'aria-live': 'polite' }, u.h('span', { className: 'iris-place__spin iris-place__spin--s', 'aria-hidden': true }), '장례식장을 찾고 있어요');
      /* v1.0.17e UX04: 결과 없음 = '목록에 없나요?' + [주소로 검색] · [문의하기 ›] (onAddr · onAsk가 있을 때) */
      else if (stt === 'empty') body = [u.h('div', { key: 'e', className: 'iris-place__line', role: 'status' }, '찾는 ' + al + '이 없어요'),
        (p.onAddr || p.onAsk) ? u.h('div', { key: 'm', className: 'iris-place__miss' }, u.h('span', { className: 'iris-place__grow' }, '목록에 없나요?'),
          p.onAddr ? u.h(B, { size: 'small', variant: 'outlined', onClick: p.onAddr }, '주소로 검색') : null,
          p.onAsk ? u.h(IRIS.TextButton, { onClick: p.onAsk }, '문의하기', u.h('svg', { 'aria-hidden': true }, u.h('use', { href: '#i-chev' }))) : null) : null];
      else if (stt === 'error') body = u.h('div', { className: 'iris-place__line', role: 'alert' }, u.h('span', { className: 'iris-place__grow' }, al + ' 정보를 불러오지 못했어요'), u.h(B, { size: 'small', variant: 'outlined', onClick: p.onRetry }, '다시 시도'));
      else body = [u.h('p', { key: 'c', className: 'iris-place__count' }, p.count),
        u.h(IRIS.ListRow.List, { key: 'l', className: 'iris-place__list' }, (p.hits || []).map(function (h, i) {
          return u.h(IRIS.ListRow, { key: i, role: 'option', tabIndex: 0, className: 'iris-place__row', onClick: h.pick, onKeyDown: h.key },
            u.h('div', { className: 'iris-row__main' }, u.h('div', { className: 'iris-row__title' }, h.name), u.h('div', { className: 'iris-place__addr' }, h.addr)));
        }))];
      /* v1.0.19e Q44: sheet = 모바일 — 결과를 아래 시트(BottomSheet)로: 제목 줄 · 결과 · 아래 띠 [닫기] */
      pop = u.on(p.sheet) ? u.h(IRIS.Modal.Dim, { onClick: p.onClose }, u.h(IRIS.BottomSheet, { role: 'dialog', 'aria-modal': 'true', 'aria-label': al + ' 검색 결과', onClick: function (e) { e.stopPropagation(); }, onClose: p.onClose },
          u.h('div', { className: 'iris-sheet__head' }, u.h('h2', { className: 'iris-sheet__title' }, al + ' 찾기')),
          u.h('div', { className: 'iris-sheet__body' }, body),
          u.h('div', { className: 'iris-sheet__foot' }, u.h(B, { size: 'large', variant: 'assistive', onClick: p.onClose }, '닫기'))))
        : u.h(IRIS.Popover, { role: stt === 'done' ? 'listbox' : 'group', 'aria-label': al + ' 검색 결과', variant: 'place', className: 'iris-place__pop', onClose: p.onClose }, u.h('div', { className: 'iris-popover__body' }, body));
    }
    return u.h('div', { className: cls, style: st },
      u.h('div', { className: 'iris-place__row1' },
        u.h('div', { className: 'iris-place__q' },
          u.h(TF, tf, empty ? null : u.h('button', { type: 'button', className: 'iris-place__clear', 'aria-label': '지우기', onClick: p.onClear }, u.h('svg', { 'aria-hidden': true }, u.h('use', { href: '#i-x-circle' })))),
          pop),
        u.h(B, { size: 'large', variant: empty && !busy ? 'outlined' : 'primary', className: u.cx('iris-place__btn', 'iris-btn--off-outlined', !empty && 'is-ready', busy && 'is-busy'), disabled: empty && !busy, loading: busy, onClick: empty ? undefined : p.onSearch },
          u.h('span', { className: 'iris-place__lbl' }, p.searchLabel || '검색'),
          busy ? u.h('span', { className: 'iris-place__spin', 'aria-hidden': true }) : null)));
  });
});
