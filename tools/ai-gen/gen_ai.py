#!/usr/bin/env python3
"""AI가 읽는 파일 만들기 — IRIS 콘솔 저장소 맨 위에서 실행해요.

  node tools/ai-gen/defs.js iris-ds/components ai/_data/component-defs.json
  python3 tools/ai-gen/gen_ai.py

읽는 것(원본): iris-ds/components/*.js · iris-ds/contracts/*.md · iris-ds/iris-components.css ·
             iris-ds/iris-tokens.css · iris-ds/iris-tokens.json · prototype/screens/list.json · prototype/screens/changed.json ·
             ai/_data/rendered-html.json(부품 시트에서 뽑은 그려진 HTML) · ai/_data/screen-usage.json(화면별 부품 수)
만드는 것: ai/design-system.json · ai/tokens.md · ai/tokens.json · ai/components/*.md · ai/components/index.md ·
          ai/screens.md · ai/screens.json · ai/llms-full.txt
손으로 쓴 것(이 스크립트가 덮어쓰지 않음): llms.txt · AGENTS.md · ai/README.md · ai/rules.md
"""
import json, os, re, glob, datetime

ROOT = os.getcwd()
DS = 'iris-ds'
VERSION = '0.4.0'
DS_VERSION = 'v1.0.20j'
REPO_RAW = 'https://raw.githubusercontent.com/IRIS-Corp/gounmaeum-planning/main/'

def rd(p):
    return open(os.path.join(ROOT, p), encoding='utf8').read()

def wr(p, s):
    full = os.path.join(ROOT, p)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, 'w', encoding='utf8').write(s)

CATS = [
    ('1 기본 · 입력', 'Button TextButton IconButton Icon Text TextField TextArea Select SearchField PlaceSearchField Checkbox Radio Switch FileDropzone DatePicker PeriodFilter'),
    ('2 고르기', 'RadioCard RadioRow SegmentedControl Chip Tabs'),
    ('3 표시 · 목록', 'Badge CountBadge Avatar IconTile Table Pagination ListRow KeyValueRow StatTile Timeline ProgressBar ProgressSteps Stepper FaqItem TodoBox'),
    ('4 카드 · 안내', 'Card Section InfoBox Notice EmptyState ResultCard SetupCard Preview SummaryPanel'),
    ('5 떠 있는 층', 'Modal BottomSheet Popover Menu Toast Tooltip'),
    ('6 화면 틀', 'AppShell SideNav TopBar Rail CalendarPanel DetailPanel BottomBar AuthLayout ErrorState GuidePanel Tutorial'),
]
CAT_OF = {n: c for c, names in CATS for n in names.split()}

# ---------- 토큰 ----------
def parse_tokens():
    css = rd(f'{DS}/iris-tokens.css')
    group = ''
    toks = []
    for line in css.splitlines():
        g = re.match(r'\s*/\*\s*──\s*(.+?)\s*─', line)
        if g:
            group = g.group(1).strip()
            continue
        g2 = re.match(r'\s*/\*\s*([^*─][^*]{0,40}?)\s*\*/\s*$', line)
        if g2 and not line.strip().startswith('--'):
            sub = g2.group(1).strip()
            if len(sub) < 30:
                group_sub = sub
        m = re.match(r'\s*(--[a-z0-9-]+)\s*:\s*([^;]+);\s*(?:/\*\s*(.*?)\s*\*/)?', line)
        if m:
            toks.append({'name': m.group(1), 'value': m.group(2).strip(), 'comment': (m.group(3) or '').strip(), 'group': group})
    vals = {t['name']: t['value'] for t in toks}
    def resolve(v, depth=0):
        if depth > 10:
            return v
        return re.sub(r'var\((--[a-z0-9-]+)\)', lambda mm: resolve(vals.get(mm.group(1), mm.group(0)), depth + 1), v)
    for t in toks:
        t['resolved'] = resolve(t['value'])
    # 새 이름(피그마 Variables) 대응
    newname = {}
    try:
        J = json.loads(rd(f'{DS}/iris-tokens.json'))
        for col in J.get('collections', []):
            for v in col.get('variables', []):
                web = (v.get('codeSyntax') or {}).get('WEB')
                for old in v.get('replaces', []) or []:
                    newname[old] = {'figma': f"{col['name']}/{v['name']}" if not v['name'].startswith(col['name']) else v['name'], 'css': web}
                if web and web in vals and web not in newname:
                    newname[web] = {'figma': v['name'], 'css': web}
        cols = {c['name']: len(c.get('variables', [])) for c in J.get('collections', [])}
    except Exception:
        cols = {}
    for t in toks:
        nn = newname.get(t['name'])
        if nn:
            t['figma'] = nn['figma']
            if nn['css'] and nn['css'] != t['name']:
                t['newCss'] = nn['css']
    return toks, vals, cols

# ---------- CSS 규칙 ----------
def parse_css_rules(css):
    """맨 위 규칙과 @media 안 규칙을 (선택자, 본문, 감싼 @media) 로."""
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out = []
    def walk(s, wrap=None):
        i, n = 0, len(s)
        while i < n:
            j = s.find('{', i)
            if j < 0:
                break
            sel = s[i:j].strip()
            depth, k = 1, j + 1
            while k < n and depth:
                if s[k] == '{':
                    depth += 1
                elif s[k] == '}':
                    depth -= 1
                k += 1
            body = s[j + 1:k - 1]
            if sel.startswith('@media') or sel.startswith('@supports'):
                walk(body, sel)
            elif sel.startswith('@'):
                pass
            else:
                out.append((sel, body.strip(), wrap))
            i = k
    walk(css)
    return out

# ---------- 계약 ----------
def split_sections(md):
    secs, cur, buf = {}, '_head', []
    for line in md.splitlines():
        m = re.match(r'^## (\d+)\.', line)
        if m:
            secs[cur] = '\n'.join(buf).strip()
            cur, buf = m.group(1), [line]
        elif line.startswith('## '):
            secs[cur] = '\n'.join(buf).strip()
            cur, buf = line[3:].strip(), [line]
        else:
            buf.append(line)
    secs[cur] = '\n'.join(buf).strip()
    return secs

def fix_links(md, from_dir, to_dir):
    """from_dir 기준 상대 링크를 to_dir 기준으로 바꿔요(계약 글을 ai/components로 옮길 때)."""
    def rep(m):
        u = m.group(2)
        if u.startswith(('http', '#', 'mailto', '/')):
            return m.group(0)
        path, _, frag = u.partition('#')
        tgt = os.path.normpath(os.path.join(from_dir, path))
        if not os.path.exists(os.path.join(ROOT, tgt)):
            return m.group(0)
        new = os.path.relpath(tgt, to_dir) + (('#' + frag) if frag else '')
        return m.group(1) + '(' + new + ')'
    return re.sub(r'(\]\()([^)\s]+)\)'.replace('(\\]\\()', '(\\]\\()'), lambda m: rep(m), md) if False else re.sub(r'(\])\(([^)\s]+)\)', lambda m: rep(m) if True else m.group(0), md)

def demote(md, by=1):
    return re.sub(r'^(#{2,5}) ', lambda m: '#' * (len(m.group(1)) + by) + ' ', md, flags=re.M)

def main():
    defs = json.loads(rd('ai/_data/component-defs.json'))
    snips = json.loads(rd('ai/_data/rendered-html.json'))
    usage = json.loads(rd('ai/_data/screen-usage.json'))
    screens = json.loads(rd('prototype/screens/list.json'))
    changed = json.loads(rd('prototype/screens/changed.json'))
    toks, tokvals, cols = parse_tokens()
    rules = parse_css_rules(rd(f'{DS}/iris-components.css'))
    combined = {os.path.basename(p): rd(p) for p in glob.glob(f'{DS}/contracts/_*.md')}
    names = sorted(k for k in defs if not k.endswith('__header'))
    global SCREEN_HTML
    SCREEN_HTML = {os.path.basename(f)[:-5]: open(f, encoding='utf8').read() for f in glob.glob('prototype/screens/*.html') if not f.endswith('index.html')}
    title_of = {s['id']: s['title'] for s in screens}

    comps = []
    for name in names:
        ds = [d for d in defs[name] if isinstance(d, dict)]
        header = defs.get(name + '__header', '')
        main_def = next((d for d in ds if d.get('path') == name), ds[0] if ds else {})
        base = main_def.get('base') or ''
        classes = set()
        props_enum, props_bool, parts = {}, {}, []
        base_list = base.split()
        css_base = base_list[-1:] if len(base_list) > 1 else base_list
        classes.update(css_base)
        for d in ds:
            if d.get('base') and d is not main_def:
                classes.update(d['base'].split())
            for p, mp in (d.get('enums') or {}).items():
                for v, c in mp.items():
                    for cc in str(c).split():
                        classes.add(cc)
                if d.get('path') == name:
                    props_enum[p] = mp
            for p, c in (d.get('bools') or {}).items():
                for cc in str(c).split():
                    classes.add(cc)
                if d.get('path') == name:
                    props_bool[p] = c
            if d.get('path') != name:
                parts.append({'name': d.get('path'), 'tag': d.get('tag'), 'base': d.get('base') or None,
                              'enums': d.get('enums') or None, 'bools': d.get('bools') or None})
        classes.discard('')
        # 이 부품의 CSS 규칙
        prefixes = sorted({c for c in classes if c}, key=len, reverse=True)
        pat = None
        if prefixes:
            pat = re.compile(r'\.(?:' + '|'.join(re.escape(c) for c in prefixes) + r')(?:(?:--|__)[A-Za-z0-9_-]+)?(?![A-Za-z0-9_-])')
        mine = [r for r in rules if pat and pat.search(r[0])]
        css_txt = ''
        for sel, body, wrap in mine:
            b = '; '.join(x.strip() for x in body.split(';') if x.strip())
            line = f'{sel} {{ {b} }}'
            css_txt += (f'{wrap} {{ {line} }}\n' if wrap else line + '\n')
        all_classes = sorted(set(re.findall(r'\.(iris-[A-Za-z0-9_-]+)', ' '.join(r[0] for r in mine))) | classes)
        used_tokens = sorted(set(re.findall(r'var\((--[a-z0-9-]+)', css_txt)))
        # 계약
        cpath = f'{DS}/contracts/{name}.md'
        contract, csecs, cfile = '', {}, None
        if os.path.exists(cpath):
            contract = rd(cpath); csecs = split_sections(contract); cfile = cpath
        else:
            for fn, txt in combined.items():
                if re.search(r'\b' + re.escape(name) + r'\b', txt) or re.search(re.escape(base), txt or ''):
                    cfile = f'{DS}/contracts/{fn}'
                    keep, lines = [], txt.splitlines()
                    for i, l in enumerate(lines):
                        if re.search(r'\b' + re.escape(name) + r'\b', l) or (base and base in l):
                            keep.extend(lines[max(0, i - 1):i + 3])
                    contract = '\n'.join(dict.fromkeys(keep))[:6000]
                    break
        # 한 줄 설명
        summary = ''
        if csecs.get('1'):
            for l in csecs['1'].splitlines()[1:]:  # 첫 문단 = 한 줄 설명
                if l.strip() and not l.startswith('-'):
                    summary = l.strip(); break
        if not summary:
            m = re.search(r'동작 · 접근성:\s*(.+)', header)
            summary = m.group(1).strip() if m else ''
        hdr_lines = [re.sub(r'^\s*\*\s?', '', l) for l in header.splitlines()[1:-1]]
        hdr_lines = [l for l in hdr_lines if l and 'License' not in l and '라이선스' not in l]
        scr = sorted(((sid, n) for sid, u in usage.items() for k, n in u.items() if k == name), key=lambda x: x[0])
        if not scr and css_base:
            pat_c = re.compile(r'class="[^"]*\b' + re.escape(css_base[0]) + r'\b')
            for sid in sorted(SCREEN_HTML):
                k = len(pat_c.findall(SCREEN_HTML[sid]))
                if k:
                    scr.append((sid, k)); usage.setdefault(sid, {})[name] = k
        snip = snips.get(name)
        if not snip and css_base:
            for sid in sorted(SCREEN_HTML):
                h = SCREEN_HTML[sid]
                m = re.search(r'<(\w+)\b[^>]*class="[^"]*\b' + re.escape(css_base[0]) + r'\b[^"]*"[^>]*>', h)
                if m:
                    tag = m.group(1); end = h.find('</' + tag + '>', m.end())
                    frag = h[m.start(): end + len(tag) + 3] if end > 0 else m.group(0)
                    frag = re.sub(r'<svg\b[^>]*>.*?</svg>', '<svg data-icon="svg"></svg>', frag, flags=re.S)
                    snip = re.sub(r'\s+', ' ', frag)[:2200] + f'  <!-- 화면: {sid}.html -->'
                    break
        snips[name] = snip
        comps.append({
            'name': name, 'category': CAT_OF.get(name, '기타'), 'summary': summary,
            'file': f'{DS}/components/{name}.js', 'contract': cfile,
            'tag': main_def.get('tag'), 'baseClass': base or None, 'behavior': main_def.get('behavior') or None,
            'props': {'enum': {p: list(m.keys()) for p, m in props_enum.items()}, 'bool': list(props_bool.keys())},
            'propClasses': {'enum': props_enum, 'bool': props_bool},
            'parts': parts, 'classes': all_classes, 'tokensUsed': used_tokens,
            'screens': [s for s, _ in scr], 'renderedHtml': snips.get(name),
            '_css': css_txt, '_csecs': csecs, '_contract': contract, '_hdr': hdr_lines,
        })

    # ---------- ai/components/*.md ----------
    os.makedirs(os.path.join(ROOT, 'ai/components'), exist_ok=True)
    for c in comps:
        n = c['name']; L = []
        L.append(f"# {n}\n")
        L.append(f"> 분류 **{c['category']}** · 소스 [`{c['file']}`](../../{c['file']}) · " + (f"계약 [`{c['contract']}`](../../{c['contract']})" if c['contract'] else '계약 없음') + f" · 쓰인 화면 {len(c['screens'])}장 · 디자인 시스템 {DS_VERSION}\n")
        L.append(f"{c['summary']}\n")
        if c['_csecs'].get('1'):
            body1 = '\n'.join(c['_csecs']['1'].splitlines()[1:]).strip()
            if body1.startswith(c['summary']):
                body1 = body1[len(c['summary']):].strip()
            L.append('## 언제 쓰나\n' + body1 + '\n')
        L.append('## 코드 기준 (소스에서 자동으로 뽑음 · 계약과 다르면 이쪽이 맞아요)\n')
        L.append(f"- 태그 `<{c['tag']}>` · 기본 클래스 `{c['baseClass'] or '(없음 · 클래스 계약만)'}` · 공통 동작 `{c['behavior'] or '없음'}`")
        if c['propClasses']['enum']:
            L.append('\n| 속성 | 값 → 붙는 클래스 |\n|---|---|')
            for p, mp in c['propClasses']['enum'].items():
                L.append(f"| `{p}` | " + ' · '.join(f"`{v}` → `{cl}`" for v, cl in mp.items()) + ' |')
        if c['propClasses']['bool']:
            L.append('\n| 켜고 끄는 속성 | 켜면 붙는 클래스 |\n|---|---|')
            for p, cl in c['propClasses']['bool'].items():
                L.append(f"| `{p}` | `{cl}` |")
        if c['parts']:
            L.append('\n하위 부품 · 변형 클래스(화면 HTML에 클래스를 그대로 붙여 써요):\n')
            for p in c['parts']:
                desc = []
                if p.get('base'): desc.append(f"기본 `{p['base']}`")
                for pp, mp in (p.get('enums') or {}).items():
                    desc.append(f"`{pp}`: " + ' · '.join(f"`{cl}`" for cl in mp.values()))
                for pp, cl in (p.get('bools') or {}).items():
                    desc.append(f"`{pp}` → `{cl}`")
                L.append(f"- `{p['name']}` (`<{p.get('tag')}>`) " + ' · '.join(desc))
        if c['_hdr']:
            L.append('\n소스 머리 설명(변경 기록 포함):\n')
            L.append('\n'.join('> ' + l for l in c['_hdr'][:14]))
        L.append('')
        if c['_csecs'].get('3'):
            L.append(demote(c['_csecs']['3']) + '\n')
        L.append('## 쓰는 법\n')
        if c['_csecs'].get('2'):
            L.append(demote(c['_csecs']['2']).replace('### 2. 가져오는 곳', '### 가져오는 곳') + '\n')
        if c['renderedHtml']:
            L.append('### 그려진 HTML (부품 시트에서 실제로 그려진 결과 · 아이콘은 `<svg data-icon="이름">`으로 줄임)\n')
            L.append('```html\n' + c['renderedHtml'] + '\n```\n')
        if c['_csecs'].get('6'):
            L.append(demote(c['_csecs']['6']) + '\n')
        for k, title in (('4', None), ('7', None), ('8', None), ('9', None)):
            if c['_csecs'].get(k):
                L.append(demote(c['_csecs'][k]) + '\n')
        if not c['_csecs'] and c['_contract']:
            L.append(f"## 계약 발췌 (`{c['contract']}`)\n\n" + c['_contract'] + '\n')
        if c['tokensUsed']:
            L.append('## 쓰는 토큰 (이 부품 CSS가 실제로 부르는 것)\n')
            L.append('| 토큰 | 값 |\n|---|---|')
            for t in c['tokensUsed']:
                v = next((x['resolved'] for x in toks if x['name'] == t), '(iris-tokens.css에 없음 · 부품 지역 변수)')
                L.append(f'| `{t}` | `{v}` |')
            L.append('')
        if n == 'Icon':
            L.append('## 쓰인 화면\n\n거의 모든 화면(버튼 · 줄 · 메뉴 안 아이콘). 화면 파일에서는 `<use>`를 펼친 `<svg>`로 들어가 있어서 따로 세지 않았어요.\n')
        if c['screens']:
            L.append('## 쓰인 화면\n')
            L.append(' · '.join(f"[{title_of.get(s, s)}](../../prototype/screens/{s}.html)" for s in c['screens']) + '\n')
        if c['_css']:
            css = c['_css']
            if len(css) > 14000:
                css = css[:14000] + '\n/* …(길어서 줄임 · 전체는 iris-ds/iris-components.css) */\n'
            L.append('## CSS (iris-components.css에서 이 부품 규칙만 · 고치지 말고 읽기만)\n')
            L.append('```css\n' + css + '```\n')
        wr(f'ai/components/{n}.md', fix_links('\n'.join(L), f'{DS}/contracts', 'ai/components'))

    # index
    IX = [f'# 부품 62개 목록 (IRIS 디자인 시스템 {DS_VERSION})\n',
          '부품 하나 = 파일 하나. 화면을 만들 때는 이 목록에서 고르고, 그 부품 파일만 읽어요. 새 부품을 만들지 않아요.\n']
    for cat, nm in CATS:
        IX.append(f'## {cat}\n\n| 부품 | 무엇 | 기본 클래스 | 쓰인 화면 |\n|---|---|---|---|')
        for n in nm.split():
            c = next(x for x in comps if x['name'] == n)
            IX.append(f"| [{n}]({n}.md) | {c['summary'][:90].replace('|', '/')} | `{c['baseClass'] or '-'}` | {len(c['screens'])} |")
        IX.append('')
    wr('ai/components/index.md', '\n'.join(IX))

    # ---------- 토큰 ----------
    TK = [f'# 토큰 (값의 유일한 출처: `iris-ds/iris-tokens.css`)\n',
          f'CSS 변수 {len(toks)}개 · 피그마 Variables: ' + ' · '.join(f'{k} {v}' for k, v in cols.items()) + '\n',
          '- 화면 · 부품은 **의미 토큰(`--color-*`, `--space-*`, `--radius-*`, `--text-*` …)만** 써요. 기본 색(`--iris-*`)은 화면에서 직접 쓰지 않아요.',
          '- 표에 없는 값(# · rgba · 임의 px)을 만들지 않아요. 필요하면 토큰을 더하자고 보고해요.',
          '- "새 이름" = 피그마 Variables 이름(`iris-ds/iris-tokens.semantic.css`). 지금 코드는 왼쪽 이름을 써요.\n']
    grp = None
    for t in toks:
        if t['group'] != grp:
            grp = t['group']
            TK.append(f'\n## {grp}\n\n| CSS 변수 | 값 | 최종 값 | 용도 | 새 이름 |\n|---|---|---|---|---|')
        fv = t['resolved'] if t['resolved'] != t['value'] else ''
        TK.append(f"| `{t['name']}` | `{t['value']}` | {('`' + fv + '`') if fv else ''} | {t['comment'].replace('|', '/')} | {t.get('figma', '')} |")
    wr('ai/tokens.md', '\n'.join(TK) + '\n')
    wr('ai/tokens.json', json.dumps([{k: v for k, v in t.items()} for t in toks], ensure_ascii=False, indent=1))

    # ---------- 화면 ----------
    SC, SJ = [f'# 화면 {len(screens)}장 (prototype/screens/)\n',
              '한 장 = 정적 HTML 한 파일(자바스크립트 없음, 부품 CSS를 그대로 씀). 그림은 `prototype/screens/img/`. PC = 1600×1000, 모바일 = 390 폰 틀.',
              '눌러 보는 원본은 `prototype/iris-console-v0.4.0.html`(시연 설정에서 역할 · 기기 바꾸기).\n'], []
    grp = None
    for s in screens:
        if s['group'] != grp:
            grp = s['group']; SC.append(f'\n## {grp}\n')
        u = usage.get(s['id'], {})
        comp_list = ', '.join(f'{k}×{v}' for k, v in sorted(u.items(), key=lambda kv: -kv[1]))
        ch = changed.get(s['id'])
        SC.append(f"- **{s['title']}** — [`{s['id']}.html`](../prototype/screens/{s['id']}.html) · [그림](../prototype/screens/img/{s['id']}.jpg)" + (' · 모바일 390' if s.get('mobile') else '') + f"\n  - 부품: {comp_list}" + (f"\n  - 12/7 손봄: {' / '.join(ch)}" if ch else ''))
        SJ.append({'id': s['id'], 'title': s['title'], 'group': s['group'], 'device': 'mobile-390' if s.get('mobile') else 'pc-1600',
                   'file': f"prototype/screens/{s['id']}.html", 'image': f"prototype/screens/img/{s['id']}.jpg", 'components': u, 'lastTouched': ch})
    wr('ai/screens.md', '\n'.join(SC) + '\n')
    wr('ai/screens.json', json.dumps(SJ, ensure_ascii=False, indent=1))

    # ---------- design-system.json ----------
    DSJ = {
        'meta': {'name': 'IRIS 콘솔 · IRIS 디자인 시스템', 'consoleVersion': VERSION, 'designSystem': DS_VERSION,
                 'generated': datetime.date.today().isoformat(), 'mode': 'light', 'baseViewport': '1600x1000', 'mobileViewport': 390,
                 'repoRaw': REPO_RAW, 'generator': 'tools/ai-gen/gen_ai.py'},
        'scope': {'noMoney': True, 'occasions': ['부고', '결혼'], 'roles': ['대표', '관리자', '일반'], 'darkMode': False},
        'readFirst': ['AGENTS.md', 'ai/rules.md', 'DESIGN.md', 'docs/functional-spec.md'],
        'files': {'tokensCss': f'{DS}/iris-tokens.css', 'tokensNewNames': f'{DS}/iris-tokens.semantic.css', 'tokensFigma': f'{DS}/iris-tokens.json',
                  'componentsCss': f'{DS}/iris-components.css', 'componentsJs': f'{DS}/components/', 'contracts': f'{DS}/contracts/',
                  'sheet': 'iris-ds/iris-ds-sheet.html', 'console': 'prototype/iris-console-v0.4.0.html', 'screens': 'prototype/screens/'},
        'checks': ['node tools/check-tokens.js', 'python3 tools/check-overrides.py'],
        'tokenCollections': cols,
        'tokens': [{'name': t['name'], 'value': t['value'], 'resolved': t['resolved'], 'use': t['comment'], 'group': t['group'], 'figma': t.get('figma')} for t in toks],
        'components': [{k: v for k, v in c.items() if not k.startswith('_')} | {'doc': f"ai/components/{c['name']}.md"} for c in comps],
        'screens': SJ,
    }
    wr('ai/design-system.json', json.dumps(DSJ, ensure_ascii=False, indent=1))

    # ---------- llms-full.txt ----------
    parts = []
    for p in ['llms.txt', 'AGENTS.md', 'ai/rules.md', 'DESIGN.md', 'ai/components/index.md', 'ai/tokens.md', 'ai/screens.md']:
        if os.path.exists(os.path.join(ROOT, p)):
            parts.append(f'\n\n===== FILE: {p} =====\n\n' + rd(p))
    for c in comps:
        t = rd(f"ai/components/{c['name']}.md")
        t = re.sub(r'## CSS \(iris-components.css.*?```css\n.*?```\n', '', t, flags=re.S)
        parts.append(f"\n\n===== FILE: ai/components/{c['name']}.md =====\n\n" + t)
    if os.path.exists(os.path.join(ROOT, 'docs/functional-spec.md')):
        parts.append('\n\n===== FILE: docs/functional-spec.md =====\n\n' + rd('docs/functional-spec.md'))
    wr('ai/llms-full.txt', f'# IRIS 콘솔 v{VERSION} — 한 파일 모음 (AI용 · tools/ai-gen/gen_ai.py가 만듦 · 부품 CSS는 빼고 각 부품 파일에)\n' + ''.join(parts))

    print('부품', len(comps), '· 계약 없음', [c['name'] for c in comps if not c['contract']], '· 그려진 HTML 없음', [c['name'] for c in comps if not c['renderedHtml']],
          '· CSS 없음', [c['name'] for c in comps if not c['_css']], '· 토큰', len(toks), '· 화면', len(SJ))

if __name__ == '__main__':
    main()
