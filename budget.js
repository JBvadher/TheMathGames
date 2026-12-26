// Daily costs form an AP. The running totals do not.
const gold='#ffd271',mint='#6ceac8',white='#f6f9ff',navy='#102039',blue='#bbd2ec',coral='#ff998c'
const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,s,size=29,fill=white,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="font-size:${size}px;font-weight:700;fill:${fill}">${s}</text>`
const box=(x,y,w,h,fill,r=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const money=n=>'₹'+n
const daily=(day,rise=5)=>10+(day-1)*rise
const sum=(days,rise=5)=>days*(10+daily(days,rise))/2
const enter=(content,delay,cls='rise')=>`<g class="${cls}" style="--delay:${delay}s">${content}</g>`

function premiere(){
 const stripes=row(4,i=>`<path d="M${i*60+8} 29l22 -28h28l-22 28Z" fill="${white}"/>`)
 return `<g transform="translate(32 105)">
  ${box(0,0,247,204,'#29405e',15)}
  ${box(0,0,247,30,'#0a1024',1)}${stripes}
  <g class="slateArm">${box(0,-30,247,30,'#0a1024',2)}<g transform="translate(247 -30) scale(-1 1)">${stripes}</g></g>
  <circle r="8" fill="${gold}" cx="11" cy="1"/>
  <path d="M68 139Q69 114 109 55Q117 43 129 62L183 139Q132 150 68 139Z" fill="#ef9949"/>
  <path d="M68 139Q72 113 111 54L130 144Z" fill="#ffcf69"/>
  <path d="M124 57L137 78L146 79L145 90L155 92L156 103L166 104L166 116L177 126L181 137" stroke="#ffc257" stroke-width="6" fill="none"/>
  <path d="M92 111l10 -8m30 -17l4 5m-25 34l4 2m25 -9l10 3" stroke="#b55d32" stroke-width="4" stroke-linecap="round"/>
  ${text(124,182,'THE LAST SAMOSA',23,gold)}
 </g>`+text(458,65,'Ad budget',30,blue)+text(458,134,'₹200',66,mint)+
 row(3,i=>enter(box(323,160+53*i,268,46,'#213958')+text(350,192+53*i,'Day '+(i+1),26,blue,'start')+
 text(560,192+53*i,money(daily(i+1)),29,gold,'end'),.65+i*.5))
}

// The selected bill keeps its gold colour when it joins the running total.
function bills(day){
 const cost=daily(day),total=sum(day)
 const scale=583/sum(8)
 const scene=text(320,41,'One bill for each day',31)+row(8,i=>{
  const n=i+1,x=27+74*i,fill=n===day?gold:n<day?mint:'#304664',ink=n<=day?navy:blue
  return box(x,68,65,94,fill,7)+text(x+32,98,n,26,ink)+
   `<path d="M${x} 113h65" stroke="${navy}" stroke-width="2" stroke-dasharray="6 5"/>`+
   text(x+32,146,money(daily(n)),26,ink)
 })+
 text(28,213,'Day '+day+' alone',28,blue,'start')+text(608,213,money(cost),34,gold,'end')+
 box(28,232,583,43,'#263955',4)+row(day,i=>{
  const piece=box(28+scale*sum(i),232,scale*daily(i+1)-2,43,i+1===day?gold:mint,3)
  return enter(piece,i*.32,'billPiece')
 })+
 text(28,327,'Through day '+day,28,blue,'start')+text(608,327,money(total),34,white,'end')
 const explanation=day===1?'We start at ₹10. There are no increases yet. With just one bill, the amount for today and the total so far are the same.':
  'Day '+day+' is '+(day-1)+(day===2?' jump':' jumps')+' from day 1. Its bill is ₹10 + '+(day-1)+' × ₹5 = '+money(cost)+'. Now add every bill up to this day. '+Array.from({length:day},(_,i)=>money(daily(i+1))).join(' + ')+' = '+money(total)+'.'
 return {scene,explanation,feedback:'Day '+day+' alone costs '+money(cost)+'. '+(day===1?'The first bill is also the total.':'All '+day+' bills add up to '+money(total)+'.')}
}

function limit(cap){
 // Spending is strictly increasing. Equality with the cap is affordable.
 let days=0
 while(sum(days+1)<=cap)days++
 const paid=sum(days),left=cap-paid,next=daily(days+1),short=next-left
 const scale=2,edge=50+scale*cap
 const line=(y,amount,colour)=>box(50,y,540,35,'#283e5e',3)+
  enter(box(50,y,amount*scale,35,colour,3),y===112?.12:.6,'billPiece')
 const scene=text(320,39,'Budget · '+money(cap),32,gold)+
 text(50,94,days?'Through day '+days:'Before day 1',28,blue,'start')+text(590,94,money(paid),31,mint,'end')+
 line(112,paid,mint)+
 text(50,207,'With day '+(days+1),28,blue,'start')+text(590,207,money(paid+next),31,coral,'end')+
 line(225,paid, mint)+enter(box(50+paid*scale,225,next*scale,35,coral,3),1.2,'billPiece')+
 `<path d="M${edge} 102v55m0 58v55" stroke="${gold}" stroke-width="5"/>
 <path d="M${edge-10} 102h20l-10 11ZM${edge-10} 215h20l-10 11Z" fill="${gold}"/>`+
 text(320,322,money(paid)+' + '+money(next)+' = '+money(paid+next),33)
 const explanation=days===0?'Day 1 costs ₹10. We have '+money(cap)+', so we need another '+money(short)+' to buy even the first day.':
  days===1?'Day 1 costs ₹10. Add the next ₹15 bill and the two days would cost ₹25. That’s more than our '+money(cap)+' budget.':
  'For '+days+' days, the last bill is ₹10 + '+(days-1)+' × ₹5 = '+money(daily(days))+'. The average bill is the mean of the first and last amounts. Together the bills cost '+days+' × (10 + '+daily(days)+') ÷ 2 = '+money(paid)+'.'
 const conclusion='With '+money(cap)+' we have '+money(left)+' left. Day '+(days+1)+' costs '+money(next)+', so we’re '+money(short)+' short. '+(days===0?'No full days fit.':days===1?'One full day fits.':days+' full days fit.')
 return {scene,explanation,conclusion,feedback:days+' full day'+(days===1?'':'s')+' · '+money(left)+' left. Day '+(days+1)+' costs '+money(next)+', so you’re '+money(short)+' short.'}
}

function festival(rise){
 const total=rise==null?null:30+sum(6,rise)
 const block=(rise??5)*5
 const scene=text(320,38,'₹150 budget · ₹30 entry fee',30)+
 row(6,i=>{
  const x=46+i*93
  return text(x+41,81,rise==null?'Day '+(i+1):money(daily(i+1,rise)),26,blue)+
   box(x,240,82,50,mint,7)+text(x+41,273,'₹10',29,navy)+
   row(i,j=>enter(box(x,240-block*(j+1),82,block-2,gold,4),.17*(i+j),'feePiece'))
 })+
 text(320,334,rise==null?'Each gold block adds the same amount':'₹30 + '+money(total-30)+' = '+money(total),rise==null?26:32,white)
 const feedback=rise==null?'':total<150?money(total)+' fits. Could the daily increase be bigger?':
  total===150?'₹150 exactly! Each gold block adds ₹4. Another rupee per block would cost ₹15 more.':
  money(total)+' is ₹15 over. Did you include the one-time fee?'
 return {scene,feedback}
}
const defaults=[null,5,200,null]
const examples=[null,bills,limit,festival]
export function budgetScene(step){
 return step===0?premiere():examples[step](defaults[step]).scene
}
export function budgetControls(step){
 const day=step===1
 const inner=step===3?`<p>Largest daily increase?</p>
  <div>${[3,4,5].map(n=>`<button data-rise="${n}" aria-pressed="false">${money(n)}</button>`).join('')}</div>`:
  `<label for="budgetRange">${day?'Select day':'Try a budget'} <b></b></label>
  <div><button data-adjust="-1" aria-label="${day?'Previous day':'One rupee less'}">−</button>
  <input type="range" id="budgetRange" min="${day?1:0}" max="${day?8:250}" value="${defaults[step]}" step="1">
  <button data-adjust="1" aria-label="${day?'Next day':'One rupee more'}">+</button></div>`
 return `<section id="budgetLab">${inner}<output aria-live="polite"></output></section>`
}
export function bindBudget(step){
 const lab=document.querySelector('#budgetLab'),slider=lab.querySelector('input')
 const copy=document.querySelector('.explain .copy')
 const takeaway=document.querySelector('.explain .takeaway')
 const original=copy.textContent,summary=takeaway?.textContent
 const update=(value,initial=false)=>{
  const {scene,feedback,explanation,conclusion}=examples[step](value)
  const svg=document.querySelector('#picture svg')
  svg.innerHTML=scene
  svg.setAttribute('aria-label',feedback)
  lab.querySelector('output').textContent=feedback
  // Scrubbing must show the final quantities immediately, including while
  // paused. Replay can still animate the selected set of bills.
  if(!initial)for(const a of svg.getAnimations({subtree:true}))a.finish()
  if(slider){
   copy.textContent=value===defaults[step]?original:explanation
   if(takeaway)takeaway.textContent=value===defaults[step]?summary:conclusion+summary.slice(summary.indexOf('\n\n'))
   const name=step===1?'Day '+value:money(value)
   lab.querySelector('b').textContent=step===1?value:name
   slider.setAttribute('aria-valuetext',name)
   for(const b of lab.querySelectorAll('button'))b.disabled=value===(b.dataset.adjust==='1'?+slider.max:+slider.min)
  }
 }
 if(slider){
  slider.oninput=()=>update(+slider.value)
  for(const button of lab.querySelectorAll('button'))button.onclick=()=>{
   slider.value=+slider.value+Number(button.dataset.adjust)
   update(+slider.value)
  }
  update(+slider.value,true)
 }else{
  const buttons=lab.querySelectorAll('button')
  for(const button of buttons)button.onclick=()=>{
   const rise=+button.dataset.rise
   for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))
   lab.classList.toggle('retry',rise!==4)
   update(rise)
  }
 }
}
