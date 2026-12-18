import {discoLines} from './discoLines.js'

// Keep the same pair across the poster and the decks. Changing the units
// makes the learner choose between fitting inside and repeating over time.
const gigs=[[54,36],[24,18],[20,12],[30,18]]
const gcd=(a,b)=>b?gcd(b,a%b):a
const button=(id,label,style='glass',name='')=>`<button type="button" class="${style}" data-dj="${id}" ${name?'aria-label="'+name+'"':''}>${label}</button>`

const dj=`<g class="djCat">
 <path fill="#ff8462" d="M-75 85Q0 4 75 85Z"/>
 <path d="M-53 10Q-70 -77 0 -76T53 10" fill="none" stroke="#77e7df" stroke-width="9"/>
 <path fill="#ffad47" stroke="#331e49" stroke-width="4" d="M-51 -17L-50 -68L-22 -45Q0 -54 22 -45L50 -68L51 -17C97 75 -97 75 -51 -17Z"/>
 <path d="M-45 -55L-32 -42L-45 -35M45 -55L32 -42L45 -35" fill="#ef635d"/>
 <path fill="#db622d" d="M-17 -45L-12 -28L-8 -48M-5 -48L0 -26L5 -48M8 -48L12 -28L17 -45"/>
 <ellipse cy="20" rx="34" ry="21" fill="#ffedc6"/>
 <path fill="#422347" d="M-7 10Q0 6 7 10L0 17Z"/>
 <path fill="none" stroke="#422347" stroke-linecap="round" stroke-width="3" d="M-16 20Q-7 29 0 16Q7 29 16 20M-32 16L-75 10M-32 22L-73 29M32 16L75 10M32 22L73 29"/>
 <path fill="#170e3b" stroke="#35134a" stroke-width="4" d="M-49 -22H49Q45 22 9 6L0 -12L-9 6Q-45 22 -49 -22Z"/>
 <path stroke="#81eedf" stroke-width="5" d="M-37 -4L-25 -16M-24 -5L-13 -16M16 -4L28 -16M29 -5L40 -16"/>
 <rect x="-68" y="-24" width="17" height="40" rx="8" fill="#ff68ad"/><rect x="51" y="-24" width="17" height="40" rx="8" fill="#ff68ad"/>
 </g>`
const star='M0 -10L3 -3L10 -3L5 2L6 9L0 5L-6 9L-5 2L-10 -3L-3 -3Z'
function poster(w,h,side,reveal=false){
 const height=h*280/w,cell=280*side/w
 const cols=Math.floor(w/side),rows=Math.floor(h/side)
 return `<svg aria-hidden="true" viewBox="0 0 300 ${height+20}">
 <defs>
 <pattern id="djSticker" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
  <g transform="scale(${cell/40})"><rect width="40" height="40" fill="#374394"/>
  <rect x="1" y="1" width="38" height="38" rx="6" fill="#7941b9" stroke="#e6acff"/>
  <path d="M2 6Q2 2 6 2H34L2 34Z" fill="#ffffff18"/>
  <path transform="translate(20 20)" d="${star}" fill="#ffda76"/></g>
 </pattern>
 <linearGradient id="djLights" x2="1" y2="1"><stop stop-color="#136983"/><stop offset=".55" stop-color="#572088"/><stop offset="1" stop-color="#c33879"/></linearGradient>
 </defs>
 <svg x="10" y="10" width="280" height="${height}" overflow="hidden">
 <rect width="280" height="${height}" fill="url(#djLights)"/>
 <path d="M5 0L140 ${height}H10ZM275 0L150 ${height}H250Z" fill="#ffffff23"/>
 <g transform="translate(140 ${height*.52}) scale(${height/172})">${dj}
 ${reveal?`<path fill="#ffdc5c" stroke="#c65988" stroke-width="2" transform="translate(30 19) scale(1.4)" d="${star}"/><path fill="#cb97ff" stroke="#7a459b" stroke-width="2" transform="translate(-34 13) rotate(18)" d="${star}"/><path fill="#91ffdc" transform="translate(-18 -31) scale(.85)" d="${star}"/>`:''}</g>
 ${reveal?'':`<rect width="280" height="${height}" fill="#ff78463b"/><rect width="${cols*cell}" height="${rows*cell}" fill="url(#djSticker)"/>`}
 </svg>
 <rect x="9" y="9" width="282" height="${height+2}" rx="3" fill="none" stroke="#ffcf77" stroke-width="3"/>
 </svg>`
}

export function mount(host,finish,seed,tone,speak){
 const [w,h]=gigs[seed%gigs.length],side=gcd(w,h),time=w*h/side
 const cols=w/side,rows=h/side,total=cols*rows
 const get=selector=>host.querySelector(selector)
 const control=id=>get('[data-dj="'+id+'"]')
 const action=(id,fn)=>{control(id).onclick=fn}
 const feedback=line=>{
  const note=get('.djNote')
  note.textContent=line
  if(line&&note.getBoundingClientRect().bottom>innerHeight)note.scrollIntoView({block:'nearest'})
 }
 function help(clue,demo){
  action('guide',()=>{
   feedback(clue)
   control('guide').textContent='Show me'
   action('guide',demo)
  })
 }
 function stage(i,title,body){
  host.innerHTML=`<section class="dj"><div class="djTalk"></div>
   <h2 tabindex="-1">${title}</h2>${body}</section>`
  speak(get('.djTalk'),discoLines[i],'disco-'+i)
  get('h2').focus({preventScroll:true})
  if(i)window.scrollTo(0,0)
 }
 function wall(){
  const start=[side+1,side/2,side+3,h][seed%gigs.length]
  stage(0,'Cover the poster',`<p>${w} cm across · ${h} cm down</p>
   <div class="djPoster"></div>
   <div class="djSide">${button('less','−','glass','Smaller sticker')}
   <label for="djSize">Side · <output></output></label>
   ${button('more','+','glass','Larger sticker')}</div>
   <input id="djSize" type="range" min="1" max="${h}" value="${start}" aria-label="Sticker side in centimetres">
   <div class="djRead" role="status"></div>
   <div class="djNote" role="status"></div>
   <div class="djActions">${button('guide','Hint','textbtn')}${button('cover','Stick them on','gold')}</div>`)
  const slider=get('input')
  function draw(n){
   slider.value=n
   get('output').textContent=n+' cm'
   slider.setAttribute('aria-valuetext',n+' centimetre'+(n===1?'':'s'))
   get('.djPoster').innerHTML=poster(w,h,n)
   get('.djRead').textContent=`${Math.floor(w/n)} across × ${Math.floor(h/n)} down. `+
    (w%n||h%n?`Gaps · ${w%n} cm right, ${h%n} cm below.`:'Perfect fit! Is it the largest?')
   control('less').setAttribute('aria-disabled',n===1)
   control('more').setAttribute('aria-disabled',n===h)
   feedback('')
  }
  const size=()=>Number(slider.value)
  slider.oninput=()=>draw(size())
  action('less',()=>{if(size()>1)draw(size()-1)})
  action('more',()=>{if(size()<h)draw(size()+1)})
  help(`Try the biggest number that divides ${w} and ${h}. Every shared factor also divides the difference, ${w-h}. Work down from there.`,()=>{
   draw(side)
   feedback(`The largest shared factor is ${side}. It fits ${cols} times across and ${rows} times down. No gaps! Stick them on to try counting.`)
  })
  action('cover',()=>{
   const n=size()
   if(n===side){tone([440,554]);countTiles();return}
   const edge=w%n?w:h
   feedback(edge%n?`${edge} ÷ ${n} leaves ${edge%n} cm uncovered. Change the side to fit both edges.`:
    `No gaps! But we can join ${side/n} rows and ${side/n} columns into bigger squares. Try a larger side.`)
  })
  draw(size())
 }
 function countTiles(){
  stage(1,'Count the stickers',`<p>${w} cm × ${h} cm · Each side is ${side} cm</p>
   <div class="djPoster">${poster(w,h,side)}</div>
   <p>How many squares cover the poster?</p>
   <div class="djActions">${[side,cols+rows,total].sort((a,b)=>a-b).map(n=>button('count'+n,n)).join('')}</div>
   <div class="djNote" role="status"></div>`)
  for(const n of [side,cols+rows,total])action('count'+n,()=>{
   if(n===total){tone([440,554,659]);lights();return}
   feedback((n===side?`${n} cm measures one side.`:`You added the rows and columns.`)+
    ` There are ${cols} stickers in each row and ${rows} rows. Multiply to count every square.`)
  })
 }
 function lights(){
  const gaps=[w,h],names=['Gold','Mint'],beats=[1,1]
  const deck=i=>`<section class="djDeck"><b>${names[i]} · every ${gaps[i]} s</b>
    <div class="djDisc"><span></span></div>
    <div class="djTurn">${button('back'+i,'−','glass','Previous '+names[i]+' flash')}
    ${button('next'+i,'+','glass','Next '+names[i]+' flash')}</div></section>`
  stage(2,'Find the first duet',`<p>${cols} × ${rows} = ${total} stickers. Now turn each deck one flash at a time. Match their seconds after zero.</p>
   <div class="djDecks">${deck(0)}${deck(1)}</div>
   <div class="djRead" role="status"></div><div class="djNote" role="status"></div>
   <div class="djActions">${button('guide','Hint','textbtn')}${button('sync','Drop the beat','gold')}</div>`)
  function paint(){
   const [a,b]=gaps.map((gap,i)=>gap*beats[i])
   get('.djDecks').classList.toggle('together',a===b)
   get('.djRead').textContent=`Gold · ${beats[0]} × ${w} = ${a} s\nMint · ${beats[1]} × ${h} = ${b} s`
   host.querySelectorAll('.djDisc').forEach((disc,i)=>{
    disc.style.setProperty('--turn',beats[i]*48+'deg')
    disc.querySelector('span').textContent=beats[i]*gaps[i]+' s'
    control('back'+i).setAttribute('aria-disabled',beats[i]===1)
    control('next'+i).setAttribute('aria-disabled',beats[i]*gaps[i]===2*time)
   })
   feedback('')
  }
  for(const i of [0,1])for(const dir of [-1,1])action((dir===1?'next':'back')+i,()=>{
   const n=beats[i]+dir
   if(n<1||n*gaps[i]>2*time)return
   beats[i]=n
   paint()
   tone([i?523:392])
  })
  help('Start both decks at their first flash. Tap + on whichever shows fewer seconds. Stop as soon as they match.',()=>{
   beats[0]=time/w
   beats[1]=time/h
   paint()
   const times=gap=>Array.from({length:time/gap},(_,i)=>gap*(i+1)).join(', ')
   feedback(`Gold flashes at ${times(w)} seconds. Mint flashes at ${times(h)} seconds. Their first match is ${time} seconds. Drop the beat!`)
  })
  action('sync',()=>{
   const a=w*beats[0],b=h*beats[1]
   if(a!==b){
    const move=Math.max(a,b)>time?`Move the ${a>b?'gold':'mint'} deck back. We can find an earlier match.`:
     `Move the ${a<b?'gold':'mint'} deck forward to catch up.`
    feedback(`These flashes are ${Math.abs(a-b)} seconds apart. ${move}`)
    return
   }
   if(a!==time){feedback(`Both flash at ${a} seconds, but they met earlier too. Try halving both counts.`);return}
   tone([392,523,659,784])
   stage(3,'The big reveal',`<div class="djPoster djReveal">${poster(w,h,side,true)}</div>
    <div class="djRead"><strong>Fit inside · HCF = ${side} cm</strong><br>${w} ÷ ${side} = ${cols} across, ${h} ÷ ${side} = ${rows} down.<br>${cols} × ${rows} = ${total} stickers.</div>
    <div class="djRead"><strong>Meet again · LCM = ${time} s</strong><br>${beats[0]} × ${w} = ${beats[1]} × ${h} = ${time}.<br>The first shared flash after zero!</div>
    ${button('finish','Collect badge','gold')}`)
   action('finish',()=>finish())
  })
  paint()
 }
 wall()
}
