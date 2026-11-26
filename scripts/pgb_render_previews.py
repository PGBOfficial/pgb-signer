"""Render branded introduction artwork and clearly labeled static UI previews.

Requires WeasyPrint and PyMuPDF as optional artifact tools; not extension dependencies.
UI HTML comes from the actual shipped bundle in pgb_capture_dom.mjs, not a redesigned mockup.
Output is not a Chrome screenshot or an end-to-end extension test.
"""
from pathlib import Path
import base64
import json
import logging
import re
import fitz
from weasyprint import HTML, CSS

ROOT = Path(__file__).resolve().parents[1]
logging.getLogger('weasyprint').setLevel(logging.ERROR)
logo = base64.b64encode((ROOT / 'release/brand/pgb-signer-512.png').read_bytes()).decode()

def png(html, target, width, height, extra=''):
    pdf = HTML(string=html, base_url=str(ROOT)).write_pdf(stylesheets=[CSS(string=f'@page {{size:{width}px {height}px;margin:0}} html,body{{margin:0}}' + extra)])
    doc = fitz.open(stream=pdf, filetype='pdf')
    doc[0].get_pixmap(matrix=fitz.Matrix(96/72,96/72), alpha=False).save(target)
    return len(doc)

promo = ROOT / 'release/promo'
promo.mkdir(exist_ok=True)
for w,h,name in [(440,280,'promo-440x280'),(1400,560,'marquee-1400x560')]:
    small = w == 440
    head = 30 if small else 66
    body = 13 if small else 24
    pad = 24 if small else 70
    mark = 190 if small else 650
    content = f'''<!doctype html><html><head><meta charset="utf-8"><style>
    body{{width:{w}px;height:{h}px;background:#010719;font-family:DejaVu Sans,sans-serif;color:#e0eef6;position:relative;box-sizing:border-box;padding:{pad}px}}
    .eyebrow{{font-size:{10 if small else 13}px;letter-spacing:2px;color:#aab4c5;margin:0 0 {12 if small else 30}px}}
    h1{{font-size:{head}px;font-weight:600;margin:0 0 16px;letter-spacing:-1px}}.copy{{position:relative;z-index:2;width:{240 if small else 700}px}}
    p{{font-size:{body}px;line-height:1.7;margin:0;color:#c0d1e0}}.fa{{font-size:{10 if small else 18}px;margin-top:12px;text-align:left;width:{220 if small else 610}px}}
    .tag{{border:1px solid #48617b;display:inline-block;padding:5px 10px;font-size:{9 if small else 12}px;letter-spacing:1px;margin-top:{20 if small else 32}px}}
    img{{position:absolute;right:{-5 if small else 0}px;bottom:{25 if small else 20}px;width:{mark}px;opacity:{0.5 if small else 1}}}
    </style></head><body><img src="data:image/png;base64,{logo}" alt="PGB Signer"><div class="copy"><p class="eyebrow">PERSIAN GULF BLOCKCHAIN</p><h1>PGB Signer</h1><p>Account Manager<br>&amp; Transaction Signer</p><p class="fa" dir="rtl">مدیریت حساب‌ها و امضاکننده تراکنش‌ها</p><span class="tag">TESTNET · آزمایشی</span></div></body></html>'''
    (promo / f'{name}.html').write_text(content)
    png(content, str(promo / f'{name}.png'), w,h)

results=[]
for source in sorted((ROOT/'release/ui-previews').glob('*.html')):
    markup=source.read_text().replace('http://preview.local/packages/', f'file://{ROOT}/packages/')
    # WeasyPrint does not inherit HTML currentColor into nested SVG as Chromium does.
    def svg_color(match):
        fragment=match.group(0)
        color='#CE9239' if 'warningImage' in fragment else ('#46556F' if 'data-theme="light"' in markup else '#B7CCDC')
        return fragment.replace('fill="currentColor"', f'fill="{color}"')
    markup=re.sub(r'<svg\b.*?</svg>', svg_color, markup, flags=re.S)
    # Only the artifact rendering dimensions change; the real product source stays 560px.
    css='''html,body{width:1280px;height:800px;background:#010719}div#root{height:800px;min-height:800px;max-width:560px;margin:0 auto;overflow:hidden}#preview-note{position:fixed;bottom:8px;right:16px;font:11px DejaVu Sans,sans-serif;color:#aab4c5}'''
    # Resolve static /packages paths for an offline artifact renderer.
    markup=markup.replace('url(/packages/', f'url(file://{ROOT}/packages/')
    markup=markup.replace('url("/packages/', f'url("file://{ROOT}/packages/')
    count=png(markup,str(source.with_suffix('.png')),1280,800,css)
    results.append({'file':source.with_suffix('.png').name,'format':'static UI render, NOT a Chrome screenshot','pages':count})
(ROOT/'signer-reports/preview-renders.json').write_text(json.dumps(results,indent=2))
print(json.dumps(results,indent=2))
