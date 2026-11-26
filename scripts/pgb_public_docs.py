"""Build bundled static information pages from the reviewed bilingual documents."""
from pathlib import Path
import html
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'packages/extension/public'

def inline(text):
    text = html.escape(text)
    text = re.sub(r'`([^`]+)`', r'<code>\1</code>', text)
    text = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', text)
    return re.sub(r'\[([^\]]+)\]\((https?://[^ )]+)\)', r'<a href="\2" rel="noreferrer" target="_blank">\1</a>', text)

def render(markdown):
    result = []
    code = False
    for line in markdown.splitlines():
        if line.startswith('```'):
            result.append('</code></pre>' if code else '<pre><code>')
            code = not code
        elif code:
            result.append(html.escape(line) + '\n')
        elif line.startswith('#'):
            level = min(3, len(line) - len(line.lstrip('#')))
            result.append(f'<h{level}>{inline(line.lstrip("# "))}</h{level}>')
        elif line.strip():
            direction = ' dir="rtl"' if re.search('[\u0600-\u06ff]', line) and not re.search('[a-zA-Z]{5}', line[:40]) else ''
            result.append(f'<p{direction}>{inline(line)}</p>')
    return '\n'.join(result)

pages = [('about', 'About & licenses / اطلاعات و مجوزها', 'PGB-NOTICE.md'),
         ('privacy', 'Privacy / حریم خصوصی', 'release/docs/PRIVACY.md'),
         ('help', 'Help / راهنما', 'release/docs/USER-GUIDE-fa.md')]
for slug, title, source in pages:
    body = render((ROOT / source).read_text())
    if slug == 'about':
        body += '<p><a href="LICENSE.txt">Apache-2.0 license / متن مجوز</a> · <a href="CONTRIBUTORS.txt">Contributors / مشارکت‌کنندگان</a></p>'
    (PUBLIC / f'{slug}.html').write_text(f'''<!doctype html>
<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PGB Signer — {html.escape(title)}</title><link rel="stylesheet" href="fonts/fonts.css"><link rel="stylesheet" href="theme.css"><link rel="stylesheet" href="information.css"></head><body>
<main><header><img src="images/icon-128.png" width="64" height="64" alt="PGB Signer"><div><h1>PGB Signer</h1><p>{html.escape(title)}</p></div></header><nav><a href="about.html">About / اطلاعات</a><a href="help.html">Help / راهنما</a><a href="privacy.html">Privacy / حریم خصوصی</a></nav><article>{body}</article></main></body></html>''')
for source, dest in [('LICENSE', 'LICENSE.txt'), ('CONTRIBUTORS', 'CONTRIBUTORS.txt')]:
    shutil.copyfile(ROOT / source, PUBLIC / dest)
(PUBLIC / 'information.css').write_text('''main {max-width:860px;margin:40px auto;padding:24px;text-align:start;font-family:var(--fontFamily);color:var(--textColor)}
header {display:flex;align-items:center;gap:20px;border-bottom:1px solid var(--inputBorderColor);padding-bottom:24px}h1{margin:0;font-size:28px}p{line-height:1.8;color:var(--subTextColor);overflow-wrap:anywhere}nav{display:flex;flex-wrap:wrap;gap:24px;margin:24px 0}h2{margin-top:32px;font-size:22px}h3{font-size:18px}code{font-family:monospace;background:var(--highlightedAreaBackground);padding:2px 5px;border-radius:4px}pre{overflow:auto;padding:16px;background:var(--boxBackground)}a:hover{text-decoration-thickness:2px}article>h1{font-size:22px}''')

# Local website handoff, never deployed by this helper.
SITE = ROOT / 'release/site'
SITE.mkdir(parents=True, exist_ok=True)
(SITE / 'assets').mkdir(exist_ok=True)
if (ROOT / 'release/brand/pgb-signer-512.png').exists():
    shutil.copyfile(ROOT / 'release/brand/pgb-signer-512.png', SITE / 'assets/pgb-signer.png')
for lang in ('en','fa'):
    direction = 'rtl' if lang == 'fa' else 'ltr'
    body = render((ROOT / f'release/docs/USER-GUIDE-{lang}.md').read_text())
    (SITE / f'installation-{lang}.html').write_text(f'<!doctype html><html lang="{lang}" dir="{direction}"><head><meta charset="utf-8"><title>PGB Signer — Installation</title><link rel="stylesheet" href="pages.css"></head><body><main>{body}</main></body></html>')
    fragment = SITE / f'section-{lang}.html'
    if fragment.exists():
        (SITE / f'preview-{lang}.html').write_text(f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PGB Signer — Section preview</title><link rel="stylesheet" href="pgb-signer-section.css"><style>body{{background:#010719;font-family:Tahoma,sans-serif;margin:0;padding:40px}}main{{max-width:1180px;margin:auto}}</style></head><body><main>{fragment.read_text()}</main></body></html>')
(SITE / 'privacy.html').write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>PGB Signer — Privacy</title><link rel="stylesheet" href="pages.css"></head><body><main>'+render((ROOT / 'release/docs/PRIVACY.md').read_text())+'</main></body></html>')
(SITE / 'pages.css').write_text('body{background:#010719;color:#e0eef6;font:16px/1.9 Tahoma,sans-serif}main{max-width:850px;margin:48px auto;padding:24px}a{color:#8acfff}code{background:#08162d;padding:3px 5px;border-radius:5px}pre{white-space:pre-wrap;direction:ltr;text-align:left}p{overflow-wrap:anywhere}h1,h2{color:#e0eef6}')
