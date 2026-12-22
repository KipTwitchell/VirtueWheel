# © 2010–2026 Kip M. Twitchell and Abby Twitchell Platt. All rights reserved. See ../LICENSE.md.
"""Run from the repository root. All responses are synthetic."""
from pathlib import Path
import os, threading, io, json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
from PIL import Image
from xml.etree import ElementTree

class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass

server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
names='Love Meekness Humility Patience Hope Joy Principle Courage Faith Diligence Honesty Reverence'.split()
notice='© 2010–2026 Kip M. Twitchell and Abby Twitchell Platt. All rights reserved.'
for filename in ['LICENSE.md','permissions.html','README.md','index.html','assess.html','letters.html','synonyms.html','self-assessment.html','simplicity.html','assessment-guide.md','assessment-prompt.md','content/wheel.js','reflection-items.js','reflection.js','virtue-words.js']:
 assert notice in Path(filename).read_text(), filename+' missing copyright notice'
for filename in ['index.html','assess.html','letters.html','synonyms.html','self-assessment.html']:
 assert 'href="permissions.html"' in Path(filename).read_text(), filename+' missing permissions link'
for name in names:
 for relation in ['complement','vice','schema']:
  graphic=ElementTree.parse('graphics/'+name.lower()+'-'+relation+'.svg').getroot()
  assert graphic.tag.endswith('svg')
  assert notice in graphic.find('{http://www.w3.org/2000/svg}metadata').text
out=Path('screenshots')
out.mkdir(exist_ok=True)
baseline=Path('tests/visual.json')
expected=json.loads(baseline.read_text()) if baseline.exists() else {}
actual={}
def capture(t,name):
 assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
 t.wait_for_timeout(700)
 if name.startswith(("assess","results")):
  t.screenshot(path=out/(name+"-native.png"),animations="disabled")
  style=t.add_style_tag(content="body, body * {font-family: DejaVu Sans !important}")
 raw=t.screenshot(path=out/(name+'.png'),animations='disabled')
 if name.startswith(("assess","results")): style.evaluate("e=>e.remove()")
 pixels=Image.open(io.BytesIO(raw)).convert('RGB').resize((36,48))
 actual[name]=pixels.tobytes().hex()

with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 errors=[]
 def page(w,h):
  tab=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
  tab.on('pageerror',lambda e:errors.append(str(e)))
  tab.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
  tab.set_default_timeout(4000)
  return tab
 for w,h in [(390,844),(1280,900)]:
  t=page(w,h)
  t.goto(base)
  assert t.evaluate('virtueNames')==names
  assert t.evaluate('positions.length===12 && vices.length===12 && beliefs.length===12 && wordBlocks.length===12')
  wheel_data=t.evaluate('[positions,vices,beliefs,virtueNames]')
  capture(t,f'home-{w}')
  t.get_by_role('link',name='Articles and studies',exact=True).click()
  assert t.locator('h1').inner_text()=='Articles and studies'
  assert t.locator('h2').all_text_contents()==['Browse by topic','Browse by date']
  title='Chronological Order of Writing of the Gospels and Their Audiences'
  assert t.get_by_role('link',name=title,exact=True).count()==4
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
  t.screenshot(path=out/f'articles-{w}.png',animations='disabled',full_page=True)
  t.get_by_role('link',name=title,exact=True).first.click()
  assert t.locator('h1').inner_text()==title
  assert t.locator('h2').all_text_contents()==['Mark','Matthew','Luke','John','Purposes','Perspectives']
  assert t.locator('blockquote').count()==3 and t.locator('ol li').count()==4
  assert t.locator('a[href^="https://"]').count()==14 and notice in t.locator('footer').inner_text()
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
  t.screenshot(path=out/f'gospel-writing-order-{w}.png',animations='disabled',full_page=True)
  t.get_by_role('link',name='Articles and studies',exact=True).click()
  t.get_by_role('link',name='Virtue Wheel',exact=True).click()
  assert t.evaluate('virtueNames')==names
  buttons=t.locator('#tutorialLevels button')
  assert buttons.nth(1).is_disabled()
  for level in range(3):
   buttons.nth(level).click()
   steps=t.locator('#tutorialSteps a')
   assert steps.count()>3
   steps.nth(1).click()
   assert steps.nth(1).get_attribute('aria-current')=='step'
   steps.last.click()
   t.locator('#actions button').filter(has_text='Finish').last.click()
   assert t.evaluate('completedLevel')==level+1
   t.reload()
   assert t.evaluate('completedLevel')==level+1
  for i in range(12):
   t.evaluate('i=>exploreSlice(i)',i)
   assert names[i] in t.locator('#heading').inner_text()
  t.evaluate('toggleVirtueLock(9);tapExploreSlice(3)')
  assert t.evaluate('lockedVirtue===9')
  t.reload()
  t.get_by_text('+ Vice wheel',exact=True).first.click()
  t.get_by_text('+ Shame Schema',exact=True).first.click()
  t.evaluate("chooseLayerItem('schema',0,false)")
  assert t.evaluate("Array.from({length:12},(_,index)=>!guideDimmed({layer:'vice',index}))")==[i in [0,1,6,11] for i in range(12)]
  capture(t,f'schema-{w}')
  t.goto(base+'harmony-lab.html')
  assert t.locator('#count').inner_text().startswith('12 of 12')
  assert t.locator('.ribbon-chart path.ribbon').count()==4
  assert t.locator('.ribbon-chart .event-hit').count()==12
  t.locator('.ribbon-legend button').nth(3).click()
  assert t.locator('.ribbon-chart .ribbon-muted').count()==3
  t.locator('.ribbon-legend button').nth(3).click()
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
  t.screenshot(path=out/f'harmony-ribbons-{w}.png',animations='disabled',full_page=True)
  assert t.locator('#detail h2').inner_text()=='Baptism of Jesus'
  t.get_by_role('button',name='Next →',exact=True).click()
  assert t.locator('#detail h2').inner_text()=='Wedding at Cana'
  t.get_by_role('button',name='← Previous',exact=True).click()
  assert t.locator('#detail h2').inner_text()=='Baptism of Jesus'
  t.locator('#compare').click()
  assert t.locator('.matrix button').count()==12
  t.locator('#coverage').select_option('four')
  assert t.locator('.matrix button').count()==6
  t.locator('#coverage').select_option('all')
  t.locator('#order').select_option('john')
  assert t.locator('.matrix button').first.inner_text()=='Baptism of Jesus'
  t.locator('#search').fill('temple')
  assert t.locator('#detail h2').inner_text()=='Cleansing of the temple'
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
  t.screenshot(path=out/f'harmony-lab-{w}.png',animations='disabled',full_page=True)
  t.goto(base+'letters.html#diligence')
  assert 'Glen' in t.locator('body').inner_text()
  t.goto(base+'synonyms.html#diligence')
  assert t.evaluate("wordBlocks.every((row,i)=>row.every((w,j)=>definitions[i][j] && Number.isInteger(secondary[i][j])))")
  t.evaluate('selectWord(9,0);selectWord(9,1)')
  assert t.evaluate('selectedWords.length===2')
  t.goto(base+'permissions.html')
  assert notice in t.locator('body').inner_text()
  assert 'This repository is not licensed as open-source software.' in t.locator('body').inner_text()
  for paragraph in Path('LICENSE.md').read_text().strip().split('\n\n'):
   assert paragraph.removeprefix('## ').removeprefix('# ') in t.locator('main').inner_text(), 'HTML permissions differ from LICENSE.md'
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
  t.screenshot(path=out/f'permissions-{w}.png',animations='disabled',full_page=True)
  t.goto(base+'self-assessment.html?virtue=Hope')
  prompt=t.locator('#prompt').input_value()
  assert 'Hope slice' in prompt and 'graphics/' in prompt and all(n in prompt for n in names)
  t.goto(base+'assess.html')
  assert wheel_data==t.evaluate('[positions,vices,beliefs,virtueNames]')
  assert t.evaluate('groups.map((rows,m)=>rows.flatMap((_,i)=>entries(m,i)).length)')==[60,18,24,36]
  capture(t,f'assess-{w}')
  t.close()
 t=page(390,844)
 def click(s):t.get_by_text(s,exact=True).first.click()
 t.goto(base+'assess.html')
 click('Save progress on this device')
 click('Begin the short assessment')
 for page in range(3):
  for j in range(4):
   idx=page*4+j
   t.locator('fieldset').nth(j).locator('label').nth(0 if idx==4 else 5 if idx==0 else 3).click()
  click('Next →' if page<2 else 'See my wheel')
 assert t.evaluate('selected===4 && leads().length===1')
 capture(t,'results')
 t.locator('.tile').first.click()
 for j in range(3):t.locator('fieldset').nth(j).locator('label').nth(j).click()
 click('See this pair')
 click('Hope · Empty')
 for j in range(4):t.locator('fieldset').nth(j).locator('label').nth(3).click()
 click('Reflect on my answers')
 click('See growth opportunities')
 assert t.evaluate('selected===4 && opportunities()[0].i===4')
 t.reload()
 assert t.evaluate('Object.keys(data.answers).length===19')
 click('View my short assessment')
 t.evaluate('data.answers={};firstLook()')
 assert t.evaluate('leads().length===0 && selected===0')
 t.evaluate('starters.forEach(k=>data.answers[k]=3);firstLook()')
 assert t.evaluate('leads().length===0')
 t.evaluate('starters.forEach(k=>data.answers[k]=1);firstLook()')
 assert t.locator('.tile').count()==6
 t.evaluate('home()')
 click('Explore the full assessment by section')
 t.locator('.tile').first.click()
 assert t.locator('input:checked').count()==1
 assert not errors, errors

 b.close()
server.shutdown()
if os.environ.get('UPDATE_VISUAL')=='1' and not os.environ.get('CI'):
 baseline.write_text(json.dumps(actual,indent=1)+'\n')
else:
 assert expected.keys()==actual.keys()
 for key,value in actual.items():
  diff=[abs(a-b) for a,b in zip(bytes.fromhex(value),bytes.fromhex(expected[key]))]
  print(key,round(sum(diff)/len(diff),2))
  assert sum(diff)/len(diff)<9, key+' changed. Review the screenshots.'
print('Wheel regression passed')
