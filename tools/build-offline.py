#!/usr/bin/env python3
"""공유용 단일 파일 만들기 — 눌러 보는 시안을 인터넷 없이 더블클릭으로 열리는 HTML 하나로 묶는다.

쓰는 법(저장소 맨 위에서):
    python3 tools/build-offline.py 0.4.0
→ prototype/iris-console-v0.4.0-offline.html

묶는 것: 시안 HTML · support.js · 부품 JS · 토큰 · 부품 CSS · 부고장(obit/) · 그림 · React · Pretendard 글꼴.
React · 글꼴은 처음 한 번 CDN에서 받아 캐시(기본 ~/.cache/iris-offline, IRIS_OFFLINE_CACHE로 바꿈)에 둔다.
"""
import base64, json, mimetypes, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('IRIS_OFFLINE_CACHE', os.path.expanduser('~/.cache/iris-offline'))
CDN = {
    'react': 'https://unpkg.com/react@18.3.1/umd/react.production.min.js',
    'react-dom': 'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js',
    'font': 'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/woff2/PretendardVariable.woff2',
}
PRETENDARD_CSS = 'pretendardvariable-dynamic-subset'


def cached(key):
    os.makedirs(CACHE, exist_ok=True)
    p = os.path.join(CACHE, os.path.basename(CDN[key]))
    if not os.path.exists(p):
        with urllib.request.urlopen(CDN[key]) as r, open(p, 'wb') as f:
            f.write(r.read())
    return open(p, 'rb').read()


def data_uri(path):
    mime = mimetypes.guess_type(path)[0] or 'application/octet-stream'
    return 'data:%s;base64,%s' % (mime, base64.b64encode(open(path, 'rb').read()).decode())


def read(path):
    return open(path, encoding='utf-8').read()


def script(code):
    return '<script>' + code.replace('</script', '<\\/script') + '</script>'


def inline_assets(text, base_dir):
    """'../iris-ds/assets/…png' 같은 그림 경로를 data URI로."""
    def rep(m):
        p = os.path.normpath(os.path.join(base_dir, m.group(2)))
        return m.group(1) + data_uri(p) if os.path.exists(p) else m.group(0)
    return re.sub(r'''(["'(]\s*)((?:\.\./|\./)*[\w./-]*assets/[\w./-]+\.(?:png|jpe?g|svg|webp|gif))''', rep, text)


def css_inline(css_path):
    base = os.path.dirname(css_path)
    def rep(m):
        u = m.group(2)
        if u.startswith(('data:', 'http', '#')):
            return m.group(0)
        p = os.path.normpath(os.path.join(base, u))
        return 'url(%s%s%s)' % (m.group(1), data_uri(p), m.group(1)) if os.path.exists(p) else m.group(0)
    return re.sub(r'''url\((['"]?)([^'")]+)\1\)''', rep, read(css_path))


def main(ver):
    src = os.path.join(ROOT, 'prototype', 'iris-console-v%s.html' % ver)
    out = os.path.join(ROOT, 'prototype', 'iris-console-v%s-offline.html' % ver)
    base = os.path.dirname(src)
    html = read(src)

    # 글꼴: CDN 부분 집합 CSS → 가변 글꼴 하나를 data URI로
    font = base64.b64encode(cached('font')).decode()
    html = re.sub(r'<link[^>]*%s[^>]*>' % PRETENDARD_CSS,
                  "<style>@font-face{font-family:'Pretendard Variable';font-style:normal;font-display:swap;"
                  "font-weight:45 920;src:url(data:font/woff2;base64,%s) format('woff2')}</style>" % font, html)

    # 내 CSS: <link href="…css"> → <style>
    def link(m):
        p = os.path.normpath(os.path.join(base, m.group(1)))
        return '<style>%s</style>' % css_inline(p)
    html = re.sub(r'<link rel="stylesheet" href="((?!https?:)[^"]+\.css)">', link, html)

    # x-import로 불러오는 JS(부고장 등) → 런타임이 파일 대신 읽는 묶음(__resourceBlobs)
    blobs = {}
    for u in sorted(set(re.findall(r'<x-import[^>]*\sfrom="((?!https?:)[^"]+\.js)"', html))):
        blobs[u] = inline_assets(read(os.path.normpath(os.path.join(base, u))), base)
    pre = ['window.__resources={};', 'window.__resourceBlobs={};']
    for u, code in blobs.items():
        pre.append('window.__resourceBlobs[%s]=new Blob([%s],{type:"text/javascript"});' % (json.dumps(u), json.dumps(code)))
    boot = script(cached('react').decode()) + script(cached('react-dom').decode()) + script(''.join(pre))

    # 내 JS: <script src="…js"> → 본문을 그대로.
    # 템플릿(<x-dc>) 안의 스크립트는 런타임이 글자를 바꿔 읽으므로(setUp → sc-camel-set-up) 템플릿 바로 앞으로 꺼낸다.
    SRC = r'<script src="((?!https?:)[^"]+\.js)"></script>'
    def code_of(u):
        return script(inline_assets(read(os.path.normpath(os.path.join(base, u))), base))
    i = html.index('<x-dc')
    head, tpl = html[:i], html[i:]
    moved = []
    tpl = re.sub(SRC, lambda m: moved.append(code_of(m.group(1))) or '', tpl)
    head = re.sub(SRC, lambda m: (boot if m.group(1).endswith('support.js') else '') + code_of(m.group(1)), head)
    if 'window.__resourceBlobs' not in head:
        sys.exit('support.js를 찾지 못해 React를 넣지 못했습니다.')
    html = head + ''.join(moved) + tpl

    html = inline_assets(html, base)
    left = sorted(set(re.findall(r'''(?:src|href)=["']((?!https?:|data:|#|mailto:|javascript:|\{)[^"']+)''', html)))
    open(out, 'w', encoding='utf-8').write(html)
    print('%s · %.1fMB' % (os.path.relpath(out, ROOT), os.path.getsize(out) / 1048576))
    if left:
        print('남은 상대 경로(확인 필요):', ', '.join(left[:20]))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '0.4.0')
