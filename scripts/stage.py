# © 2010–2026 Kip M. Twitchell and Abby Twitchell Platt. All rights reserved. See ../LICENSE.md.
"""Make an isolated build from an explicit list of public assets."""
from pathlib import Path
import subprocess, shutil, re
root=Path(__file__).resolve().parents[1]
out=root/'dist'
if out.exists():
 if not (out/'.wheel-build').is_file():
  raise SystemExit('Move unrelated dist directory first')
 shutil.rmtree(out)
out.mkdir()
(out/'.wheel-build').touch()
rev=subprocess.check_output(['git','rev-parse','--short=10','HEAD'],cwd=root,text=True).strip()
files='LICENSE.md permissions.html index.html letters.html synonyms.html assess.html self-assessment.html simplicity.html reflection-items.js reflection.js virtue-words.js content/wheel.js articles.html harmony-lab.html 2019/02/05/chronological-order-of-writing-of-the-gospels/index.html assessment-guide.md assessment-prompt.md'.split()
for fn in files+[str(f.relative_to(root)) for f in (root/'graphics').glob('*.svg')]:
 src=root/fn
 assert not src.is_symlink() and src.resolve().is_relative_to(root)
 dst=out/fn
 dst.parent.mkdir(parents=True,exist_ok=True)
 if src.suffix!='.html':
  shutil.copyfile(src,dst)
  continue
 html=src.read_text()
 tag=f'<div style="text-align:center;background:#f7ddad;color:#382e23;font:600 13px system-ui;padding:5px">TEST · {rev} · Use sample answers</div>'
 html=html.replace('<title>', '<meta name="robots" content="noindex,nofollow"><title>Test · ',1)
 if fn!='simplicity.html':
  html,n=re.subn('<main(?=[ >])',tag+'<main',html,count=1)
  assert n==1,fn
 dst.write_text(html)
print('Staged',rev)
