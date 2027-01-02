import {openAngles,hasAngles} from './angles.js'
import {explore,activate} from './explore.js'
import {focus as aims} from './focus.js'
import {algebra} from './algebra.js'
import {geometry} from './geometry.js'
import {measures} from './measures.js'
import {algebraArt} from './algebraArt.js'
import {geometryArt} from './geometryArt.js'
import {measuresArt} from './measuresArt.js'
import {chapterPic,icon,knot} from './illustrations.js'
import {coach} from './coach.js'
import {lessonAudio} from './lessonAudio.js'

const course=[...algebra,...geometry,...measures]
const titles=['Real Numbers','Polynomials','Pair of Linear Equations in Two Variables','Quadratic Equations','Arithmetic Progressions','Triangles','Coordinate Geometry','Introduction to Trigonometry','Applications of Trigonometry','Circles','Areas Related to Circles','Surface Areas and Volumes','Statistics','Probability']
const goals=[
 'Start with equal rows. Learn what divides evenly, how primes build numbers and why some lengths cannot be fractions.',
 'Turn areas into rules, read the shape of a curve and find the inputs that make its height zero.',
 'Use two clues about the same unknowns. Find when both can be true, and when they disagree.',
 'Follow a square from a floor plan to an equation. Find both roots and check which ones make sense.',
 'Look for equal jumps in a sequence. Predict a faraway term and add many terms without listing them all.',
 'Learn when shapes match, how scale changes lengths and how a shadow can help measure a tower.',
 'Place points on a grid, measure shortcuts and locate places along a route.',
 'Use one right triangle to connect an angle with the ratios of its sides.',
 'Work out heights and distances from a safe spot on the ground. Start by finding the angle.',
 'Explore the difference between touching and cutting a circle, then prove what happens at the point of contact.',
 'Compare the distance around a circle with the space inside it. Build sectors and segments from familiar shapes.',
 'Decide what to wrap, what to fill and what to leave out when solids fit together.',
 'Choose a useful average, read grouped data and see what you can estimate from a table.',
 'Count possible outcomes, compare chances and learn when an event changes the next one.'
]
const total=course.flat().length
const main=document.querySelector('main'),dialog=document.querySelector('dialog')
const $=s=>document.querySelector(s)
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=i=>String(i).padStart(2,'0')
const storage='mathgames-visual-v1'
let state={},local=true
try{state=JSON.parse(localStorage.getItem(storage))||{};if(typeof state!=='object'||Array.isArray(state))state={}}catch{local=false}
const valid=id=>typeof id==='string'&&/^\d+\/\d+$/.test(id)&&course[id.split('/')[0]-1]?.[id.split('/')[1]-1]
const finished=new Set((Array.isArray(state.done)?state.done:[]).filter(valid))
let resumeStep=Number.isInteger(state.at)&&state.at>=0&&state.at<=3?state.at:0
let last=valid(state.last)?state.last:'',speed=[.8,1,1.15].includes(state.speed)?state.speed:1
let still=state.still===true,muted=state.muted===true
let pace=[.5,.75,1].includes(state.pace)?state.pace:1
// Apply the same clock to delayed labels and their moving objects, even
// after a choice redraws a diagram. No animation is created in still mode.
function setPace(){
 for(const svg of document.querySelectorAll('#picture svg.diagram, dialog[open] svg.diagram')){
  for(const a of svg.getAnimations({subtree:true})){
   if(a.playbackRate!==pace)a.playbackRate=pace
  }
 }
}
const motionObserver=new MutationObserver(()=>{if(pace!==1)setPace()})
for(const el of [main,dialog])motionObserver.observe(el,{childList:true,subtree:true})
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',setPace)
const ids=course.flatMap((group,i)=>group.map((_,j)=>(i+1)+'/'+(j+1)))
const count=c=>course[c-1].filter((_,j)=>finished.has(c+'/'+(j+1))).length
function save(){
 try{localStorage.setItem(storage,JSON.stringify({last,at:resumeStep,done:[...finished],speed,still,muted,...(pace===1?{}:{pace})}))}catch{local=false}
}
const audio=lessonAudio(status=>{
 const inView=dialog.open&&dialog.dataset.kind==='angles'
 const b=$(inView?'#angleListen':'#listen')
 if(!b)return
 const names={idle:'Listen',loading:'Cancel',playing:'Pause',paused:'Resume',ended:'Replay audio',error:'Retry audio'}
 b.dataset.status=status
 b.innerHTML=icon(status==='playing'?'pause':'audio')+names[status]
 $(inView?'#angleStatus':'#audioStatus').textContent=status==='error'?'Audio couldn’t load. You can still read the tip.':''
 $(inView?'#angleStop':'#stopAudio').hidden=!['playing','paused','loading'].includes(status)
})
dialog.addEventListener('cancel',()=>audio.stop())
dialog.addEventListener('close',()=>{if(dialog.dataset.kind==='angles'&&!dialog.open)audio.stop()})
audio.speed(speed)
const action=(id,text,cls='quiet',attr='')=>`<button data-action="${id}" class="${cls}" ${attr}>${text}</button>`
const round=(id,label,img)=>action(id,icon(img),'round',`aria-label="${label}" title="${label}"`)
const link=(url,body,cls='')=>`<a href="#${url}" class="${cls}">${body}</a>`
const path=(c,p,s=0)=>'lesson/'+c+'/'+p+'/'+s
const visited=id=>finished.has(id)
function navbar(){
 $('header').innerHTML=`<nav class="wrap top" aria-label="Main">${link('home','<img src="assets/marks.svg" width="37" height="37" alt="">The Math Games','brand')}
 <div>${link('chapters',icon('grid')+'<span>Chapters</span>','navlink')}
 ${action('progress',icon('progress')+'<span>My progress</span>','navlink','aria-label="My progress"')}
 ${round('settings','Reading and sound settings','settings')}</div></nav>`
 $('.navlink').setAttribute('aria-label','Chapters')
}
function heading(id,title,description){
 dialog.innerHTML=`<div class="dialogTop"><h2 id="dialog-title">${title}</h2>${round('close','Close','close')}</div>${description}`
 dialog.dataset.kind=id
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function settings(){
 audio.stop()
 heading('settings','Reading & sound',`<p>Each step waits for you. Audio only plays when you press Listen.</p>
 <label><input type="checkbox" id="mute" ${muted?'checked':''}> Keep lessons silent</label>
 <label>Voice speed <select id="speed">${[.8,1,1.15].map(n=>`<option value="${n}" ${speed===n?'selected':''}>${n}×</option>`).join('')}</select></label>
 <label>Animation speed <select id="pace">${[.5,.75,1].map(n=>`<option value="${n}" ${pace===n?'selected':''}>${n}×</option>`).join('')}</select></label>
 <label><input type="checkbox" id="still" ${still?'checked':''}> Reduce motion</label>
 <p>Device motion preferences also apply.</p>
 ${action('close','Done','primary')}`)
 $('#mute').onchange=e=>{muted=e.target.checked;audio.stop();if($('#listen'))$('#listen').hidden=muted;save()}
 $('#speed').onchange=e=>{speed=+e.target.value;audio.speed(speed);save()}
 $('#pace').onchange=e=>{pace=+e.target.value;setPace();save()}
 $('#still').onchange=e=>{still=e.target.checked;document.documentElement.classList.toggle('still',still);setPace();save()}
}
function progress(){
 audio.stop()
 heading('progress','My progress',`<p>${finished.size} of ${total} parts completed. ${local?'Saved only in this browser.':'Storage is unavailable. Progress lasts for this page.'}</p>
 ${last?link('lesson/'+last+'/'+resumeStep,'Continue learning '+icon('right'),'primary'):''}
 <div class="progressList">${titles.map((title,i)=>link('chapter/'+(i+1),`<span>${title}</span><b>${count(i+1)} / ${course[i].length}</b>`)).join('')}</div>
 ${action('clear','Clear lesson progress')}`)
}
function chapterCards(query=''){
 const q=query.trim().toLowerCase()
 const cards=titles.map((title,i)=>{
  const c=i+1,done=count(c),n=course[i].length
  const match=course[i].findIndex((l,j)=>(l[0]+' '+aims[i][j]).toLowerCase().includes(q))
  const mainMatch=(title+' '+goals[i]).toLowerCase().includes(q)||String(c)===q
  if(q&&!mainMatch&&match<0)return ''
  const specific=q&&match>=0&&!title.toLowerCase().includes(q)
  return link(specific?path(c,match+1):'chapter/'+c,
   `${chapterPic(i)}<div class="cardBody"><small>CHAPTER ${pad(c)}</small><h3>${title}</h3><p>${specific?safe(course[i][match][0]):done?done+' of '+n+' complete':n+' parts'}</p></div>${icon(done===n?'done':'chev')}`,'chapterCard')
 }).join('')
 $('#chapters').innerHTML=cards||'<p>No chapter matches. Try “triangle” or “slope”.</p>'
}
function home(){
 const resume=last
 const start=resume||'1/1'
 main.innerHTML=`<section class="hero"><div class="heroText">
 <div class="eyebrow"><span></span>CBSE · CLASS 10</div>
 <h1>Maths, made <em>visual.</em></h1>
 <p>${resume?titles[start.split('/')[0]-1]+' · Part '+start.split('/')[1]+' · Step '+(resumeStep+1)+' of 4':'One idea at a time. See it take shape, understand why it works, then try an example.'}</p>
 ${link('lesson/'+start+'/'+resumeStep,(resume?'Continue learning':'Start learning')+icon('right'),'primary mint')}
 </div><div class="sculpture" aria-hidden="true"><div class="orbit"></div><canvas width="880" height="708"></canvas><i>π</i><i>√2</i><i>∑</i></div></section>
 <section aria-labelledby="chapterTitle"><div class="sectionHead"><div><h2 id="chapterTitle">Choose a chapter</h2><p>14 chapters · ${total} visual lessons</p></div>
 <label class="search">${icon('search')}<input type="search" id="search" aria-label="Find a topic" placeholder="Find a topic"></label></div>
 <div id="chapters"></div></section>`
 chapterCards()
 $('#search').oninput=e=>chapterCards(e.target.value)
 knot($('canvas'))
}
function chapter(c){
 const group=course[c-1],done=count(c)
 const start=Math.max(0,group.findIndex((l,i)=>!visited(c+'/'+(i+1))))+1
 main.innerHTML=`<div class="crumb">${link('chapters',icon('left')+'All chapters')}</div>
 <div class="outline"><section class="intro">${chapterPic(c-1)}<small>CHAPTER ${pad(c)} · CLASS 10</small>
 <h1>${titles[c-1]}</h1><p>${goals[c-1]}</p>
 ${link(path(c,start),(done===group.length?'Review chapter':done?'Continue':'Start part 1')+icon('right'),'primary')}
 </section><section><div class="sectionHead"><h2>Lesson plan</h2><span>${done} / ${group.length} done</span></div>
 <div class="parts">${group.map(([title],i)=>link(path(c,i+1),`<span class="index ${visited(c+'/'+(i+1))?'complete':''}">${visited(c+'/'+(i+1))?icon('done'):pad(i+1)}</span><span>${safe(title)}<span class="partGoal">${safe(aims[c-1][i])}</span></span>${icon('chev')}`)).join('')}</div></section></div>`
}
let current
const practiceLabels={'6/2':'Tip for the original logo','5/4':'Tip for the cinema','5/8':'Tip for the wrap stall','4/5':'Tip for the first sign','5/6':'Tip for the arcade','4/6':'Tip for the first patio','4/8':'Tip for the fountain','3/10':'Tip for the café bills','4/7':'Tip for the fountain','3/6':'Tip for the two short rides','3/7':'Tip for the first cinema','3/4':'Tip for the first ride','3/5':'Tip for the first delivery','1/10':'Tip for the robot’s two steps','2/6':'Tip for a silent mixer','1/9':'Tip for the 7/5 estimate','2/5':'Tip for the first wire','1/8':'Tip for the six-photo row','2/4':'Tip for the skate ramp','1/6':'Tip for 8 and 12','1/11':'Tip for a 10 cm side','1/4':'Tip for four snack bags','1/5':'Tip for lights starting together','4/4':'Remember the poster?','4/9':'Remember the fish?','4/10':'Remember the handshakes?','5/3':'Remember the piggy bank?','5/9':'Remember the prize envelopes?','5/10':'Remember the ad bills?','6/1':'Remember the hoodie?','6/3':'Remember the pizza stickers?','6/10':'Remember the clock tower?','7/1':'Remember the school fair?','7/8':'Tip for the 1 : 2 split','7/9':'Tip for the drone photo','7/10':'Tip for the footbridge','8/1':'Remember the ramp?','8/2':'Tip for the 5 m cable','8/3':'Tip for the 4 m shadow','8/4':'Tip for the 5 m plank','8/5':'Tip for switching corners','9/1':'Tip for the 60° Moon dial','9/2':'Tip for the 12 m light show','9/3':'Tip for the 1.5 m lens','9/4':'Tip for the 9 m shadow','9/5':'Tip for the 12 m climbing wall','9/6':'Tip for the 1.5 m head start','9/7':'Tip for the rooftop camera','10/2':'Tip for the 5 cm coaster','10/3':'Tip for the pin and ruler','10/4':'Tip for the shortest thread','11/2':'Tip for the paint prints','9/8':'Tip for the two boats','9/9':'When to add or subtract','11/3':'Tip for the pizza slices','11/4':'Tip for the 120° turn','12/1':'Tip for the open tank','11/6':'Tip for the garden fence','12/3':'Tip for the snack tin','12/5':'Tip for the tall scoop','11/7':'Tip for the sticker','11/8':'Tip for the curved strip','12/8':'Tip for the observatory','13/2':'Tip for the 10 s round','13/3':'Tip for the ten rounds','13/6':'Tip for the concert queue','13/7':'Tip for the two early fans','13/8':'Tip for Monday’s café','14/6':'Tip for seven and twelve','13/9':'Tip for the café peak','14/10':'Tip for the four tickets','13/10':'Tip for the 25-ticket round','14/9':'Tip for three tosses'}
const stages=['The question','See it happen','Why it works','Your turn']
function graphic(c,p,s,description){
 const draw=c<=5?algebraArt:c<=10?geometryArt:measuresArt
 return `<svg class="diagram" viewBox="0 0 640 360" role="img" aria-label="${safe(description)}">${draw(c,p,s)}</svg>`
}
function lesson(c,p,s){
 const id=c+'/'+p,group=course[c-1],l=group[p-1]
 current={c,p,s,l}
 last=id;resumeStep=s;save()
 const check=s===3
 const practiceArt=check&&practiceLabels[id]
 const figure=practiceArt?graphic(c,p,3,l[5]):graphic(c,p,Math.min(s,2),l[Math.min(s,2)+1])
 const prev='chapter/'+c
 const next=p<group.length?'Next part':'Finish chapter'
 main.innerHTML=`<div class="crumb">${link('chapter/'+c,icon('left')+'<span>'+titles[c-1]+'</span>')}${action('outline',icon('list')+'Part '+p+' of '+group.length)}</div>
 <div class="lessonTitle"><h1>${safe(l[0])}</h1>${action('all',icon('list')+'Read all')}</div>
 <section class="player">
 <div class="stage"><div class="stageTools"><span><i></i>${practiceArt?'YOUR TURN':check?'WORKED EXAMPLE':'VISUAL '+(s+1)+' / 3'}</span>
 <div>${round('hold','Pause animation','pause')}${round('replay','Replay animation','refresh')}${round('expand','Enlarge diagram','expand')}</div></div>
 <div id="picture">${figure}</div>
 ${explore(c,p,s)}
 ${hasAngles(id)?action('angles','See it 10 ways '+icon('right'),'moreAngles'):''}
 <div class="stageBottom">${link(path(c,p,0),'Question',s===0?'on':'')}${link(path(c,p,1),'Example',s===1?'on':'')}${link(path(c,p,2),'Reason',s===2?'on':'')}${link(path(c,p,3),'Try it',check?'on':'')}</div></div>
 <div class="explain"><div><small>STEP ${s+1} OF 4</small><h2>${stages[s]}</h2>
 ${s===0?'<p class="aim">'+safe(aims[c-1][p-1])+'.</p>':''}
 <p class="copy">${safe(l[check?5:s+1])}</p>
 ${s===2?'<p class="takeaway">'+safe(l[4])+'</p>':''}
 ${check?`<details id="answer"><summary>Show worked answer</summary><p>${safe(l[6])}</p></details>`:''}</div>
 <div class="stepNav">${link(s?path(c,p,s-1):prev,icon('left')+'Back','quiet')}
 ${check?action('finish',next+icon('right'),'primary'):link(path(c,p,s+1),['Show me','Why it works','Try an example'][s]+icon('right'),'primary')}</div></div></section>
 <section class="coach"><div><div class="coachHeading"><b>${practiceArt||(['6/2','5/4','5/8','4/5','5/6','4/6','4/8','3/10','4/7','3/6','3/7','3/4','3/5','1/10','2/6','1/9','2/5','1/8','2/4','1/6','1/11','1/4','1/5','7/8','7/9','7/10','8/2','8/3','8/4','8/5','9/1','9/2','9/3','9/4','9/5','9/6','9/7','10/2','10/3','10/4','11/2','9/8','9/9','11/3','11/4','12/1','11/6','12/3','12/5','11/7','11/8','12/8','13/2','13/3','13/6','13/7','13/8','14/6','13/9','14/10','13/10','14/9'].includes(id)?(id==='7/10'?'Tip for the slanting bridge':practiceLabels[id]):'Need a simpler explanation?')}</b>
 ${action('listen',icon('audio')+'Listen','listen',`id="listen" ${muted?'hidden':''}`)}
 ${action('stop','Stop','quiet','id="stopAudio" hidden')}</div>
 <div id="audioStatus" role="status"></div>
 <details id="tip" ${muted?'open':''}><summary>Read the tip</summary><p>${safe(coach[c][p-1])}</p></details></div></section>`
 activate(c,p,s)
}
function overview(){
 const {c,p,l}=current
 heading('all',safe(l[0]),l.slice(1,4).map((line,i)=>`<section><h3>${stages[i]}</h3>${graphic(c,p,i,line)}<p>${safe(line)}</p></section>`).join('')+`<p class="takeaway">${safe(l[4])}</p>${action('close','Back to lesson','primary')}`)
}
function render(){
 audio.stop()
 if(dialog.open)dialog.close()
 current=null
 const [page,x,y,z]=location.hash.slice(1).split('/')
 const c=Number(x),p=Number(y),s=Number(z||0)
 navbar()
 const validChapter=Number.isInteger(c)&&course[c-1]
 if(page==='lesson'&&validChapter&&Number.isInteger(p)&&course[c-1][p-1]&&Number.isInteger(s)&&s>=0&&s<=3)lesson(c,p,s)
 else if(page==='chapter'&&validChapter)chapter(c)
 else home()
 document.title=(main.querySelector('h1')?.textContent||'Class 10')+' · The Math Games'
 main.focus({preventScroll:true})
 if(page==='chapters')$('#chapterTitle').scrollIntoView()
 else window.scrollTo(0,0)
}
function finish(){
 const {c,p}=current
 resumeStep=0;finished.add(c+'/'+p)
 if(p<course[c-1].length){last=c+'/'+(p+1);save();location.hash=path(c,p+1);return}
 // Only an explicit finish can move the bookmark away from a reviewed part.
 last=ids.find(id=>id.startsWith(c+'/')&&!finished.has(id))||ids.find(id=>Number(id.split('/')[0])>c&&!finished.has(id))||''
 save()
 location.hash='chapter/'+c
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a&&a.hash){audio.stop();if(dialog.open)dialog.close();if(a.hash===location.hash){e.preventDefault();render()}return}
 // Optional experiments can show different numbers from the spoken example.
 if(e.target.closest('#billCheck,#scan,#posterLab,#contactLab,#pairLab,#savingLab,#budgetLab,.exampleLab'))audio.stop()
 const op=e.target.closest('button')?.dataset.action
 if(!op)return
 if(op==='listen'){
  if(muted||!current)return
  $('#tip').open=true
  audio.toggle('./assets/coach/'+current.c+'-'+current.p+'.mp3')
  return
 }
 audio.stop()
 if(op==='settings')settings()
 if(op==='progress')progress()
 if(op==='close')dialog.close()
 if(op==='clear')heading('clear','Clear lesson progress?',`<p>This will remove your completed lessons and last place in this browser.</p>${action('close','Cancel')}${action('erase','Clear progress','primary')}`)
 if(op==='erase'){last='';resumeStep=0;finished.clear();save();dialog.close();if(location.hash==='#home')render();else location.hash='home';return}
 if(!current)return
 const {c,p,s,l}=current
 if(op==='angles'&&hasAngles(c+'/'+p))openAngles({heading,audio,muted,icon,still,id:c+'/'+p})
 if(op==='all')overview()
 if(op==='outline')heading('outline',titles[c-1],`<div class="parts">${course[c-1].map(([title],i)=>link(path(c,i+1),pad(i+1)+' · '+safe(title),i+1===p?'selected':'')).join('')}</div>`)
 if(op==='expand'){
  // The current model can differ from the original worked illustration.
  const picture=$('#picture svg')
  heading('expand',safe(l[0]),'<p>'+safe(picture.getAttribute('aria-label'))+'</p>')
  dialog.querySelector('p').before(picture.cloneNode(true))
 }
 if(op==='hold'||op==='replay'){
  const box=$('#picture'),toggle=$('[data-action=hold]')
  const paused=op==='hold'&&!box.classList.contains('frozen')
  box.classList.toggle('frozen',paused)
  if(op==='replay')box.replaceChildren($('#picture .diagram').cloneNode(true))
  toggle.title=paused?'Resume animation':'Pause animation'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.innerHTML=icon(paused?'play':'pause')
 }
 if(op==='finish')finish()
})
document.addEventListener('input',e=>{if(e.target.closest('#scan,#posterLab,#savingLab,#budgetLab,.exampleLab'))audio.stop()})
document.addEventListener('keydown',e=>{
 if(!current||dialog.open||e.metaKey||e.altKey||e.ctrlKey||e.target.matches('select,input'))return
 const {c,p,s}=current,dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(dir&&s+dir>=0&&s+dir<=3){e.preventDefault();audio.stop();location.hash=path(c,p,s+dir)}
})
document.documentElement.classList.toggle('still',still)
window.addEventListener('hashchange',render)
render()
