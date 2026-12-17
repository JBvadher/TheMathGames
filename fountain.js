// Horizontal distance x and height h are in metres. The fountain model
// h = 2x(4−x) is valid along the four-metre pool, 0 ≤ x ≤ 4.
const orders=[
 {h:6,line:'The duck booked a dancing fountain for the interval. Biscuit has the water. You have the instructions.',quip:'Two bells ring. Biscuit has already put in a request for earplugs.'},
 {h:8,line:'A solo for the smallest bell. The duck moves the rack up to the very top of the spray.',quip:'One perfect ping. The duck takes three bows.'},
 {h:10,line:'Biscuit lifts the rack higher. “I’d like the silent version of that song, please.”',quip:'The audience hears absolutely nothing. Biscuit demands an encore.'},
 {h:4,line:'The finale needs two bells. This time the holes in the rack are at exact square-root positions.',quip:'The last bell rings. The duck asks whether the square roots need watering.'}
]
const height=x=>2*x*(4-x)
const signed=n=>String(n).replace('-','−')
const radicals=['0','1','√2','√3','2']
const px=x=>55+62*x
const py=y=>205-17*y
const label=(x,y,text,color='#c6e2ff',size=14)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}" font-weight="900">${text}</text>`
const bell=(x,y)=>`<g transform="translate(${x} ${y})"><g class="fn-bell"><circle r="10" fill="#ffcc5b38"/><circle r="3.5" cy="4" fill="#ffab31"/><path d="M-10 2Q-7 0-7-5Q-7-12 0-12Q7-12 7-5Q7 0 10 2Z" fill="#ffd06a" stroke="#4a2a27" stroke-width="1.5"/><circle r="2.5" cy="-13" fill="#fff5da"/></g></g>`
function scene(h,visible,offset,won,half){
 const y=py(h)
 const points=offset===null?[]:half==='left'?[2-offset]:half==='right'?[2+offset]:offset===0?[2]:[2-offset,2+offset]
 const path=`M${px(0)} 205 Q${px(2)} ${py(16)} ${px(4)} 205`
 const desc=visible?'A water arc with its peak at (2, 8).':'The water is off. The pool spans x = 0 to x = 4.'
 const pins=half?' Only the right half of the rack is open. Bell at x = '+points[0].toFixed(3)+'.':points.length?' Bell positions at x = '+points.map(x=>Number(x.toFixed(3))).join(' and ')+'.':''
 return `<svg viewBox="0 0 360 250" role="img" aria-label="${desc} Rack at ${h} m.${pins}">
 <defs><linearGradient id="fn-water" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#71f1ed" stop-opacity=".33"/><stop offset="1" stop-color="#4ed4ed" stop-opacity=".03"/></linearGradient></defs>
 <rect width="360" height="250" rx="16" fill="#051936"/>
 ${Array.from({length:24},(_,i)=>`<circle cx="${(i*127)%348+5}" cy="${(i*i*43)%152+8}" r="${i%3===0?1.3:.75}" fill="#9fc5ff"/>`).join('')}
 <path d="M0 194L50 149L92 180L126 143L175 183L261 109L328 163L360 138V216H0Z" fill="#10325b"/>
 ${[0,2,4,6,8,10].map(n=>`<path d="M55 ${py(n)}h248" stroke="#365579" stroke-dasharray="3 4"/>`+label(29,py(n)+5,n)).join('')}
 ${[0,1,2,3,4].map(n=>`<path d="M${px(n)} 25V205" stroke="#355477" stroke-dasharray="3 4"/>`+label(px(n),236,n)).join('')}
 ${label(36,18,'h (m)')}${label(337,236,'x (m)')}
 <path d="M43 206H316L300 217H59Z" fill="#397a9d"/><path d="M47 206H312" stroke="#98dcfa" stroke-width="4"/>
 <path d="M48 205V${y}H310V205" fill="none" stroke="#ae7d50" stroke-width="5"/>
 <path d="M47 ${y}H310" stroke="#ffce65" stroke-width="3"/>
 ${label(335,y+5,h+' m','#ffce65',13)}
 ${visible?`<path d="${path}Z" fill="url(#fn-water)"/><path d="${path}" fill="none" stroke="#3ad8e2" stroke-width="7"/><path class="fn-spray" d="${path}" fill="none" stroke="#e1faff" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 12"/>`:label(180,175,'Pump on standby','#ffefc4')}
 ${half?`<rect x="55" y="${y-16}" width="124" height="32" fill="#692e47" stroke="#fb9b85" rx="5"/>${label(117,y+5,'CLOSED','#fff2c2',13)}`:''}
 ${points.map(x=>`<path d="M${px(x)} ${y}V205" stroke="#ffd465" stroke-width="2" stroke-dasharray="5 4"/>${bell(px(x),y)}`).join('')}
 ${won&&points.length?points.map(x=>`<circle cx="${px(x)}" cy="${y}" r="14" fill="none" stroke="#ffda70" stroke-width="2"/>`).join(''):''}
 </svg>`
}
const solution=h=>{
 const d=64-8*h
 if(d<0)return `D = ${signed(d)}. No real x can reach the rack. The spray rises only to 8 m.`
 if(!d)return 'D = 0. The two roots coincide at x = 8 ÷ 4 = 2 m. Fit one bell.'
 if(h===6)return 'D = 16. The two roots are (8 ± 4) ÷ 4, giving x = 1 m and x = 3 m. Both are inside the pool.'
 return 'D = 32. Since √32 = 4√2, the roots are (8 ± 4√2) ÷ 4 = 2 ± √2 m. Both fit the pool. Check either one in 2x(4 − x) to get 2(2 + √2)(2 − √2) = 4.'
}
export function mount(container,onComplete,visit=0,sound=()=>{}){
 let half='',index=0,phase='build',tiles=[],selected=null,bells=null,offset=0,msg=''
 const click=(id,copy,pressed=false,cls='')=>`<button data-fn="${id}" type="button" class="${cls}" ${pressed?'aria-pressed="true"':''}>${copy}</button>`
 function paint(focus=''){
  const {h,line,quip}=orders[index],D=64-8*h,goal=D<0?0:D===0?1:2,won=phase==='won'
  const visible=won||phase==='tune'||phase==='solo'
  const distance=visible&&goal?Math.sqrt(offset):null
  const equation='2x² − 8x + '+h+' = 0'
  const tileset=['2','x','4 − x','4 + x','x²']
  const btns=(items,sel)=>items.map((v,i)=>click('op'+i,v,sel===i)).join('')
  let controls='',instruction='',tip=''
  if(phase==='build'){
   instruction='The jet spans 4 m. At distance x from the left, its height equals twice the product of the distances to the two ends. Build the height rule.'
   tip='Use 2, then x, then the remaining distance 4 − x. The three factors can go in any order.'
   controls=`<div class="fn-equation">h = ${[0,1,2].map(i=>tiles[i]===undefined?'□':'('+tileset[tiles[i]]+')').join(' × ')}</div>
    <div class="fn-tools">${tileset.map((v,i)=>!tiles.includes(i)?click('tile'+i,v):'').join('')}${tiles.length?click('undo','Undo'):''}</div>`
  }else if(phase==='expand'){
   instruction='The rack is 6 m high. Expand 2x(4 − x) = 6, then move the terms so x² has a positive coefficient. Fit the missing middle term.'
   tip='The product is 8x − 2x². Subtract this from both sides to get 2x² − 8x + 6 = 0.'
   const middle=['+ 8x','− 4x','− 8x','+ 4x']
   controls=`<div class="fn-equation">2x² ${middle[selected]??'□'} + 6 = 0</div><div class="fn-tools">${btns(middle,selected)}</div>`
  }else if(phase==='predict'){
   instruction='Before we turn on the pump, calculate D = b² − 4ac. How many different spots on the rack will the water hit?'
   tip=`Use a = 2, b = −8 and c = ${h}. D = 64 − 8 × ${h} = ${signed(D)}. Positive means two hits, zero means one, negative means none.`
   controls=`<div class="fn-equation">${equation}</div>
    <div class="fn-tools"><label for="fn-d">D = </label><input id="fn-d" type="number" step="1" autocomplete="off" value="${selected??''}" placeholder="?">${click('flip','± sign')}</div>
    <div class="fn-tools">${btns(['No hits','One hit','Two hits'],bells)}</div>`
  }else if(phase==='tune'){
   instruction='Mount both bells the same distance from the centre. Pick the exact distance so each bell touches the jet.'
   tip=`The formula gives x = (8 ± √${D}) ÷ 4. The distance on each side of 2 is √${D} ÷ 4 = ${h===6?'1':'√2'}.`
   controls=`<div class="fn-equation">x = (8 ± √${D}) ÷ 4</div>
    <strong>x = 2 ± ${radicals[offset]} m</strong><div class="fn-tools">${btns(radicals,offset)}</div>`
  }else if(phase==='solo'){
   instruction='Both roots fit the pool. Now the duck closes the left half for a solo. Move the remaining bell to a position where 2 < x ≤ 4.'
   controls=click('move',half==='left'?'Move right →':'← Move left')+'<div class="fn-equation">x = 2 '+(half==='left'?'−':'+')+' √2 m</div>'
   tip='2 − √2 is less than 2. The plus sign puts you on the open half.'
  }else{
   instruction=solution(h)+(half?' Only 2 + √2 meets the new restriction.':'')
   controls=`<p class="fn-joke">${quip}</p>`
  }
  container.innerHTML=`<section class="fn">
   <div class="caps">Fountain cue ${index+1} / 4 · ${h} m rack</div>
   <p>${line}</p>
   <div class="fn-grid">
   ${scene(h,visible,distance,won,half)}
   <div class="fn-desk">
   <div class="fn-ask">${instruction}</div>
   ${controls}
   <div role="status" tabindex="-1" class="fn-note">${msg}</div>
   <div class="fn-tools">${won?click('next',index===3?'Finish the show':'Next cue',false,'gold'):click('hint','Clue')+click('check',phase==='predict'?'Start pump':phase==='tune'?'Ring bells':phase==='solo'?'Play solo':'Check',false,'gold')}</div>
   </div></div></section>`
  const get=id=>container.querySelector('[data-fn="'+id+'"]')
  const field=container.querySelector('input')
  if(field){
   field.oninput=()=>{selected=field.value===''?null:field.valueAsNumber}
   field.onkeydown=e=>{if(e.key==='Enter')get('check').click()}
  }
  if(focus){
   const node=get(focus)||container.querySelector('.fn-note')
   node.focus({preventScroll:true})
   if(node.getBoundingClientRect().bottom>innerHeight)node.scrollIntoView({block:'nearest'})
  }
  for(const b of container.querySelectorAll('[data-fn]'))b.onclick=()=>{
   const id=b.dataset.fn,was=phase
   msg=''
   if(id==='next'){
    if(index===3){onComplete();return}
    index++;selected=null;bells=null;offset=0;phase='predict'
   }else if(id==='hint')msg=tip
   else if(id==='undo')tiles.pop()
   else if(id.startsWith('tile')){
    if(tiles.length<3)tiles.push(+id.slice(4))
    else msg='All three spaces are full. Undo a tile to replace it.'
   }else if(id==='move')half=half==='left'?'right':'left'
   else if(id==='flip'){
    if(selected===null||!selected)msg='Enter the size of D first, then change its sign.'
    else selected=-selected
   }else if(id.startsWith('op')){
    const op=+id.slice(2)
    if(phase==='predict')bells=op
    else if(phase==='tune')offset=op
    else selected=op
   }else if(id==='check'){
    if(phase==='build'){
     if(tiles.length===3&&tiles.every(n=>n<3))phase='expand'
     else msg='Measure from both ends. The two distances must add up to 4. Use Undo to revise a factor.'
    }else if(phase==='expand'){
     if(selected===2){phase='predict';selected=null}
     else msg='Multiply 2x by both terms, then reverse the signs when moving them across the equals sign.'
    }else if(phase==='predict'){
     if(selected!==D)msg='Check D. Squaring −8 gives 64, then subtract 4 × 2 × '+h+'.'
     else if(bells!==goal)msg='D is correct. Think of zero as one repeated root, and a negative value as no real roots.'
     else phase=goal===2?'tune':'won'
    }else if(phase==='solo'){
     if(half==='right')phase='won'
     else msg='That position solves the equation, but it is in the closed half.'
    }else if(phase==='tune'){
     if(offset*16===D){
      if(index===3){phase='solo';half='left';sound([523,784])}
      else phase='won'
     }
     else msg='Here the water reaches '+Math.round(height(2+Math.sqrt(offset)))+' m. Move the bells '+(offset*16>D?'closer to':'farther from')+' the centre.'
    }
   }
   if(phase==='won'&&was!==phase&&goal>0)sound(goal===1?[659]:half?[1047]:[523,784])
   paint(phase!==was?(phase==='won'?'next':'status'):id)
   if(phase!==was)container.scrollIntoView({block:'nearest'})
  }
 }
 paint()
 return ()=>container.replaceChildren()
}
