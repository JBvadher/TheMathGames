// A sensor at y=0 and a beam at height h both give x² − 2mx + k = 0.
// m is the midpoint of the swim (2) or the arch (3). The three settings
// in each scene keep every real solution within its illustrated domain.
function model(stage,level){
 const jet=stage===3,m=jet?3:2
 if(level==null)return {jet,level,roots:[]}
 const d=4*(m*m-level)
 const roots=d<0?[]:d===0?[m]:[m-Math.sqrt(d)/2,m+Math.sqrt(d)/2]
 const count=roots.length
 const description=jet?
  ['Too high. The beam misses by a metre. Excellent lighting for thin air.','Exactly! At the top, x = 3 m. The beam just touches the jet.','Too low. It hits the jet on the way up at x = 2 m and on the way down at x = 4 m.']:
  ['The lowest point is 1 unit above the sensor. No real roots.','One touch at x = 2. Both factors are (x − 2).','The dot crosses at x = 1 and x = 3. Two different roots.']
 const value=String(d).replace('-','−')
 const feedback=count+(count===1?' contact':' contacts')+' · D = '+value
 const calculation=(4*m*m)+' − 4 × '+level+' = '+value
 return {jet,level,roots,feedback,calculation,why:description[count]}
}
const label=(x,y,value,fill='#f4f7ff',size=27)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${fill};font-size:${size}px;font-weight:700">${value}</text>`
const gold='#ffcf65',mint='#68f7d6',blue='#abcce7'
const row=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')

function guides({jet,level,roots}){
 const middle=jet?3:2
 const X=x=>320+(x-middle)*(jet?76:106)
 const y=jet?294-23*level:230
 const ticks=row(2*middle+1,i=>
  `<path d="M${X(i)} 294v10" stroke="${blue}" stroke-width="2"/>`+
  label(X(i),336,i,roots.includes(i)?gold:blue))
 const axis=`<path d="M72 294H568" stroke="${blue}" stroke-width="2"/>`+ticks+label(601,335,jet?'m':'x',blue,24)
 if(level==null)return axis
 return axis+`<path d="M69 ${y}H573" stroke="${gold}" stroke-width="12" opacity=".13"/>
  <path d="M69 ${y}H573" stroke="${gold}" stroke-width="4"/>
  <rect x="565" y="${y-13}" width="13" height="26" rx="4" fill="${gold}"/>`+
  label(35,y+8,jet?level+' m':'y=0',gold,23)+
  roots.map(x=>`<path d="M${X(x)} ${y}V294" stroke="${gold}" stroke-dasharray="5 6" stroke-width="3"/>
   ${jet?'':`<circle class="ping" cx="${X(x)}" cy="${y}" r="12" stroke="${gold}" stroke-width="4" fill="none" opacity="0" style="--when:${.35+1.25*x}s"/>`}
   <circle class="hit" cx="${X(x)}" cy="${y}" r="11" stroke="#15243a" stroke-width="4" fill="${gold}"/>`).join('')
}

function aquarium(state,stage){
 const start=230-30*state.level
 const equation=stage===0?'Follow the white dot':'y = x² − 4x + '+state.level
 // A quadratic Bézier with its control point twice the drop below
 // the ends is exactly the parabola traced by the tracking dot.
 const route=`M108 ${start}Q320 ${start+240} 532 ${start}`
 return label(320,32,equation)+
  `<rect x="62" y="45" width="516" height="249" rx="17" fill="#123b56"/>
   <path fill="#16536b" d="M76 45H562L577 58Q510 51 436 66T275 63T106 65L63 58Z"/>
   <path fill="#3b8b9b" opacity=".2" d="M153 45h60L113 294H67ZM227 45h25L160 294h-29ZM443 45h75L408 294h-56Z"/>
   <path d="M73 279q81 -35 150 1t148 -3t194 -4v21H73Z" fill="#0a263d"/>`+
  row(10,i=>`<circle cx="${105+i*49}" cy="${75+(i*67)%180}" r="${3+i%4}" stroke="#73c9d7" stroke-width="2" fill="none" opacity=".38"/>`)+
  `<path d="${route}" fill="none" stroke="${mint}" stroke-width="5" stroke-dasharray="${stage? 'none':'10 9'}"/>`+
  guides(stage?state:{...state,roots:[]})+
  `<g transform="translate(108 ${start})"><g class="swimAcross"><g class="swimDown">
    <path d="M-23 0l-21 -17v34Z" fill="#f58a68" stroke="#172537" stroke-width="3"/>
    <path d="M-14 -9l-1 -16q14 -2 25 13" fill="#ffb679"/>
    <ellipse rx="32" ry="18" fill="#fa996e" stroke="#10253c" stroke-width="3"/>
    <path d="M-29 -6Q-9 -25 21 -10Q-5 -14 -29 -6Z" fill="#ffdf99"/>
    <rect x="10" y="-10" width="19" height="16" rx="7" fill="#122039"/>
    <circle cx="21" cy="-3" r="3" fill="#72fff2"/>
    <circle r="9" stroke="#151d35" stroke-width="4" fill="white"/>
   </g></g></g>`
}

function fountain(state){
 return label(320,33,'y = 6x − x²')+
  `<rect x="62" y="45" width="516" height="249" rx="17" fill="#182b50"/>`+
  row(17,i=>{
   const y=179+(31*i)%73,x=66+30*i
   return `<path d="M${x} 290V${y}h27V290" fill="#0e1c39"/>
    <path d="M${x+7} ${y+10}v38m12 -38v19" stroke="#f9cd7e" stroke-width="4" stroke-dasharray="5 7" opacity=".52"/>`
  })+
  `<rect x="59" y="278" width="522" height="16" rx="7" fill="#217e9a"/>
   <path d="M92 294Q320 -120 548 294" stroke="#62e3ff" stroke-width="15" opacity=".23" fill="none"/>
   <path d="M92 294Q320 -120 548 294" stroke="#72dffe" stroke-width="6" fill="none"/>
   <path class="waterFlow" d="M92 294Q320 -120 548 294" stroke="white" stroke-dasharray="8 22" stroke-linecap="round" stroke-width="5" fill="none"/>`+guides(state)
}
export function contactScene(stage,level=stage===3?null:stage===2?4:3){
 const state=model(stage,level)
 return state.jet?fountain(state):aquarium(state,stage)
}
export function contactControls(stage){
 const jet=stage===3
 return `<section id="contactLab" aria-label="${jet?'Choose a beam height':'Adjust the path'}">
  <p>${jet?'Which height gives one touch?':'Change the last number, c'}</p>
  <div>${(jet?[8,9,10]:[3,4,5]).map(n=>`<button data-level="${n}" aria-pressed="${n===4}">${jet?n+' m':'c = '+n}</button>`).join('')}</div>
  <output aria-live="polite"></output></section>`
}
export function bindContacts(stage){
 const lab=document.querySelector('#contactLab'),out=lab.querySelector('output')
 const buttons=lab.querySelectorAll('button')
 function select(level){
  const {jet,feedback,calculation,why,roots}=model(stage,level)
  lab.classList.toggle('retry',jet&&roots.length!==1)
  const svg=document.querySelector('#picture svg')
  svg.innerHTML=contactScene(stage,level)
  svg.setAttribute('aria-label',(jet?'Beam height '+level+' m':'Fish path with c = '+level)+'. '+feedback+'. '+why)
  for(const b of buttons)b.setAttribute('aria-pressed',String(+b.dataset.level===level))
  out.innerHTML=`<strong>${feedback}</strong><span>${calculation}</span>${why}`
 }
 for(const b of buttons)b.onclick=()=>select(+b.dataset.level)
 if(stage===2)select(4)
}
