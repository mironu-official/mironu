"""Render shared templates and page sources into GitHub Pages-ready HTML.

Usage: python tools/build.py
Only Python's standard library is required. No runtime server is needed.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = {
    'index': ('정보보호 통합플랫폼', 'Information Security Platform'),
    'lab': ('MIRONU LAB', 'MIRONU LAB'),
    'company': ('회사 소개', 'Company'),
    'products': ('정보보호 통합플랫폼', 'Information Security Platform'),
    'policy-management': ('보안 정책·이행 관리', 'Security Policy & Execution Management'),
    'consulting': ('보안 컨설팅', 'Security Consulting'),
    'approach': ('수행 방식', 'Our Approach'),
    'contact': ('도입 문의', 'Get in Touch'),
}
ROUTES = {page: ('' if page == 'index' else 'products/policy-management/' if page == 'policy-management' else f'{page}/') for page in PAGES}

def resolve_links(html, prefix):
    """Keep authoring links simple; render paths relative to each output folder."""
    def rewrite(match):
        attr, target, suffix = match.groups()
        name = target.removesuffix('.html')
        path = ROUTES.get(name, target)
        return f'{attr}="{prefix}{path}{suffix}"'
    return re.sub(r'(href|src)="\./([^"?#]+)([^\"]*)"', rewrite, html)

def build():
    layout = (ROOT / 'templates/layout.html').read_text(encoding='utf-8')
    header = (ROOT / 'templates/header.html').read_text(encoding='utf-8')
    footer = (ROOT / 'templates/footer.html').read_text(encoding='utf-8')
    for page, (title, title_en) in PAGES.items():
        active_header = header
        active_page = 'products' if page == 'policy-management' else page
        active_header = active_header.replace(f'href="./{active_page}.html"', f'href="./{active_page}.html" aria-current="page"' if page != 'policy-management' else f'href="./{active_page}.html"')
        if active_page == 'products':
            active_header = active_header.replace('class="product-menu"', 'class="product-menu current"')
        content = (ROOT / f'pages/{page}.html').read_text(encoding='utf-8')
        for part in ('workflow', 'sodam'):
            content = content.replace('{{' + part + '}}', (ROOT / f'templates/{part}.html').read_text(encoding='utf-8'))
        values = dict(page=page, title=title, title_en=title_en, header=active_header, footer=footer, content=content)
        output = re.sub(r'\{\{(\w+)\}\}', lambda m: values[m[1]], layout)
        route = ROUTES[page]
        prefix = '../' * len(Path(route).parts) if route else './'
        output = resolve_links(output, prefix)
        destination = ROOT / route / 'index.html'
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(output, encoding='utf-8')
        if page != 'index':
            # Keep previously shared .html URLs usable; all new navigation uses folders.
            target = f'./{route}'
            redirect = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url={target}"><title>페이지 이동</title><script>location.replace({target!r} + location.search + location.hash)</script></head><body><a href="{target}">페이지 이동</a></body></html>'''
            (ROOT / f'{page}.html').write_text(redirect, encoding='utf-8')
    print(f'Built {len(PAGES)} clean-URL pages and 6 legacy redirects.')

if __name__ == '__main__':
    build()
