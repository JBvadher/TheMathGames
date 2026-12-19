import {foundations} from './foundations.js'
import {challenge,quiz,tutor} from './learn.js'
import {make as valley} from './puzzles.js'
import {make as summit} from './sky.js'
import {workshops} from './workshop.js'
import {travel} from './journey.js'
import {avatar,nameOf,remark,welcome,seating,memories} from './passengers.js'
import {notes} from './notebook.js'
import {opening,tracks,practiceChats,duckStories} from './narration.js'
import {voicePlayer} from './voice.js'
import {stops,ending} from './story.js'
import {blank,load,save,mark,due,count,next,sequence} from './progress.js'

const extras={
 20:{chapter:2,featured:true,name:'Duck’s rooftop shoot',description:'Direct a stunt and choose the poster or a prank',file:'jump',badge:'Stunt photographer',end:'Biscuit opens a photography studio. His first client is a tortoise. “Finally. Someone who can hold a pose.”'},
 19:{chapter:2,featured:true,name:'Midnight skatepark',description:'Ride a glowing curve and rebuild the track for Duck',file:'skate',badge:'Laser rider',end:'Biscuit awards Duck a gold medal for the double jump. Duck holds up one wing. “It was the same jump twice.”'},
 18:{chapter:1,featured:true,name:'The late meow',description:'Catch Biscuit’s solo when two rhythms start at different times',file:'encore',badge:'Rhythm detective',end:'Duck offers Biscuit a record deal. One condition. No solos at three in the morning.'},
 17:{chapter:1,featured:true,name:'Duck’s silent disco',description:'Cover a poster and sync two lights with the same numbers',file:'disco',badge:'Disco director',end:'Duck hands you a tiny gold record. Biscuit tries to eat it. “I was told there’d be a biscuit on the cover.”'},
 16:{chapter:14,name:'Ticket mix-up',description:'Spot the right method on eight mixed tickets',file:'inspector',badge:'Night inspector',end:'Biscuit finds the missing ticket punch. All this time he was using it to make confetti.'},
 15:{chapter:6,name:'The sign shop',description:'Repair a set of triangular station signs',file:'signs',badge:'Master sign maker',end:'Biscuit hangs the new sign above the door. “Perfect!” He turns it over. “Ah. I painted the back.”'},
 1:{name:'The shunting yard',description:'Switch tracks and collect cargo',file:'siding',badge:'Master of the rails',end:'Biscuit pins a brass whistle to your coat. “Use it wisely. Especially at snack time.”'},
 2:{name:'Lantern patrol',description:'Find the hidden stops along a glowing graph',file:'lanterns',badge:'Keeper of the fireflies',end:'Every firefly finds a seat. Biscuit switches off the carriage lights. Nobody notices.'},
 3:{name:'Junction detective',description:'Plot two rails and rescue a delivery',file:'junction',badge:'Signal detective',end:'“Parcel delivered!” Biscuit unfolds the receipt. It’s a bill for six cups of chai and one extremely patient kettle.'},
 4:{name:'Fountain orchestra',description:'Build a water arch and tune the bells',file:'fountain',badge:'Fountain conductor',end:'The duck awards you a golden baton. Biscuit asks if it comes in a waterproof case.'},
 5:{name:'The duck’s express lift',description:'Fix a dodgy logbook and deliver chai between floors',file:'lift',badge:'Lift engineer',end:'The duck delivers the last cup of chai on foot. “Good news! I’ve invented a lift with no buttons.” Biscuit points to the sign. “Those are stairs.”'},
 6:{name:'The proof carriage',description:'Build a watertight argument',file:'proofs',badge:'Proof detective',end:'Biscuit pins the evidence to the wall. “Can you prove the dog ate my homework next?”'},
 7:{name:'The star atlas',description:'Trace constellations in the night sky',file:'starlight',badge:'Star cartographer',end:'Biscuit looks up at his whiskers in the stars. “Best portrait I’ve ever sat still for.”'},
 8:{name:'Signal school',description:'Master the angles of a beam of light',file:'sextant',badge:'Keeper of the light',end:'The beam sweeps over a sign on the next peak. PLEASE TURN THAT DOWN. Signed, the owls.'},
 9:{name:'Skyline survey',description:'Aim the camera and stretch tape between the markers',file:'survey',badge:'Cloudpost surveyor',end:'The duck crosses the ribbon. Biscuit blows both whistles. “What race did I win?” asks the duck. “Lunch,” says Biscuit.'},
 10:{name:'The harbour crane',description:'Route two cables to the shore of Mirror Lake',file:'harbour',badge:'Harbour engineer',end:'Two cables, one basket, dry sandwiches. The duck lifts the lid. “Who ordered soup?”'},
 11:{name:'Mooncake workshop',description:'Cut a mooncake and fit icing around its edges',file:'segments',badge:'Mooncake artist',end:'Biscuit asks for the smaller piece. He means the smaller of the two cakes.'},
 12:{name:'Moon moulds',description:'Shape a casting and paint every exposed face',file:'foundry',badge:'Master caster',end:'Biscuit leaves a perfect paw print in the casting. “Which surface is that?” asks the duck. “My signature.”'},
 13:{name:'The delay bureau',description:'Decode the station timetable',file:'ledger',badge:'Chief timekeeper',end:'The clerk hands you an engraved watch. It’s five minutes late. On average.'},
 14:{name:'Signal photo booth',description:'Snap every signal pair and test the duck’s odds',file:'booth',badge:'Night photographer',end:'Four perfect photos. The duck frames them all. Biscuit points out that the duck is in precisely none of them.'}
}
const $=s=>document.querySelector(s)
const game=$('#game'), pop=$('#pop'), header=$('header')
const icons={
 play:'<path fill="currentColor" stroke="none" d="M5 4Q5 1 8 3L21 11Q23 12 21 13L8 21Q5 23 5 20Z"/>',
 map:'<path d="m2 5 6-3 8 3 6-3v17l-6 3-8-3-6 3ZM8 2v17m8 3V5"/>',
 muted:'<path d="M3 9h4l5-5v16l-5-5H3ZM17 10l5 5m0-5-5 5"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3Zm13-1q4 4 0 8m3-11q7 7 0 14"/>',
 settings:'<path d="m10 2-.6 2.3-2.3 1.3-2.4-.5-2 3.5 1.6 1.8v3.2l-1.6 1.8 2 3.5 2.4-.5 2.3 1.3L10 22h4l.6-2.3 2.3-1.3 2.4.5 2-3.5-1.6-1.8v-3.2l1.6-1.8-2-3.5-2.4.5-2.3-1.3L14 2Z"/><circle cx="12" cy="12" r="3.5"/>',
 back:'<path d="m14 5-7 7 7 7"/>', next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',
 hint:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4"/>',
 reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',
 book:'<path d="M2 4q5-2 10 1 5-3 10-1v16q-5-2-10 1-5-3-10-1ZM12 5v16"/>',
 check:'<path d="m4 12 6 6L21 6"/>',
 star:'<path fill="currentColor" d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>',
 flag:'<path d="M5 22V4q4-3 8-1t8 0v10q-4 2-8 0t-8 1"/>'
}
const icon=name=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
const btn=(action,copy,cls='glass',label='')=>`<button type="button" data-do="${action}" class="${cls}" ${label?`aria-label="${label}" title="${label}"`:''}>${copy}</button>`
const circle=(id,desc,symbol=id)=>btn(id,icon(symbol),'round',desc)
const pad=n=>String(n).padStart(2,'0')
const chapters=()=>stops.filter((_,i)=>count(data,i+1)===3).length
const portrait='<span class="portrait" aria-hidden="true"></span>'
const chat=(biscuit,mira)=>`<div class="quote">${portrait}<div><div><strong>Biscuit</strong> ${biscuit}</div><div class="reply"><strong>Mira</strong> ${mira}</div></div></div>`
const worked=puzzle=>`<section class="workingMath"><h2>${puzzle.title}</h2>
 <ol class="lesson">${puzzle.lesson.split('\n').map(step=>'<li>'+step+'</li>').join('')}</ol></section>`
const small=(label)=>`<div class="caps">${label}</div>`
let data=load(Object.keys(extras).map(Number)),persist=true,mode='',actions={},audio,cleanup
const motionQuery='(prefers-reduced-motion: reduce)'
const deviceMotion=matchMedia(motionQuery)
// A retained MediaQueryList can still reflect the previous frame in WebKit.
const reduced=()=>data.motion==='off'||matchMedia(motionQuery).matches
const narrator=voicePlayer()
const listen=(file,help=false)=>`<div class="voiceBox" data-clip="${file}">
 <div class="voiceRow">
 <button class="voiceControl" type="button" data-do="listen">${icon('sound')}<span data-voice-label>Listen</span></button>
 ${help?'<button class="voiceGuide" type="button" data-do="guide" aria-controls="voiceTip" aria-expanded="false">How to solve</button>':''}
 </div><div class="voiceStatus" role="status"></div>
 </div>`
const voices=new Set()
function silence(){
 narrator.stop()
 for(const osc of voices){try{osc.stop()}catch{}}
 voices.clear()
}
let stopFilm,interlude
function releaseFilm(){stopFilm?.();stopFilm=undefined}
function followMotion(){
 if(!reduced())return
 const video=$('.cinema video')
 if(video){video.autoplay=false;video.pause()}
 const movie=$('#movie')
 if(movie&&pop.open&&stopFilm){
  const shot=movie.querySelector('[aria-current=step]')?.dataset.shot
  releaseFilm()
  stopFilm=interlude(movie,true)
  if(shot)movie.querySelector('[data-shot="'+shot+'"]')?.click()
  movie.querySelector('[data-transport]')?.focus()
 }
}
deviceMotion.addEventListener('change',followMotion)
let teaching=false
function restoreNarrator(){
 if(!teaching)return
 teaching=false
 const player=game.querySelector('[data-clip]')
 narrator.bind(player,player?.dataset.clip,false,data.slow)
 pop.replaceChildren()
}
pop.addEventListener('close',()=>{if(!pop.open){releaseFilm();restoreNarrator()}})
const store=()=>{persist=save(data)}
function tone(notes){
 if(!data.sound||!window.AudioContext)return
 try{
  audio??=new AudioContext()
  audio.resume().catch(()=>{})
  notes.forEach((n,i)=>{
   const at=audio.currentTime+i*.11,osc=audio.createOscillator(),g=audio.createGain()
   osc.frequency.value=n;osc.type='sine';g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.065,at+.018);g.gain.exponentialRampToValueAtTime(.0001,at+.33)
   osc.onended=()=>voices.delete(osc)
   osc.connect(g).connect(audio.destination);osc.start(at);voices.add(osc);osc.stop(at+.36)
  })
 }catch{}
}
function nav(){
 document.documentElement.classList.toggle('still',data.motion==='off')
 header.innerHTML=btn('home','<img src="assets/engine.svg" alt="">The Math Games','brand','The Math Games home')+
 '<div class="navtools">'+(mode==='home'||mode==='map'?'':circle('map','Station map'))+circle('sound',data.sound?'Mute sound and voices':'Enable sound and voices',data.sound?'sound':'muted')+circle('settings','Settings')+'</div>'
}
function view(name,html){
 restoreNarrator()
 if(cleanup){cleanup();cleanup=undefined}
 if(pop.open)pop.close()
 mode=name;actions={};document.body.dataset.view=name;nav()
 game.innerHTML=html
 const player=game.querySelector('[data-clip]')
 narrator.bind(player,player?.dataset.clip,data.sound,data.slow)
 game.focus({preventScroll:true});window.scrollTo(0,0)
}
function modal(title,html){
 restoreNarrator()
 narrator.pause()
 releaseFilm()
 pop.innerHTML=circle('close','Close')+`<h2 id="popTitle" tabindex="-1">${title}</h2>${html}`
 const heading=$('#popTitle'),copy=pop.querySelector('p')
 if(copy){
  copy.id||='popCopy'
  heading.setAttribute('aria-describedby',copy.id)
 }
 if(!pop.open)pop.showModal()
 heading.focus({preventScroll:true})
 pop.scrollTop=0
}
async function film6(){
 modal('The holiday stamp','<div id="movie" aria-busy="true"><p role="status">Loading film…</p></div>')
 const movie=$('#movie')
 try{
  interlude=await optionalScene('interlude')
  if(!movie.isConnected||!pop.open)return
  stopFilm=interlude(movie,reduced())
 }catch{
  if(!movie.isConnected||!pop.open)return
  movie.innerHTML='<p role="status">The film didn’t load. You can still follow the story in the journal.</p>'+btn('film6','Try again','gold')
 }finally{movie.removeAttribute('aria-busy')}
}
function settings(){
 modal('Settings',`
 <div class="rows">
 ${btn('sound',(data.sound?'Sound and voices on':'Sound and voices off')+icon(data.sound?'sound':'muted'))}
 ${btn('speed',data.slow?'Voice speed · Slow':'Voice speed · Normal')}
 ${btn('motion',(data.motion==='off'?'Motion reduced':'Motion follows device')+icon('settings'))}
 ${btn('about','About this game'+icon('book'))}
 ${btn('intro','Opening film'+icon('play'))}
 </div><p>Progress is saved in this browser only. ${persist?'':'Storage is unavailable. Progress will last for this visit only.'}</p>
 ${btn('erase','Erase progress','textbtn danger')}`)
}
function home(){
 const todo=next(data,data.last),started=Object.keys(data.pages).length>0||data.intro
 const stars=Array.from({length:26},(_,i)=>`<i style="left:${(i*73+3)%98}%;top:${(i*i*37+9)%95}%;animation-delay:-${i*.37}s"></i>`).join('')
 view('home',`<div class="sparks" aria-hidden="true">${stars}</div>
 <section class="logo">
 <h1 aria-label="Moonlight Express"><span>Moonlight</span><span><i></i>Express<i></i></span></h1>
 <p>The moon is missing.<br>Your train leaves now.</p>
 <div class="start">
 ${btn('play',icon('play')+(todo===undefined?'See ending':started?'Continue':'Start adventure'),'gold jumbo')}
 ${btn('map',icon('map')+'Station map','glass jumbo')}
 </div>
 ${started?`<div class="tracknote">${chapters()} of 14 stations cleared${due(data).length?' · '+due(data).length+' to revisit':''}</div>`:''}
 </section>`)
 actions.play=()=>{if(todo===undefined)finale();else if(!started)intro();else play(todo)}
}
function intro(){
 const still=reduced()
 view('intro',`<section class="panel cinema">
 ${small('Prologue · The night shift')}
 <h1>Where did the moon go?</h1>
 <video playsinline muted controls poster="assets/express.jpg" preload="auto" aria-label="Luna jumps behind the mountains as a little steam train crosses the bridge." src="assets/departure.webm" ${still?'':'autoplay'}></video>
 <p>${opening}</p>
 ${listen('intro')}<div class="voiceNote">Listen turns on story voices until you mute the speaker.</div>
 ${btn('board','All aboard '+icon('next'),'gold')}</section>`)
 // Start within the opening tap. Some mobile browsers leave a dynamically
 // inserted muted video paused even with the autoplay attribute.
 if(!still)game.querySelector('video').play().catch(()=>{})
 actions.board=()=>{data.intro=true;store();play(next(data,data.last)??0)}
}
function seatControls(){
 for(const id of ['firefly','owl'])actions['seat'+id]=()=>{
  data.buddy=data.buddy===id?'':id
  store()
  for(const button of game.querySelectorAll('[data-seat]'))button.setAttribute('aria-pressed',String(button.dataset.seat===data.buddy))
  $('.cabReply').textContent=welcome(data.buddy)
  for(const note of game.querySelectorAll('[data-reaction]'))note.innerHTML=remark(data.buddy,Number(note.dataset.reaction))
 }
}
function journal(back){
 const clues=stops.flatMap(([place,,,,,story],i)=>{
  if(!data.pages[3*i+2])return []
  const [prompt,answer]=memories[i]
  return [`<details class="entry"><summary>${pad(i+1)} · ${place}</summary>
  ${travel(i+1)}${i===5?btn('film6',icon('play')+' The holiday stamp','glass'):''}<p>${story}</p><div data-reaction="${i+1}">${remark(data.buddy,i+1)}</div>
  ${small('From memory')}<p>${prompt}</p>
  <details class="reveal"><summary>Check my thinking</summary><p>${answer}</p></details></details>`]
 })
 view('journal',`<section class="panel journal">
 ${btn('back',icon('back')+' Station map','textbtn')}
 <h1>Travel journal</h1>${seating(data.buddy)}
 ${small('Clues found · '+clues.length+' / 14')}
 <p>Finish the third puzzle at a stop to collect its clue. Open a clue to replay the scene and try a question for fun.</p>
 ${clues.join('')}</section>`)
 actions.back=back
 seatControls()
}
function map(bonus=false){
 const list=due(data)
 view('map',`<section class="atlas"><div class="maphead">
 <div>${small('Moonlight Express')}<h1>Station map</h1></div>
 ${btn('home',icon('back')+' Home','glass')}</div>
 <div class="mapstats"><span>${chapters()} / 14 stations cleared</span><span>${data.books.length} / 14 workshops</span></div>
 ${btn('journal',icon('book')+' Travel journal'+(data.buddy?' · '+nameOf(data.buddy):''),'glass review')}
 ${!bonus&&[1,5,11,14].every(c=>count(data,c)>0)?btn('inspect',icon('star')+' Try mixed tickets','glass review'):''}
 ${list.length?btn('review',icon('reset')+' Revisit '+list.length+' puzzle'+(list.length===1?'':'s'),'gold review'):''}
 <div class="routes">${btn('stations',icon('map')+' Stations','routeTab '+(!bonus?'chosen':''))}${btn('bonuses',icon('star')+' Bonus games · '+data.badges.length+'/'+Object.keys(extras).length,'routeTab '+(bonus?'chosen':''))}</div>
 <div class="detours" ${bonus?'':'hidden'}>${Object.entries(extras).sort(([i,a],[j,b])=>Number(!!b.featured)-Number(!!a.featured)||(a.featured?j-i:i-j)).map(([ch,item])=>btn('extra'+ch,icon(data.badges.includes(+ch)?'check':ch==='1'?'flag':'star')+'<span><b>'+item.name+'</b><small>'+item.description+'</small></span>','detour')).join('')}</div>
 <div class="stops" ${bonus?'hidden':''}>${stops.map(([name,topic],i)=>{
 const ch=i+1,n=count(data,ch)
 return btn('station'+ch,`<span class="stopnum">${n===3?icon('check'):pad(ch)}</span><span class="stationcopy"><b>${name}</b><span>${topic}</span></span><span class="beads" aria-hidden="true">${[0,1,2].map(r=>`<i class="${data.pages[i*3+r]?'lit':''}"></i>`).join('')}</span>`,'stop '+(n===3?'done':''),name+' · '+topic+' · '+n+' of 3 puzzles')
 }).join('')}</div>
 <p class="foot">${bonus?'Earn a badge for every bonus game.':'Choose any stop. Your ticket works everywhere.'}</p></section>`)
 stops.forEach((_,i)=>actions['station'+(i+1)]=()=>station(i+1))
 actions.inspect=()=>arcade(16,map)
 actions.journal=()=>journal(()=>map(bonus))
 actions.stations=()=>map()
 actions.bonuses=()=>map(true)
 for(const ch of Object.keys(extras))actions['extra'+ch]=()=>arcade(Number(ch),()=>map(true))
 actions.review=()=>play(list[0],true)
}
// Only fixed filenames from the game registry reach this loader. A rejected
// module import can stay cached by the browser, so a retry needs a fresh URL.
const scenes=new Map(),attempts=new Map()
function optionalScene(file){
 if(scenes.has(file))return scenes.get(file)
 const attempt=attempts.get(file)||0
 const suffix=attempt?'?retry='+attempt:''
 const style=document.createElement('link')
 style.rel='stylesheet';style.href='./'+file+'.css'+suffix
 const ready=new Promise((resolve,reject)=>{
  style.onload=resolve;style.onerror=reject
  document.head.append(style)
 })
 let timer
 const deadline=new Promise((_,reject)=>{
  timer=setTimeout(()=>reject(Error('Download timed out')),20000)
 })
 const both=Promise.all([ready,import('./'+file+'.js'+suffix)])
 const request=Promise.race([both,deadline])
  .then(([,module])=>{
   if(typeof module.mount!=='function')throw Error('Scene unavailable')
   return module.mount
  })
  .catch(error=>{
   style.remove();scenes.delete(file);attempts.set(file,attempt+1)
   throw error
  }).finally(()=>clearTimeout(timer))
 scenes.set(file,request)
 return request
}
async function arcade(ch,back=map){
 const extra=extras[ch]
 view('arcade',`<section class="panel arcade"><div class="railhead">${btn('return',icon('back')+' Back','textbtn')}${small('Bonus game')}</div>
 <h1>${extra.name}</h1><div id="extra" aria-busy="true"><p class="load-note" role="status">Loading the game…</p></div></section>`)
 actions.return=back
 const host=$('#extra')
 let mount
 try{
  mount=await optionalScene(extra.file)
 }catch{
  if(!host.isConnected)return
  host.removeAttribute('aria-busy')
  host.innerHTML='<div class="load-note"><p role="status">This bonus game didn’t load. You can try again or go back and keep playing.</p>'+btn('retryExtra','Try again','gold')+'</div>'
  actions.retryExtra=()=>arcade(ch,back)
  return
 }
 // The player may have gone back, even to another copy of the same game.
 if(!host.isConnected)return
 host.replaceChildren()
 host.removeAttribute('aria-busy')
 cleanup=mount(host,result=>{
  if(ch===20)data.jumps++
  if(ch===19)data.skates++
  if(ch===18)data.encores++
  if(ch===17)data.discos++
  if(ch===16){
   data.inspections++
   data.bestInspection=Math.max(data.bestInspection,result.solo)
  }
  if(!data.badges.includes(ch))data.badges.push(ch)
  store();tone([392,523,659,784,1047])
  view('badge',`<section class="panel payoff"><div class="medal">${icon('star')}</div>${small('Bonus game complete')}<h1>${extra.badge}</h1>
  <p>${extra.end}</p>
  ${ch===19?btn('extra20','Direct Duck’s rooftop shoot','glass'):''}
  ${ch===17?btn('extra18','Play the encore · The late meow','glass'):''}
  ${ch===16?'<p>First try without a clue · '+result.solo+'/8 this trip · '+data.bestInspection+'/8 best</p>':''}
  <div class="pair">${btn('return','Back to the train','gold')}${btn('again','Play again')}</div></section>`)
  if(ch===19)actions.extra20=()=>arcade(20,back)
  if(ch===17)actions.extra18=()=>arcade(18,back)
  actions.return=back;actions.again=()=>arcade(ch,back)
 },ch===20?data.jumps:ch===19?data.skates:ch===18?data.encores:ch===17?data.discos:data.inspections,tone,(panel,lines,file)=>{
  panel.innerHTML=chat(...lines)+listen(file)
  narrator.bind(panel.querySelector('[data-clip]'),file,data.sound&&!pop.open,data.slow)
 })
}
function pocket(ch,back){
 const n=notes[ch-1]
 const part=(title,copy)=>small(title)+'<p>'+copy+'</p>'
 modal(stops[ch-1][1],`<div class="pocket">${part('The idea',n.idea)}${part('In the real world',n.example)}${part('Watch out',n.trap)}
 <details><summary>Try a fresh problem</summary><p>${n.challenge}</p><details><summary>Show the reasoning</summary><p>${n.answer}</p></details></details>
 </div>${btn('leaveNotes',icon('back')+' Back','gold')}`)
 actions.leaveNotes=back
}
const make=id=> (id<21?valley:summit)
const activity=id=>make(id)(Math.floor(id/3)+1,id%3,data.pages[id]?.plays||0)
const tripsFor=ch=>Object.keys(extras).filter(id=>(extras[id].chapter??Number(id))===ch)
function station(ch){
 const [name,topic]=stops[ch-1]
 const games=tripsFor(ch).map(id=>{
  actions['side'+id]=()=>arcade(Number(id),()=>{map();station(ch)})
  return btn('side'+id,extras[id].name+icon(data.badges.includes(Number(id))?'check':'star'))
 }).join('')
 const opts=[0,1,2].map(r=>{
  const id=3*ch-3+r,p=data.pages[id]
  actions['round'+r]=()=>play(id)
  return btn('round'+r,`<span>${r+1}. ${activity(id).title}</span><small>${p?p.rank>=2?'Reviewed':p.rank?'No hint':'Guided':'Play'} ${icon('next')}</small>`)
 }).join('')
 actions.workshop=()=>book(ch)
 actions.notes=()=>pocket(ch,()=>station(ch))
 modal(name,`<p>${topic}</p><div class="rows">${opts}${btn('notes','Pocket notebook '+icon('book'))}${btn('workshop','Exam workshop '+icon(data.books.includes(ch)?'check':'book'))}${games?small('Bonus games')+games:''}</div>`)
}
function play(id,review=false,previous=null){
 const ch=Math.floor(id/3)+1,r=id%3,[name,topic,...lines]=stops[ch-1],puzzle=activity(id)
 const completed=data.pages[id]?.challenges||0
 const round=challenge(id,completed)
 const understand=btn('understand',icon('book')+' Did not understand','textbtn understand')
 const explain=()=>tutor(id,puzzle,0,{modal,listen,worked,bind:(player,file)=>{
  teaching=true
  narrator.bind(player,file,data.sound,data.slow)
 }})
 const chatIndex=previous?(id+data.pages[id].plays-1)%practiceChats.length:0
 const scene=previous&&duckStories[id]?.[completed]
 const introClip=scene?'practice-duck-'+id+'-'+completed:previous?'practice-'+chatIndex:'story-'+id
 if(!previous){data.last=id;data.intro=true;store()}
 view('play',`<section class="panel puzzle">
 <div class="railhead">${btn('map',icon('map')+pad(ch)+' · '+name,'textbtn')}<span>${previous?round.label:review?'Recall':(r+1)+' / 3'}</span></div>
 ${previous?chat(...(scene||practiceChats[chatIndex])):chat(lines[r],tracks[id][0])}
 ${listen(introClip,true)}
 <div id="voiceTip" hidden><strong>Mira</strong> ${tracks[id][1]}</div>
 <div class="problem">${small(topic)}<h1>${puzzle.title}</h1><p>${puzzle.task}</p>
 <span class="spotIt">${previous?'Solve this, then take on Duck’s challenge.':foundations[id][0]}</span></div>
 <div id="stage"></div>
 <div class="teachLinks">${understand}${previous?btn('previous','Review last solution','textbtn previous'):''}</div>
 <div id="feedback" role="status"></div>
 <div class="bar">${circle('reset','Reset puzzle')}${btn('hint',icon('hint')+' Hint','glass')}${btn('check','Check '+icon('check'),'gold')}</div>
 </section>`)
 // Check and Show me describe one exact attempt. Clear the message on
 // edits without scrolling the controls out from under a finger.
 const mountPuzzle=()=>puzzle.mount($('#stage'),()=>{
   const box=$('#feedback')
   box.textContent=''
   box.className=''
 })
 let instance=mountPuzzle(),level=0,assisted=false,finished=false
 const tell=(line,positive=false)=>{
   const box=$('#feedback');box.className=positive?'ok':''
   box.textContent=line
   if(box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'center'})
 }
 actions.understand=()=>{assisted=true;explain()}
 if(previous)actions.previous=()=>{
  assisted=true
  modal('Last solution',worked(previous)+btn('close','Back to practice','gold'))
 }
 actions.guide=()=>{
  const tip=$('#voiceTip'),button=$('[data-do=guide]')
  tip.hidden=!tip.hidden
  assisted=true
  button.setAttribute('aria-expanded',String(!tip.hidden))
  button.textContent=tip.hidden?'How to solve':'Back to story'
  const player=$('[data-clip]')
  player.dataset.clip=tip.hidden?introClip:'guide-'+id
  narrator.bind(player,player.dataset.clip,data.sound,data.slow)
  if(!tip.hidden&&tip.getBoundingClientRect().bottom>innerHeight)tip.scrollIntoView({block:'center'})
 }
 actions.reset=()=>{instance=mountPuzzle();tell('')}
 actions.hint=()=>{
  assisted=true;level=Math.min(2,level+1)
  actions.notes=()=>pocket(ch,()=>pop.close())
  modal('A clue from Biscuit',`<p>${puzzle.hints[level-1]}</p><div class="pair">${btn('close','Try it','gold')}${level===1?btn('hint','Another clue'):btn('demo','Show me')}</div><div>${btn('notes',icon('book')+' Pocket notebook','textbtn')}</div>`)
 }
 actions.demo=()=>{pop.close();instance.solve();tell('Mira set the controls for you. Press Check to walk through the maths together.',true)}
 actions.check=()=>{
   if(finished)return
   const result=instance.check()
   if(!result.ok){tell(result.feedback);tone([330,294]);return}
   finished=true
   // Extra attempts rotate the values without counting as delayed recall.
   if(previous){
    const record=data.pages[id]
    record.plays++
    if(!assisted){record.solo=true;record.rank=Math.max(1,record.rank)}
   }else{
    mark(data,id,assisted)
    data.last=next(data,id+1)??id
   }
   store()
   tone([523,659,784,1047]);win()
 }
 function win(){
  const end=r===2,more=due(data),complete=next(data)===undefined
  const pending=previous&&data.pages[id].challenges===completed
  const nextRound=challenge(id,completed+Number(!!previous))
  const sideTrips=tripsFor(ch)
  const label=review?(more.length?'Next recall':'Station map'):complete?'See ending':end?(ch===14?'Station map':'Next station'):'Next puzzle'
  view('win',`<section class="panel payoff">
  ${end?travel(ch,avatar(data.buddy)):'<div class="medal">'+icon('star')+'</div>'}
  ${small(assisted?'Solved with help':'Solved without a hint')}
  <h1>${previous?'Puzzle solved!':end?name+(count(data,ch)===3?' cleared':''):['On track!','Nicely done!'][r]}</h1>
  ${chat(tracks[id][3],tracks[id][2])}
  ${listen('maths-'+id)}
  ${worked(puzzle)}
  ${understand}
  ${pending?'<section class="duckQuiz"></section>':''}
  ${end?`<p class="story">${lines[3]}</p>${remark(data.buddy,ch)}`:''}
  <div class="pair nextSteps">${btn('forward',label+icon('next'),'gold')}
  ${btn('practice',icon('reset')+' Try another · '+nextRound.label,'glass')}</div>
  ${ch===2&&!end?btn('side19',icon('star')+' Play Midnight skatepark','textbtn bonuslink'):''}
  ${id===1?btn('side18',icon('star')+' Play The late meow','textbtn bonuslink'):''}
  ${id===0||id===1?btn('side17',icon('star')+' Play Duck’s silent disco','textbtn bonuslink'):''}
  ${id===17?btn('film6',icon('play')+' Watch the holiday stamp','glass'):''}
  ${id===0&&!review?seating(data.buddy):''}
  ${end?btn('workshop',icon('book')+' Exam workshop'):''}
  ${end?sideTrips.map(id=>btn('side'+id,icon('star')+' Bonus game · '+extras[id].name,'textbtn bonuslink')).join(''):''}
  </section>`)
  actions.understand=explain
  if(pending){
   const again=game.querySelector('[data-do=practice]')
   again.disabled=true
   const label=again.innerHTML
   again.textContent='Finish Duck’s challenge to level up'
   quiz(game.querySelector('.duckQuiz'),{...round,payoff:scene?.[2]},()=>{
    data.pages[id].challenges++
    store()
    again.disabled=false
    again.innerHTML=label
    tone([659,784,1047])
   })
  }
  if(id===0&&!review)seatControls()
  actions.forward=()=>review?(more.length?play(more[0],true):map()):complete?finale():id===41?map():play(id+1)
  for(const trip of sideTrips)actions['side'+trip]=()=>arcade(Number(trip),win)
  actions.workshop=()=>book(ch,win)
  actions.practice=()=>play(id,review,puzzle)
 }
}
function book(ch,back=map){
 const w=workshops[ch-1]
 let step=0, scratch='', writing=false
 function page(){
  const q=w.steps[step]
  view('book',`<section class="panel workshop">${small('Exam workshop · '+pad(ch))}<h1>${w.title}</h1>
  <p>${w.prompt}</p>
  <details class="scratch" ${writing?'open':''}><summary>Try your own solution first</summary>
  <label for="rough">Your working stays on this screen. It clears when you leave the workshop.</label>
  <textarea id="rough" maxlength="3000" rows="5" spellcheck="false" autocomplete="off" placeholder="Write your steps here or use paper."></textarea>
  <small>Compare your reasoning with each step below. Only your selected answers are checked.</small></details>
  <div class="working">${w.steps.slice(0,step).map(s=>'<p>'+s.why+'</p>').join('')}</div>
  ${q?`<div class="caps">Step ${step+1} of ${w.steps.length}</div><h2>${q.question}</h2>
   <div class="rows">${q.choices.map((c,i)=>btn('opt'+i,c)).join('')}</div>
   <p role="status" id="explain"></p><div id="step"></div>`:`<h2>Case closed!</h2><p>${w.takeaway}</p>${btn('back','Back to the train','gold')}`}
  </section>`)
  const rough=$('#rough')
  rough.value=scratch
  rough.oninput=()=>{scratch=rough.value}
  $('.scratch').ontoggle=e=>{writing=e.target.open}
  actions.back=back
  if(!q){if(!data.books.includes(ch))data.books.push(ch);store();return}
  q.choices.forEach((_,i)=>actions['opt'+i]=()=>{
   const b=$('[data-do=opt'+i+']')
   if(i!==q.answer){
    b.disabled=true
    $('#explain').textContent='Try another step. Use the information above.'
    const choices=[...b.parentElement.querySelectorAll('button')]
    const nextChoice=choices.slice(i+1).concat(choices.slice(0,i)).find(el=>!el.disabled)
    nextChoice?.focus()
    return
   }
   b.classList.add('right')
   document.querySelectorAll('.rows button').forEach(el=>el.disabled=true)
   tone([659,784]);$('#explain').textContent=q.why
   $('#step').innerHTML=btn('advance','Continue '+icon('next'),'gold')
   $('#step button').focus()
  })
  actions.advance=()=>{step++;page()}
 }
 page()
}
function finale(){
 view('end',`<section class="panel payoff"><img class="lastshot" src="assets/mirror-lake.jpg" alt="Biscuit, Luna and the duck share popcorn beside a golden moon reflected in Mirror Lake.">${small('The last stop')}
 <h1>A night off</h1><p class="story">${ending}</p>${listen('ending')}
 ${remark(data.buddy,15)}
 <p>${chapters()} stations cleared · ${sequence.filter(i=>data.pages[i]?.solo).length} puzzles solved without a hint · ${data.books.length} workshops</p>
 <div class="pair">${btn('map','Revisit stations','gold')}${btn('home','Home')}</div></section>`)
}
const common={home,map,settings,intro,film6,listen:()=>{
 if(!data.sound){data.sound=true;store();nav()}
 narrator.toggle(data.slow)
},speed:()=>{
 data.slow=!data.slow;store();narrator.rate(data.slow);settings();$('#pop [data-do=speed]').focus()
},close:()=>pop.close(),sound:()=>{
 data.sound=!data.sound;store();if(!data.sound)silence();else if(!pop.open)narrator.play(data.slow);tone([523,784]);nav()
 if(pop.open){settings();$('#pop [data-do=sound]').focus()}else $('header [data-do=sound]').focus()
},motion:()=>{data.motion=data.motion==='auto'?'off':'auto';store();followMotion();nav();settings();$('[data-do=motion]').focus()},
about:()=>modal('The Math Games',`<p>A story in 14 stops inspired by CBSE Class 10 maths. Try the controls, ask for a hint or take a guided example. Revisit puzzles on the map to practise without help.</p>
 <p>Workshops let you follow a written solution. This independent game covers selected skills and makes no exam score guarantees.</p><p>No accounts or game analytics. Saves stay in this browser. GitHub Pages hosts the site.</p>${btn('settings','Back','gold')}`),
erase:()=>modal('Start over?',`<p>Erase your puzzle progress, workshops and settings in this browser? This can’t be undone.</p><div class="pair">${btn('close','Keep playing','gold')}${btn('confirm','Erase progress')}</div>`),
confirm:()=>{silence();data=blank();store();home()}}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-do]')
 if(!button||button.disabled)return
 const op=button.dataset.do
 if(!['check','sound','confirm','listen','guide'].includes(op))tone([523])
 ;(actions[op]||common[op])?.()
})
pop.addEventListener('click',e=>{if(e.target===pop){const b=pop.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)pop.close()}})
store();home()
