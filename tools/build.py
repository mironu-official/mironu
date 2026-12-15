"""Generate GitHub Pages redirects. The six public index.html files are the page sources."""
from pathlib import Path
from posixpath import relpath

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://' + (ROOT / 'CNAME').read_text(encoding='utf-8').strip()
SECTIONS = ('company', 'approach', 'products', 'lab', 'contact')
LEGACY_PAGES = {
    **{f'{section}.html': section for section in SECTIONS},
    'consulting.html': 'approach',
    'policy-management.html': 'products',
}
REDIRECTS = {
    **LEGACY_PAGES,
    **{f'pages/{name}': section for name, section in LEGACY_PAGES.items()},
    'pages/index.html': '',
    'consulting/index.html': 'approach',
    'products/policy-management/index.html': 'products',
    'templates/header.html': '',
    'templates/footer.html': '',
    'templates/layout.html': '',
    'templates/sodam.html': 'lab',
    'templates/workflow.html': 'products',
}


def write_redirect(source, section):
    folder = Path(source).parent.as_posix()
    target = relpath(section or '.', folder) + '/'
    canonical = f'{SITE}/{section}/' if section else f'{SITE}/'
    icon = relpath('favicon.svg', folder)
    html = f"""<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <link rel="canonical" href="{canonical}">
  <link rel="icon" type="image/svg+xml" sizes="any" href="{icon}">
  <title>페이지 이동</title>
  <script>location.replace('{target}' + location.search + location.hash)</script>
  <meta http-equiv="refresh" content="0;url={target}">
</head>
<body><a href="{target}">페이지 이동</a></body>
</html>
"""
    destination = ROOT / source
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(html.encode('utf-8'))


def build():
    for section in ('', *SECTIONS):
        page = ROOT / section / 'index.html'
        if not page.is_file():
            raise FileNotFoundError(page)
    for source, section in REDIRECTS.items():
        write_redirect(source, section)
    print(f'Checked {1 + len(SECTIONS)} pages and built {len(REDIRECTS)} redirects.')


if __name__ == '__main__':
    build()
