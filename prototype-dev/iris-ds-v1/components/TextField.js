/*! IRIS 부품 · TextField
 * Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab
 * 원본: wanteddev/montage-web packages/core/src/components/text-field/index.tsx · 라이선스 원문: iris-ds-v1/LICENSE-montage.txt
 * 가져온 것: leadingContent(왼쪽 아이콘) · trailing(뒤 내용 = children) · invalid(aria-invalid) · 제어/비제어 값
 * 바꾼 것: 모양은 iris-components.css 클래스(.iris-input, --picker, .iris-input-wrap) + IRIS 토큰만. Montage 스타일 · theme · sx · 값 0, 바깥 불러오기 0.
 * v1.0.20d 규칙: 주소를 받는 칸 = read-only + leadingIcon #i-search + 옆 Button [검색](L 48 · primary · .iris-place__btn, 늘 켜짐) → 주소 검색 창(손으로 주소를 치지 않음) · 장소(장례식장 · 예식장) = PlaceSearchField + [검색] — v1.0.20e 버튼 이름 · 모양 하나로
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('TextField', { tag: 'input', base: 'iris-input', bools: { picker: 'iris-input--picker' } }, function (p, u, s) {
    var o = u.rest(s, p, ['leadingIcon', 'invalid', 'wrapClassName', 'inputStyle']), c = u.cls(s, Object.assign({}, p, { className: p.inputClassName || (p.leadingIcon ? undefined : p.className) }));
    delete o.inputClassName; if (c) o.className = c;
    if (u.on(p.invalid)) o['aria-invalid'] = true;
    if (!p.leadingIcon) { var st = u.style(p.boxStyle); if (!p.children) { if (st) o.style = st; return u.h('input', o); } var ws = u.wrap('iris-input-wrap iris-input-wrap--plain', p); return u.h('span', ws, u.h('input', o), p.children); }
    var is = u.style(p.inputStyle); if (is) o.style = is;
    return u.h('span', u.wrap('iris-input-wrap', p), u.icon(p.leadingIcon), u.h('input', o), p.children);
  });
  /* v1.0.19l CMP2: 이름표 옆 필수 점(4×4 빨강 동그라미) — 이름표(.iris-field__label · 서류 줄 이름표) 안에서만 그림 */
  IRIS.define('TextField.Required', { tag: 'span', base: 'iris-required' });
});
