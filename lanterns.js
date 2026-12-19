// A zero is a distinct contact with the horizontal axis. All real contacts
// in these scenes are on the half-unit grid. Only the view is clipped.
export const routes=[
 {formula:'x + 2',f:x=>x+2,title:'A lost passenger',
  line:'Biscuit is waving at the vertical axis. Can you find where this line actually meets the gold rail?',
  clue:'Look to the left of the origin. What number plus 2 equals 0?',
  why:'The line crosses at (−2, 0). At (0, 2) it meets the vertical axis, which tells you the value at zero.'},
 {formula:'(x − 1)²',f:x=>(x-1)**2,title:'A soft landing',
  line:'The curve dips to the track and turns back. Place one lantern at each different contact.',
  clue:'The curve can touch the gold rail without crossing it. Set the bracket to zero.',
  why:'One lantern at x = 1. The factor (x − 1) appears twice, so the root is repeated. For the sum and product, use 1 and 1.'},
 {formula:'x² + 1',f:x=>x*x+1,title:'The floating platform',
  line:'“I ordered a station,” says Biscuit. “They sent me a flyover.” Leave the rail empty if nothing lands.',
  clue:'Every real square is at least 0. Adding 1 puts the entire curve above the rail.',
  why:'No real zeroes. Even at its lowest point, (0, 1), the platform stays one unit above the rail.'},
 {formula:'x³ − 4x',f:x=>x*x*x-4*x,title:'The triple whistle',
  line:'Three conductors are arguing over a wavy route. Use the graph to count every place the rail meets the curve.',
  clue:'Scan from left to right. Include the origin when the curve passes through it.',
  why:'The three contacts are −2, 0 and 2. You can check each directly. This graph comes from x(x − 2)(x + 2).'},
 {formula:'−2x² + 3x + 2',f:x=>-2*x*x+3*x+2,title:'Half a platform',
  line:'One firefly is waiting between two numbered stops. The rail has a small tick every half unit.',
  clue:'One crossing is halfway between −1 and 0. The other is at 2. Check both in (2x + 1)(2 − x).',
  why:'The zeroes −½ and 2 add to 1½ and multiply to −1. For a = −2, b = 3 and c = 2, those are −b/a and c/a.'},
 {formula:'4x² − 6x − 4',f:x=>4*x*x-6*x-4,title:'The upside-down timetable',
  line:'Biscuit multiplied the whole last rule by −2. Predict where the lanterns belong before the new curve appears.',
  clue:'The last zeroes were −0.5 and 2. What happens to an output of zero when you multiply it by −2?',
  why:'Same two stops. Multiplying every output by a nonzero constant changes heights and may flip the curve, but only zero stays at zero. Both coefficient ratios stay the same.'}
]
const grid=Array.from({length:13},(_,i)=>i/2-3)
const fmt=x=>String(x).replace('-','−')
const X=x=>184+50*x,Y=y=>115-16*y
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const text=(x,y,s,c='#cfe5ff')=>`<text x="${x}" y="${y}" font-size="15" text-anchor="middle" fill="${c}" font-weight="900">${s}</text>`
function chart(q,blind){
 const path=repeat(321,i=>{
  const x=(i-160)/50
  return (i?'L':'M')+X(x)+' '+Y(q.f(x))
 })
 return `<svg viewBox="0 0 368 252" aria-hidden="true">
 <defs><clipPath id="lp-bounds"><rect x="22" y="14" width="324" height="202"/></clipPath><clipPath id="lp-plot"><rect width="368" height="245" rx="15"/></clipPath></defs>
 <g clip-path="url(#lp-plot)">
 <rect width="368" height="245" fill="#061839"/>
 ${repeat(36,i=>`<circle cx="${(27+i*67)%365}" cy="${(23+i*i*31)%188}" r="${.7+i%3*.3}" fill="#9fccff" opacity=".7"/>`)}
 <path d="M0 193l52-29 25 8 50-38 74 62 48-37 33 16 55-45 32 27v89H0Z" fill="#102e55"/>
 ${grid.map(x=>`<path d="M${X(x)} 15V216" stroke="${x===0?'#bee2ff':Number.isInteger(x)?'#34577c':'#213f66'}" stroke-width="${x===0?2:1}" ${Number.isInteger(x)?'':'stroke-dasharray="3 4"'}/>`).join('')}
 ${[-6,-4,-2,2,4,6].map(y=>`<path d="M27 ${Y(y)}H341" stroke="#24476a"/>${text(12,Y(y)+5,fmt(y))}`).join('')}
 <path d="M22 115H346" stroke="#ffc550" stroke-width="3"/>
 ${grid.map(x=>`<path d="M${X(x)} 110v10" stroke="#ffcb59" stroke-width="2"/>${Number.isInteger(x)?text(X(x),236,fmt(x)):''}`).join('')}
 ${text(355,120,'x','#ffcb59')}${text(199,16,'y')}
 ${blind?text(184,63,'Predict the stops','#77fce2'):`<path clip-path="url(#lp-bounds)" d="${path}" fill="none" stroke="#68ffda" stroke-width="4" stroke-linejoin="round"/>`}
 <g class="lp-marks"></g><g class="lp-probe"></g>
 </g></svg>`
}
function lantern(x){
 return `<g transform="translate(${X(x)} 115)"><g class="lp-lantern">
 <circle cy="-16" r="20" fill="#ffa43433"/><rect x="-8" y="-27" width="16" height="21" rx="6" fill="#ffcb59" stroke="#602f26" stroke-width="2"/>
 <path d="M-6-27H6M-6-6H6M0-6V0" stroke="#ff7955" stroke-width="3"/>
 <circle cy="-16" r="5" fill="#fff9bb"/><circle r="4" fill="#fff5c0"/></g></g>`
}
function number(text){
 const value=text.trim().replaceAll('−','-').replaceAll('⁄','/')
 // Accept the same half glyph as the worked ticket, or a whole number
 // followed by a proper fraction. One sign applies to the entire quantity.
 const half=value.match(/^([+-]?)(?:(\d+)\s*)?½$/)
 if(half)return (half[1]==='-'?-1:1)*(Number(half[2]||0)+.5)
 const mixed=value.match(/^([+-]?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/)
 if(mixed){
  const [,sign,whole,n,d]=mixed
  if(!Number(n)||Number(n)>=Number(d))return NaN
  return (sign==='-'?-1:1)*(Number(whole)+Number(n)/Number(d))
 }
 const m=value.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*([+-]?\d+))?$/)
 if(!m||Number(m[2])===0)return NaN
 return Number(m[1])/Number(m[2]??1)
}

export function mount(container,onComplete,visit=0,sound=()=>{}){
 let i=0,x=0,pins=new Set(),done=false,blind=false
 const get=s=>container.querySelector(s)
 const action=id=>get('[data-lp="'+id+'"]')
 const button=(id,copy,cls='glass')=>`<button type="button" class="${cls}" data-lp="${id}">${copy}</button>`
 function message(copy,atProbe=false){
  const box=get('.lp-tip')
  box.toggleAttribute('data-probe',atProbe)
  box.textContent=copy
  if(box.getBoundingClientRect().bottom>innerHeight)box.scrollIntoView({block:'nearest'})
 }
 function draw(){
  const y=routes[i].f(x)
  const marks=get('.lp-marks')
  if(marks.dataset.points!==[...pins].join(',')){
   marks.dataset.points=[...pins].join(',')
   marks.innerHTML=Array.from(pins,lantern).join('')
  }
  const locations=pins.size?'Lanterns at x = '+[...pins].sort((a,b)=>a-b).map(fmt).join(', '):'No lanterns placed'
  if(get('.lp-selection').textContent!==locations)get('.lp-selection').textContent=locations
  if(done)return
  const cy=Math.min(210,Math.max(21,Y(y)))
  get('.lp-probe').innerHTML=`<path d="M${X(x)} 17V215" stroke="#fff3c1" opacity=".65" stroke-dasharray="5 5"/>
  <circle cx="${X(x)}" cy="115" r="12" fill="none" stroke="#fff3c1" stroke-width="2"/>`+
   (blind?'':Math.abs(y)<=6?`<circle cx="${X(x)}" cy="${cy}" r="6" fill="#7afce3" stroke="#08233e" stroke-width="2"/>`:text(X(x),cy+5,y>0?'↑':'↓','#6affdc'))
  get('.lp-val').textContent='x = '+fmt(x)+(blind?'  ·  y hidden':'  ·  y = '+fmt(y))
  get('input').value=x
  get('input').setAttribute('aria-valuetext',get('.lp-val').textContent)
  action('mark').textContent=pins.has(x)?'Remove light':'Place light'
 }
 function weigh(){
  get('.lp-desk').innerHTML=`<strong>Two lights found! The ticket inspector needs their sum and product.</strong>
  <form class="lp-totals">
  <label>Sum<input name="sum" autocomplete="off" maxlength="14" placeholder="α + β"></label>
  <label>Product<input name="product" autocomplete="off" maxlength="14" placeholder="α × β"></label>
  <button class="gold">Stamp ticket</button></form>
  <div class="lp-tip" role="status">Use a decimal, fraction or mixed number. Keep the minus sign for negative results.</div>
  ${button('help','Clue','textbtn')}`
  const form=get('form')
  const fields=form.elements
  const tip=get('.lp-tip'),instructions=tip.textContent
  form.oninput=()=>{if(tip.textContent!==instructions)tip.textContent=instructions}
  fields.sum.focus({preventScroll:true})
  action('help').onclick=()=>message('Use the signed zeroes −0.5 and 2. Add to get 1.5, then multiply to get −1. Or check −b/a and c/a from the equation.')
  form.onsubmit=e=>{
   e.preventDefault()
   const sum=number(fields.sum.value),product=number(fields.product.value)
   const invalid=field=>{
    message('Check the '+field.name+' format. Try a number like 2.5, 5/2 or 2 1/2. A denominator cannot be zero.')
    field.select()
   }
   if(!Number.isFinite(sum))return invalid(fields.sum)
   if(sum!==1.5){message('Keep the sign of the first zero. Adding −0.5 to 2 is the same as taking half a unit away.');fields.sum.select();return}
   if(!Number.isFinite(product))return invalid(fields.product)
   if(product!==-1){message('A negative number times a positive number is negative. Multiply −0.5 by 2.');fields.product.select();return}
   scene();sound([523,659,784])
  }
  container.scrollIntoView({block:'nearest'})
 }
 function scene(){
  const q=routes[i]
  blind=i===routes.length-1&&!done
  container.innerHTML=`<section class="lp">
   <h2 class="caps" tabindex="-1" aria-describedby="lp-task">Night watch ${i+1} / ${routes.length} · ${q.title}</h2>
   <p id="lp-task">${q.line}</p>
   <div class="lp-layout">
   <div><h2>y = ${q.formula}</h2><div class="lp-chart">${chart(q,blind)}</div>
   <div class="lp-selection" aria-live="polite"></div></div>
   <div class="lp-desk">${done?`<div class="lp-tip">${q.why}</div>${button('next',i===5?'Collect badge':'Next route','gold')}`:
    `<output class="lp-val"></output>
    <input type="range" min="-3" max="3" step="0.5" value="0" aria-label="Set horizontal position x">
    <div class="lp-row">${button('mark','Place light')}${button('test','Check','gold')}</div>
    <div role="status" class="lp-tip">Move along the rail. Place one light at every x where y = 0, then check. You can check an empty rail.</div>
    <div class="lp-row">${button('hint','Clue','textbtn')}${button('clear','Clear lights','textbtn')}</div>`}
   </div></div></section>`
  draw()
  if(done){
   action('next').focus({preventScroll:true})
   action('next').onclick=()=>{
    if(i===routes.length-1){onComplete();return}
    i++;x=0;pins=new Set();done=false;scene()
    const heading=get('h2.caps')
    heading.focus({preventScroll:true})
    heading.scrollIntoView({block:'nearest'})
   }
   return
  }
  const move=next=>{
   if(next===x)return
   x=next
   draw()
   const tip=get('.lp-tip[data-probe]')
   if(tip){
    tip.removeAttribute('data-probe')
    tip.textContent='Only the cursor moved. Select a lit stop to remove its lantern.'
   }
  }
  get('input').oninput=e=>move(Number(e.target.value))
  const plot=get('svg')
  const locate=e=>{
   const local=new DOMPoint(e.clientX,e.clientY).matrixTransform(plot.getScreenCTM().inverse())
   move(Math.min(3,Math.max(-3,Math.round((local.x-184)/25)/2)))
  }
  plot.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   plot.setPointerCapture(e.pointerId)
   locate(e)
  }
  plot.onpointermove=e=>{if(plot.hasPointerCapture(e.pointerId))locate(e)}
  action('mark').onclick=()=>{
   if(pins.has(x))pins.delete(x)
   else{pins.add(x);sound([440+(x+3)*50])}
   draw()
   message('Check your lights or move to another stop. Select a lit stop again to remove it.')
  }
  action('clear').onclick=()=>{pins.clear();draw();message('All lights removed. Check the empty rail or start placing lights again.')}
  action('hint').onclick=()=>message(q.clue)
  action('test').onclick=()=>{
   const wrong=[...pins].find(n=>q.f(n)!==0)
   if(wrong!==undefined){
    x=wrong;draw()
    message(x===0?'That’s the y-intercept. Here x is zero but y is '+fmt(q.f(x))+'. Look for y = 0.':
      'At x = '+fmt(x)+', y = '+fmt(q.f(x))+'. Remove that light and look for an output of 0.',true)
   }else if(grid.some(n=>q.f(n)===0&&!pins.has(n))){
    message(pins.size?'Those lights are right. Find the remaining contact or contacts.':'Check where the graph touches or crosses the gold rail. '+q.clue)
   }else if(i===4){
    done=true;scene();weigh()
   }else{
    done=true;scene();sound([523,659,784]);container.scrollIntoView({block:'nearest'})
   }
  }
 }
 scene()
 return ()=>container.replaceChildren()
}
