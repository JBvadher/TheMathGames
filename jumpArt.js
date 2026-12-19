// One screen unit along x is fixed for tapping. The vertical scale fits
// both the jump and a laser one unit above it in the same patch of sky.
const X=x=>160+26*x
const Y=(y,h)=>180-y*108/h
const height=(x,h,m)=>h-(x-m)**2
const position=(x,h,m)=>`translate(${X(x)} ${Y(height(x,h,m),h)})`
const signed=n=>String(n).replace('-','−')
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
let sceneId=0

const stars=repeat(33,i=>{
 const x=8+(i*97)%305,y=35+(i*i*13)%94
 return i%6?`<circle cx="${x}" cy="${y}" r="1"/>`:
  `<path d="M${x} ${y-4}l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>`
})
const city=repeat(14,i=>{
 const x=i*24,y=110+((i+2)*19)%41
 return `<path d="M${x} 180V${y}h22V180" fill="#2f255c"/>
 <path d="M${x+10} ${y}v-8m0 9h8" stroke="#2f255c" stroke-width="2"/>`
})+repeat(10,i=>{
 const x=i*33-8,y=137+((i+1)*17)%32
 return `<path d="M${x} 180V${y}h31V180" fill="#13173d"/>
 <path d="M${x-1} ${y}h33" stroke="#392b69" stroke-width="3"/>
 <path d="M${x+4} ${y+6}h5m4 0h5m4 0h5m-23 7h5m13 0h5" stroke="${i%2?'#885d95':'#3e7098'}" stroke-width="3"/>`
})
// The white point at Duck's feet is the point on the graph. Cape and
// wings turn around it, keeping the point on the trajectory throughout.
const hero=`<g class="jumpHero" stroke="#251345" stroke-width="1.4" stroke-linejoin="round">
 <g class="jumpCape">
 <path fill="#fb3d79" d="M3-17Q-8-27-26-22L-20-17L-25-10Q-16-12-11-8Q-8-6-2-9Z"/>
 <path fill="#ff9995" stroke="none" d="M-21-21Q-12-23-4-18L-19-19Z"/></g>
 <path fill="#ff8b40" d="M-5-9L-8-5L-3-3L2-6L5-7L8-3L2-2L0-5Z"/>
 <path fill="#ffd64a" d="M-10-13L-16-17Q-17-5-5-5Q9-5 10-14Q19-22 11-30Q8-34 3-33L-1-36L-2-32L-7-33L-4-29Q-8-24-5-18Z"/>
 <path fill="#ff993a" d="M-3-15Q-6-12-11-13Q-8-6 1-10Q4-12 2-15"/>
 <path fill="#ff4873" d="M-6-18Q2-15 10-18L9-14Q2-11-6-15Z"/>
 <path d="M-6-24L14-28Q14-19 8-20L4-22Q-2-17-6-24Z" fill="#4148a4"/>
 <ellipse cx="7" cy="-24" rx="3" ry="3.6" fill="white" stroke="none"/>
 <circle cx="8" cy="-24" r="1.8" fill="#151338" stroke="none"/>
 <path fill="#ff8732" d="M10-22L20-22Q18-16 10-18L8-20Z"/>
 <path d="M11-20h6" stroke="#9a4227" stroke-width=".9"/>
 </g><circle r="3.6" fill="#fff" stroke="#211737" stroke-width="1.5"/>`
function mark(x,y,twice){
 return `<g class="jumpContact${twice?' jumpDouble':''}" transform="translate(${X(x)} ${y})">
 <path d="M0 8V${184-y}" stroke="#fff1f4" stroke-width="1.7" stroke-dasharray="3 3"/>
 ${twice?'<circle r="11" stroke="#fff6bc" stroke-width="2" fill="none"/>':''}
 <path d="M0-8L8 0L0 8L-8 0Z" fill="#ff487b" stroke="#fff" stroke-width="2"/>
 </g>`
}
function description(h,m,beam,x,show){
 const y=x===null?null:height(x,h,m)
 const info=x===null?'':` Selected x = ${x}, y = ${y}${y<0?', below the street':''}.`
 const equation=m?`(x ${m<0?'plus':'minus'} ${Math.abs(m)}) squared`:'x squared'
 const count=beam>h?'No contacts':beam===h?'One contact':'Two contacts'
 return `Duck’s jump. Height y = ${h} minus ${equation}. Horizontal position x runs from −5 to 5. Street at y = 0. Green camera line at y = ${beam}.${info}${show?' '+count+' with the camera line.':''}`
}
export function jumpArt({h,m,beam,x=null,show=false}){
 const gradient='jumpSky'+sceneId++
 const radius=Math.sqrt(h),start=m-radius,end=m+radius
 const low=x!==null&&height(x,h,m)<0
 const at=x===null||low?start:x
 const y=Y(beam,h),gap=Math.sqrt(Math.max(0,h-beam))
 const hits=!show||beam>h?[]:beam===h?[m]:[m-gap,m+gap]
 const grid=repeat(11,i=>{
  const px=X(i-5)
  return `<path d="M${px} 37V180" stroke="${i===5?'#bfceff':'#ccd0ff'}" stroke-width="${i===5?1.6:1}" opacity="${i===5?.86:.24}" stroke-dasharray="${i===5?'none':'3 4'}"/>
  <path d="M${px} 180v8" stroke="#ffd872" stroke-width="2"/>`
 })
 const ticks=repeat(11,i=>{
  const n=i-5,chosen=n===x
  return `${chosen?`<rect x="${X(n)-12}" y="190" width="24" height="23" rx="6" fill="#ffe57f"/>`:''}
   <text x="${X(n)}" y="208" fill="${chosen?'#222045':'#fff6eb'}">${signed(n)}</text>`
 })
 // For a symmetric quadratic Bézier the apex sits halfway between
 // the endpoints' height and the control point's height.
 return `<svg class="jumpArt" viewBox="0 0 320 235" role="img" aria-label="${description(h,m,beam,x,show)}">
 <defs><linearGradient id="${gradient}" x2="0" y2="1">
 <stop stop-color="#151a48"/><stop offset=".56" stop-color="#482c72"/><stop offset="1" stop-color="#e46380"/>
 </linearGradient></defs>
 <rect width="320" height="235" fill="#0b1436"/>
 <rect width="320" height="180" fill="url(#${gradient})"/>
 <g fill="#eff8ff" opacity=".7">${stars}</g>
 <circle cx="270" cy="61" r="20" fill="#ffdcac" opacity=".12"/>
 <path d="M275 48A14 14 0 1 0 284 67A14 14 0 0 1 275 48Z" fill="#ffe6bc"/>
 ${city}
 <g font-size="16" font-weight="900">
 <path d="M17 16h20" stroke="#61ffbc" stroke-width="3"/>
 <text x="43" y="21" fill="#89ffd6">Camera y = ${beam}</text>
 <path d="M173 16h20" stroke="#ffce56" stroke-width="4"/>
 <text x="199" y="21" fill="#ffe288">Street y = 0</text>
 </g>
 ${grid}
 <path d="M155 40L160 31L165 40Z" fill="#bfceff"/>
 <text x="168" y="40" fill="#bfceff" font-weight="900" font-size="16">y</text>
 ${repeat(h,i=>`<path d="M157 ${Y(i+1,h)}h6" stroke="#bfceff" stroke-width="1.6"/>`)}
 <path class="jumpArc" d="M${X(start)} 180Q${X(m)} -36 ${X(end)} 180" fill="none" stroke="#ff9dbf" stroke-width="4"/>
 <path d="M6 180H312" stroke="#ffce56" stroke-width="6"/>
 <path d="M307 174L318 180L307 186Z" fill="#ffce56"/>
 <g class="jumpBeam" transform="translate(0 ${y})">
 <path d="M6 0H312" stroke="#44ffb8" stroke-width="8" opacity=".22"/>
 <path d="M6 0H312" stroke="#6bffc4" stroke-width="2.5"/>
 </g>
 ${hits.map(v=>mark(v,y,beam===h)).join('')}
 ${low?`<path d="M${X(x)} 157v24m-7-7 7 8 7-8" stroke="#ffe57f" stroke-width="3" fill="none"/>`:''}
 ${x!==null&&!low?`<path d="M${X(x)} ${Y(height(x,h,m),h)}V187" stroke="#ffe57f" stroke-width="2" stroke-dasharray="4 3"/>`:''}
 <g class="jumpDuck" transform="${position(at,h,m)}">${hero}</g>
 <g text-anchor="middle" font-size="17" font-weight="900">${ticks}
 <text x="160" y="229" font-size="15" fill="#ccd9ff">x position</text></g>
 </svg>`
}

const flights=new WeakMap()
export function fly(svg,{h,m}){
 const duck=svg?.querySelector('.jumpDuck')
 if(!duck)return
 const hero=duck.querySelector('.jumpHero'),cape=duck.querySelector('.jumpCape')
 const start=performance.now(),radius=Math.sqrt(h)
 const still=()=>svg.closest('.still')||matchMedia('(prefers-reduced-motion: reduce)').matches
 cancelAnimationFrame(flights.get(svg))
 function frame(now){
  if(!svg.isConnected)return
  const t=still()?1:Math.max(0,Math.min(1,(now-start)/1500))
  const x=m+(2*t-1)*radius
  duck.setAttribute('transform',position(x,h,m))
  hero.setAttribute('transform',`rotate(${-19*Math.sin(2*Math.PI*t)})`)
  cape.setAttribute('transform',`rotate(${10*Math.sin(8*Math.PI*t)} -3 -16)`)
  if(t<1)flights.set(svg,requestAnimationFrame(frame))
  else flights.delete(svg)
 }
 frame(start)
}

// Keep the result of the director's choice visible before switching rooftops.
export function poster(prank){
 const title=prank?'Where’s Duck?':'Superduck'
 return `<svg class="jumpPoster" viewBox="0 0 320 108" role="img"
 aria-label="Your poster, ${title}. ${prank?'An empty night sky.':'A close-up of Duck in a red cape.'}">
 <rect x="3" y="3" width="314" height="102" rx="12" fill="#352262" stroke="#ffcf78" stroke-width="5"/>
 <svg x="7" y="7" width="306" height="94" overflow="hidden">
 <g fill="#f1d5ff" transform="translate(0 -36)">${stars}</g>
 <circle cx="59" cy="42" r="38" fill="#ffe9a6" opacity=".2"/>
 <circle cx="59" cy="42" r="30" fill="#ffe9a6"/>
 ${prank?'':`<g transform="translate(61 114) scale(3.05)">${hero}</g>`}
 </svg>
 <g text-anchor="middle" font-weight="900">
 <text x="215" y="33" fill="#ffcff5" font-size="13" letter-spacing="2">A BISCUIT FILM</text>
 <text x="215" y="64" fill="#ffe397" font-size="23">${title}</text>
 <text x="215" y="86" fill="#fff" font-size="14">${prank?'Starring the moon':'One take. One beak.'}</text>
 </g></svg>`
}
