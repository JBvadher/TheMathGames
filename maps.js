// 7.1 and 7.8. Draw and describe the selected coordinates from the same model.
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
function trailGrid(){
 const at=([x,y])=>[210+x*52,144-y*52]
 const marks=seq(4,i=>dot(at(interpolate(A,B,i/3)),9,i===1?gold:white))
 return seq(7,i=>line(at([i-3,-2.5]),at([i-3,1.6]),i===3?blue:'#364d6c',i===3?3:1.5))+
  seq(4,i=>line(at([-3.5,i-2]),at([3.5,i-2]),i===2?blue:'#364d6c',i===2?3:1.5))+
  text(210,47,'y',blue,26)+text(400,153,'x',blue,26)+
  line(at(A),at(B),white,3,'stroke-dasharray="5 6"')+
  seq(3,i=>{
   const p=at(interpolate(A,B,i/3)),q=at(interpolate(A,B,(i+1)/3)),r=[q[0],p[1]]
   return line(p,r,mint,6,trace(i*1.05))+line(r,q,lilac,6,trace(.48+i*1.05))
  })+marks+text(101,289,'A (−3, −2)',white,26)+text(333,59,'B (3, 1)',white,26)+text(133,182,'P',gold)+text(190,131,'0',blue,24)+
  text(518,80,'Each part',white)+text(518,151,'2 right',mint,32)+text(518,206,'1 up',lilac,32)+
  reveal(text(320,337,'(−3 + 2, −2 + 1) = (−1, −1)',gold,31),1.3)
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
 return step===2?trailGrid():zipLine(key)
}

// Each answer key encodes a single-digit x followed by a single-digit y.
const answers={1:'43',8:'44'}
const options={
 '1/1':['Follow a pin','pin',['32','23']],
 '1/3':['Ice cream cart','answer',['32','43','34']],
 '8/1':['Change AP : PB','ratio',['1','2','3']],
 '8/3':['Camera position','answer',['44','02','23']]
}
export function mapControls(part,step){
 const [title,attr,keys]=options[part+'/'+step]
 return `<section class="exampleLab" id="mapLab"><p>${title}</p>
  <div role="group" aria-label="${title}">${keys.map(k=>`<button data-${attr}="${k}" aria-pressed="false">${attr==='ratio'?ratios[k].join(' : '):pair(k)}</button>`).join('')}</div>
  <output aria-live="polite"></output></section>`
}
function explain(part,step,key){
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
  if(attr==='ratio'){
   copy.textContent=key==='1'?original:key==='2'?
    'One part on each side means halfway. The whole move is 6 right and 3 up. Take half of each from A, even if the stop falls between grid lines.':
    'Two parts from A, one left to B. Each part goes 2 right and 1 up. From A, double both moves. P is now closer to B.'
  }
  svg.setAttribute('aria-label',copy.textContent+' '+feedback)
  last=key
 }
 for(const b of buttons)b.onclick=()=>select(b)
 if(step===1)select(buttons[0],true)
}
