// The horizontal ruler never moves. Fit the vertical scale to the vertex
// and Duck, including the high ends of a steep ramp. Keep y = 0 in view.
const X=x=>150+24*x
const value=(x,{m,k,h})=>k*(x-m)**2+h
function geometry(x,ramp){
 const y=value(x,ramp),top=Math.max(7,y)
 const unit=Math.min(11,125/(top+Math.max(2,-ramp.h)))
 const Y=v=>46+(top-v)*unit
 const height=u=>Y(value(u,ramp))
 // Quadratic Bézier with linear x and exact endpoint and midpoint heights.
 const a=height(-5.5),b=height(5.5)
 const tilt=Math.atan(-2*ramp.k*(x-ramp.m)*unit/24)*180/Math.PI
 return {
  // Keep the two bright strokes apart when the vertex misses the beam.
  ink:ramp.h===0?1:Math.max(.6,Math.min(1,unit*Math.abs(ramp.h)/5)),
  path:`M18 ${a} Q150 ${2*height(0)-(a+b)/2} 282 ${b}`,
  duck:`translate(${X(x)} ${Y(y)})`,
  board:`rotate(${tilt})`,
  laser:`translate(0 ${Y(0)})`,
  guide:`M${X(x)} ${Y(y)}V181`
 }
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const skyline=repeat(16,i=>{
 const x=i*19,h=17+(i*17)%44
 return `<path d="M${x} 177v-${h}h17v${h}" fill="#081334"/>
 <path d="M${x+3} ${184-h}h4m3 0h4m-11 7h4" stroke="${i%3?'#884c87':'#347999'}" stroke-width="2"/>`
})
const sky=repeat(27,i=>`<circle cx="${(i*71)%300}" cy="${(i*i*31)%111}" r="${i%3?.9:1.4}" fill="#a4c7ff" opacity=".65"/>`)
const duck=`<path d="M-8 -19Q-16 -26 -24 -22L-19 -19L-24 -16L-10 -13Z" fill="#ff6599"/>
 <path d="M-14 -17L-17 -21Q-23 -6 -3 -6Q12 -4 11 -18Q16 -30 3 -32Q-9 -32 -9 -21Z" fill="#ffdc56" stroke="#271644" stroke-width="1.5"/>
 <path d="M-10 -17Q-16 -9 -4 -10Q2 -12 0 -17" fill="#ffad32"/>
 <path d="M7 -21L18 -20Q17 -16 9 -16L6 -18Z" fill="#ff863d" stroke="#4c2148"/>
 <path d="M-11 -24Q-12 -39 3 -39Q15 -39 15 -26L-11 -23Z" fill="#8ff8f4" stroke="#251844" stroke-width="1.5"/>
 <path d="M-4 -37Q6 -39 6 -26L1 -25Q1 -33 -4 -37" fill="#1974ab"/>
 <path d="M-11 -25L16 -27L15 -23Q13 -18 9 -22L7 -24Q3 -16 -3 -22Z" fill="#191236"/>
 <path d="M-1 -22L2 -25M10 -23L12 -25" stroke="#fff" stroke-width="1.5"/>
 <path d="M-18 -8Q-16 -5 -12 -5H12Q16 -5 18 -8" fill="none" stroke="#321741" stroke-width="6" stroke-linecap="round"/>
 <path d="M-18 -8Q-16 -5 -12 -5H12Q16 -5 18 -8" fill="none" stroke="#ff5996" stroke-width="3" stroke-linecap="round"/>
 <g fill="#b2ffff" stroke="#241436" stroke-width="1.5"><circle cx="-10" cy="-2.5" r="2.7"/><circle cx="10" cy="-2.5" r="2.7"/></g>`
function marker(root,double){
 const x=X(root)
 return `<g transform="translate(${x} 0)">
 <path d="M0 6V175" stroke="#ff83cf" stroke-width="1.5" stroke-dasharray="3 4" opacity=".86"/>
 <circle class="skHalo" r="11" fill="#ff52bb" opacity=".48"/>
 ${double?'<circle r="10" fill="none" stroke="#ffe979" stroke-width="2"/>':''}
 <circle class="skContact${double?' skDouble':''}" r="6" fill="#ff65bb" stroke="#fff5df" stroke-width="2"/>
 </g>`
}
function contacts({m,k,h}){
 const distance=Math.sqrt(Math.abs(h)/k)
 const roots=h>0?[]:h===0?[m]:[m-distance,m+distance]
 return roots.filter(u=>u>=-5&&u<=5).map(root=>marker(root,h===0)).join('')
}
function target(n){
 return `<g class="skTarget" transform="translate(${X(n)} 0)">
 <path d="M0 -14L12 0L0 14L-12 0Z" fill="none" stroke="#492246" stroke-width="5"/>
 <path d="M0 -14L12 0L0 14L-12 0Z" fill="none" stroke="#ffd14f" stroke-width="3"/>
 </g>`
}
export function skateArt({m,k,h,x,targets=[]}){
 const g=geometry(x,{m,k,h})
 const label=h>0?'No contacts':h===0?'One contact at a repeated zero':'Two contacts'
 const ticks=repeat(11,i=>{
  const n=i-5,u=X(n)
  return `<path d="M${u} 22V180" stroke="${n?'#839bdc4a':'#b3cfff'}" stroke-width="${n?1:1.8}" stroke-dasharray="${n?'3 5':'none'}"/>`
 })
 const numbers=repeat(11,i=>`<text x="${X(i-5)}" y="201" fill="${i-5===x?'#ffdd74':'#edf3ff'}">${String(i-5).replace('-','−')}</text>`)
 return `<svg class="skArt" viewBox="0 0 300 209" role="img"
 aria-label="Duck at x = ${x}, y = ${value(x,{m,k,h})}. ${label} with the laser at y = 0. ${targets.length?'Targets at '+targets.join(' and ')+'. ':''}The vertical scale adjusts to keep Duck in view.">
 <rect width="300" height="209" rx="15" fill="#171940"/>
 <rect y="64" width="300" height="113" fill="#452461" opacity=".45"/>
 <rect y="110" width="300" height="67" fill="#7b3164" opacity=".45"/>
 ${sky}${skyline}${ticks}
 <g fill="#b3cfff" font-size="15" font-weight="900">
 <path d="M145 24L150 17L155 24Z" fill="#b3cfff"/><text x="157" y="20">y</text></g>
 <svg width="300" height="177" overflow="hidden">
 <path class="skTrack" d="${g.path}" stroke="#ffe194" fill="none" stroke-width="${3.5*g.ink}"/>
 </svg>
 <path class="skGuide" d="${g.guide}" stroke="#ffda71" stroke-width="2" stroke-dasharray="3 3"/>
 <svg width="300" height="183" overflow="hidden"><g class="skLaser" transform="${g.laser}">
 <path class="skGlow" d="M7 0H293" stroke="#46f7e6" stroke-width="${9*g.ink}" opacity=".25"/>
 <path class="skBeam" d="M7 0H293" stroke="#8effef" stroke-width="${2.5*g.ink}"/>
 <text x="5" y="-6" font-size="16" font-weight="900" fill="#8effef">0</text>
 <text x="284" y="-6" font-size="16" font-weight="900" fill="#8effef">x</text>
 <g class="skContacts">${contacts({m,k,h})}</g>
 ${targets.map(target).join('')}</g></svg>
 <g class="skDuck" transform="${g.duck}"><g class="skBoard" transform="${g.board}">${duck}</g>
 <circle r="3.4" fill="#fff" stroke="#372044" stroke-width="1.2"/></g>
 <g text-anchor="middle" font-size="17" font-weight="950">${numbers}</g>
 </svg>`
}

// Called immediately after a new SVG is inserted on an x change.
// Use the same quadratic for every frame, even when the camera follows Duck.
export function moveDuck(svg,from,to,ramp){
 animate(svg,from,to,ramp,false)
}
export function liftTrack(svg,fromH,toH,ramp){
 animate(svg,fromH,toH,ramp,true)
}
function animate(svg,from,to,ramp,lifting){
 if(!svg||from===to||!Number.isFinite(from)||!Number.isFinite(to))return
 const still=()=>svg.closest('.still')||matchMedia('(prefers-reduced-motion: reduce)').matches
 if(still())return
 const track=svg.querySelector('.skTrack'),laser=svg.querySelector('.skLaser')
 const rider=svg.querySelector('.skDuck'),board=svg.querySelector('.skBoard'),guide=svg.querySelector('.skGuide')
 const beam=svg.querySelector('.skBeam'),glow=svg.querySelector('.skGlow')
 const markers=svg.querySelector('.skContacts')
 const start=performance.now()
 const duration=lifting?730:180+25*Math.abs(to-from)
 function frame(now){
  if(!svg.isConnected)return
  const t=still()?1:Math.max(0,Math.min(1,(now-start)/duration))
  const at=t===1?to:from+(to-from)*t*(2-t)
  const g=lifting?geometry(ramp.x,{...ramp,h:at}):geometry(at,ramp)
  if(lifting)markers.innerHTML=contacts({...ramp,h:at})
  rider.setAttribute('transform',g.duck)
  board.setAttribute('transform',g.board)
  track.setAttribute('d',g.path)
  track.setAttribute('stroke-width',3.5*g.ink)
  beam.setAttribute('stroke-width',2.5*g.ink)
  glow.setAttribute('stroke-width',9*g.ink)
  laser.setAttribute('transform',g.laser)
  guide.setAttribute('d',g.guide)
  if(t<1)requestAnimationFrame(frame)
 }
 frame(start)
}
