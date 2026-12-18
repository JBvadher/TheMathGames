// Whisker Bridge. All poses and captions share one clock. In still mode
// every shot waits for the reader at the end of its movement.
const shots=[
 {at:0,speaker:'Biscuit',line:'“Another holiday shift? Luna already works every night!”',alt:'Biscuit raises his stamp over an envelope already marked DENIED.'},
 {at:3450,speaker:'Luna’s letter',line:'“Dear Biscuit, may I please have one night off?”',alt:'A letter slides out. The word OFF is underlined twice.'},
 {at:6900,speaker:'Biscuit',line:'“OFF? I thought you wanted to work ON holidays.”',alt:'Biscuit’s eyes widen. The stamp slips off his paw and bounces onto the desk.'},
 {at:10600,speaker:'Biscuit',line:'“I owe Luna an apology.” He counts the envelopes. “Fourteen apologies.”',alt:'Biscuit folds his ears and looks at a stack of rejected envelopes.'}
]
const duration=15100
// Hold on the open eyes, the underlined word, the comic beat and the pile.
const stills=[2100,5500,8000,12200]
const times=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const ink='#321c39'
const paw=`<g fill="currentColor"><path d="M-15 8Q-16 4-9-1Q0-14 9-1Q20 8 12 12Q9 14 0 11Q-14 15-15 8"/>
 <ellipse cx="-15" cy="-6" rx="4" ry="6" transform="rotate(-24 -15 -6)"/><ellipse cx="-5" cy="-13" rx="4" ry="6"/>
 <ellipse cx="6" cy="-13" rx="4" ry="6"/><ellipse cx="16" cy="-6" rx="4" ry="6" transform="rotate(24 16 -6)"/></g>`
function scene(){
 return `<svg viewBox="0 0 480 322" role="img" aria-label="${shots[0].alt}" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="br-sky" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#16254e"/><stop offset="1" stop-color="#6696cc"/></linearGradient>
 <linearGradient id="br-desk" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#d27744"/><stop offset="1" stop-color="#883745"/></linearGradient>
 <radialGradient id="br-fur" cy=".68" r=".67"><stop stop-color="#ffd481"/><stop offset=".64" stop-color="#ffac44"/><stop offset="1" stop-color="#dc5b2e"/></radialGradient>
 <linearGradient id="br-mail" x1="0" x2=".85" y1="0" y2="1"><stop stop-color="#fff9d1"/><stop offset="1" stop-color="#ffcd80"/></linearGradient>
 <clipPath id="br-pocket"><rect width="224" height="263"/></clipPath>
 </defs>
 <rect width="480" height="322" fill="#552e4a"/>
 <rect x="5" y="5" width="470" height="247" rx="32" stroke="#e4a061" stroke-width="7" fill="url(#br-sky)"/>
 ${times(47,i=>`<circle cx="${31+i*117%411}" cy="${18+i*i*37%125}" r="${.8+.4*(i%4)}" fill="#effaff"/>`)}
 ${[50,137,222,397].map((x,i)=>`<path transform="translate(${x} ${[66,36,94,41][i]})" d="M0-9 2-2 7 0 2 2 0 9-2 2-7 0-2-2Z" fill="#ffe59c"/>`).join('')}
 <path d="M9 181 107 91 180 149 260 66 335 140 405 91 471 153V228H9Z" fill="#305589"/>
 <path d="M70 125 107 91 147 123 119 113 105 121 99 109Z M213 114 260 66 303 109 259 95 249 105 246 93Z" fill="#9bbddc"/>
 <path d="M9 193 64 164 130 197 205 142 295 199 419 143 470 177V243H9Z" fill="#10315b"/>
 <path d="M9 209H470M9 131H470M9 206 75 131 141 206 207 131 273 206 339 131 405 206 471 131" fill="none" stroke="#152645" stroke-width="10"/>
 <path d="M9 126H470M9 204H470" stroke="#967185" stroke-width="3"/>
 ${times(7,i=>`<circle cx="${11+i*66}" cy="130" r="3" fill="#e3bc7e"/>`)}
 <path d="M0 219H480V260H0Z" fill="#72394a"/><path d="M0 220H480" stroke="#e9a363" stroke-width="8"/>
 <path d="M243 304Q220 211 288 168L400 178Q467 199 464 304" fill="#0f4d65" stroke="${ink}" stroke-width="6"/>
 <path d="M276 195 346 293 404 188" fill="#ffeabb"/><path d="M263 203Q313 222 342 215T419 193L402 226Q338 257 271 229Z" fill="#c12f39" stroke="#822238" stroke-width="3"/>
 <path d="M343 228 324 258 348 278 365 243Z" fill="#fa5544"/>
 <g data-part="head" stroke-linejoin="round" stroke-linecap="round">
 <g data-part="leftEar"><path d="M242 130Q225 69 240 29Q278 38 303 76" fill="#e67228" stroke="${ink}" stroke-width="6"/>
 <path d="M251 102Q240 69 247 47L287 79Z" fill="#ef8061"/></g>
 <g data-part="rightEar"><path d="M369 77Q421 22 439 29Q453 79 434 146" fill="#ea752b" stroke="${ink}" stroke-width="6"/>
 <path d="M392 79 430 46Q439 74 425 105Z" fill="#fa9672"/></g>
 <path d="M237 136Q243 55 332 55Q426 49 443 135L452 127 448 149 459 152Q446 203 371 216Q311 229 259 199Q228 183 220 154L232 151 221 132Z" fill="url(#br-fur)" stroke="${ink}" stroke-width="6"/>
 <path d="M241 157Q250 192 282 195Q302 152 329 153Q366 153 391 195Q426 186 440 159Q425 207 344 216Q265 219 241 157" fill="#ffe6ac"/>
 <g fill="#a74421"><path d="M233 150 265 159 236 162ZM241 171 269 171 246 180ZM442 146 412 155 439 158ZM437 168 404 169 432 178Z"/>
 <path d="M315 77 320 107 330 79 338 101 346 72 354 98 362 72Z"/></g>
 <g data-part="cap">
 <path d="M271 70 259 41Q256 26 321 20Q395 10 412 34L397 72Z" fill="#194268" stroke="${ink}" stroke-width="5"/>
 <path d="M271 56Q340 38 403 49L399 68 275 77Z" fill="#fdc95f"/>
 <path d="M262 72Q318 52 402 64Q389 88 329 88Q283 89 262 72Z" fill="#0b2847" stroke="${ink}" stroke-width="4"/>
 <circle cx="330" cy="48" r="21" fill="#ffdb80" stroke="#eb913b" stroke-width="4"/>
 <g transform="translate(330 50) scale(.74)" color="#973f26">${paw}</g></g>
 <g data-part="eyes">
 ${[290,374].map(x=>`<ellipse cx="${x}" cy="136" rx="26" ry="29" fill="#fff6d7" stroke="${ink}" stroke-width="4"/>
 <g data-part="pupil"><ellipse cx="${x}" cy="136" rx="14" ry="18" fill="#251935"/><circle cx="${x-3}" cy="127" r="5" fill="white"/><circle cx="${x+6}" cy="141" r="2.5" fill="#ffda91"/></g>`).join('')}</g>
 <path data-part="brows" d="M264 104Q279 92 301 100M361 99Q379 91 396 103" fill="none" stroke="#783320" stroke-width="7"/>
 <path d="M315 157Q331 149 345 157Q331 176 315 157" fill="#78343b"/>
 <path data-part="mouth" d="M311 174Q321 181 330 169Q338 181 349 174" stroke="${ink}" stroke-width="4" fill="none"/>
 <ellipse data-part="gasp" cx="330" cy="183" rx="11" ry="14" fill="${ink}"/>
 <path d="M279 169 218 161M275 177 224 188M390 168 456 157M392 177 457 186" fill="none" stroke="#fff1ad" stroke-width="3"/>
 </g>
 <rect y="261" width="480" height="61" fill="url(#br-desk)"/><path d="M0 262H480M0 310H480" stroke="#ffa35f" stroke-width="4"/>
 <g data-part="arm">
 <path d="M310 248Q275 258 251 218" fill="none" stroke="#132e51" stroke-width="43"/>
 <path d="M309 245Q283 252 255 217" fill="none" stroke="#227184" stroke-width="32"/>
 <ellipse cx="251" cy="211" rx="34" ry="28" fill="url(#br-fur)" stroke="${ink}" stroke-width="4"/>
 <path d="M234 215v10M246 214v12" stroke="#ae4f28" stroke-width="4" stroke-linecap="round"/></g>
 <ellipse cx="249" cy="295" rx="49" ry="8" fill="#551e3855"/>
 <g data-part="stamp">
 <path d="M233 231Q218 211 236 201Q266 192 268 213Q269 225 257 232L260 249H230Z" fill="#de3937" stroke="#632238" stroke-width="4"/>
 <path d="M232 216Q232 207 243 207" stroke="#ff8664" stroke-width="5" stroke-linecap="round" fill="none"/>
 <rect x="211" y="243" width="72" height="23" rx="6" fill="#ffb34f" stroke="#7c3030" stroke-width="4"/>
 <path d="M213 265H281" stroke="${ink}" stroke-width="8"/>
 </g>
 <g data-part="surprise" stroke="#ffdf6b" stroke-width="7" stroke-linecap="round"><path d="M193 74 209 88M185 103 203 107M215 60 226 77"/></g>
 <g data-part="stack">
 ${times(13,i=>`<g transform="translate(${321+(i%3)*4} ${276-i*5}) rotate(${i%2?-3:2})"><rect width="128" height="25" rx="3" fill="#ffdc91" stroke="#a85a35" stroke-width="3"/><path d="M1 3 64 17 127 3" fill="none" stroke="#c7884c" stroke-width="3"/><circle cx="64" cy="16" r="6" fill="#d94535"/></g>`)}
 </g>
 <g transform="rotate(-6 109 249)">
 <path d="M20 213 108 152 198 213V293H20Z" fill="#e79949" stroke="#864133" stroke-width="4"/>
 <g clip-path="url(#br-pocket)"><g data-part="letter">
 <rect x="28" y="69" width="162" height="190" rx="7" fill="url(#br-mail)" stroke="#ce8648" stroke-width="4"/>
 <text x="109" y="111" font-size="29" fill="#452445">ONE NIGHT</text>
 <text x="109" y="153" font-size="49" fill="#bd3934">OFF</text>
 <path d="M59 162H159M69 169H150" stroke="#ca4832" stroke-width="4" stroke-linecap="round"/>
 <path d="M86 180A20 20 0 1 0 111 206Q87 209 86 180" fill="#cc7931"/><text x="136" y="207" font-size="22" fill="#8d4c37">Luna</text>
 </g></g>
 <path d="M20 211 107 255 198 211V299H20Z" fill="#ffd481" stroke="#994631" stroke-width="4"/>
 <path d="M20 299 109 247 198 299" fill="url(#br-mail)" stroke="#d09148" stroke-width="4"/>
 <g transform="rotate(13 115 259)"><rect x="34" y="239" width="150" height="43" rx="8" stroke="#bd3833" stroke-width="4" fill="#ffdf9f"/>
 <text x="109" y="273" font-size="35" fill="#b93431">DENIED</text></g>
 </g>
 </svg>`
}
const clamp=n=>Math.min(1,Math.max(0,n))
const smooth=n=>clamp(n)**2*(3-2*clamp(n))
function animate(svg){
 const part=id=>svg.querySelector('[data-part="'+id+'"]')
 const head=part('head'),cap=part('cap'),eyes=part('eyes'),brows=part('brows'),mouth=part('mouth'),gasp=part('gasp')
 const pupils=[...svg.querySelectorAll('[data-part=pupil]')]
 const left=part('leftEar'),right=part('rightEar'),stamp=part('stamp'),arm=part('arm'),letter=part('letter'),stack=part('stack'),surprise=part('surprise')
 const pose=(node,value)=>{if(node.getAttribute('transform')!==value)node.setAttribute('transform',value)}
 return t=>{
  const read=smooth((t-3450)/650),shock=smooth((t-6900)/230),regret=smooth((t-10600)/720)
  const lift=smooth((t-180)/700),drop=clamp((t-7250)/410)
  const jump=Math.sin(Math.PI*shock),bounce=Math.sin(Math.PI*clamp((t-7660)/255))
  const sigh=Math.sin(Math.PI*clamp((t-11500)/1800))
  const blink=[1450,4860,6720,10900,13400].reduce((v,at)=>v+Math.max(0,1-Math.abs(t-at)/100),0)
  const tilt=-4*read+7*shock-10*regret
  pose(head,`translate(${6*shock} ${5*read-13*jump-6*shock+15*regret+3*sigh}) rotate(${tilt} 330 170)`)
  pose(cap,`rotate(${-8*jump} 330 90) translate(0 ${-10*jump})`)
  pose(left,`rotate(${-27*regret} 263 99)`)
  pose(right,`rotate(${24*regret} 411 99)`)
  pose(eyes,`translate(0 136) scale(1 ${(1-.95*blink)*(.83+.23*shock-.28*regret)}) translate(0 -136)`)
  for(const pupil of pupils)pose(pupil,`translate(${-9+18*regret-11*smooth((t-13100)/470)} ${6-9*read+5*shock+4*regret})`)
  pose(brows,`translate(0 ${3*read-13*shock+19*regret})`)
  gasp.setAttribute('opacity',shock-regret)
  mouth.setAttribute('opacity',1-shock+regret)
  if(regret>0)pose(mouth,`translate(0 176) scale(1 ${1-2*regret}) translate(0 -176)`)
  else mouth.removeAttribute('transform')
  pose(letter,`translate(0 ${155*(1-read)-8*Math.sin(Math.PI*read)})`)
  pose(arm,`rotate(${lift*28+9*shock-43*regret} 310 245)`)
  pose(stamp,`translate(0 ${26*drop**2-10*bounce}) rotate(${(28*lift+9*shock)*(1-drop**2)} 310 245)`)
  pose(stack,`translate(${164*(1-smooth((t-10600)/560))} 0)`)
  surprise.setAttribute('opacity',shock-smooth((t-8290)/420))
 }
}
export function mount(container,reduced=false){
 container.innerHTML=`<section class="br-film" data-format="${reduced?'stills':'motion'}">
 ${scene()}
 <div class="br-caption" role="status" aria-atomic="true"><div class="caps"></div><p></p></div>
 <div class="br-scenes" role="group" aria-label="Choose a scene">${shots.map((s,i)=>`<button type="button" data-shot="${i}" aria-label="Scene ${i+1} of 4"></button>`).join('')}</div>
 <div class="br-controls"><button type="button" class="gold" data-transport></button>
 <button type="button" class="glass" data-do="close">Skip</button></div></section>`
 const find=s=>container.querySelector(s),svg=find('svg'),draw=animate(svg)
 const control=find('[data-transport]'),skip=find('[data-do=close]')
 const markers=[...container.querySelectorAll('[data-shot]')]
 let index=-1,t=0,frame=0,previous=0,playing=!reduced,closed=false
 function refresh(){
  const shot=shots.findLastIndex(s=>s.at<=t)
  if(shot!==index){
   index=shot
   const info=shots[index]
   find('.caps').textContent=(index+1)+' / 4 · '+info.speaker
   find('p').textContent=info.line
   svg.setAttribute('aria-label',info.alt)
   markers.forEach((el,i)=>el.setAttribute('aria-current',i===index?'step':'false'))
  }
  const end=t>=duration||reduced&&index===shots.length-1
  const label=end?'Replay':reduced?'Next':playing?'Pause':'Resume'
  if(control.textContent!==label){
   control.textContent=label
   skip.textContent=end?'Close':'Skip'
  }
  draw(reduced?stills[index]:t)
 }
 function tick(now){
  if(closed||!playing)return
  if(previous)t=Math.min(duration,t+Math.min(100,now-previous))
  previous=now
  if(t>=duration)playing=false
  refresh()
  if(playing)frame=requestAnimationFrame(tick)
 }
 function seek(time,run){
  cancelAnimationFrame(frame)
  t=time;previous=0;playing=run
  refresh()
  if(playing)frame=requestAnimationFrame(tick)
 }
 markers.forEach((el,i)=>el.onclick=()=>seek(playing?shots[i].at:stills[i],playing))
 control.onclick=()=>{
  if(reduced)return seek(shots[index+1]?.at??0,false)
  if(t===duration)return seek(0,true)
  seek(t,!playing)
 }
 seek(0,!reduced)
 return ()=>{
  closed=true
  cancelAnimationFrame(frame)
  container.replaceChildren()
 }
}
