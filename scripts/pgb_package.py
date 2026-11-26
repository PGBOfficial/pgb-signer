"""Create final Testnet ZIPs locally. No upload, Git push or publication capability."""
from pathlib import Path
import hashlib
import json
import os
import re
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT.parent
BUILD = ROOT / 'packages/extension/build'
REPORT = ROOT / 'release/docs/FINAL-TEST-REPORT.md'
manifest = json.loads((BUILD / 'manifest.json').read_text())
assert manifest['name'] == manifest['short_name'] == 'PGB Signer'
assert manifest['description'] == 'Account Manager & Transaction Signer for Persian Gulf Blockchain'
assert manifest['permissions'] == ['storage', 'tabs']

def make_zip(name, files):
    target = OUTPUT / name
    unique = {local: path for path, local in files}
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as out:
        for local, path in sorted(unique.items()):
            out.write(path, local)
    with zipfile.ZipFile(target) as check:
        assert check.testzip() is None
    return {'name': name, 'bytes': target.stat().st_size, 'sha256': hashlib.sha256(target.read_bytes()).hexdigest()}

def include_source(name):
    parts = Path(name).parts
    if any(p in {'node_modules', '.git', '__pycache__', '.idea', '.vscode', 'build', 'build-tsc', 'build-cjs', 'build-esm'} for p in parts):
        return False
    if name.startswith(('pgb-reports/', 'signer-reports/', 'final-reports/', 'mission-reports/', 'release/ui-previews/', 'release/promo/', 'release/screenshots/', 'release/repository/')):
        return False
    if name.startswith('.github/workflows/') or name == '.github/FUNDING.yml':
        return False
    if name.startswith('release/site/') and (name.endswith('.png') or '/preview-' in name or '/installation-' in name or name.endswith(('privacy.html','pages.css'))):
        return False
    if name == 'release/brand/official-logo.png' or name == 'README-PGB.md':
        return False
    if parts[0] in {'private','secrets','wallet-backups'} or name.endswith(('.zip','.pem','.key','.p12','.pfx','.tsbuildinfo')):
        return False
    if Path(name).name.startswith('.env') and Path(name).name != '.env.example':
        return False
    return True

if (ROOT / '.git').exists():
    names = subprocess.check_output(['git','ls-files','--cached','--others','--exclude-standard','-z'],cwd=ROOT).decode().split('\0')
else:
    names = []
    for parent, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in {'.git','node_modules','__pycache__','build','build-tsc','build-cjs','build-esm','.cache'}]
        names.extend(str((Path(parent)/f).relative_to(ROOT)) for f in files)
source = [(ROOT/n,n) for n in sorted(set(names)) if n and (ROOT/n).is_file() and include_source(n)]
ci = ROOT/'release/repository/ci.yml'
if not ci.exists():
    ci = ROOT/'.github/workflows/ci.yml'
source += [(ci,'.github/workflows/ci.yml')]

# Fail on actual credential patterns; do not mistake public hashes/test vectors for private keys.
secret_patterns = [rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----',rb'\bghp_[A-Za-z0-9]{30,}\b',rb'\bgithub_pat_[A-Za-z0-9_]{30,}\b',rb'\bAKIA[0-9A-Z]{16}\b']
hits=[]
for p,name in source:
    if p.suffix in {'.png','.jpg','.ico','.woff','.woff2','.ttf','.eot'}:
        continue
    data=p.read_bytes()
    if any(re.search(pattern,data) for pattern in secret_patterns):
        # The scanner's own regular-expression definitions are not credentials.
        if name != 'scripts/pgb_package.py':
            hits.append(name)
assert not hits, f'Credential-shaped data requires review: {hits}'

chrome = [(p,str(p.relative_to(BUILD))) for p in BUILD.rglob('*') if p.is_file()]
chrome += [(ROOT/n,n) for n in ['LICENSE','CONTRIBUTORS','PGB-NOTICE.md']]
chrome += [(ROOT/'release/docs/USER-GUIDE-fa.md','INSTALL-fa.md'),(ROOT/'release/docs/USER-GUIDE-en.md','INSTALL-en.md'),(REPORT,'TEST-REPORT-fa.md')]

# Regenerate website-only local pages with the standard-library documentation helper.
subprocess.run(['python3',str(ROOT/'scripts/pgb_public_docs.py')],cwd=ROOT,check=True)
site = [(p,str(p.relative_to(ROOT/'release/site'))) for p in (ROOT/'release/site').rglob('*') if p.is_file()]
site += [(p,'docs/'+p.name) for p in (ROOT/'release/docs').glob('*') if p.is_file()]
site += [(ROOT/n,n) for n in ['LICENSE','CONTRIBUTORS','PGB-NOTICE.md']]
site += [(p,'ui-previews/'+p.name) for p in (ROOT/'release/ui-previews').glob('*.png')]
site += [(p,'brand/'+p.name) for p in (ROOT/'release/brand').glob('pgb-signer-*.png')]
site += [(ROOT/'release/brand/site-official-logo.png','brand/site-official-logo.png')]

result = [make_zip('pgb-signer-final-chrome.zip',chrome),make_zip('pgb-signer-final-source.zip',source),make_zip('pgb-signer-final-site-kit.zip',site)]
report_target = OUTPUT/'pgb-signer-final-test-report-fa.md'
report_target.write_bytes(REPORT.read_bytes())
result.append({'name': report_target.name, 'bytes': report_target.stat().st_size, 'sha256': hashlib.sha256(report_target.read_bytes()).hexdigest()})
checksums=''.join(f"{x['sha256']}  {x['name']}\n" for x in result)
(OUTPUT/'pgb-signer-final-SHA256SUMS.txt').write_text(checksums)
(ROOT/'mission-reports').mkdir(exist_ok=True)
(ROOT/'mission-reports/packaging-audit.json').write_text(json.dumps({'files':result,'sourceFileCount':len(source),'credentialPatternHits':hits,'publicUpstreamTestVectorsRetained':True,'userProfilesAndRuntimeReportsExcluded':True,'automaticUpstreamPublicationWorkflowsExcluded':True},indent=2))
print(json.dumps(result,indent=2))
