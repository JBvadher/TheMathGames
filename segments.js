// A single chord travels from the pastry cutter to the edge of the lunchbox.
// All lengths are in cm. Answer fields ask for integer coefficients in exact form.
const orders=[
 {
  title:'The one-cut challenge',
  story:'The duck orders a 6 cm straight cut across a mooncake of radius 6 cm. “One slice each. I’ll take the bigger one.”',
  task:'Set the angle at the centre so the chord AB is exactly 6 cm.',
  hint:'OA and OB are radii. If AB is the same length, all three sides are equal. What angle is at each corner?',
  reason:'All three sides are 6 cm. Triangle AOB is equilateral, so its angles are 60°. The cut makes two circular segments.'
 },
 {
  title:'A wafer of moonlight',
  story:'Biscuit gets the small piece. “Is this a slice or a fingernail?” Cover just the minor segment in mango glaze.',
  task:'Tap the pieces to coat the small cap between AB and the short arc.',
  parts:{cap:'Cap',triangle:'Triangle',rest:'Large sector'},
  want:['cap'],values:[6,-9],
  hint:'The cap and triangle together form the 60° sector. Leave the triangle bare.',
  maths:'The 60° sector is ⅙ of 36π cm². Take away the equilateral triangle, whose area is (√3/4) × 6² cm².',
  steps:'Halving the triangle makes a right triangle. Its height is √(6² − 3²) = 3√3 cm, so the area is ½ × 6 × 3√3 = 9√3 cm². From the sector take (36π ÷ 6 − 9√3) cm². Enter 6, minus, 9.',
  reason:'The sector includes the triangle. Subtract its area to leave only the cap. The minor segment covers (6π − 9√3) cm².'
 },
 {
  title:'The duck’s fair share',
  story:'The duck picks the other piece. “I’m doing my best to keep the plate tidy.” Coat the entire major segment.',
  task:'Tap every region on the centre’s side of AB.',
  parts:{cap:'Cap',triangle:'Triangle',rest:'Large sector'},
  want:['triangle','rest'],values:[30,9],
  hint:'The long arc encloses a 300° sector with the two radii. The triangle between those radii and the cut is on the duck’s piece too.',
  maths:'From the whole 36π cm², subtract the cap (6π − 9√3) cm². Watch what happens to the minus sign inside the brackets.',
  steps:'36π − (6π − 9√3) = 36π − 6π + 9√3 = 30π + 9√3. Enter 30, plus, 9.',
  reason:'The duck gets (30π + 9√3) cm². The triangle joins the large sector. Add the two pieces and the triangle terms cancel, leaving the full 36π cm².'
 },
 {
  title:'Icing patrol',
  story:'The duck wants icing all the way around his piece. “I check for gaps with my beak.”',
  task:'Trace just the outside of the major segment. Tap again to undo a stroke.',
  parts:{long:'Long arc',radii:'Both radii',short:'Short arc',chord:'Chord AB'},
  want:['long','chord'],values:[10,6],
  hint:'Follow the long curve from A to B. Return along the cut. The radii are inside the piece.',
  maths:'A full turn is 2π × 6 cm. Use 300/360 of that for the long arc. Add the 6 cm straight cut.',
  steps:'The arc takes five sixths of the rim. (5/6) × 12π = 10π. Add 6 for the chord. Enter 10 and 6.',
  reason:'The long arc is 10π cm. Add the chord once for a perimeter of (10π + 6) cm. No icing goes across the middle.'
 },
 {
  title:'A lunchbox with a hat',
  story:'Biscuit fits a copy of the 60° cap from the 6 cm radius cake above a 6 cm by 4 cm rectangle. Tie a ribbon round the outline.',
  task:'Trace the outer boundary. Leave any shared edge bare.',
  parts:{chord:'Join AB',sides:'Both sides',base:'Base',short:'Short arc'},
  want:['sides','base','short'],values:[2,14],
  hint:'Trace the roof, both walls and the base. The join AB is inside the new shape.',
  maths:'Use 60/360 of the 12π cm circumference. The outside straight edges are 4 cm, 6 cm and 4 cm.',
  steps:'The roof takes one sixth of the rim. 12π ÷ 6 = 2π. The walls and base add 4 + 6 + 4 = 14. Enter 2 and 14.',
  reason:'The short arc is 2π cm. The three straight sides total 14 cm. The ribbon needs (2π + 14) cm before tying a bow.'
 }
]
const button=(key,label,cls='glass',attrs='')=>`<button type="button" data-cut="${key}" class="${cls}" ${attrs}>${label}</button>`
const label=(x,y,copy,fill='#fff3ce',size=16)=>`<text x="${x}" y="${y}" text-anchor="middle" font-weight="950" font-size="${size}" fill="${fill}">${copy}</text>`
const duck=`<g pointer-events="none" transform="translate(37 55)">
 <ellipse cy="20" rx="25" ry="4" fill="#233f6e"/>
 <g class="cut-duck">
 <path d="M-24 0Q-17 6-8 3H16Q21 20 0 20T-24 0" fill="#ffc041"/>
 <ellipse cx="-7" cy="10" rx="12" ry="6" fill="#ee8c31" transform="rotate(18 -7 10)"/>
 <circle cx="5" cy="-4" r="15" fill="#ffda62"/>
 <ellipse cx="21" cy="0" rx="10" ry="4" fill="#ff7733"/>
 <circle cx="10" cy="-7" r="3.5" fill="#341f3e"/><circle cx="11" cy="-8" r="1.4" fill="white"/>
 <path d="M-5-15L-7-22Q-16-30-4-31Q1-40 9-32Q23-34 16-24L14-16Z" fill="#fff7da"/>
 <path d="M-5-17H14" stroke="#d85434" stroke-width="4"/>
 </g></g>`
const crumbs=`<g pointer-events="none" opacity=".58">
 ${Array.from({length:17},(_,i)=>`<g transform="rotate(${i*14-112} 180 119)"><ellipse cx="180" cy="195" rx="5" ry="10" fill="#8c3425"/><ellipse cx="179" cy="193" rx="3" ry="7" fill="#eeb453"/></g>`).join('')}
 <path d="M151 155Q180 178 209 155" stroke="#f1a045" stroke-width="5" fill="none" stroke-linecap="round"/>
 </g>`
function cake(round,angle,chosen,live){
 const box=round===4,painting=round===1||round===2
 const r=box?180:93,x=180,y=box?208:119
 const half=angle*Math.PI/360
 const dx=r*Math.sin(half),top=y-r*Math.cos(half)
 const a=x-dx,b=x+dx
 const start='M'+a+' '+top
 const short=start+' A'+r+' '+r+' 0 0 1 '+b+' '+top
 const long=start+' A'+r+' '+r+' 0 1 0 '+b+' '+top
 const radii=start+' L'+x+' '+y+' L'+b+' '+top
 const chord=start+' H'+b
 const base=top+4*r/6
 const clickable=id=>live?` data-piece="${id}"`:''
 const area=(id,d,fill)=>`<path class="cut-${id}" d="${d}" fill="${painting&&chosen.has(id)?'url(#cut-glaze)':fill}"${painting?clickable(id):''}/>`
 const line=(id,d,color='#ffe0a1')=>{
  const selected=chosen.has(id),interactive=round>=3
  return `<path class="cut-${id}" d="${d}" fill="none" stroke="${selected?'#76ffe0':color}" stroke-width="${selected?7:2.5}" stroke-linecap="round"${id==='radii'||(id==='chord'&&box)?' stroke-dasharray="'+(selected?'none':'6 4')+'"':''}/>
   ${interactive?`<path d="${d}" stroke="transparent" stroke-width="13" fill="none"${clickable(id)}/>`:''}`
 }
 const outline=box?
  `<path d="${short} V${base} H${a} Z" fill="url(#cut-biscuit)"/>
   <path d="M${a} ${top+20}H${b}V${top+35}H${a}Z" fill="#d76438"/>
   <circle cx="180" cy="${top+80}" r="27" fill="#ffcb6b" stroke="#ae493a" stroke-width="4"/>
   <path d="M164 ${top+77}l10 -2 6 -13 6 13 10 2 -9 9 3 10 -10 -5 -10 5 3 -10Z" fill="#b34838"/>
   ${line('short',short)}${line('sides',start+' V'+base+' M'+b+' '+top+' V'+base)}
   ${line('base','M'+a+' '+base+' H'+b)}${line('chord',chord)}
   ${label(a-38,top+65,'4 cm')}${label(b+38,top+65,'4 cm')}${label(x,base+24,'6 cm')}`:
  `${area('rest',long+' L'+x+' '+y+' Z','url(#cut-biscuit)')}
   ${area('triangle',radii+' Z','#a54636')}
   ${area('cap',short+' Z',round===3?'#12264c':'#e99145')}
   ${(!painting||!chosen.has('rest'))?crumbs:''}
   ${line('short',short,round===3?'#7490b5':'#ffe5ac')}${line('long',long)}
   ${line('radii',radii)}${line('chord',chord)}
   <circle cx="${x}" cy="${y}" r="4" fill="#fff5dc"/>
   ${label(x,y+20,'O')}${label(x,y-(angle===120?23:36),angle+'°','#fff9e5',16)}
   ${label(41,130,'Radius','#c7e1ff',14)}${label(41,152,'6 cm','#ffdb86',18)}
   <path d="M289 119h44" stroke="#b6deff" stroke-dasharray="3 4"/>
   ${label(319,108,'Cut AB','#c7e1ff',14)}${label(319,142,round||!live?'6 cm':'? cm','#ffdb86',18)}`
 return `<svg viewBox="0 0 360 232" aria-hidden="true">
 <defs>
 <linearGradient id="cut-biscuit" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#d87c32"/><stop offset="1" stop-color="#8f3a31"/></linearGradient>
 <pattern id="cut-glaze" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="11" height="11" fill="#e99d28"/><path d="M0 1H11" stroke="#ffcc59" stroke-width="5"/></pattern>
 </defs>
 <rect width="360" height="232" rx="18" fill="#061939"/>
 ${Array.from({length:32},(_,i)=>`<circle cx="${10+(i*87)%340}" cy="${9+(i*i*39)%212}" r="${i%3*.6+.6}" fill="#89acdb" opacity=".46"/>`).join('')}
 ${box?'':`<circle cx="${x}" cy="${y}" r="106" fill="#255273" stroke="#649aba" stroke-width="3"/>
 <circle cx="${x}" cy="${y}" r="100" fill="#11344d" stroke="#8ac1c7" stroke-width="2" stroke-dasharray="3 8"/>`}
 ${outline}${duck}
 <g pointer-events="none"><circle cx="${a}" cy="${top}" r="4" fill="white"/><circle cx="${b}" cy="${top}" r="4" fill="white"/>
 ${label(a-13,top-8,'A')}${label(b+13,top-8,'B')}</g>
 </svg>`
}

export function mount(container,onComplete,visit=0,sound=()=>{}){
 let round=0,angle=120,stage='shape',chosen=new Set(),sign=1
 const order=()=>orders[round]
 const get=s=>container.querySelector(s)
 const key=id=>get('[data-cut="'+id+'"]')
 const area=()=>round<3
 const draw=()=>{
  const board=get('.cut-board')
  board.innerHTML=cake(round,angle,chosen,stage==='shape')
  board.setAttribute('aria-label',round===4?'A 6 cm wide rectangle with 4 cm sides and a curved roof. Its top edge AB is the chord of a 60 degree minor segment.':
    'Circle of radius 6 cm. Chord AB sits above centre O. The angle AOB is '+angle+' degrees. The short arc is above AB, and the long arc goes around the bottom.')
  board.classList.toggle('cut-finished',stage==='done')
  get('.cut-legend').textContent=round===0?'Radius 6 cm · Centre angle '+angle+'°':
    (area()?'Glazed':'Traced')+' · '+([...chosen].map(id=>order().parts[id]).join(', ')||'Nothing yet')
 }
 const say=msg=>{
  const status=get('.cut-status')
  status.textContent=msg
  if(msg&&status.getBoundingClientRect().bottom>innerHeight)status.scrollIntoView({block:'nearest'})
 }
 const focus=node=>{
  node.focus({preventScroll:true})
  node.scrollIntoView({block:'nearest'})
 }
 function start(){
  stage='shape';chosen.clear();sign=1
  const o=order()
  container.innerHTML=`<section class="cuts">
   <h2 tabindex="-1" aria-describedby="cut-task">${round+1} / 5 · ${o.title}</h2>
   <p class="cut-story" id="cut-task">${o.story}</p>
   <div class="cut-layout"><div><div class="cut-board" role="img"></div><div class="cut-legend"></div></div>
   <div><div class="cut-controls"></div><div class="cut-status" role="status"></div></div></div></section>`
  const choices=round===0?Object.fromEntries([60,90,120].map(n=>[n,n+'°'])):o.parts
  get('.cut-controls').innerHTML=`<p>${o.task}</p>
   <div class="cut-choices">${Object.entries(choices).map(([id,name])=>button(id,name,'glass','aria-pressed="'+(!round&&Number(id)===angle)+'"')).join('')}</div>
   <div class="cut-row">${button('hint','Clue','textbtn')}${button('test',!round?'Cut cake':area()?'Glaze it':'Fit trim','gold')}</div>`
  draw()
  if(round){
   const heading=get('h2')
   heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'})
  }
 }
 function calculate(){
  stage='amount'
  draw()
  const ask=area()?'How much area did you glaze?':'How much trim goes around the edge?'
  const input=(name,description)=>`<input name="${name}" aria-label="${description}" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="?">`
  get('.cut-controls').innerHTML=`<form class="cut-equation">
   <p>${ask} Fill in whole numbers${area()?' and tap the sign to change it':''}.</p>
   <div class="cut-row cut-numbers">${input('pi','Coefficient of pi')}π
    ${area()?button('sign','+','glass','aria-label="Plus. Switch to minus"'):'+'}
    ${input('other',area()?'Coefficient of square root of three':'Straight length in centimetres')}${area()?'√3 cm²':'cm'}</div>
   <div class="cut-row">${button('hint','Clue','textbtn')}<button class="gold" type="submit">Check</button></div>
   </form>`
  const form=get('form')
  form.addEventListener('submit',check)
  focus(form.elements.pi)
  say(area()?'Glaze applied. Use the 6 cm radius and the 60° sector.':round===3?'A 300° arc and one straight edge.':'A 60° arc and three straight edges.')
 }
 function check(e){
  e.preventDefault()
  const {pi,other}=e.target.elements
  if(![pi,other].every(f=>/^\d+$/.test(f.value.trim())))return say('Enter a whole number in each box. The symbols are already printed.')
  const [first,last]=order().values
  if(Number(pi.value)!==first){
   return say(area()?'For the π part, start with a circle of area 36π cm². Use '+(round===1?'60':'300')+' out of 360 degrees.':
     'For the arc, start with the whole circumference, 12π cm. Use '+(round===3?'300':'60')+' out of 360 degrees.')
  }
  if(sign!==Math.sign(last))return say(round===1?'The cap is smaller than its sector. Tap + to subtract the triangle.':'The major segment contains the triangle too. Tap − to add it to the large sector.')
  if(Number(other.value)!==Math.abs(last))return say(area()?'The triangle is equilateral with side 6 cm. Its area is (√3/4) × 36 cm². What multiplies √3?':
    round===3?'One chord connects the ends of the long arc. It is as long as one radius.':'Only three straight edges count. Add 4 + 6 + 4 cm.')
  finish()
 }
 function finish(){
  stage='done'
  draw()
  sound([392,523,659])
  get('.cut-controls').innerHTML=button('next',round===4?'Collect badge':'Next order','gold')
  focus(key('next'));say(order().reason)
 }
 function inspect(){
  if(!round){
   if(angle!==60)return say('That chord is longer than the radius, about '+(12*Math.sin(angle*Math.PI/360)).toFixed(2)+' cm. Bring A and B closer. Three equal sides make three equal angles.')
   return finish()
  }
  const {want,parts}=order()
  const extra=[...chosen].find(id=>!want.includes(id))
  if(extra){
   const why={
    triangle:'The triangle lies below the cut.',rest:'The large sector stays on the plate.',cap:'The small cap belongs to Biscuit.',
    short:'The short arc belongs to the other piece.',radii:'Both radii lie inside the piece.',chord:'The join is inside the lunchbox.'
   }
   return say(why[extra]+' Tap “'+parts[extra]+'” to undo it.')
  }
  if(chosen.size!==want.length)return say(!chosen.size?'Choose at least one piece. '+order().hint:order().hint)
  calculate()
 }
 function handle(e){
  const node=e.target.closest('[data-cut],[data-piece]')
  if(!node)return
  const id=node.dataset.cut||node.dataset.piece
  if(id==='next'){
   if(++round===orders.length){onComplete();return}
   return start()
  }
  if(id==='hint'){
   if(stage==='shape')return say(order().hint)
   const reveal=node.dataset.reveal==='yes'
   node.dataset.reveal=reveal?'no':'yes'
   node.textContent=reveal?'Clue':'Show steps'
   return say(reveal?order().steps:order().maths)
  }
  if(id==='sign'){
   sign*=-1
   node.textContent=sign===1?'+':'−'
   node.setAttribute('aria-label',sign===1?'Plus. Switch to minus':'Minus. Switch to plus')
   return say('')
  }
  if(id==='test')return inspect()
  if(round===0){
   key(angle).setAttribute('aria-pressed','false')
   angle=Number(id)
   key(id).setAttribute('aria-pressed','true')
  }else{
   if(chosen.has(id))chosen.delete(id)
   else chosen.add(id)
   key(id).setAttribute('aria-pressed',String(chosen.has(id)))
  }
  draw();say('')
 }
 container.addEventListener('click',handle)
 start()
 return ()=>{container.removeEventListener('click',handle);container.replaceChildren()}
}
