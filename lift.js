// The duck's lift. Each dot is an actual halt, never a fractional stop.
const titles=['The suspicious logbook','Room service','The missing landing','Four very short trips','The bouncing biscuit']
const captions=[
 '“One button. Goes down. Up costs extra.” The duck claims each move changes the floor by the same amount. Is he right?',
 'Deliver chai to floor 8. Stop 1 is floor 28. The lift goes down 4 floors per move, all the way to 0.',
 'Now the duck wants chai on floor 9. Same lift, same route. Will it ever open there?',
 'The lift sticks on floor 8. The doors open four times. “At last,” says the duck. “A commute I can manage.”',
 'A biscuit bounces on the buttons. The duck says every jump is 3 floors, so the change is constant. Is it?'
]
const clues=[
 'Subtract each reading from the one after it. Check the last two moves too.',
 'The first stop takes zero moves. To drop 20 floors in steps of 4 takes five moves. Count the starting stop as well.',
 'Try the stops just above and below 9. If the lift skips the floor, unmark all buttons and press Send lift.',
 'A move of zero leaves the lift on the same floor. Count every time the doors open.',
 'A move down has a minus sign. A move up has a plus sign.'
]
const range=n=>Array.from({length:n},(_,i)=>i)
const readings=[28,24,20,15,12]
const signed=n=>n<0?'−'+Math.abs(n):n>0?'+'+n:'0'
const gaps=xs=>xs.slice(1).map((x,i)=>x-xs[i])
const text=(x,y,copy,fill='#fff1ce',size=15)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="900" text-anchor="middle">${copy}</text>`
const button=(key,label,cls='glass',attrs='')=>`<button type="button" data-lift="${key}" class="${cls}" ${attrs}>${label}</button>`

function shaft(){
 return `<svg viewBox="0 0 360 213" aria-hidden="true">
 <defs><linearGradient id="lift-night" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#071733"/><stop offset="1" stop-color="#384073"/></linearGradient></defs>
 <rect width="360" height="213" rx="17" fill="url(#lift-night)"/>
 ${range(50).map(i=>`<circle cx="${12+(i*63)%331}" cy="${8+(i*i*71)%150}" r="${.6+i%3*.3}" fill="#9abcde"/>`).join('')}
 <path d="M0 173 72 108 132 171 177 123 236 162 270 107 360 177V194H0Z" fill="#112c58"/>
 <path d="M0 186 48 148 103 165 146 133 195 176 249 112 296 154 360 113V197H0Z" fill="#081f42"/>
 <path d="M277 5V199M347 5V199" stroke="#4977a2" stroke-width="6"/>
 <path d="M306 0V190M318 0V190" stroke="#c3a980" stroke-width="2"/>
 <g class="lift-grid"></g>
 <g class="lift-car">
 <rect x="281" y="-29" width="62" height="57" rx="10" fill="#ab412d" stroke="#ffb74f" stroke-width="3"/>
 <rect x="286" y="-22" width="52" height="35" fill="#0c3a55" rx="7"/>
 <ellipse cx="311" cy="10" rx="18" ry="8" fill="#f9b03a"/>
 <circle cx="311" cy="-4" r="14" fill="#ffdb65"/>
 <path d="M301-14q8-7 18-2l-2-7h-13Z" fill="#ec5c49"/>
 <ellipse cx="299" cy="0" rx="10" ry="4" fill="#f17438"/>
 <circle cx="306" cy="-7" r="3" fill="#0b2342"/><circle cx="307" cy="-8" r="1" fill="white"/>
 <path d="M284 13H340" stroke="#ffd368" stroke-width="4"/>
 <circle cx="294" cy="21" r="3" fill="#ffe872"/><circle cx="330" cy="21" r="3" fill="#ffe872"/>
 </g></svg>`
}

export function mount(container,onComplete,visit=0,sound=()=>{}){
 let round=0,stage='',route=[],target,selected=new Set(),edited=-1,current=0,seen=new Set()
 const get=s=>container.querySelector(s)
 const controls=()=>get('.lift-controls')
 const key=id=>get('[data-lift="'+id+'"]')
 const say=msg=>{
  const box=get('.lift-status')
  box.textContent=msg
  if(box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest'})
 }
 function draw(){
  const short=round>=3
  const y=v=>short?170-23*(v-3):180-5*v
  const x=i=>51+196*i/(route.length-1)
  const known=stage==='done'||stage==='repair'||stage==='inspect'
  const shown=i=>known||i===0||seen.has(i)
  const lines=short?[4,6,8]:[0,8,16,24,28]
  get('.lift-grid').innerHTML=text(26,19,'Floor','#a7cbff',14)+text(230,19,'Stop →','#a7cbff',14)+
   lines.map(v=>`<path d="M39 ${y(v)}H263" stroke="#385885"/>`+text(19,y(v)+5,v,'#b5d7fc',14)).join('')+
   (target==null?'':`<path d="M38 ${y(target)}H279" stroke="#ffcf5e" stroke-width="2" stroke-dasharray="6 4"/>`+text(120,19,'Order · '+target,'#ffcf5e'))+
   route.map((v,i)=>{
    const active=edited===i||selected.has(i),color=active?'#ffca53':'#74efd3'
    return text(x(i),203,i+1,color,15)+(shown(i)?
     `<path d="M${x(i)} 186V${y(v)}" stroke="#789abc" stroke-dasharray="3 3"/>
      <circle cx="${x(i)}" cy="${y(v)}" r="${active?8:5}" fill="${color}" stroke="#0a2d51" stroke-width="2"/>`+text(x(i),y(v)-11,v,color,16):
     text(x(i),177,'?',active?'#ffca53':'#a7cbff'))
   }).join('')+
   `<path d="M264 ${y(route[current])}h13" stroke="#fff5d9" stroke-width="4"/>`
  get('.lift-car').style.transform='translateY('+y(route[current])+'px)'
  get('.lift-log').textContent=known?'Floors · '+route.join(' → '):'Stop '+(current+1)+' · Floor '+route[current]+' · Change '+signed(route[1]-route[0])
 }
 function focus(id){
  const node=key(id)
  node.focus({preventScroll:true})
  node.scrollIntoView({block:'nearest'})
 }
 function begin(){
  stage=round===0||round===4?'inspect':'predict'
  selected.clear();seen.clear();edited=-1;current=0
  route=round===0?readings.slice():round===4?[8,5,8,5]:round===3?[8,8,8,8]:range(8).map(i=>28-4*i)
  target=[null,8,9,8,null][round]
  container.innerHTML=`<section class="lift">
   <h2 tabindex="-1" aria-describedby="lift-task">${round+1} / 5 · ${titles[round]}</h2>
   <p class="lift-caption" id="lift-task">${captions[round]}</p>
   <div class="lift-layout"><div>${shaft()}<div class="lift-log"></div></div>
   <div><div class="lift-controls"></div><div class="lift-status" role="status"></div></div></div></section>`
  if(stage==='inspect'){
   controls().innerHTML=`<div class="lift-row">${button('regular','Same change')}${button('irregular','It varies')}</div>${button('clue','Clue','textbtn')}`
  }else switches()
  draw()
  if(round){
   get('h2').focus({preventScroll:true})
   get('h2').scrollIntoView({block:'start'})
  }
 }
 function switches(){
  const label=stage==='bracket'?'Mark the two consecutive stops on either side of floor 9.':'Mark all stops that open at floor '+target+'. Leave empty if none.'
  controls().innerHTML=`<p>${label}</p><div class="lift-stops">
    ${route.map((_,i)=>button('stop'+(i+1),i+1,'glass','aria-label="Stop '+(i+1)+'" aria-pressed="false"')).join('')}</div>
    <div class="lift-row">${button('clue','Clue','textbtn')}${button('test',stage==='bracket'?'Check neighbours':'Send lift','gold')}</div>`
 }
 function repair(){
  stage='repair'
  controls().innerHTML=`<p>One reading is wrong. Pick it, then adjust it to make every change equal.</p>
   <div class="lift-floors">${route.map((v,i)=>button('floor'+(i+1),v,'glass','aria-pressed="false"')).join('')}</div>
   <div class="lift-row">${button('minus','−','glass','aria-label="Lower floor"')}${button('plus','+','glass','aria-label="Raise floor"')}${button('test','Test','gold')}</div>
   ${button('clue','Clue','textbtn')}`
  update()
  focus('floor1')
 }
 function update(){
  route.forEach((v,i)=>{
   const btn=key('floor'+(i+1))
   btn.textContent=v
   btn.setAttribute('aria-label','Stop '+(i+1)+', floor '+v)
   btn.setAttribute('aria-pressed',String(i===edited))
  })
  draw()
  say('Changes · '+gaps(route).map(signed).join(', '))
 }
 function finish(copy){
  stage='done'
  sound([392,523,659])
  draw()
  controls().innerHTML=button('next',round===4?'Collect badge':'Next trip','gold')
  focus('next')
  say(copy)
 }
 function send(){
  const bracket=stage==='bracket'
  const matches=route.flatMap((v,i)=>v===target?[i]:[])
  const above=route.findIndex((v,i)=>v>target&&route[i+1]<target)
  const required=bracket?[above,above+1]:matches
  const miss=[...selected].find(i=>!required.includes(i))
  current=miss??[...selected].at(-1)??0
  selected.forEach(i=>seen.add(i))
  draw()
  if(miss!==undefined){
   return say('Stop '+(miss+1)+' is floor '+route[miss]+'. '+(bracket?'Find the nearest stops above and below 9.':(miss===0?'That’s the starting floor.':miss+' move'+(miss===1?'':'s')+' from the starting floor.')+' Tap again to unmark it.'))
  }
  if(required.some(i=>!selected.has(i))){
   return say(bracket?'Find both stops, one just above 9 and one just below.':selected.size?'That works. Can you find every other stop that works too?':'The order can be delivered. '+clues[round])
  }
  if(!bracket&&!matches.length){
   stage='bracket'
   switches()
   focus('stop1')
   return say('No landing at 9! Which two stops does it fall between?')
  }
  if(bracket){
   current=above+1
   return finish('Stop 5 is floor 12. Stop 6 is floor 8. Floor 9 would be stop 5¾. The doors only open at whole stop numbers.')
  }
  if(round===3)return finish('Four deliveries, zero travel. The difference is always 0, so this is an arithmetic progression too.')
  finish('Five drops, six stops! Floor at stop n = 28 − 4(n − 1). For n = 6 that gives 28 − 20 = 8.')
 }
 function handle(e){
  const tapped=e.target.closest('[data-lift]')
  if(!tapped)return
  const id=tapped.dataset.lift
  if(id==='next'){
   if(++round===5){onComplete();return}
   begin();return
  }
  if(id==='clue')return say(stage==='repair'?'Start at 28 and subtract 4 each time. The fourth stop comes just after 20.':stage==='bracket'?'Work out stops 5 and 6 from 28 − 4(n − 1).':clues[round])
  if(stage==='inspect'){
   const ds=gaps(route),same=ds.every(v=>v===ds[0])
   if((id==='regular')!==same)return say('Check the signs and sizes. The changes are '+ds.map(signed).join(', ')+'.')
   if(round===0)return repair()
   return finish('−3, +3, −3. Equal jump sizes can hide a change of direction. An arithmetic progression needs the same signed difference every time.')
  }
  if(stage==='repair'){
   if(id.startsWith('floor')){
    const choice=Number(id.slice(5))-1
    if(choice!==edited)route=readings.slice()
    edited=choice
    current=edited
   }else if(id==='test'){
    const ds=gaps(route)
    if(ds.every(v=>v===ds[0]))return finish('All four moves are −4. That makes these floors an arithmetic progression. The lift is back in business.')
    return say('The moves are '+ds.map(signed).join(', ')+'. Keep the start at 28 and check the reading after 20.')
   }else{
    if(edited<0)return say('Select a reading first.')
    route[edited]=Math.max(0,Math.min(28,route[edited]+(id==='plus'?1:-1)))
   }
   update();return
  }
  if(id==='test')return send()
  if(id.startsWith('stop')){
   const index=Number(id.slice(4))-1
   if(selected.has(index))selected.delete(index)
   else selected.add(index)
   tapped.setAttribute('aria-pressed',String(selected.has(index)))
   draw()
   get('.lift-status').textContent=''
  }
 }
 container.addEventListener('click',handle)
 begin()
 return ()=>{container.removeEventListener('click',handle);container.replaceChildren()}
}
