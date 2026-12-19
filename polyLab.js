// Independent copies of the current arch. The puzzle stays where the player left it.
const signed=n=>String(n).replace('-', '−')
function equation(p,q,k){
 const b=-k*(p+q),c=k*p*q
 const sign=n=>n<0?' − ':' + '
 return (k===1?'':k)+'x²'+(b?sign(b)+(Math.abs(b)===1?'':Math.abs(b))+'x':'')+sign(c)+Math.abs(c)
}
function roots([b,c]){
 // In the forge puzzle the two controls are b and c in 2x² + bx + c.
 const gap=Math.sqrt(b*b-8*c)
 return [(-b-gap)/4,(-b+gap)/4]
}

export function mountPoly(container,id,puzzle){
 if(id!==3&&id!==5)return
 const forge=id===5
 const [p,q]=forge?roots(puzzle.solution):puzzle.solution
 const lo=forge?p-1:0,hi=forge?q+1:7,mid=(p+q)/2
 const f=x=>(x-p)*(x-q)
 const factor=forge?2:1,top=factor*Math.max(f(lo),f(hi)),bottom=factor*f(mid)
 const X=x=>26+198*(x-lo)/(hi-lo)
 const Y=y=>20+110*(top-y)/(top-bottom)
 const floor=Y(0)
 function curve(k){
  // A quadratic Bézier with linear horizontal motion passes through the vertex
  // only if its control point is reflected across the value at the midpoint.
  const y=x=>Y(k*f(x))
  return `M${X(lo)} ${y(lo)}Q${X((lo+hi)/2)} ${2*y((lo+hi)/2)-(y(lo)+y(hi))/2} ${X(hi)} ${y(hi)}`
 }
 const ticks=Array.from({length:hi-lo+1},(_,i)=>lo+i)
 const button=(key,copy,name)=>`<button data-poly="${key}" aria-label="${name}" type="button">${copy}</button>`
 const title=forge?'Stretch the arch':'Land on both zeroes'
 container.innerHTML=`<section class="polyLab" aria-label="${title}">
 <strong>${title}</strong>
 <svg viewBox="0 0 250 158" aria-hidden="true">
  <g fill="currentColor" font-size="15" font-weight="900" text-anchor="middle">
   ${ticks.map(x=>`<path d="M${X(x)} 16V136" stroke="#325176" stroke-dasharray="2 4"/><text x="${X(x)}" y="151">${signed(x)}</text>`).join('')}
   <path d="M${X(0)} 16V136" stroke="#a6caff" stroke-width="2"/>
   <text x="${X(0)-10}" y="13">y</text>
   <path d="M16 ${floor}H231" stroke="#69edd1" stroke-width="2"/>
   <text x="8" y="${floor+5}" fill="#69edd1">0</text>
   <text x="241" y="${floor+5}" fill="#69edd1">x</text>
  </g>
  <path d="${curve(1)}" stroke="#c3a2ff" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
  <path class="polyCurve" d="${curve(1)}" stroke="#94cdff" stroke-width="3" fill="none"/>
  <g class="polyLanded"></g>
  <path class="polyHeight" stroke="#ffcb5a" stroke-width="3" stroke-dasharray="3 3"/>
  <g class="polyBug">
   <circle r="12" fill="#ffb82744"/>
   <path d="M0 -3C-30 -20 -7 -19 0 -4C7 -19 30 -20 0 -3" fill="#cfedff"/>
   <circle r="6.5" fill="#ffcb5a" stroke="#392146" stroke-width="2"/><circle cx="-2" cy="-2" r="2" fill="#fffbe2"/>
  </g>
 </svg>
 <div class="polyControls">${forge?
   button('single','1×','Original arch')+button('double','2×','Double the whole arch'):
   button('minus','−','Move firefly left')+'<input type="range" step="1" min="0" max="7" value="0" aria-label="Firefly position x">'+button('plus','+','Move firefly right')}</div>
 <div role="status" aria-atomic="true"><b class="polyRead"></b><div class="polyNote"></div></div>
 </section>`
 const get=s=>container.querySelector(s)
 const lab=get('.polyLab'),bug=get('.polyBug'),arch=get('.polyCurve'),height=get('.polyHeight')
 const control=key=>get('[data-poly="'+key+'"]')
 const found=new Set(forge?[p,q]:[])
 let current=forge?1:0,drawn=current,frame
 function draw(at){
  drawn=at
  const x=forge?0:at,k=forge?at:1
  const y=Y(k*f(x))
  if(forge)arch.setAttribute('d',curve(k))
  bug.setAttribute('transform',`translate(${X(x)} ${y})`)
  height.setAttribute('d',`M${X(x)} ${floor}V${y}`)
 }
 function move(target){
  cancelAnimationFrame(frame)
  const start=performance.now(),from=drawn
  function step(now){
   if(!lab.isConnected)return
   const t=Math.min(1,Math.max(0,(now-start)/(forge?360:200)))
   if(t===1||from===target||lab.closest('.still')||matchMedia('(prefers-reduced-motion: reduce)').matches)return draw(target)
   draw(from+(target-from)*t*(2-t))
   frame=requestAnimationFrame(step)
  }
  step(start)
 }
 function set(n){
  current=n
  const y=forge?n*f(0):f(n)
  let note
  if(forge){
   control('single').setAttribute('aria-pressed',n===1)
   control('double').setAttribute('aria-pressed',n===2)
   get('.polyRead').textContent='y = '+equation(p,q,n)
   note=n===1?`At x = 0 the firefly sits at y = ${signed(y)}. Try 2×. Will the green dots move?`:
    `At x = 0 the height doubles to ${signed(y)}. At ${signed(p)} and ${q}, twice zero is still zero!`
  }else{
   get('input').value=n
   control('minus').setAttribute('aria-disabled',n===lo)
   control('plus').setAttribute('aria-disabled',n===hi)
   get('.polyRead').textContent=`x = ${n} · y = ${signed(y)}`
   if(y===0)found.add(n)
   if(n===0)note=`The y-intercept is ${y}. For a zero, slide until the height y is 0.`
   else if(y!==0)note=`The firefly is ${Math.abs(y)} ${Math.abs(y)===1?'unit':'units'} ${y>0?'above':'below'} the line. Find where y = 0.`
   else note=found.size===2?`Both landings! At x = ${p} and x = ${q}, the height is zero.`:
    `Landed! ${n} is a zero. Look ${n===p?'right':'left'} for the other crossing.`
  }
  get('.polyNote').textContent=note
  get('.polyLanded').innerHTML=Array.from(found,x=>`<circle cx="${X(x)}" cy="${floor}" r="7" stroke="#092344" stroke-width="2" fill="#69edd1"/>`).join('')
  move(n)
 }
 if(forge){
  control('single').onclick=()=>set(1)
  control('double').onclick=()=>set(2)
 }else{
  get('input').oninput=e=>set(+e.target.value)
  control('minus').onclick=()=>{if(current>lo)set(current-1)}
  control('plus').onclick=()=>{if(current<hi)set(current+1)}
 }
 set(current)
}
