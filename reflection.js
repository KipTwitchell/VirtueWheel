// © 2010–2026 Kip M. Twitchell and Abby Twitchell Platt. All rights reserved. See LICENSE.md.
'use strict'
const app=document.querySelector('#app'), notice=document.querySelector('#notice')
const names=virtueNames, opposite=i=>(i+6)%12, pair=i=>names[i%6]+' & '+names[i%6+6]
const titles=['My virtues','Complementary pairs','My vices','Shame Schema']
const descriptions=['How often did I practice each virtue?','When did I use both virtues together?','What did I do when things went wrong?','Which beliefs shaped my choices?']
const labels=['Never','Sometimes','Often','Almost always','Always','No opportunity or unsure']
const dimensions=['Belief','Interpretation','Response']
const groups=[practices.map(row=>Array.from({length:5},(_,j)=>row.slice(j*2,j*2+2))),
 together.map(s=>s.split('|').map((q,j)=>['Together · '+(j+1),q])),
 risks.map((s,i)=>s.split('|').map((q,j)=>[vices[i][j],q])),
 schemaItems.map((s,i)=>[...s.split('|').map((q,j)=>[dimensions[j],q]),['Atoning belief · optional','I could draw on this thought. “'+beliefs[i][2]+'”']])]
const key='vw-reflection-1', core=(m,j)=>m!==3||j<3
let data={answers:{},history:[]},save=false,view=0,selected=0,previous=-1,example=false
try{const raw=localStorage.getItem(key);if(raw){data=JSON.parse(raw);save=true}}catch{}
function persist(){
 if(!save)return
 try{localStorage.setItem(key,JSON.stringify(data))}
 catch{save=false;notice.textContent='Saving is unavailable. Keep this page open to retain your answers.'}
}
const btn=(label,fn,cls='')=>`<button class="${cls}" onclick="${fn}">${label}</button>`
function show(html){
 app.innerHTML=html
 const h=app.querySelector('h1')
 h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0)
}
function toggleSave(){
 if(save){
 if(!confirm('Remove all saved answers and previous wheels from this browser? Current answers will remain until you leave.'))return
 try{localStorage.removeItem(key)}catch{notice.textContent='Unable to remove saved data. Clear this site’s data in your browser.';return}
 data.history=[];previous=-1;save=false
 }else{save=true;persist()}
 home()
}
function clearAnswers(){
 if(!confirm('Clear current answers and start again? Saved snapshots will remain.'))return
 data.answers={};previous=-1;persist();home()
}
function entries(m,i){return groups[m][i].map((_,j)=>m+'-'+i+'-'+j).filter((_,j)=>core(m,j))}
const answered=k=>data.answers[k]!=null
// Reuse original item IDs so short and extended answers always agree.
const starters=[2,0,0,4,0,2,0,0,0,0,0,0].map((j,i)=>'0-'+i+'-'+j)
function question(k,title){
 const [m,i,j]=k.split('-').map(Number)
 const [label,q]=groups[m][i][j]
 return `<fieldset><legend>${title||label}</legend><p id="q${k}">${q}</p><div class="scale">${labels.map((l,a)=>`<label><input aria-describedby="q${k}" type="radio" name="${k}" value="${a}" ${data.answers[k]===a?'checked':''}><span>${l}</span></label>`).join('')}</div></fieldset>`
}
function shortStart(){
 const count=starters.filter(answered).length
 const page=Math.floor(Math.max(0,starters.findIndex(k=>!answered(k)))/4)
 return `<div class="panel"><h2>Start with 12 questions</h2>
 <p>One example per virtue gives you a first look at your wheel. Then choose a pair to explore in three more questions.</p>
 <div class="row">${btn(count===12?'View my short assessment':count?'Continue · '+count+' of 12 answered':'Begin the short assessment',count===12?'firstLook()':'quick('+page+')','primary')}
 ${count?btn(count===12?'Review 12 answers':'See answers so far',count===12?'quick(0)':'firstLook()'):''}</div></div>`
}
function quick(page){
 show(`<div class="tag">Short assessment · ${page*4+1}–${page*4+4} of 12</div>
 <h1>My last 90 days</h1><p>When you had the opportunity, how often did you respond this way? Skip any item.</p>
 ${starters.slice(page*4,page*4+4).map((k,j)=>question(k,names[page*4+j])).join('')}
 <section class="row">${btn(page?'Back':'Overview',page?'quick('+(page-1)+')':'home()')}${btn(page===2?'See my wheel':'Next →',page===2?'firstLook()':'quick('+(page+1)+')','primary')}
 ${page?btn('Overview','home()'):''}</section>`)
}
function leads(){
 const options=[]
 for(let i=0;i<6;i++){
 const a=stat(0,i),b=stat(0,i+6)
 if(!a.n||!b.n)continue
 const gap=Math.abs(a.value-b.value),low=Math.min(a.value,b.value)
 if(low<2||gap>=2)options.push({i:a.value<=b.value?i:i+6,low,gap})
 }
 return options.sort((a,b)=>a.low-b.low||b.gap-a.gap)
}
function firstLook(){
 const options=leads()
 results(0,options[0]?.i??Math.max(0,names.findIndex((_,i)=>stat(0,i).n>0)))
}
function suggestions(){
 const all=leads(),best=all[0]
 const shortlist=all.filter(x=>x.low===best.low&&x.gap===best.gap)
 const rated=names.filter((_,i)=>stat(0,i).n).length
 return `<section><h2>Where could I grow?</h2>
 <p>${rated} of 12 virtues have ratings. A single answer describes one behavior. See whether it fits other situations.</p>
 ${best?`<p>Start with ${shortlist.length===1?'this pair':'one of these equally matched possibilities'}. We look for practice below “Often” or a gap of at least two steps between complements. Lower averages come first, then wider gaps.</p>
 ${shortlist.map(({i})=>{const o=opposite(i)
 const describe=j=>{const s=stat(0,j);return names[j]+' · '+(s.n===1?labels[s.value]:s.value.toFixed(1)+' / 4')}
 return `<button class="tile" onclick="deepen(${i})"><span><strong>${pair(i)}</strong><small>${describe(i)}<br>${describe(o)}<br>Explore together · 3 questions</small></span><b>→</b></button>`}).join('')}`:
 `<p>${rated<12?'No clear starting pair yet. Only pairs with ratings on both sides are compared.':'No pair stands out for low frequency or a large gap. Choose a pair that matters in your life.'}</p>`}
 <small>Tap any slice to choose another pair. All your available virtue answers contribute. Skips and uncertain answers are left out.</small></section>`
}
function deepen(i,side=-1){
 const keys=side<0?entries(1,i%6):[...entries(2,side),...entries(3,side).slice(0,2)]
 show(`<div class="tag">${side<0?'Using both virtues':'Optional reflection'} · ${keys.length} questions</div>
 <h1>${side<0?pair(i):names[side]}</h1>
 <p>${side<0?'Think of moments when both virtues mattered.':'Consider two behaviors and two thoughts. You can experience either without the other.'} How often did each occur in the last 90 days? You can skip any item.</p>
 ${keys.map(k=>question(k)).join('')}
 <section class="row">${btn('Back',side<0?'results(0,'+i+')':'pairSummary('+i+')')}
 ${btn(side<0?'See this pair':'Reflect on my answers',side<0?'pairSummary('+i+')':'pairSummary('+i+','+side+')','primary')}</section>`)
}
function pairSummary(i,side=-1){
 view=0
 const o=opposite(i),p=i%6
 const rated=entries(1,p).map((k,j)=>({j,x:data.answers[k]})).filter(a=>a.x<5).sort((a,b)=>a.x-b.x)
 const lowest=rated[0]
 const matches=opportunities().filter(x=>x.i%6===p)
 show(`<div class="tag">My next step</div><h1>${pair(i)}</h1>
 ${lowest?`<p>${rated.length>1&&lowest.x<rated.at(-1).x?'You described this practice less often than another in the pair.':'You rated this practice'} <b>${labels[lowest.x]}</b></p><blockquote>${groups[1][p][lowest.j][1]}</blockquote>
 <p>Where could you practice this once in the coming week?</p>`:'<p>You can return to this pair when you have an example.</p>'}
 <div class="row">${btn('Review pair','deepen('+i+')')}${btn('My wheel','results(0,'+i+')')}</div>
 ${side>=0?`<section><h2>${beliefs[side][0]}</h2>
 <p>${matches.some(x=>x.i===side)?'Your answers suggest this thought may be worth exploring.':'Your answers give limited support for this belief. Set it aside if it doesn’t fit.'}</p>
 ${review(2,side)}${review(3,side)}${insight(side)}</section>`:''}
 <section><h2>What might get in the way?</h2><p>Choose either side for four optional questions about behaviors and beliefs.</p>
 ${[i,o].map(s=>btn(names[s]+' · '+beliefs[s][0],'deepen('+i+','+s+')')).join(' ')}
 ${matches.length?btn('See growth opportunities','results(3,'+matches[0].i+')','primary'):''}</section>
 ${btn('Assessment overview','home()')}`)
}
function home(){
 const started=Object.keys(data.answers).length
 show(`<h1>Assess My Virtues</h1><p>Think back over the last <b>90 days</b>. When you had the opportunity, how often did you respond this way?</p>
 ${shortStart()}
 ${started||data.history.length?btn('View my wheel','results()','primary'):btn('See an example wheel','demo()')}
 <details><summary>Explore the full assessment by section</summary><p>Short assessment answers carry over. Choose any section and skip any item.</p>
 ${titles.map((t,m)=>{
 const keys=groups[m].flatMap((_,i)=>entries(m,i))
 const n=keys.filter(answered).length
 const start=Math.max(0,groups[m].findIndex((_,i)=>entries(m,i).some(k=>!answered(k))))
 return `<button class="tile" onclick="ask(${m},${start})"><span><strong>${t}</strong><small>${descriptions[m]}<br>${n} of ${keys.length} answered${m>=2?' · Optional':''}</small></span><b>${n===keys.length?'✓':'→'}</b></button>`
 }).join('')}
 </details><p class="muted">This reflection describes your own reports. It is not a validated test or a measure of your worth.</p>
 <section><b>${save?'Saved in this browser':'Private session'}</b><p>With saving off, leaving or reloading this page can erase answers. Anyone using this browser profile could then see them. Nothing goes to AI unless you paste it there.</p>
 <div class="row">${btn(save?'Turn off saving and erase stored data':'Save progress on this device','toggleSave()')}${started?btn('Clear current answers','clearAnswers()'):''}</div></section>`)
}
function ask(m,i){
 const questions=groups[m][i],n=groups[m].length
 show(`<div class="tag">${titles[m]} · ${i+1} of ${n}</div>
 <h1>${[names[i],pair(i),names[i],beliefs[i][0]][m]}</h1>
 <progress aria-label="Section position" value="${i+1}" max="${n}"></progress>
 <p>In the last 90 days, how often was this true when you had the opportunity?</p>
 <small>Leave any item blank to skip it. ${save?'Saved on this device.':'Keep this page open or enable saving from the overview.'}</small>
 ${questions.map((_,j)=>question(m+'-'+i+'-'+j)).join('')}
 <section class="row">${btn(i?'Back':'Overview',i?'ask('+m+','+(i-1)+')':'home()')}${btn(i===n-1?'See my wheel':'Next →',i===n-1?'results('+[0,0,1,2][m]+','+i+')':'ask('+m+','+(i+1)+')','primary')}
 ${i?btn('Overview','home()'):''}${i<n-1?btn('View my wheel','results('+[0,0,1,2][m]+','+i+')'):''}</section>
 <select aria-label="Jump to another group" onchange="ask(${m},+this.value)">${groups[m].map((_,j)=>`<option value="${j}" ${j===i?'selected':''}>${m===1?pair(j):m===3?beliefs[j][0]:names[j]}</option>`).join('')}</select>`)
}
app.addEventListener('change',e=>{
 if(e.target.type==='radio'){data.answers[e.target.name]=Number(e.target.value);persist()}
})
let sample={}, imagined=-1
function demo(){
 sample={}
 groups.forEach((rows,m)=>rows.forEach((qs,i)=>qs.forEach((_,j)=>{
 sample[[m,i,j].join('-')]=m===0?(i===9?4:i===3?1:2+(i+j)%2):m===1?(i===3?1:3):i===9?(j===3?1:3):1
 })))
 example=true;results(3,9)
}
function exitDemo(){example=false;if(location.hash==='#example')history.replaceState(null,'',location.pathname);home()}
const current=()=>example?sample:data.answers
function stat(m,i,a=current()){
 const values=entries(m,i).map(k=>a[k]).filter(x=>x>=0&&x<5)
 return {n:values.length,value:values.length?values.reduce((x,y)=>x+y)/values.length:null}
}
// A frequently reported thought anchors a suggestion. Behavioral overlap alone cannot trigger one.
function opportunities(){
 const found=[]
 names.forEach((_,i)=>{
 const b=stat(3,i),a=current()
 if(b.n<2||b.value<2||![0,1].some(j=>[2,3,4].includes(a['3-'+i+'-'+j])))return
 const other=opposite(i),flags=[]
 for(const j of [i,other]){
 const s=stat(0,j)
 if(s.n>=3&&s.value<2)flags.push(names[j]+' appeared less than often on average.')
 for(let k=0;k<2;k++)if([2,3,4].includes(a['2-'+j+'-'+k]))flags.push('You often reported the behavior associated with '+vices[j][k]+'.')
 }
 const p=stat(1,i%6)
 if(p.n>=2&&p.value<2)flags.push('You reported using the two virtues together less than often on average.')
 const x=stat(0,i),y=stat(0,other)
 if(x.n>=3&&y.n>=3&&Math.abs(x.value-y.value)>=1)flags.push(names[x.value>y.value?i:other]+' appeared more often than '+names[x.value>y.value?other:i]+'.')
 found.push({i,flags})
 })
 return found.sort((a,b)=>b.flags.length-a.flags.length||stat(3,b.i).value-stat(3,a.i).value)
}
const point=(r,d)=>[250+r*Math.sin(d*Math.PI/180),250-r*Math.cos(d*Math.PI/180)]
function arc(i,r,s){
 const d=i*30,a=d-14.6,b=d+14.6
 return 'M'+point(r,a)+' A'+r+' '+r+' 0 0 1 '+point(r,b)+' L'+point(s,b)+' A'+s+' '+s+' 0 0 0 '+point(s,a)+'Z'
}
const modes=['My virtues','My vices','My beliefs','Growth opportunities']
function wheel(){
 const m=[0,2,3,0][view],old=imagined>=0||example?null:data.history[previous]?.answers
 const radius=x=>x==null?54:64+30*x
 return `<svg viewBox="0 0 500 500" aria-label="Personal wheel. Select a slice for its details.">
 ${[64,94,124,154,184].map(r=>`<circle cx="250" cy="250" r="${r}" fill="none" stroke="#c7cdbf" stroke-dasharray="3 4"/>`).join('')}
 ${names.map((name,i)=>{
 const x=stat(m,i).value,color=positions[i][2],active=i===selected,across=view===3&&i===opposite(selected)
 const label=view===2?beliefs[i][0]:name
 const [tx,ty]=point(214,i*30)
 const before=old?stat(m,i,old).value:null
 const r=radius(x),o=radius(before)
 return `<g role="button" tabindex="0" aria-label="${label}" aria-pressed="${active}" onclick="pick(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();pick(${i});app.querySelectorAll('g')[${i}].focus()}">
 <path d="${arc(i,244,52)}" fill="${active?'#d9e6d9':across?'#f4e4c4':'#ffffff66'}" stroke="${active||across?'#2b544c':'#dadbce'}" stroke-width="${active||across?2:1}"/>
 <path d="${arc(i,184,54)}" fill="${color}" opacity=".09"/>
 ${x==null?'':`<path d="${arc(i,r,54)}" fill="${view===1?'#494948':view===2?'#fff':color}" stroke="${view===2?'#557269':color}" opacity="${view===3&&!active&&!across ? .36 : 1}"/>`}
 ${imagined===i?`<path class="grow" d="${arc(i,Math.min(184,r+30),r)}" stroke="#153d36" stroke-width="2.5" stroke-dasharray="5 3" fill="${color}" fill-opacity=".4"/>`:''}
 ${before==null?'':`<path d="M${point(o,i*30-14)} A${o} ${o} 0 0 1 ${point(o,i*30+14)}" fill="none" stroke="white" stroke-width="6"/><path d="M${point(o,i*30-14)} A${o} ${o} 0 0 1 ${point(o,i*30+14)}" fill="none" stroke="#263d35" stroke-width="3" stroke-dasharray="5 3"/>`}
 <text transform="translate(${tx} ${ty}) rotate(${i*30-(i>3&&i<9?180:0)})" font-family="system-ui" font-weight="600" font-size="${label.length>10?16:18}" fill="#163d36" text-anchor="middle" dy=".32em">${label}</text>
 ${x==null?`<text x="${point(115,i*30)[0]}" y="${point(115,i*30)[1]}" text-anchor="middle" fill="#677b73">—</text>`:''}</g>`
 }).join('')}
 <text x="250" y="257" text-anchor="middle" font-family="Georgia" fill="#25483e" font-size="22">${['Practice','Vices','Agency','Growth'][view]}</text>
 </svg>`
}
function summary(m,i){
 const s=stat(m,i)
 return s.n?s.value.toFixed(1)+' / 4 · '+s.n+' of '+entries(m,i).length+' rated':'No ratings yet'
}
function review(m,i){
 return `<details><summary>${m===1?pair(i):m===0?names[i]:titles[m]} · ${summary(m,i)}</summary>
 ${groups[m][i].map(([t,q],j)=>`<p><b>${t} · ${labels[current()[m+'-'+i+'-'+j]]||'Skipped'}</b><br>${q}</p>`).join('')}
 ${example?'':btn('Review answers','ask('+m+','+i+')')}</details>`
}
function insight(i){
 const b=beliefs[i],o=opposite(i),item=opportunities().find(x=>x.i===i)
 return `<div class="tag">Shame belief · ${b[0]}</div><blockquote>“${b[1]}”</blockquote>
 <p>${item?item.flags.join(' ')||'This thought came up often. There is little other evidence here to connect it to your actions.':'You can explore this possibility even without a pattern in your answers.'}</p>
 <p><b>${pair(i)} in practice</b><br>“${groups[1][i%6][0][1]}”</p>
 <p>When this thought arises, what happens to your ability to practice ${names[i]} and ${names[o]} together?</p>
 <div class="panel"><h3>Atoning belief</h3>“${b[2]}”<p><b>Try this once</b><br>${experiments[i]}</p><small>Afterward, write down what you did and how the other person responded, if anyone else was involved.</small></div>
 <div class="row">${view===3?[i,o].filter(j=>stat(0,j).n&&stat(0,j).value<4).map(j=>btn('Imagine more '+names[j],'imagine('+j+')')).join(''):btn('See this pair on my wheel','results(3,'+i+')')}</div>
 <div class="row" style="margin-top:10px">${btn('Explore '+beliefs[o][0]+' across the wheel',(document.querySelector('#reading')?'pick(':'results(2,')+o+')')}
 ${example?'':btn('Use the Virtues with this pair','prepare('+i+')','primary')}</div><div id="share"></div>`
}
function imagine(i){
 imagined=imagined===i?-1:i
 document.querySelector('#chart').innerHTML=wheel()
 document.querySelector('#hypothesis').textContent=imagined<0?'':'The dashed extension adds one frequency step to '+names[i]+' as an illustration. Your ratings are unchanged.'
 document.querySelector('#chart').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
function pick(i){
 imagined=-1
 selected=i
 document.querySelector("#hypothesis").textContent=""
 const m=[0,2,3,0][view],o=opposite(i)
 const t=[names[i],vices[i].join(' / '),beliefs[i][0],names[i]+' & '+names[o]][view]
 const el=document.querySelector('#reading')
 document.querySelectorAll('.opps button').forEach(e=>e.setAttribute('aria-pressed',String(e.textContent===beliefs[i][0])))
 document.querySelector('#chart').innerHTML=wheel()
 el.innerHTML=`<h2>${t}</h2><b>${view===3?names[i]+' · ':''}${summary(m,i)}</b>
 ${!example&&previous>=0?`<p>Earlier wheel · ${stat(m,i,data.history[previous].answers).value?.toFixed(1)??'No rating'} / 4</p>`:''}
 ${view===0?`<p>${names[o]} is the complement. Together, the pair has its own set of questions.</p>${example?'':btn('Explore '+pair(i),'deepen('+i+')','primary')} `:view===1?`<p>These are two possible responses on the ${names[i]} slice. Review each separately below.</p>`:insight(i)}
 ${view<2?btn('Explore this belief · '+beliefs[i][0],'results(2,'+i+')'):''}
 ${review(m,i)}${view!==0&&view!==3?review(0,i):''}${review(1,i%6)}${review(0,o)}
 ${view>=2?review(2,i)+review(2,o):''}${view===3?review(3,i):''}`
}
function snapshot(){
 data.history.push({date:new Date().toLocaleString(),answers:{...data.answers}})
 persist();results(view,selected)
}
function results(v=0,i){
 view=v
 const opts=opportunities()
 selected=i??(v===3&&opts.length?opts[0].i:selected)
 show(`<div class="row">${btn(example?'Start my assessment':'← Assessment overview',example?'exitDemo()':'home()')}</div>
 <h1>${example?'Example wheel':'My wheel'}</h1>
 ${example?'<p>Fictional responses. Your answers are untouched.</p>':''}
 <div class="row">${modes.map((l,k)=>`<button aria-pressed="${k===view}" onclick="results(${k})">${l}</button>`).join('')}</div>
 ${v===3?`<p>${opts.length?'Select a belief to explore a possible connection. More overlapping signals appear first.':'No frequent belief pattern yet. Explore any slice or add Shame Schema responses.'}</p><div class="row opps">${opts.map(x=>btn(beliefs[x.i][0],'pick('+x.i+')')).join('')}</div>`:''}
 <div id="chart" class="grow"></div><div id="hypothesis" role="status"></div>
 <small>Tap a slice. Longer ${['colored','charcoal','white','colored'][v]} areas mean more frequent ${['practice','vice behaviors','belief patterns','practice'][v]}. A dash means no rating. ${!example&&previous>=0?'Dashed arcs show your earlier wheel.':''}</small>
 ${v===0&&!example?suggestions():''}
 <div id="reading"  aria-live="polite"></div>
 <details><summary>How to read this wheel</summary>
 <p>Never counts as 0, Sometimes 1, Often 2, Almost always 3 and Always 4. Each slice averages available ratings. Skips, uncertain answers and the optional atoning thought are excluded. Small samples and differing opportunities can change the shape.</p>
 <p>Growth suggestions require at least two ratings averaging Often or higher, including a frequent belief or interpretation. Additional signals include a virtue below Often with at least three ratings, a gap of one point between two such sufficiently rated virtues, a pair below Often with two ratings, and each frequently reported vice behavior on either side. Ties use belief frequency.</p>
 <p>These are prompts for reflection. A belief and a behavior can occur together for many reasons. No result establishes cause, predicts change or measures your worth.</p></details>
 ${example?btn('Start my assessment','exitDemo()','primary'):`<section class="row">${btn('Continue assessment','home()','primary')}${save?btn('Save a snapshot','snapshot()'):'Enable saving on the overview to compare wheels over time.'}
 ${save&&data.history.length?`<select aria-label="Compare with a saved snapshot" onchange="previous=Number(this.value);results(view,selected)"><option value="-1">No comparison</option>${data.history.map((h,k)=>`<option value="${k}" ${previous===k?'selected':''}>Compare · ${h.date.replace(/[^0-9 APM:.,/-]/g,'')}</option>`).join('')}</select>`:''}</section>`}`)
 pick(selected)
}
if(location.hash==='#example')demo()
else home()

async function prepare(i){
 const target=document.querySelector('#share'),o=opposite(i)
 const notes=[]
 for(const j of [i,o]){
 for(const m of [0,2,...(j===i?[3]:[])]){
 groups[m][j].forEach(([t,q],k)=>{
 const n=current()[m+'-'+j+'-'+k]
 if(n>=0&&n<5)notes.push(names[j]+' · '+t+' · '+labels[n]+' — '+q)
 })
 }}
 groups[1][i%6].forEach(([t,q],k)=>{
 const n=current()['1-'+i%6+'-'+k]
 if(n>=0&&n<5)notes.push(pair(i)+' · '+labels[n]+' — '+q)
 })
 let prompt='Help me use the Virtue Wheel. Ask one question at a time. Begin with a real situation. Explore the complement, both sets of vices, and a possible belief. Finish with one practice and one observable sign.'
 try{
 const res=await fetch('self-assessment.html')
 if(res.ok)prompt=new DOMParser().parseFromString(await res.text(),'text/html').querySelector('#prompt').value.trim()
 }catch{}
 target.innerHTML='<p>Review or edit before copying. This includes the Wheel guide, your rated answers for this pair and the selected belief, if available. Paste only what you want your AI provider to receive.</p><textarea aria-label="Conversation prompt"></textarea><button class="primary">Copy for my AI</button><p role="status"></p>'
 const box=target.querySelector('textarea')
 box.value=prompt+'\n\n## My chosen reflection\nI have explored the Wheel. Start directly with a question about one real situation where '+pair(i)+' might matter. Treat my last 90 days of self-reports as clues, never proof of a cause. Ask whether '+beliefs[i][0]+' (“'+beliefs[i][1]+'”) fits before using it. Consider “'+beliefs[i][2]+'” and the following possible practice if useful. '+experiments[i]+'\n'+[i,o].map(j=>names[j]+' — '+vices[j].join(' / ')).join('\n')+'\n'+notes.join('\n')
 target.querySelector('button').onclick=async()=>{
 const msg=target.querySelector('[role=status]')
 try{await navigator.clipboard.writeText(box.value);msg.textContent='Copied. Paste into your AI chat.'}
 catch{box.focus();box.select();msg.textContent='Use your device’s Copy command.'}
 }
 target.scrollIntoView({block:'nearest'})
}
window.addEventListener('hashchange',()=>{if(location.hash==='#example')demo();else if(example)exitDemo()})
