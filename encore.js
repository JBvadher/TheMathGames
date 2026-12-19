import {encoreLines} from './encoreLines.js'

// Even periods and a compatible nonzero lag. Adding one second to that
// lag makes the final parity challenge impossible in every set.
const songs=[[6,8,2],[6,10,4],[4,6,2],[8,10,4]]
function score([drum,cat,lag]){
 const onVoice=t=>t>=lag&&(t-lag)%cat===0
 const hits=[]
 for(let t=0;t<=2*drum*cat;t+=drum){
  if(onVoice(t))hits.push(t)
  if(hits.length===2)break
 }
 const [first,next]=hits
 const times=(start,gap)=>Array.from({length:1+Math.floor((next+drum-start)/gap)},(_,i)=>start+i*gap)
 return {drum,cat,lag,first,next,gap:next-first,beats:times(0,drum),meows:times(lag,cat),onVoice}
}
const key=(id,text,style='glass')=>`<button type="button" class="${style}" data-jam="${id}">${text}</button>`

// An original neon sign above the pads. The two parts light independently.
const sign=`<svg class="jamSign" aria-hidden="true" viewBox="0 0 300 90">
 <g class="jamDrum">
 <path d="M16 36V66C16 86 87 86 87 66V36" fill="#c7578a" stroke="#ffaf83" stroke-width="3"/>
 <path d="M18 45L30 73L43 50L56 77L71 48L83 69" fill="none" stroke="#ffda83" stroke-width="3"/>
 <ellipse cx="51.5" cy="36" rx="36" ry="14" fill="#fcdd94" stroke="#ff9572" stroke-width="4"/>
 <path d="M31 36L6 10M65 34L93 6" stroke="#ffb462" stroke-width="5" stroke-linecap="round"/>
 <circle cx="31" cy="36" r="5" fill="#ff7648"/><circle cx="65" cy="34" r="5" fill="#ff7648"/>
 </g>
 <g class="jamWave" stroke="#e6abff" stroke-width="5" stroke-linecap="round">
 ${[9,18,36,22,46,24,10].map((length,i)=>`<path d="M${114+i*10} ${45-length/2}v${length}"/>`).join('')}</g>
 <g class="jamCat">
 <path d="M217 34L218 6L239 22Q250 19 262 22L284 6L283 36C309 95 191 95 217 34" fill="#ffac53" stroke="#ffda95" stroke-width="3"/>
 <path d="M223 17L233 25L223 29M279 17L268 25L279 29" fill="#ee7070"/>
 <rect x="206" y="34" width="12" height="29" rx="6" fill="#68f1d5"/><rect x="282" y="34" width="12" height="29" rx="6" fill="#68f1d5"/>
 <path d="M228 44q5 -9 10 0M262 44q5 -9 10 0M227 53L200 49M228 58L204 64M271 53L297 49M271 58L295 64" stroke="#54234f" stroke-width="3" stroke-linecap="round" fill="none"/>
 <ellipse cx="250" cy="59" rx="8" ry="10" fill="#56204b"/><path d="M244 64Q250 55 256 64Q250 71 244 64" fill="#ff89a1"/>
 <path d="M244 47L250 52L256 47" fill="#74305a"/></g></svg>`

function chart(s,limit,selected){
 const x=t=>13+274*t/limit
 const row=(list,y,c)=>`<path d="M13 ${y}H287" stroke="#778ab1" stroke-width="2"/>`+
  list.filter(t=>t<=limit).map(t=>`<circle cx="${x(t)}" cy="${y}" r="5" fill="${c}"/>
  <text x="${x(t)}" y="${y===25?14:77}" text-anchor="middle" fill="${c}" font-size="13" font-weight="900">${t}</text>`).join('')
 return `<svg aria-hidden="true" viewBox="0 0 300 82">${selected==null?'':`<rect x="${x(selected)-3}" y="18" width="6" height="44" rx="3" fill="#b291ff66" stroke="#fbdbff"/>`}
 ${row(s.beats,25,'#ffcf6b')}${row(s.meows,55,'#75f1d0')}</svg>
 <span class="jamText">Drum seconds · ${s.beats.filter(t=>t<=limit).join(', ')}. Meow seconds · ${s.meows.filter(t=>t<=limit).join(', ')}.</span>`
}

export function mount(host,finish,seed,tone,speak){
 const song=offset=>score(songs[(seed+offset)%songs.length])
 const first=song(0),remix=song(1)
 const get=q=>host.querySelector(q)
 const handle=(id,fn)=>{get('[data-jam="'+id+'"]').onclick=fn}
 let rescue=false
 function stage(i,title,content){
  host.innerHTML=`<section class="jam"><div class="jamTalk"></div>
    <h2 tabindex="-1">${title}</h2>${content}</section>`
  speak(get('.jamTalk'),encoreLines[i],'encore-'+i)
  get('h2').focus({preventScroll:true})
  window.scrollTo(0,0)
 }
 function message(text,success,next){
  const status=get('.jamAnswer')
  status.textContent=text
  if(success){
   get('.jam').classList.add('jamSolved')
   for(const b of host.querySelectorAll('[data-jam]'))b.disabled=true
   status.insertAdjacentHTML('afterend',key('next',next[0],'gold'))
   handle('next',next[1])
   get('[data-jam=next]').focus({preventScroll:true})
  }
  const target=success?get('[data-jam=next]'):status
  if(target.getBoundingClientRect().bottom>innerHeight)target.scrollIntoView({block:'nearest'})
 }
 function rhythm(i){
  const repeat=i===1,s=i===2?remix:first
  const {drum,cat,lag,beats,meows,onVoice}=s
  const answer=repeat?s.next:s.first
  const title=['Catch the first duet','Cue the next duet','Remix · new numbers'][i]
  stage(i,title,`${sign}
   <div class="jamParts"><span>Drum · 0 s then every ${drum} s</span><span>Meow · ${lag} s then every ${cat} s</span></div>
   <div class="jamChart"></div>
   <p>${repeat?`They met at ${s.first} s. Tap the very next duet.`:'Tap the first drumbeat with a meow.'}</p>
   <div class="jamPads">${beats.map(t=>key(t,t+' s')).join('')}</div>
   ${key('guide',i===2?'Show the dots':'Did not understand','textbtn')}
   <div class="jamAnswer" role="status"></div>`)
  const redraw=t=>{get('.jamChart').innerHTML=chart(s,s.next+drum,t)}
  if(i!==2)redraw()
  else get('.jamChart').innerHTML='<svg aria-hidden="true" viewBox="0 0 300 82"><path d="M16 41H284" stroke="#644e87" stroke-dasharray="3 6"/><rect x="52" y="20" width="196" height="42" rx="16" fill="#201a45"/><text x="150" y="46" fill="#d7bfff" font-size="15" font-weight="800" text-anchor="middle">Predict, then check</text></svg>'
  let guidance=0,selected
  function select(t){
   selected=t
   redraw(t)
   for(const b of host.querySelectorAll('.jamPads button'))b.setAttribute('aria-pressed',String(b.dataset.jam===String(t)))
   get('.jamSign').classList.toggle('solo',!onVoice(t))
  }
  handle('guide',()=>{
   redraw(selected)
   const demo=guidance++>0
   get('[data-jam=guide]').textContent='Show me'
   if(demo)select(answer)
   message(demo?`Read down the column at ${answer} s. The drum has played ${answer/drum} intervals and Biscuit has waited ${lag} + ${(answer-lag)/cat} × ${cat} seconds. Tap ${answer} s.`:
    repeat?`Start at ${s.first} s. Look to the right for the next pair of dots stacked together. The gap must be a multiple of both ${drum} and ${cat}.`:
    `Gold dots are drumbeats. Mint dots are meows, starting at ${lag} s. Read from the left. Where do you see both in the same column?`)
  })
  for(const t of beats)handle(t,()=>{
   select(t)
   const duet=onVoice(t)
   tone(duet?[262,523,659]:[196])
   if(t===answer){
    const why=repeat?`${s.next} − ${s.first} = ${s.gap} s. That gap is the least common multiple of ${drum} and ${cat}.`:
     `Both at ${t} s! Drum · ${t/drum} × ${drum}. Meow · ${lag} + ${(t-lag)/cat} × ${cat}. No earlier drumbeat lines up.`
    message(why,true,[[ 'Next cue',()=>rhythm(1)],['Try a remix',()=>rhythm(2)],['Duck takes over',parity]][i])
   }else if(duet){
    message(repeat?'That was their first duet. Move right to find the next one.':'They meet here too! Look left for an earlier match.')
   }else{
    const before=meows.filter(v=>v<t).at(-1),after=before+cat
    const explanation=t===s.gap?`${t} s is the gap between duets. Biscuit started late. `:''
    message(explanation+(before==null?`Only the drum at zero. Biscuit starts at ${lag} s.`:
      `Drum only at ${t} s. Biscuit sings at ${before} s and ${after} s. Find a beat that lands on a meow.`))
   }
  })
 }
 function parity(){
  const {drum,cat,lag}=remix
  const late=lag+1
  stage(3,'One second later…',`${sign}
   <div class="jamParts"><span>Drum · 0, ${drum}, ${2*drum}, ${3*drum}…</span>
   <span>Meow · ${late}, ${late+cat}, ${late+2*cat}, ${late+3*cat}…</span></div>
   <p>The first meow moves from ${lag} s to ${late} s. Both gaps stay the same. Will they ever meet?</p>
   <div class="jamChoice">${key('yes','Yes, wait longer')}${key('no','No, even and odd stay apart')}</div>
   <div class="jamAnswer" role="status"></div>`)
  handle('yes',()=>{
   rescue=true
   message(`Try one more beat. The drum reaches ${4*drum}, still even. Biscuit reaches ${late+4*cat}, still odd. Adding an even gap keeps each pattern going.`)
  })
  handle('no',()=>message(`Exactly. Even plus even stays even. Odd plus even stays odd. Move the mic back one second and the duet returns!`,true,['Fix the mic',finale]))
 }
 function finale(){
  stage(4,rescue?'Saved by a second!':'Perfect timing!',`${sign}
   <div class="jamRecap"><strong>First meeting · ${first.first} s</strong>
    <p>${first.first/first.drum} × ${first.drum} = ${first.lag} + ${(first.first-first.lag)/first.cat} × ${first.cat} = ${first.first}.</p>
    <strong>Next meeting · ${first.next} s</strong>
    <p>LCM(${first.drum}, ${first.cat}) = ${first.gap}. Add that gap to the first meeting. ${first.first} + ${first.gap} = ${first.next}.</p>
    <strong>Remix · mic fixed</strong><p>Back at ${remix.lag} s, Biscuit can join the drum at ${remix.first} s. One second later at the start would keep them apart forever.</p></div>
   ${key('finish','Collect badge','gold')}`)
  handle('finish',()=>finish())
 }
 rhythm(0)
}
