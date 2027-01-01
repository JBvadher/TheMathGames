// 7.1, 7.8 and 7.9. Draw and describe the selected coordinates from the same model.
const mint='#64ebc5',gold='#ffcf71',lilac='#c4b1ff',rose='#ff9d90',white='#f3f7ff',blue='#b6cee8',ink='#101b31'
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const pair=([x,y])=>('('+x+', '+y+')').replaceAll('-','−')
const dot=([x,y],r,fill,stroke=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`
const line=([x,y],[u,v],colour,width=4,extra='')=>`<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`
const text=(x,y,label,colour=white,size=29)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${colour};font-size:${size}px;font-weight:700" stroke="${ink}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${label}</text>`
const reveal=(body,delay)=>`<g class="rise" style="--delay:${delay}s">${body}</g>`
const trace=t=>`class="draw" pathLength="1" style="--delay:${t}s"`
const at=([x,y])=>[55+60*x,301-60*y]

function grid(){
 return seq(16,i=>{
  const x=63+i%4*60,y=69+Math.floor(i/4)*60
  return `<rect x="${x}" y="${y}" width="44" height="44" rx="9" fill="${i%3?'#223e5d':'#20514f'}"/>`
 })+seq(5,i=>{
  const c=i?'#567493':blue
  return line(at([0,i]),at([4,i]),c,i?2:4)+line(at([i,0]),at([i,4]),c,i?2:4)+
    text(55+i*60,339,i,white,27)+(i?text(22,311-i*60,i,white,27):'')
 })+text(332,309,'x',mint,30)+text(55,36,'y',gold,30)
}

function landmark([x,y],dosa,scale=1){
 const art=dosa?`<ellipse rx="54" ry="30" fill="#309479"/>
  <path d="M-49 0H49" stroke="#70c592" stroke-width="3"/>
  <g transform="rotate(-18)">
   <path d="M-33 -15H26L37 14H-32Z" fill="#ffd17b"/>
   <path d="M-29 4L28 -8L34 9L-29 13Z" fill="#df8931"/>
   <ellipse cx="-32" cy="0" rx="8" ry="15" fill="#8f3f26" stroke="#ffbd56" stroke-width="4"/>
  </g><circle cx="29" cy="14" r="10" stroke="#fff0cf" stroke-width="4" fill="#d94f2f"/>`:
  `<path d="M-34 -8H34V20Q0 43 -34 20Z" fill="#a674e0"/>
   <path d="M-32 -3L-18 25L-4 1L14 26L31 -3" fill="none" stroke="#ffe6b1" stroke-width="4"/>
   <ellipse cy="-8" rx="35" ry="13" fill="#ffeac8" stroke="#ff956e" stroke-width="5"/>
   <path d="M-43 -37L4 -11M42 -39L-7 -6" fill="none" stroke="#dc7e36" stroke-width="7" stroke-linecap="round"/>`
 return `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`
}
function pin(point,colour){
 return `<g class="mapPin" transform="translate(${point.join(' ')})">
  <path d="M0 0 Q-21 -22 -21 -34a21 21 0 1 1 42 0Q21 -22 0 0" stroke="${ink}" stroke-width="4" fill="${colour}"/>
  <circle cy="-34" r="8" fill="${ink}"/></g>`+dot(point,7,colour)
}
function walk(start,end,verticalFirst=false,compare=false){
 const [x,y]=at(start),[u,v]=at(end),bend=verticalFirst?[x,v]:[u,y]
 const a=verticalFirst?lilac:mint,b=compare?a:gold
 return line([x,y],bend,a,6,trace(0))+line(bend,[u,v],b,6,trace(1.35))+
  `<g class="mapWalk" style="--dx:${u-x}px;--dy:${v-y}px;--bend-x:${bend[0]-x}px;--bend-y:${bend[1]-y}px">${dot([x,y],10,white)}</g>`
}
function fair(step,key){
 const gate=[0,0],start=step===3?[1,1]:gate
 const target=key?[...key].map(Number):[3,2]
 const [x,y]=target
 const base=grid()+line([362,24],[362,335],'#38526e',2)
 const startMark=dot(at(start),10,white)
 if(step===0)return base+startMark+text(120,268,'Gate',white,25)+
  reveal(landmark(at([3,2]),true,.59)+landmark([494,53],true),.25)+
  text(494,120,'Dosa stall',gold,30)+
  reveal(landmark(at([2,3]),false,.64)+landmark([494,223],false),.82)+
  text(494,295,'Drum stage',lilac,30)
 if(step===1)return base+walk(gate,target)+startMark+reveal(pin(at(target),gold),2.58)+
  text(494,56,pair(target),white,40)+text(494,121,'x  ·  '+x+' right',mint)+text(494,168,'y  ·  '+y+' up',gold)+
  reveal(landmark([494,242],key==='32')+text(494,319,key==='32'?'Dosa stall':'Drum stage',white),2.35)
 if(step===2)return base+walk(gate,target,false,true)+walk(gate,target,true,true)+startMark+
  reveal(pin(at(target),gold),2.58)+text(494,57,'Two routes',white,30)+
  text(494,120,'Across first',mint,28)+text(494,171,'Up first',lilac,28)+
  reveal(text(494,251,'Same pin',blue)+text(494,313,'(3, 2)',gold,38),2.25)
 const correct=key===answers[1]
 return base+(key?walk(start,target)+pin(at(target),correct?gold:rose):'')+
  startMark+text(494,41,'Photo booth',blue,28)+text(494,84,'(1, 1)',white,33)+text(494,132,key?'Your move':'Directions',blue,26)+
  text(494,176,(key?x-1:3)+' right',mint)+text(494,221,(key?y-1:2)+' up',gold)+
  reveal(text(494,277,key?'Your pin':'Cart pin?',blue,27)+text(494,329,key?pair(target):'(?, ?)',key&&!correct?rose:white,34),.3)
}

// Ratio keys run in order from the split nearest A to the one nearest B.
const ratios={'1':[1,2],'2':[1,1],'3':[2,1]}
const A=[-3,-2],B=[3,1],C=[-2,1],D=[6,5]
const interpolate=(a,b,f)=>a.map((n,i)=>n+(b[i]-n)*f)
function split(key){
 const [m,n]=ratios[key],fraction=m/(m+n)
 return {m,n,fraction,point:interpolate(A,B,fraction)}
}
const along=f=>[80+480*f,276-240*f]
function trailHead(){
 return `<path d="M0 199L111 112L163 146L301 29L462 183L530 154L640 203V360H0Z" fill="#27475e"/>
  <path d="M246 76L301 29L363 89L326 75L303 96L282 69Z" fill="#b6dded"/>
  <path d="M0 239Q161 136 286 207T640 193V360H0Z" fill="#215051"/>`+
  [[51,223],[143,157],[463,261],[540,199],[592,220]].map(([x,y])=>
   `<path transform="translate(${x} ${y})" d="M0 -74L-21 -32H-12L-31 0H31L12 -32H21Z" fill="#408979" stroke="#163c48" stroke-width="3"/>`).join('')+
  line(along(0),along(1),'#102538',21)+line(along(0),along(1),'#efc382',9,trace(.05))+
  dot(along(0),11,mint)+dot(along(1),11,lilac)+
  text(110,333,'A (−3, −2)',mint,30)+text(493,37,'B (3, 1)',lilac,29)+
  text(141,48,'AP : PB = 1 : 2',white,30)+
  reveal(`<path d="M438 239Q395 210 438 151Q481 210 438 239Z" fill="#69d9fb" stroke="#17253d" stroke-width="5"/>`+
   text(445,286,'Where is P?',white,31),.95)
}
function trailSplit(key,from){
 const {m,n,point,fraction}=split(key)
 const [x,y]=along(fraction),[u,v]=along(split(from).fraction)
 const number=(i)=>i===1?'1 part':i+' parts'
 return line(along(0),along(1),lilac,10)+
  `<g transform="translate(80 276)"><g class="trailFill" style="--factor:${(u-80)/(x-80)}">${line([0,0],[x-80,y-276],mint,11)}</g></g>`+
  seq(m+n+1,i=>dot(along(i/(m+n)),9,white))+
  `<g class="trailStop" style="--move-x:${u-x}px;--move-y:${v-y}px">${pin([x,y],gold)}${text(x,y-24,'P',white,23)}</g>`+
  text(126,54,'AP · '+number(m),mint)+text(126,99,'PB · '+number(n),lilac)+
  text(43,289,'A',mint,35)+text(599,49,'B',lilac,35)+
  text(320,334,'P = '+pair(point),gold,34)
}
// The water stop stays at the first third even when we change the starting end.
function trailGrid(start){
 const back=start==='B',parts=back?2:1
 const at=([x,y])=>[210+x*52,144-y*52]
 const station=i=>at(interpolate(A,B,i/3))
 const marks=seq(4,i=>dot(station(i),9,i===1?gold:white))
 const grid=seq(7,i=>line(at([i-3,-2.5]),at([i-3,1.6]),i===3?blue:'#364d6c',i===3?3:1.5))+
  seq(4,i=>line(at([-3.5,i-2]),at([3.5,i-2]),i===2?blue:'#364d6c',i===2?3:1.5))+
  text(210,47,'y',blue,26)+text(400,153,'x',blue,26)+
  line(at(A),at(B),white,3,'stroke-dasharray="5 6"')
 const path=seq(parts,i=>{
  const p=station(back?3-i:i),q=station(back?2-i:i+1),bend=[q[0],p[1]]
  return line(p,bend,mint,6,trace(i*2))+line(bend,q,lilac,6,trace(.78+i*2))
 })
 return grid+path+marks+text(101,289,'A (−3, −2)',white,26)+text(333,59,'B (3, 1)',white,26)+
  text(133,182,'P',gold,27)+text(190,131,'0',blue,24)+
  '<circle class="trailRun'+(back?'B':'A')+'" cx="158" cy="196" r="16" stroke="'+gold+'" stroke-width="4" fill="none"/>'+
  text(518,80,back?'Two parts':'One part',white)+text(518,151,back?'4 left':'2 right',mint,32)+text(518,206,back?'2 down':'1 up',lilac,32)+
  reveal(text(320,337,back?'(3 − 4, 1 − 2) = (−1, −1)':'(−3 + 2, −2 + 1) = (−1, −1)',gold,31),parts*2+.45)
}
function zipLine(key){
 const fraction=key?(Number(key[1])-C[1])/(D[1]-C[1]):0
 const point=interpolate(C,D,fraction),correct=key===answers[8]
 const cable=line(along(0),along(1),blue,6)+seq(5,i=>dot(along(i/4),9,white))
 const post=(x,y)=>line([x,y],[x,296],'#6b82a0',11)
 const [x,y]=along(fraction)
 return post(...along(0))+post(...along(1))+cable+
  (key?line(along(0),[x,y],correct?mint:rose,7,trace(0))+dot([x,y],10,gold):'')+
  text(125,43,'AP : PB = 3 : 1',white,30)+text(107,334,'A (−2, 1)',mint)+text(466,39,'B (6, 5)',lilac)+
  reveal(`<g transform="translate(${key?x:121} ${key?y+42:124})">
   ${key?line([0,-42],[0,-23],white,4):''}
   <path d="M-30 -17H-12L-7 -24H9L14 -17H30V20H-30Z" stroke="${ink}" stroke-width="4" fill="${gold}"/>
   ${dot([0,1],12,ink,blue)}</g>`,.15)+
  text(429,334,key?'P = '+pair(point):'Find the camera',key&&!correct?rose:gold,31)
}
export function mapScene(part,step,key,from='2'){
 if(part===1)return fair(step,key??(step===1?'32':null))
 if(step===0)return trailHead()
 if(step===1)return trailSplit(key??'1',from)
 return step===2?trailGrid(key):zipLine(key)
}

// Each answer key encodes a single-digit x followed by a single-digit y.
const answers={1:'43',8:'44'}
const options={
 '1/1':['Follow a pin','pin',['32','23']],
 '1/3':['Ice cream cart','answer',['32','43','34']],
 '8/1':['Change AP : PB','ratio',['1','2','3']],
 '8/2':['Keep the water stop fixed','start',['A','B']],
 '8/3':['Camera position','answer',['44','02','23']]
}
export function mapControls(part,step){
 const [title,attr,keys]=options[part+'/'+step]
 return `<section class="exampleLab" id="mapLab"><p>${title}</p>
  <div role="group" aria-label="${title}">${keys.map(k=>`<button data-${attr}="${k}" aria-pressed="false">${attr==='ratio'?ratios[k].join(' : '):attr==='start'?'Start at '+k:pair(k)}</button>`).join('')}</div>
  <output aria-live="polite"></output></section>`
}
function explain(part,step,key){
 if(step===2)return (key==='B'?'BP : PA = 2 : 1':'AP : PB = 1 : 2')+' · P = (−1, −1)'
 if(step===1){
  if(part===1)return key==='32'?'(3, 2) lands at the dosa stall.':'(2, 3) lands at the drum stage. Same numbers, much louder lunch.'
  const {point}=split(key)
  return 'From A, go '+(point[0]-A[0])+' right and '+(point[1]-A[1])+' up to '+pair(point)+'.'
 }
 const clues=part===1?{
  '32':'That would work from the gate. From the booth, add 3 to x and 2 to y.',
  '34':'You swapped the moves. Try 3 right and 2 up from the booth.',
  '43':'Yes! Add 3 to the first 1 and 2 to the second 1.'
 }:{
  '02':'That’s one part from A. Try one part back from B.',
  '23':'That’s halfway. The camera needs three of the four parts from A.',
  '44':'Yes! Three parts from A leave one part to B.'
 }
 return pair(key)+' · '+clues[key]
}
export function bindMap(part,step){
 const panel=document.querySelector('#mapLab'),buttons=panel.querySelectorAll('button')
 const [,attr,keys]=options[part+'/'+step]
 const copy=document.querySelector('.explain .copy'),original=copy.textContent
 let last=keys[0]
 function select(button,initial=false){
  const key=button.dataset[attr],feedback=explain(part,step,key)
  const svg=document.querySelector('#picture svg')
  if(!initial){
   svg.innerHTML=mapScene(part,step,key,last)
   if(step===3||svg.closest('.frozen'))for(const a of svg.getAnimations({subtree:true}))a.finish()
  }
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))
  panel.classList.toggle('retry',step===3&&key!==answers[part])
  panel.querySelector('output').textContent=feedback
  if(attr==='start'){
   copy.textContent=key==='A'?original:'The water stays put. From B, walk two parts back. Each goes 2 left and 1 down, so subtract 4 from the first coordinate and 2 from the second. The runner from A meets you at the very same spot.'
  }
  if(attr==='ratio'){
   copy.textContent=key==='1'?original:key==='2'?
    'One part on each side means halfway. The whole move is 6 right and 3 up. Take half of each from A, even if the stop falls between grid lines.':
    'Two parts from A, one left to B. Each part goes 2 right and 1 up. From A, double both moves. P is now closer to B.'
  }
  svg.setAttribute('aria-label',copy.textContent+' '+feedback)
  last=key
 }
 for(const b of buttons)b.onclick=()=>select(b)
 if(step===1||step===2)select(buttons[0],true)
}

// 7.9. Keep the vertical movement in fifths until the decimal check.
const photoPoint=k=>pair([k-2,(5-3*k)+'/5'])
function flightPlan(){
 const xy=i=>[94+68*i,125+40.8*i]
 const city=seq(24,i=>{
  const x=8+i%6*108,y=7+Math.floor(i/6)*90
  return `<rect x="${x}" y="${y}" width="88" height="70" rx="10" fill="${i%4===0?'#245054':'#203a54'}"/>
   <path d="M${x+12} ${y+12}h44v17h-25v18h-19Z" fill="#172d43"/>`
 })
 const drone=`<g class="cameraDrone">
  <path d="M0 16L-16 77H16Z" fill="#ffdd8b66"/>
  <path d="M-37 -27L37 23M37 -27L-37 23" stroke="#a8cbe4" stroke-width="10"/>
  ${[[-37,-27],[37,-27],[-37,23],[37,23]].map(p=>dot(p,16,'#244962',blue)+dot(p,6,mint)).join('')}
  <rect x="-22" y="-22" width="44" height="41" rx="14" fill="${white}"/>
  ${dot([0,5],13,ink,mint)+dot([3,1],4,white)}
 </g>`
 return city+`<path d="M380 -10Q446 111 327 189T262 380" stroke="#285d7e" stroke-width="54" fill="none"/>
 <path d="M380 -10Q446 111 327 189T262 380" stroke="#468fa6" stroke-width="3" fill="none" stroke-dasharray="12 22"/>`+
  line(xy(0),xy(5),blue,5,'stroke-dasharray="8 10"')+
  line(xy(0),xy(2),gold,6,trace(.3))+seq(6,i=>dot(xy(i),10,i===2?gold:white))+
  text(106,90,'A (−2, 1)',mint,30)+text(527,302,'B (3, −2)',lilac,30)+
  text(500,63,'5 equal steps',white,30)+
  `<g transform="translate(${xy(2)[0]} ${xy(2)[1]-77})">${drone}</g>`+
  reveal(text(122,265,'Photo at P',gold,32)+text(122,319,'Step 2',white,29)+
   line([193,239],xy(2),gold,3)+dot(xy(2),12,gold),2)
}

function flightScale(k,from){
 // On the map both axes use 60 units per square. The enlarged ruler
 // uses 16 units per fifth, so its reading moves in sync with the pin.
 const x=59+k*60,y=65+k*36,rulerY=49+k*48
 const diff=from-k
 const grid=seq(6,i=>line([59+i*60,46],[59+i*60,260],i===2?blue:'#3c5874',i===2?3:2))+
  seq(4,i=>line([33,65+60*i],[388,65+60*i],i===1?blue:'#3c5874',i===1?3:2))+
  text(179,32,'y',blue,25)+text(399,133,'x',blue,25)+
  text(152,114,'0',blue,23)+text(68,41,'A',mint,30)+text(374,278,'B',lilac,30)
 const ticks=seq(16,i=>{
  const top=49+16*i,major=i%5===0
  return line([major?464:484,top],[503,top],major?white:blue,major?4:2)+
   (major?text(540,top+9,String(1-i/5).replace('-','−'),white,26):'')
 })
 return grid+line([59,65],[359,245],lilac,6)+
  seq(6,i=>dot([59+i*60,65+i*36],8,white))+
  `<g class="flightPoint" style="--dx:${60*diff}px;--dy:${36*diff}px">${dot([x,y],9,gold)}</g>`+
  text(524,29,'y in fifths',blue,26)+line([502,49],[502,289],blue,3)+ticks+
  `<g class="flightTick" style="--dy:${48*diff}px">
   ${line([463,rulerY],[502,rulerY],gold,6)}
   <path d="M455 ${rulerY}l-20 -10v20Z" fill="${gold}"/>
  </g>`+
  reveal(text(210,328,'P = '+photoPoint(k),gold,34)+
   text(513,335,'y = '+String((5-3*k)/5).replace('-','−'),gold,28),.68)
}

function votes(start){
 const back=start==='B',n=back?3:2
 const tile=(i,letter)=>{
  const left=61+106*i
  return `<rect x="${left}" y="112" width="94" height="76" rx="13" fill="${letter==='A'?mint:lilac}"/>
   <text x="${left+47}" y="163" text-anchor="middle" style="font-size:36px;font-weight:800;fill:${ink}">${letter}</text>`
 }
 return text(320,44,'Start with five votes for '+start,white,31)+text(320,86,'Switch '+n+' to '+(back?'A':'B'),gold,28)+
  seq(5,i=>{
   const letter=i<3?'A':'B'
   if(letter===start)return tile(i,start)
   return tile(i,start)+`<g class="voteSwitch" style="--delay:${.52+.68*(back?i:4-i)}s">${tile(i,letter)}</g>`
  })+reveal(text(205,242,'3 for A',mint,32)+text(464,242,'2 for B',lilac,32),1.96)+
  reveal(text(320,322,'P = (3A + 2B) ÷ 5',gold,38),2.44)
}

function stageLights(key){
 const point=f=>[93+440*f,285-220*f]
 const [x,y]=point(3/5)
 const strip=line(point(0),point(1),'#455978',25)+line(point(0),point(1),'#243750',16)+
  seq(11,i=>dot(point(i/10),i===6?13:7,i===6?gold:white))+
  dot([x,y],24,'#ffdf5824',gold)+text(109,339,'A (−4, −1)',mint,29)+text(513,35,'B (6, 4)',lilac,29)+
  line([x,y-30],[x-44,68],gold,3)+text(231,56,'P (2, 2)',gold,30)
 if(!key)return strip+reveal(text(446,274,'AP : PB = ?',white,32),.3)
 const [m,n]=key.split(':').map(Number),[u,v]=point(m/(m+n))
 const colour=key==='3:2'?mint:rose
 return strip+reveal(
  `<path class="lightGuess" d="M${u} ${v+25}l-13 24h26Z" fill="${colour}"/>`+
  text(448,292,key.replace(':',' : '),colour,33)+text(448,333,m+' of '+(m+n)+' parts',white,26),.15)
}

export function flightScene(step,key,from=0){
 if(step===0)return flightPlan()
 if(step===1)return flightScale(Number(key??2),from)
 if(step===2)return votes(key??'A')
 return stageLights(key)
}

const flightOptions=[
 null,
 ['Photo step','step',['1','2','3','4'],'2'],
 ['Count from either end','start',['A','B'],'A'],
 ['Choose AP : PB','split',['2:3','3:2','3:5'],null]
]
export function flightControls(step){
 const [title,attr,values]=flightOptions[step]
 return `<section class="exampleLab" id="flightLab"><p>${title}</p>
  <div role="group" aria-label="${title}">${values.map(k=>`<button data-${attr}="${k}" aria-pressed="false">${k.replace(':',' : ')}</button>`).join('')}</div>
  <output aria-live="polite"></output></section>`
}
function flightFeedback(step,key){
 if(step===1){
  const k=Number(key)
  return 'From A, move '+k+' right and '+(3*k)+'/5 down. P = '+photoPoint(k)+'.'
 }
 if(step===2)return key==='A'?'Two steps from A leave three votes for A.':'Three steps back from B give three votes to A. Same photo!'
 return key==='2:3'?'2 : 3 puts the marker closer to A. The gold light is closer to B.':
  key==='3:5'?'3 : 5 compares AP with the whole strip. We need just the part after P. How many of the five parts remain?':
  '3 : 2 matches the light. Go three parts from A and two remain to B.'
}
export function bindFlight(step){
 const panel=document.querySelector('#flightLab'),buttons=panel.querySelectorAll('button')
 const [,attr,,initialKey]=flightOptions[step]
 const copy=document.querySelector('.explain .copy'),original=copy.textContent
 let previous=initialKey
 function select(key,initial=false){
  const svg=document.querySelector('#picture svg')
  if(!initial){
   svg.innerHTML=flightScene(step,key,previous)
   if(step===3||svg.closest('.frozen'))for(const a of svg.getAnimations({subtree:true}))a.finish()
  }
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset[attr]===key))
  panel.classList.toggle('retry',step===3&&key!=='3:2')
  const feedback=flightFeedback(step,key)
  panel.querySelector('output').textContent=feedback
  if(key===initialKey)copy.textContent=original
  else if(step===1){
   const k=Number(key),y=5-3*k
   copy.textContent='Start at A(−2, 1). Each step goes 1 right and 3/5 down. After '+k+(k===1?' step':' steps')+', x = −2 + '+k+' = '+(k-2)+'. For y, start at 1 = 5/5 and count down '+(3*k)+' small ticks. That puts you '+Math.abs(y)+(Math.abs(y)===1?' tick':' ticks')+(y>0?' above':' below')+' zero.'
  }else if(step===2){
   copy.textContent='Fly backwards from B. The same photo is three steps away. Start with five votes for B. Move three to A and two remain with B. You get the same point from either end.'
  }
  svg.setAttribute('aria-label',copy.textContent+' '+feedback)
  previous=key
 }
 for(const b of buttons)b.onclick=()=>select(b.dataset[attr])
 if(initialKey)select(initialKey,true)
}

// 7.10. A straight footbridge has two equal moves in the same direction.
const bridgeMids={across:[0,1],vertical:[-3,1],flat:[0,-1]}
const pierEnds={double:[4,4],move:[2,-3],finish:[2,-1]}
function missingBridge(){
 const a=[120,314],m=[324,178]
 return `<path d="M0 0H640V360H0Z" fill="#18435b"/>
 <path d="M0 0H135Q213 60 167 137T225 360H0Z" fill="#28625a"/>
 <path d="M477 0H640V360H504Q421 326 458 206T477 0" fill="#276457"/>`+
  seq(22,i=>{
   const x=196+(i*117)%230,y=8+16*i
   return line([x,y],[x+23,y],'#357593',3)
  })+
  [[46,220],[88,186],[561,96],[578,166],[525,295],[57,104]].map(([x,y])=>
    dot([x,y],25,'#143e41','#143e41')+dot([x,y-9],23,'#429972','#205244')).join('')+
  line(a,m,'#592e28',44)+
  seq(12,i=>{
   const x=120+17*(i+.5),y=314-136*(i+.5)/12
   return line([x-6,y-9],[x+6,y+9],i%2?'#eda969':'#ca8051',15)
  })+
  seq(2,i=>{
   const d=i?1:-1
   return line([120+11*d,314+16*d],[324+11*d,178+16*d],'#eecf93',5)
  })+dot(a,12,mint)+dot(m,12,gold)+text(99,250,'A (−3, −1)',mint,30)+
  text(291,130,'M (0, 1)',gold,30)+
  reveal(text(480,304,'Where is B?',white,31),.35)
}
function bridgePlot(key){
 const a=[-3,-1],m=bridgeMids[key],b=m.map((v,i)=>2*v-a[i])
 const at=([x,y])=>[228+52*x,215-52*y]
 const [start,mid,end]=[a,m,b].map(at)
 const guide=seq(7,i=>line(at([i-3,-1.4]),at([i-3,3.35]),i===3?blue:'#35516e',i===3?3:2))+
  seq(5,i=>line(at([-3.4,i-1]),at([3.4,i-1]),i===1?blue:'#35516e',i===1?3:2))
 const move=pair([m[0]-a[0],m[1]-a[1]])
 const graphic=guide+text(228,31,'y',blue,26)+text(419,224,'x',blue,26)+
  line(start,mid,mint,7,trace(.14))+
  `<g class="copySpan" style="--dx:${start[0]-mid[0]}px;--dy:${start[1]-mid[1]}px">${line(mid,end,lilac,7)}</g>`+
  dot(start,10,mint)+dot(mid,10,gold)+text(72,312,'A',mint,30)+
  text(mid[0]-29,mid[1]-15,'M',gold,30)+
  reveal(dot(end,11,lilac)+text(end[0]+26,end[1]-15,'B',lilac,30),2.38)+
  text(525,69,'A to M',mint)+text(525,114,move,mint,33)+
  reveal(text(525,183,'M to B',lilac)+text(525,228,move,lilac,33),1.45)+
  reveal(text(342,337,'B = '+pair(b),white,34),2.36)
 const detail=key==='vertical'?'Keep A at (−3, −1). Now M is (−3, 1). Both x values are −3, so there is no sideways move. Go 2 up to M and 2 more up to B.':
  'Keep A at (−3, −1). Now M is (0, −1). The y coordinate stays at −1. Go 3 right to M and 3 more right to B.'
 return {graphic,detail,feedback:'M '+pair(m)+' gives B '+pair(b)+'.'}
}
function midpointCheck(){
 function ruler(axis,y,a,m,b){
  const x=v=>340+80*v
  return text(42,y+10,axis,white,33)+line([81,y],[599,y],blue,3)+
   seq(7,i=>line([x(i-3),y-8],[x(i-3),y+8],blue,3))+
   line([x(a),y],[x(m),y],mint,6,trace(0))+line([x(m),y],[x(b),y],lilac,6,trace(1.35))+
   [a,m,b].map((v,i)=>{
    const c=[mint,gold,lilac][i]
    return dot([x(v),y],11,c)+text(x(v),y-25,'AMB'[i],c)+text(x(v),y+45,String(v).replace('-','−'),white,30)
   }).join('')
 }
 return ruler('x',67,-3,0,3)+ruler('y',213,-1,1,3)+reveal(text(320,332,'B = (3, 3)',lilac,36),2.15)
}
function pier(key){
 const at=([x,y])=>[68+34*x,45+(5-y)*34]
 const a=[2,5],m=[2,2],b=pierEnds[key],ok=key==='finish'
 const panel=seq(9,i=>line(at([0,i-3]),at([5,i-3]),i===3?blue:'#34536e',2)+
   text(37,at([0,i-3])[1]+8,String(i-3).replace('-','−'),blue,23))+
  seq(6,i=>line(at([i,5]),at([i,-3]),'#34536e',2)+text(at([i,0])[0],349,i,blue,23))+
  text(269,224,'x',blue,24)+text(68,25,'y',blue,24)+
  line(at(a),at(m),mint,6,trace(.1))+text(448,54,'Start A (2, 5)',mint,29)+text(448,111,'Middle M (2, 2)',gold,29)
 const trial=b?line(at(a),at(b),ok?lilac:rose,5,'stroke-dasharray="7 8"')+
  dot(at(b),10,ok?lilac:rose)+text(at(b)[0]+27,at(b)[1]+8,'B',ok?lilac:rose,26)+
  text(448,210,'Your end B',blue)+text(448,269,pair(b),ok?lilac:rose,38):
  reveal(text(448,242,'End B = ?',lilac,32),.72)
 const hints={double:'This would move right. A and M both have x = 2. Keep going straight down.',move:'−3 is the change in y. Start at y = 2 and move down 3.',finish:'Yes! Two equal drops of 3 keep x fixed at 2.'}
 return {graphic:panel+trial+dot(at(a),10,mint)+dot(at(m),10,gold),feedback:b?pair(b)+' · '+hints[key]:'',ok}
}
export function bridgeScene(step,key){
 if(step===0)return {graphic:missingBridge()}
 if(step===1)return bridgePlot(key??'across')
 if(step===2)return {graphic:midpointCheck()}
 return pier(key)
}
