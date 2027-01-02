import {scoopProof} from './scoopProof.js'
import {scoopViews} from './scoop.js'
import {scoopVoice} from './scoopVoice.js'
import {tartMotion} from './tartMotion.js'
import {tartViews} from './tart.js'
import {tartVoice} from './tartVoice.js'
import {touchMotion} from './touchMotion.js'
import {touchViews} from './touch.js'
import {touchVoice} from './touchVoice.js'
import {mastMotion} from './mastMotion.js'
import {mastViews} from './mast.js'
import {mastVoice} from './mastVoice.js'
import {swapMotion} from './swapMotion.js'
import {swapViews} from './swap.js'
import {swapVoice} from './swapVoice.js'
import {trailVoice} from './trailVoice.js'
import {trailPicture} from './trailViews.js'
import {scalePicture} from './scale.js'
import {scaleVoice} from './scaleVoice.js'
import {anglesVoice} from './anglesVoice.js'
import {gapPicture} from './gapPictures.js'
const names=['Fence posts','Number line','Cinema seats','Pocket money','Building blocks','Lift ride','Pattern table','Group the threes','Spot the extra jump','The general rule']
const ink='#10213a',paper='#f4f8ff',mint='#71efc7',gold='#ffd276',sky='#90d6ff',dim='#293e60',rose='#ffa194'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const t=(x,y,v,c=paper,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${s}px;fill:${c}">${v}</text>`
const box=(x,y,w,h,c,r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const show=(time,body,cls='angleFade')=>`<g class="${cls}" style="--delay:${time}s">${body}</g>`
const final=text=>show(6.2,t(320,340,text,mint,33))

function cinema(){
 return t(320,40,'Each new row adds three seats')+
  many(6,i=>{
   const n=8+3*i,y=77+40*i
   return show(i,t(40,y+10,i+1,sky,27)+many(n,j=>{
    const x=320+20*(j-(n-1)/2)
    const c=j<8?sky:j<n-3?gold:mint
    return box(x-8,y-12,16,17,c,5)+box(x-9,y+7,18,5,c,2)
   })+t(598,y+10,n,i===5?mint:paper,30),'angleArrive')
  })+final('Row 6 · 8 + 15 = 23 seats')
}
function cash(){
 return t(320,42,'Morning balance')+many(6,i=>{
  const x=67+101*i
  return t(x,103,'Day '+(i+1),sky,26)+
   (i?show(.7+i,`<circle cx="${x}" cy="166" r="35" fill="${gold}"/>`+t(x,176,'+3',ink,30),'cashDrop'):'')+
   show(i?1.14+i:0,box(x-46,212,92,64,i===5?mint:dim)+t(x,255,'₹'+(8+3*i),i===5?ink:paper,33))
 })+show(6.9,t(320,338,'Five nights · ₹8 + ₹15 = ₹23',mint,32))
}
function table(){
 return ['Position','Jumps','Value'].map((s,i)=>t(110+210*i,39,s,[sky,gold,mint][i],29)).join('')+
  many(6,i=>show(i*.98,box(18,54+41*i,604,38,i===5?'#145147':i%2?ink:dim)+
   t(110,83+41*i,i+1,sky,28)+t(320,83+41*i,i,gold,28)+t(530,83+41*i,8+i*3,mint,28),'tableLine'))+
  final('Position 6 · five changes')
}
function group(){
 return t(320,45,'How many threes did we add?')+box(41,87,70,64,sky)+t(76,132,'8',ink,36)+
  many(5,i=>show(.66+i*.6,t(132+i*102,130,'+',paper,30)+box(155+i*102,87,66,64,gold)+t(188+i*102,132,3,ink,36),'angleArrive'))+
  show(3.6,'<path d="M155 172v13h474v-13M392 185v20" stroke="#ffd276" stroke-width="4" fill="none"/>')+
  show(4.2,t(392,250,'5 × 3 = 15',gold,41))+final('8 + 15 = 23')
}
function wrong(){
 return t(320,45,'Where does a sixth jump land?')+t(320,98,'Term number',sky,27)+
  many(7,i=>{
   const x=48+91*i,c=i===6?rose:i===5?mint:paper
   return show(i*.6,t(x,144,i+1,c,28)+box(x-36,163,72,58,c)+t(x,203,8+3*i,ink,32))
  })+
  show(4.25,'<path d="M594 227q0 69 -91 8l4 18m-4 -18 18 -2" fill="none" stroke="#ffd276" stroke-width="5"/>')+
  show(4.9,t(367,269,'Undo one +3',gold,28))+final('Term 6 · 26 − 3 = 23')
}
function rule(){
 return t(320,47,'aₙ = a + (n − 1) × d',paper,39)+
  ['Start','Position','Jump size'].map((s,i)=>show(.6+i*1.12,box(24+i*201,82,190,100,dim)+
   t(119+i*201,119,s,sky,28)+t(119+i*201,164,['a = 8','n = 6','d = 3'][i],gold,33),'angleArrive')).join('')+
  show(4,t(320,249,'8 + (6 − 1) × 3',paper,40))+final('8 + 5 × 3 = 23')
}
function picture(view){
 const draw={3:cinema,4:cash,7:table,8:group,9:wrong,10:rule}[view]
 return draw?draw():gapPicture(view)
}

const sets={
 '12/5':{title:'The rice jar challenge',picture:i=>scoopViews[i]?.()??scoopProof(i),voice:scoopVoice,
  names:['Compare the containers','The side view trap','A cube in three pieces','Matching slices','Stack the layers','The ant’s shortcut','Pour the rice','Count the jumps','Halfway up the cone','A shorter scoop']},
 '11/8':{title:'The tiniest slice',picture:i=>tartViews[i]?.()??tartMotion(i),voice:tartVoice,
  names:['The straight cut','Six slices','Three equal sides','Fold in half','Find the height','Pair the triangles','Sloping side trap','Lift the triangle','Rebuild the tart','Double the radius']},
 '10/2':{title:'Just one touch?',picture:i=>touchViews[i]?.()??touchMotion(i),voice:touchVoice,
  names:['Count the dots','Through the centre','Measure the chord','Two become one','Shortest route','Step sideways','Turn together','The hidden crossing','Mind the gap','Find the diameter']},
 '9/9':{title:'How far apart?',picture:i=>mastViews[i]?.()??mastMotion(i),voice:mastVoice,
  names:['Walk the road','Tilt the cameras','Half a square','Find the run','Simplify the fraction','Measure the gap','Number line','Pigeon route','Both on the left','Estimate first']},
 '8/5':{title:'Same side, new job',picture:i=>swapViews[i]?.()??swapMotion(i),voice:swapVoice,
  names:['Toy car','Shine a torch','From the top','Fit the corners','Two rulers','Double the ramp','Quarter turn','Follow the floor','Same angle?','Flip the card']},
 '7/8':{title:'Where’s the stop?',picture:trailPicture,voice:trailVoice,
  names:['On the trail','Cut the ribbon','Find x','Find y','Three climbs','Back from B','Halfway trap','Move or place?','Three votes','Reverse the ratio']},
 '5/4':{title:'Why five jumps?',names,picture,voice:anglesVoice},
 '6/2':{title:'Zoom or stretch?',picture:scalePicture,voice:scaleVoice,
  names:['Zoom the logo','Count the squares','Climb the hill','Find the gap','Turn the print','Two rulers','Compare factors','The adding trap','Check the slopes','Find the height']}
}
export const hasAngles=id=>Object.hasOwn(sets,id)
export function openAngles({heading,audio,muted,icon,still,id}){
 const {title,names,picture,voice}=sets[id]
 const $=s=>document.querySelector(s)
 const quiet=still||matchMedia('(prefers-reduced-motion: reduce)').matches
 heading('angles',title,`
  <select id="viewAngle" aria-label="Choose an explanation">${names.map((name,i)=>`<option value="${i+1}">${i+1} / 10 · ${name}</option>`).join('')}</select>
  <div id="anglePic"></div>
  <div class="angleTools">
   <button id="angleListen" class="listen" ${muted?'hidden':''}>Listen</button>
   <button id="angleStop" hidden>Stop</button>
   <button id="anglePause" class="round" ${quiet?'hidden':''}></button>
   <button id="angleReplay" class="round" aria-label="Replay animation" ${quiet?'hidden':''}>${icon('refresh')}</button>
  </div>
  <div id="angleStatus" role="status"></div>
  <p id="angleScript" aria-live="polite"></p>
  <div class="angleNav"><button id="angleBack">Previous</button><button class="primary" id="angleNext">Next view</button></div>`)
 const select=$('#viewAngle'),pic=$('#anglePic'),pause=$('#anglePause')
 const prev=$('#angleBack'),next=$('#angleNext')
 function freeze(on){
  pic.classList.toggle('frozen',on)
  pause.innerHTML=icon(on?'play':'pause')
  pause.setAttribute('aria-label',on?'Resume animation':'Pause animation')
 }
 function redraw(){
  freeze(false)
  pic.innerHTML=`<svg viewBox="0 0 640 360" class="diagram" role="img">${picture(+select.value)}</svg>`
  pic.firstElementChild.setAttribute('aria-label',voice[select.selectedIndex])
 }
 function change(i){
  audio.stop()
  select.selectedIndex=i
  $('#angleScript').textContent=voice[i]
  prev.disabled=i===0
  next.disabled=i===names.length-1
  redraw()
 }
 select.onchange=()=>change(select.selectedIndex)
 prev.onclick=()=>change(select.selectedIndex-1)
 next.onclick=()=>change(select.selectedIndex+1)
 pause.onclick=()=>freeze(!pic.classList.contains('frozen'))
 $('#angleReplay').onclick=()=>{audio.stop();redraw()}
 $('#angleStop').onclick=()=>audio.stop()
 $('#angleListen').onclick=()=>{
  if(muted||!$('dialog').open)return
  const state=$('#angleListen').dataset.status
  if(!['loading','playing','paused'].includes(state))redraw()
  audio.toggle('./assets/angles/'+id.replace('/','-')+'-'+select.value+'.mp3')
 }
 change(0)
}
