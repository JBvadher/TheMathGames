// Standalone tutor models. Only the puzzle's fixed numbers are shared.
export const lineTips={
 6:'Biscuit says he poured two equal drinks. My glass says otherwise. Pour from green to gold until both glasses hold the same amount. How many scoops did you move?',
 7:'Every cat gets one backpack. Try swapping a light pack for a heavy one. Same number of cats, one extra kilo, and one very dramatic meow.',
 8:'Duck found two scooter deals. Same bill on one ride, so they must be identical, right? Try a longer ride. Then switch the green deal and compare again.'
}

const gold='#ffce62',mint='#69edd1'
const button=(id,text,label=text)=>`<button type="button" data-line="${id}" aria-label="${label}">${text}</button>`
const art=(width,height,picture)=>`<svg viewBox="0 0 ${width} ${height}" aria-hidden="true">${picture}</svg>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')

// Moving a scoop from one glass to the other changes the difference by two.
function juice([p,q]){
 const d=q-p,n=p+q
 function glass(x,side,color){
  return `<g transform="translate(${x} 0)">
   <path d="M0 10V110H70V10" stroke="#a7d7ff" stroke-width="3" fill="#09234a" stroke-linejoin="round"/>
   <rect class="llBar" data-drink="${side}" x="3" y="14" width="64" height="93" fill="${color}"/>
   ${repeat(n+d-1,i=>`<path d="M3 ${107-93*(i+1)/(n+d)}h14" stroke="#284b67" stroke-width="2"/>`)}
   <path d="M53 35v46" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".38"/>
  </g>`
 }
 return {
  title:'The lemonade treaty',label:'scoops moved from green to gold',max:n,start:0,goal:p,
  intro:`Gold starts with ${d} ${d===1?'scoop':'scoops'}, green with ${n}. Pour x scoops into gold.`,
  picture:art(240,118,glass(21,0,gold)+glass(149,1,mint)+
   '<path class="llArrow" stroke="#fff5d9" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  draw(el,x){
   const left=d+x,right=n-x,gap=Math.abs(left-right)
   const arrow=el.querySelector('.llArrow')
   arrow.setAttribute('d',gap?'M138 60H102m11 -11-11 11 11 11':'M105 60l10 10 20 -20')
   arrow.setAttribute('transform',left>right?'rotate(180 120 60)':'rotate(0)')
   el.querySelectorAll('[data-drink]').forEach((bar,i)=>{
    bar.style.transform='scaleY('+((i?right:left)/(n+d))+')'
   })
   return [
    'Moved · x = '+x,`Gold · ${left}`,`Green · ${right}`,
    `y = ${x} + ${d} = ${left}`,`y = ${n} − ${x} = ${right}`,
    gap?`The gap is ${gap} scoops. ${left<right?'Pour one more':'Put one back'}. One side gains a scoop and the other loses one.`:
     `Truce! Both glasses have ${left} scoops. Both lines give the same y only at x = ${x}. Mark (${x}, ${left}).`
   ]
  }
 }
}

function packs([p,q]){
 const n=p+q,target=2*p+3*q
 const team=repeat(n,i=>`<g transform="translate(${30+(i%4)*60} ${24+Math.floor(i/4)*58})">
  <path d="M-15 1L-14 -20L-5 -13H5L14 -20L15 1" fill="#ffac6b" stroke="#492745" stroke-width="2" stroke-linejoin="round"/>
  <path d="M-8 -7h1m13 0h1" stroke="#31233d" stroke-width="4" stroke-linecap="round"/>
  <path d="M-3 -5h6L0 -2Z" fill="#a83a62"/>
  <path d="M-10 -2l-14 -3M-10 0l-14 1M10 -2l14 -3M10 0l14 1" stroke="#fff3dd" stroke-width="2"/>
  <rect data-pack x="-18" y="1" width="36" height="28" rx="7"/>
  <text x="0" y="22" fill="#071733" text-anchor="middle" font-size="19" font-weight="900"></text>
 </g>`)
 return {
  title:'The cat courier club',label:'number of heavy packs',max:n,start:0,goal:q,
  intro:`Send ${target} kg on ${n} cats. Gold weighs 2 kg. Green weighs 3 kg. Tap + to swap a pack.`,
  picture:art(240,116,team),
  draw(el,y){
   const x=n-y,actual=2*x+3*y,gap=target-actual
   el.querySelectorAll('[data-pack]').forEach((pack,i)=>{
    pack.setAttribute('fill',i<y?mint:gold)
    pack.nextElementSibling.textContent=i<y?'3':'2'
   })
   return [
    y+' heavy',`Gold · ${x}`,`Green · ${y}`,
    `${x} + ${y} = ${n} packs`,`${2*x} + ${3*y} = ${actual} kg`,
    gap?`${Math.abs(gap)} kg too ${gap>0?'light':'heavy'}. ${gap>0?'Swap gold for green':'Swap green for gold'} to ${gap>0?'gain':'lose'} 1 kg. The pack count stays put.`:
     `Delivered! ${x} gold and ${y} green give both ${n} packs and ${target} kg. Any extra swap would change the weight.`
   ]
  }
 }
}

// Cost is a linear function of ride time. Sample at multiples of a so
// fares stay in whole rupees even when the green rate is fractional.
function scooters([a,c]){
 const d=c/a,max=d+3*(a+1)
 const plans={one:[a+1,d-1],none:[a,d-1],all:[a,d]}
 const row=(i,color)=>`<g transform="translate(10 ${32+i*48})">
  <path d="M0 6H220" stroke="#32567c" stroke-width="3"/>
  <g data-bike="${i}">
   <path d="M0 0H25L20 -23H14M7 0L3 -12H10" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>
   <circle r="5" fill="#0a183d" stroke="#eff6ff" stroke-width="2"/>
   <circle cx="25" r="5" fill="#0a183d" stroke="#eff6ff" stroke-width="2"/>
  </g>
 </g>`
 return {
  title:'Scooter showdown',label:`ride time by ${a} minutes`,max:3,start:1,
  intro:`Gold costs ₹${d} to unlock, then ₹1 per minute. Compare green deals. Farther right means a bigger bill.`,
  options:button('one','A','Green deal A')+button('none','B','Green deal B')+button('all','C','Green deal C'),
  picture:art(240,94,row(0,gold)+row(1,mint)),
  draw(el,t,key){
   const [m,fee]=plans[key],x=t*a,b=a*fee
   const first=d+x,second=fee+t*m
   el.querySelectorAll('[data-bike]').forEach((bike,i)=>{
    bike.style.transform='translateX('+((i?second:first)*190/max)+'px)'
   })
   el.querySelector('.llPlan').textContent=`Green costs ₹${fee} to unlock, then a steady ₹${m} per ${a} minutes.`
   const note=key==='one'?
    `${first===second?'Same bill! Try a longer ride.':'Different bills!'} Every ${a} minutes adds ₹${m} to green and ₹${a} to gold. They match only at ${a} minutes. One solution.`:
    key==='none'?'Same rate, but green starts ₹1 cheaper. The gap stays ₹1 forever. Parallel lines have no solution.':
    `Same fee and rate. Every ride matches! Multiply both sides of y = x + ${d} by ${a}. The ${d} becomes ${a} × ${d} = ${b}. Set m = ${m} and b = ${b}. Overlapping lines have infinitely many solutions.`
   return [
    `x = ${x} min`,`Gold · ₹${first}`,`Green · ₹${second}`,
    `y = x + ${d}`,`${a}y = ${m}x${b?' + '+b:''}`,note
   ]
  }
 }
}

export function mountLine(el,id,puzzle){
 const factory=[juice,packs,scooters][id-6]
 if(!factory)return
 const model=factory(puzzle.solution)
 let value=model.start,deal='one'
 el.innerHTML=`<section class="lineLab" aria-label="${model.title}">
  <strong>${model.title}</strong><div>${model.intro}</div>
  ${model.options?`<div class="llOptions">${model.options}</div><div class="llPlan" role="status"></div>`:''}
  ${model.picture}
  <div class="llAdjust">${button('minus','−','Decrease '+model.label)}<b class="llValue" role="status"></b>${button('plus','+','Increase '+model.label)}</div>
  <div role="status" aria-atomic="true">
   <div class="lineRead"></div><div class="llMath"></div><div class="lineNote"></div>
  </div>
 </section>`
 const get=s=>el.querySelector(s)
 const control=id=>get('[data-line="'+id+'"]')
 function update(){
  const [label,goldLabel,greenLabel,rule1,rule2,note]=model.draw(el,value,deal)
  get('.llValue').textContent=label
  get('.lineRead').innerHTML=`<b>${goldLabel}</b><b>${greenLabel}</b>`
  get('.llMath').innerHTML=`<b>${rule1}</b><b>${rule2}</b>`
  get('.lineNote').textContent=note
  if(value===model.goal)get('.lineNote').scrollIntoView({block:'nearest'})
  control('minus').setAttribute('aria-disabled',value===0)
  control('plus').setAttribute('aria-disabled',value===model.max)
  for(const option of el.querySelectorAll('.llOptions button'))option.setAttribute('aria-pressed',option.dataset.line===deal)
 }
 control('minus').onclick=()=>{if(value>0){value--;update()}}
 control('plus').onclick=()=>{if(value<model.max){value++;update()}}
 for(const option of el.querySelectorAll('.llOptions button'))option.onclick=()=>{deal=option.dataset.line;update()}
 update()
}
