// One balance per day. Only the gaps between days receive new deposits.
const mint='#69edc6',gold='#ffd275',ink='#101b31',white='#f1f7ff',muted='#b6cae3'
const label=(x,y,str,size=28,fill=white)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;font-weight:700;fill:${fill}">${str}</text>`
const box=(x,y,w,h,fill,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const amount=n=>'₹'+n
function piggyBank(){
 return `<g transform="translate(173 204)">
  <ellipse cy="83" rx="117" ry="13" fill="#081324"/>
  <path d="M-98 -10q-30 10 -29 -10t16 2q0 18 -25 16" stroke="#ed8598" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path fill="#d76183" d="M-82 27l6 56h32l7 -33h76l5 33h29l10 -59Z"/>
  <ellipse rx="110" ry="72" fill="#e27790"/>
  <ellipse cy="-8" rx="107" ry="66" fill="#ffa5ae"/>
  <path d="M-75 -38Q-55 -58 -24 -59" fill="none" stroke="#ffddc8" stroke-width="7" stroke-linecap="round"/>
  <path d="M45 -57q10 -29 41 -30l-7 44Z" fill="#fa97a3"/>
  <path d="M56 -57l20 -20l-2 27Z" fill="#c25577"/>
  <path d="M66 -13q8 -14 17 0" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="102" cy="9" rx="25" ry="19" fill="#ec758f"/>
  <path d="M98 4v9m15 -9v9" stroke="#933d63" stroke-width="6" stroke-linecap="round"/>
  ${box(-58,-67,72,10,ink,5)+label(-17,23,'₹10',43,ink)}
  <g class="bankCoin"><circle cx="-22" cy="-123" r="34" fill="#b57432"/>
   <circle cx="-22" cy="-126" r="31" fill="${gold}" stroke="#fff1b8" stroke-width="4"/>
   ${label(-22,-116,'₹5',29,ink)}</g>
 </g>`
}
function question(){
 return piggyBank()+label(460,76,'Day 1',29,muted)+label(460,125,'₹10',44,mint)+
  label(460,178,'+ ₹5 each day',29,gold)+label(460,240,'Day 5',29,muted)+label(460,292,'₹?',46)+
  label(320,342,'How many new deposits?',27)
}
const plural=(n,noun)=>n+' '+noun+(n===1?'':'s')
function timeline(first,last,practice=false,hidden=false){
 const initial=practice?12:10,add=practice?3:5
 const gaps=last-first,total=initial+gaps*add
 const spacing=Math.min(163,(practice?544:502)/Math.max(1,gaps))
 const point=i=>320+spacing*(i-gaps/2)
 const title=hidden?'₹12 on day 0 · add ₹3 each day':plural(gaps+1,'balance')+' · '+plural(gaps,'deposit')
 const foot=hidden?'Balance on day 7?':amount(initial)+' + '+gaps+' × '+amount(add)+' = '+amount(total)
 return label(320,42,title,32)+repeat(gaps+1,i=>{
  const x=point(i),day=first+i,delay=(i-1)*.78+.18
  const width=Math.min(106,spacing-9)
  const arc=i===0?'':`<g transform="translate(${x-spacing} 0)" class="deposit" style="--wait:${delay}s">
    <path class="gapTrace" d="M0 169Q${spacing/2} 61 ${spacing} 169l-13 -5m13 5l1 -14" fill="none" stroke="${gold}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/>
    <g class="gapAmount">${label(spacing/2,99,'+'+amount(add),25,gold)}</g>
   </g>`
  return arc+`<g transform="translate(${x} 0)">
   ${box(-width/2,178,width,90,i===0?'#39365f':'#203b57',11)}
   ${label(0,210,'Day '+day,practice?20:24,i===0?'#d7caff':muted)}
   <g class="${i?'balanceIn':''}" style="--wait:${delay+.55}s">
   ${label(0,249,hidden&&i?'?':amount(initial+add*i),practice?26:32,i===gaps?mint:white)}
   </g></g>`
 })+box(42,283,556,63,'#18423f',15)+label(320,326,foot,32,mint)
}
export function savingScene(step){
 if(step===0)return question()
 if(step===1)return timeline(1,3)
 if(step===2)return timeline(1,5)
 return timeline(0,7,true,true)
}
export function savingControls(step){
 const practice=step===3
 return `<section id="savingLab" aria-label="${practice?'Predict a balance':'Change the dates'}">
  ${practice?`<p>How much by day 7?</p>
   <div>${[30,33,36].map(n=>`<button data-amount="${n}" aria-pressed="false">${amount(n)}</button>`).join('')}</div>`:
  `<div role="group" aria-label="Day with the first ten rupees">${[0,1].map(n=>`<button data-start="${n}" aria-pressed="${n===1}">Start day ${n}</button>`).join('')}</div>
   <label>End day <b>5</b><input type="range" min="1" max="5" step="1" value="5" aria-label="End day"></label>`}
  <output aria-live="polite"></output></section>`
}
export function bindSavings(step){
 const lab=document.querySelector('#savingLab'),out=lab.querySelector('output')
 const buttons=lab.querySelectorAll('button')
 function show(scene,message){
  const svg=document.querySelector('#picture svg')
  svg.innerHTML=scene
  svg.setAttribute('aria-label',message)
  out.textContent=message
 }
 function press(b){
  for(const button of buttons)button.setAttribute('aria-pressed',String(b===button))
 }
 if(step===3){
  for(const b of buttons)b.onclick=()=>{
   const guess=+b.dataset.amount
   press(b)
   lab.classList.toggle('retry',guess!==33)
   const hint=guess===30?'That stops at day 6.':guess===36?'That pays the jar on day 0 too.':'Exactly! Day 0 is the first entry.'
   show(timeline(0,7,true),hint+' Seven deposits of ₹3 take ₹12 to ₹33.')
  }
  return
 }
 const end=lab.querySelector('input')
 let start=1
 function update(){
  const last=+end.value,gaps=last-start
  lab.querySelector('b').textContent=last
  end.setAttribute('aria-valuetext','Day '+last)
  const result='Day '+last+' is term '+(gaps+1)+'. '+(gaps?plural(gaps,'deposit')+' after the first ₹10.':'The starting money is already there.')+' Balance '+amount(10+gaps*5)+'.'
  show(timeline(start,last),result)
 }
 for(const b of buttons)b.onclick=()=>{
  press(b)
  start=+b.dataset.start
  end.min=start
  end.value=Math.max(+end.value,start)
  update()
 }
 end.oninput=update
 update()
}
