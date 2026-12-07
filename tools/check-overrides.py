#!/usr/bin/env python3
"""덮어쓰기 검사 (IRIS 디자인 시스템 '덧씌우기 금지')
사용: 저장소 맨 위에서  python3 tools/check-overrides.py  [CSS 경로] [화면 HTML 경로]
기본: iris-ds/iris-components.css · 'prototype-dev/iris-console-v0.4.0.html'
검사 4가지(모두 0이어야 PASS):
 1) 바깥 클래스(화면 구역 · 다른 부품)가 부품 클래스의 모양 속성(색 · 글자 · 여백 · 크기 · 모서리 · 선 · 그림자)을 직접 바꾸는 규칙
    → 바깥은 부품 변형 클래스를 붙이거나, 부품이 읽는 변형 토큰(--btn-h 등) 값만 정해야 함
 2) 같은 조건(@media 등) 안에서 같은 선택자 · 같은 속성을 두 번 이상 쓴 곳(뒤 줄이 앞 줄을 덮음)
 3) !important
 4) 화면 HTML의 style · box-style 중 자리 잡기(position · top/right · margin · gap · display · flex 배치)가 아닌 모양 값, 숫자 · 색 직접 입력
 5) 화면 클래스가 직접 가진 모양 규칙
 6) 주석에 묻힌 코드: 한 줄 안에서 // 주석 뒤에 '이름: 값' 코드가 이어져 코드가 꺼진 곳 (2026-12-07 홈 [더 보기] · 복지 정책 [수정] 고장 원인)
"""
import re, sys, collections
css_path = sys.argv[1] if len(sys.argv) > 1 else 'iris-ds/iris-components.css'
html_path = sys.argv[2] if len(sys.argv) > 2 else 'prototype-dev/iris-console-v0.4.0.html'
BASES = ("avatar badge bell bottombar btn cal-dot cal-dots cal-grid calpanel check chip chips count day dim dot drop empty faq file "
         "icon-btn icontile input input-wrap kv kvs list m-tabbar m-topbar menu modal nav-item nav-section nav-sep notice outbox pager panel "
         "place popover profile progress psteps radio rail rcard rlist row rrow search seg select sheet snb stat step stepper subbar summary "
         "switch tab table table-footer table-wrap tabs textarea timeline tip-host toast todobox tooltip topbar card field field-row sel num").split()
VIS = re.compile(r'(?<![a-z-])(color|background|background-color|font|font-size|font-weight|padding|padding-[a-z]+|margin|margin-[a-z]+|gap|border|border-[a-z-]+|radius|width|height|min-height|max-width|min-width|box-shadow|line-height|letter-spacing|grid-template-columns|text-decoration|opacity)\s*:')
def block(cls):
    c = cls[5:]
    for b in sorted(BASES, key=len, reverse=True):
        if c == b or c.startswith(b + '__') or c.startswith(b + '--'): return b
    return None
css = re.sub(r'/\*.*?\*/', '', open(css_path, encoding='utf8').read(), flags=re.S)
over, seen, ctx = [], collections.defaultdict(list), []
for m in re.finditer(r'(@[^{]+)\{|([^{}@]+)\{([^{}]*)\}|\}', css):
    if m.group(1): ctx.append(m.group(1).strip()); continue
    if m.group(2) is None:
        if ctx: ctx.pop()
        continue
    sel, body, ln = m.group(2).strip(), m.group(3), css[:m.start()].count('\n') + 1
    for s in [x.strip() for x in sel.split(',')]:
        for p in re.findall(r'([a-z-]+)\s*:', body): seen[(tuple(ctx), s, p)].append(ln)
        if not VIS.search(body): continue
        cl = re.findall(r'\.(iris-[a-z0-9_-]+)', s)
        if len(cl) < 2: continue
        last = block(cl[-1])
        if last and [c for c in cl[:-1] if block(c) != last and not c.startswith(('iris-t-', 'iris-c-'))]:
            over.append((ln, s))
dups = [(k, v) for k, v in seen.items() if len(v) > 1]
imp = len(re.findall(r'!important', css))
try: html = open(html_path, encoding='utf8').read()
except FileNotFoundError: html = ''
NONPLACE = re.compile(r'(?<![a-z-])(color|background|background-color|font|font-size|font-weight|padding|padding-[a-z]+|border|border-[a-z-]+|border-radius|box-shadow|line-height|letter-spacing|opacity|height|min-height|max-height|width|min-width|max-width)\s*:')
inl = [s for s in re.findall(r'(?:box-style|style)="([^"]*)"', html) if NONPLACE.search(s) and not re.fullmatch(r'\s*(flex:[^;]*;\s*)?min-width:\s*0;?\s*', s) and '{{' not in s]
raw = re.findall(r'(?:box-style|style)="[^"]*(?:#[0-9a-fA-F]{3,6}|rgba?\(|\d+px)[^"]*"', html)
print(f'1) 부품을 바깥에서 칠하는 규칙: {len(over)}'); [print(f'   {ln}행 {s[:110]}') for ln, s in over[:20]]
print(f'2) 같은 조건 · 같은 선택자 · 같은 속성 두 번: {len(dups)}'); [print(f'   {k[1][:90]} · {k[2]} · {v}') for k, v in dups[:20]]
print(f'3) !important: {imp}')
print(f'4) 화면 인라인 모양 값: {len(inl)} · 숫자/색 직접: {len(raw)}'); [print(f'   {s[:110]}') for s in inl[:20]]
# 5) 화면 클래스(부품 JS가 만들지 않는 클래스)가 모양(바탕 · 테두리 · 모서리 · 그림자 · 글자 · 색)을 직접 가지는 규칙 — 2026-12-06 CMP1~4에서 0으로 맞춤
import glob as _glob, os as _os, collections as _col
_comp = set()
for _f in _glob.glob(_os.path.join(_os.path.dirname(css_path), 'components', '*.js')):
    for _c in re.findall(r'iris-[a-z0-9]+(?:-[a-z0-9]+)*', open(_f, encoding='utf8').read()): _comp.add(re.split(r'__|--', _c)[0])
_used = set(re.split(r'__|--', _c)[0] for _c in re.findall(r'iris-[a-z0-9]+(?:[-_][a-z0-9]+)*', html))
_vis = re.compile(r'(?<![-\w])(background(?:-color)?|border(?:-(?:top|bottom|left|right))?|border-radius|box-shadow|font(?:-size|-weight)?|color|outline)\s*:')
_css_nc = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
shape = []
if _comp:
    for _sel, _body in re.findall(r'([^{}]+)\{([^{}]*)\}', _css_nc):
        _roots = set(re.split(r'__|--', _c)[0] for _c in re.findall(r'\.(iris-[a-z0-9]+(?:[-_][a-z0-9]+)*)', _sel))
        _scr = [r for r in _roots if r not in _comp and r in _used and not r.startswith(('iris-t-', 'iris-c-', 'iris-w-'))]
        if _scr and _vis.search(_body): shape.append(_sel.strip()[:110])
print(f'5) 화면 클래스가 직접 가진 모양 규칙: {len(shape)}' + ('' if _comp else ' (components 폴더 없음 · 건너뜀)')); [print(f'   {s}') for s in shape[:20]]
# 6) 주석에 묻힌 코드 — 한 줄 안 // 뒤에 '이름: (' · '이름: this' · '이름: String(' · '이름: !!' 이 이어지면 그 코드는 실행되지 않음
_buried = []
_srcs = [html_path] + _glob.glob(_os.path.join(_os.path.dirname(css_path), 'components', '*.js'))
for _f in _srcs:
    for _n, _line in enumerate(open(_f, encoding='utf8').read().split('\n'), 1):
        _i = _line.find('// ')
        if _i < 0 or _line[max(0, _i - 6):_i].endswith(':'): continue
        if re.search(r"\s[A-Za-z_][A-Za-z0-9_]*: (\(\) =>|\([a-z]\) =>|this\.|String\(|!!)", _line[_i:]):
            _buried.append(f'{_os.path.basename(_f)}:{_n}  {_line[_i:_i+90].strip()}')
print(f'6) 주석에 묻힌 코드: {len(_buried)}'); [print(f'   {s}') for s in _buried[:20]]
bad = len(over) + len(dups) + imp + len(inl) + len(raw) + len(shape) + len(_buried)
print('PASS' if bad == 0 else f'FAIL {bad}')
sys.exit(0 if bad == 0 else 1)
