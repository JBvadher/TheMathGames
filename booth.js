// The photographs are distinct ordered pairs. The event cards group these pairs.
const requests=[
 ['Exactly one green','Biscuit needs one green lamp in the poster. He refuses to specify which side.',n=>n===1,'A green on either side works. Look for one red and one green.','RG and GR are two different photos. Two chances in four gives ½.'],
 ['Both green','The duck wants both lamps green. “It brings out my eyes.”',n=>n===2,'A single red lamp spoils this order.','Only GG works. That is ¼, half as likely as exactly one green.'],
 ['At least one green','Change of plan. The duck will accept one green or more.',n=>n>=1,'Include GG too. Only a picture with no green fails.','Everything except RR works. The chance is 1 − ¼ = ¾.'],
 ['Exactly three greens','Biscuit has promised three green lamps in a single photo. Count the sockets.',n=>n===3,'There are only two lamps. Choose None if the order cannot be filled.','Impossible. No pair has three green lamps, so the probability is 0. Biscuit blames the camera.'],
 ['At most two greens','“Fine. Two greens or fewer.” The duck suspects this will be easier.',n=>n<=2,'Zero, one and two all count. Look at every photo.','Certain. All four photos work, so the probability is 1. Biscuit finally wins a prize.']
]
const button=(id,name,cls='glass',attrs='')=>`<button type="button" data-booth="${id}" class="${cls}" ${attrs}>${name}</button>`
const colour=c=>c==='G'?'green':'red'
const greenCount=pair=>pair.split('G').length-1
const mini=pair=>`<span class="booth-mini" aria-hidden="true">${[...pair].map(c=>`<i class="booth-${colour(c)}">${c}</i>`).join('')}</span>`
const names=pair=>'Left '+colour(pair[0])+', right '+colour(pair[1])
const icon=`<svg viewBox="0 0 40 31" width="24" height="20" aria-hidden="true"><path d="M3 7h8l4-6h10l4 6h8q3 0 3 3v17q0 4-4 4H4q-4 0-4-4V10q0-3 3-3" fill="currentColor"/><circle cx="20" cy="18" r="7.5" stroke="#ffce67" stroke-width="3"/></svg>`
function lamp(c){
 return `<svg viewBox="0 0 120 112" class="booth-lamp booth-${colour(c)}" aria-hidden="true">
 <path d="M60 55V0" stroke="#ffe794" stroke-width="4"/>
 <rect x="31" y="4" width="58" height="104" rx="21" fill="#ac522a" stroke="#ffcd64" stroke-width="3"/>
 <rect x="16" y="12" width="88" height="88" rx="29" fill="#123154" stroke="#ed9c4d" stroke-width="4"/>
 <circle cx="60" cy="56" r="34" fill="currentColor" stroke="#03213e" stroke-width="4"/>
 <path d="M39 39q8-11 23-11" fill="none" stroke="#ffffff90" stroke-width="5" stroke-linecap="round"/>
 <text x="60" y="70" font-family="Lilita, sans-serif" font-size="39" fill="#081937" text-anchor="middle">${c}</text>
 <path d="M20 82h80" stroke="#142846" stroke-width="6" stroke-linecap="round"/></svg>`
}
export function mount(container,onComplete,visit=0,sound=()=>{}){
 const photos=[],picks=new Set(),tally=[0,0,0]
 let lights=['R','R'],stage='camera',round=0,none=false
 const get=s=>container.querySelector(s)
 const control=id=>get('[data-booth="'+id+'"]')
 const selected=()=>photos.filter(p=>requests[round][2](greenCount(p)))
 const move=el=>{el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})}
 const tell=msg=>{
  const el=get('.booth-status')
  el.textContent=msg
  if(el.getBoundingClientRect().bottom>innerHeight)el.scrollIntoView({block:'nearest'})
 }
 function screen(title,line,body){
  container.innerHTML=`<section class="booth"><h2 tabindex="-1" aria-describedby="booth-script">${title}</h2><p id="booth-script">${line}</p>
   ${body}<div class="booth-status" role="status"></div></section>`
  if(stage!=='camera')move(get('h2'))
 }
 function strip(allow=false){
  const cards=photos.map(p=>{
   const copy=mini(p)+'<span>'+p+'</span>'
   if(allow)return button(p,copy,'booth-card','aria-pressed="'+picks.has(p)+'" aria-label="'+names(p)+'"')
   return `<span class="booth-card" aria-label="${names(p)}">${copy}</span>`
  })
  while(cards.length<4)cards.push('<span class="booth-empty" aria-hidden="true">?</span>')
  return `<div class="booth-strip">${cards.join('')}</div>`
 }
 function light(i){
  const key=i?'right':'left',name=i?'Right':'Left',el=control(key)
  el.innerHTML=lamp(lights[i])+'<span>'+name+' · '+colour(lights[i])+'</span>'
  el.setAttribute('aria-label',name+' lamp is '+colour(lights[i])+'. Change to '+colour(lights[i]==='G'?'R':'G'))
 }
 function camera(){
  screen('Fill the photo strip','Tap either lamp to switch between red and green. Snap every different pair. Left and right matter.',
   `<div class="booth-stand">${button('left','','booth-switch')}${button('right','','booth-switch')}</div>
    <div class="booth-tray">${strip()}</div><div class="booth-row">${button('hint','Clue','textbtn')}${button('snap',icon+' Snap','gold')}</div>`)
  light(0);light(1)
 }
 function fairness(){
  stage='fair'
  screen('What has the same chance?','In auto mode, each lamp independently picks red or green with a ½ chance each. Which outcomes are equally likely?',
   strip()+`<div class="booth-choices">${button('groups','Three counts of green lamps · 0, 1, 2')}${button('pairs','Four left–right photos')}</div>`)
 }
 function stamp(){
  stage='mark';none=false;picks.clear()
  const [title,line]=requests[round]
  screen((round+1)+' / 5 · '+title,line,`<p class="booth-tag">Mark every matching photo, or choose None.</p>${strip(true)}
    <div class="booth-desk"><div class="booth-row">${button('none','None','glass','aria-pressed="false"')}${button('check','Check','gold')}</div>
    ${button('hint','Clue','textbtn')}</div>`)
 }
 function update(){
  for(const pair of photos)control(pair).setAttribute('aria-pressed',String(picks.has(pair)))
  control('none').setAttribute('aria-pressed',String(none))
  get('.booth-status').textContent=''
 }
 function fraction(){
  const goal=selected()
  if(!none&&!picks.size)return tell('Choose the matching photos. If nothing fits, choose None.')
  const bad=[...picks].find(p=>!goal.includes(p))
  if(bad)return tell(bad+' has '+greenCount(bad)+' green. Tap it again to remove it. '+requests[round][3])
  if(goal.length!==picks.size)return tell('There is another match. '+requests[round][3])
  stage='write'
  for(const id of photos)control(id).disabled=true
  get('.booth-desk').innerHTML=`<form>
   <label for="booth-num">Give the probability as a fraction.</label>
   <div class="booth-row"><input id="booth-num" name="num" inputmode="numeric" maxlength="6" aria-label="Numerator" autocomplete="off"> /
   <input name="den" inputmode="numeric" maxlength="6" aria-label="Denominator" autocomplete="off">
   <button class="gold" type="submit">Check</button></div></form>
   ${button('hint','Clue','textbtn')}`
  get('.booth-tag').textContent=goal.length+' of 4 photos marked'
  get('form').onsubmit=e=>{
   e.preventDefault()
   const {num,den}=e.target.elements
   if(![num,den].every(el=>/^[0-9]{1,6}$/.test(el.value.trim())))return tell('Use non-negative whole numbers in both boxes.')
   const a=Number(num.value),b=Number(den.value)
   if(b===0)return tell('A denominator cannot be zero. Count all four equally likely pairs.')
   if(a>b)return tell('A probability cannot be greater than 1. Put the matching count on top.')
   if(4*a!==goal.length*b)return tell('Compare your fraction with '+goal.length+' matching photos out of 4 equally likely photos.')
   stage='solved'
   get('.booth-desk').innerHTML=`<div class="booth-tag">${a}/${b} · Correct</div>${button('next',round===4?'Try auto mode':'Next order','gold')}`
   sound([440,554,659]);move(control('next'));tell(requests[round][4])
  }
  get('.booth-status').textContent=''
  move(get('[name=num]'))
 }
 function experiment(){
  stage='auto'
  screen('The midnight rush','Three counts of green. Four equally likely photos. Test the prediction with simulated pairs or collect your badge.',
   `<div class="booth-counts">${[0,1,2].map((n)=>`<div>${n} green <span>${n===1?'½':'¼'} chance</span><div class="booth-tank"><i></i><em style="bottom:${n===1?50:25}%"></em></div><b>0</b></div>`).join('')}</div>
    <p class="booth-tag">Dashed marks show expected shares.</p>
    <div class="booth-row">${button('trial','Run 20')}${button('finish','Collect badge','gold')}</div>`)
 }
 function trial(){
  for(let n=0;n<20;n++)tally[Number(Math.random()<.5)+Number(Math.random()<.5)]++
  const full=tally.reduce((a,b)=>a+b,0)
  container.querySelectorAll('.booth-counts>div').forEach((col,i)=>{
   col.querySelector('i').style.height=100*tally[i]/full+'%'
   col.querySelector('b').textContent=tally[i]
  })
  tell(full+' photos · '+tally[1]+' showed one green. Each new pair still has a ½ chance of exactly one green, even after a streak.')
 }
 function handle(e){
  const id=e.target.closest('[data-booth]')?.dataset.booth
  if(!id)return
  if(id==='hint'){
   if(stage==='camera'){
    const missing=['RR','RG','GR','GG'].find(p=>!photos.includes(p))
    return tell('Try '+names(missing)+'. Change one lamp at a time to spot every pair.')
   }
   return tell(stage==='write'?'Favourable pairs over all pairs. You may simplify or leave the denominator as 4.':requests[round][3])
  }
  if(stage==='camera'){
   if(id!=='snap'){
    const i=Number(id==='right')
    lights[i]=lights[i]==='G'?'R':'G'
    light(i);sound([lights[i]==='G'?659:440])
    get('.booth-status').textContent=''
    return
   }
   const p=lights.join('')
   if(photos.includes(p))return tell('We already printed '+p+'. Try changing one lamp.')
   photos.push(p);sound([880,440])
   if(photos.length===4)return fairness()
   get('.booth-tray').innerHTML=strip()
   return tell(p+' saved to the strip. '+(4-photos.length)+' left.')
  }
  if(stage==='fair'){
   if(id==='groups')return tell('Look at RG and GR. Both have one green. How many photos have no green?')
   stamp();tell('Two choices on the left × two on the right. Each pair has a ¼ chance.')
  }else if(stage==='mark'){
   if(id==='check')return fraction()
   if(id==='none'){none=!none;picks.clear()}
   else{none=false;if(picks.has(id))picks.delete(id);else picks.add(id)}
   update()
  }else if(id==='next'){
   if(++round===requests.length)experiment()
   else stamp()
  }else if(id==='trial')trial()
  else if(id==='finish')onComplete()
 }
 container.addEventListener('click',handle)
 camera()
 return ()=>{container.removeEventListener('click',handle);container.replaceChildren()}
}
