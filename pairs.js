// A pair has two observers, but it represents a single meeting or photo.
const colour=['#ffce71','#95c9ff','#af9dff','#63ebbf']
const mint=colour[3],gold=colour[0],ink='#101b31',white='#f4f7ff'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const label=(x,y,s,size=28,fill=white)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;font-weight:700;fill:${fill}">${s}</text>`
const card=(x,y,w,h,fill,r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const name=i=>String.fromCharCode(65+i)
const head=(x,y,fill)=>`<circle cx="${x}" cy="${y}" r="23" fill="${fill}"/>`

function fourFriends(){
 return label(320,43,'Start with four people')+
  repeat(4,i=>{
   const face=['#f7b884','#cd855c','#f0ad83','#a86d53'][i]
   const hair=['M-25 1q-6 -36 21 -29q31 -6 29 27l-13 -16q-5 13 -30 8Z',
    'M-24 3q-13 -8 -4 -20q-2 -14 18 -13q14 -12 22 -1q22 -2 17 15q6 12 -4 19l-8 -15q-6 6 -17 -1q-7 5 -17 1Z',
    'M-26 8Q-35 -31 0 -29Q32 -30 29 8L22 25L15 -5L0 -18L-18 -8L-21 25Z',
    'M-22 2q-10 -20 3 -25q14 -10 42 -10q10 13 -5 21l-33 2Z'][i]
   return `<g transform="translate(${104+i*144} 135)"><g class="rise" style="--delay:${i*.12}s">
    ${card(-57,-60,114,161,'#203450',17)}
    <path d="M-45 88V61q0 -33 45 -33t45 33v27" fill="${colour[i]}"/>
    ${head(0,0,face)}
    <path fill="#11192b" d="${hair}"/>
    <path d="M-9 0v2M9 0v2M-6 10q6 6 12 0" fill="none" stroke="#2d1d25" stroke-width="3.5" stroke-linecap="round"/>
    ${label(0,73,name(i),37,ink)}
   </g></g>`
  })+label(320,291,'Each lists 3 partners',30,mint)+label(320,332,'4 × 3 = 12 entries',29)
}

function matchCopies(){
 // Keep both directions visible in a still. In motion they meet in the middle.
 const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]
 return label(320,39,'A → B and B → A · one handshake')+pairs.map(([a,b],i)=>{
  const x=122+198*(i%3),y=70+115*Math.floor(i/3)
  const entry=(u,v)=>card(-78,0,156,43,'#213753')+label(-48,31,name(u),28,colour[u])+label(0,31,'→',29)+label(48,31,name(v),28,colour[v])
  return `<g class="samePair" transform="translate(${x} ${y})" style="--wait:${.85+.43*i}s">
    ${card(-83,-5,166,101,'#3a5677',12)}
    <g class="pairEntry" style="--shift:24px"><g class="pairFirst">${entry(a,b)}</g></g>
    <g transform="translate(0 48)"><g class="pairEntry" style="--shift:-24px">${entry(b,a)}</g></g>
    <g class="pairMerge">${card(-83,-5,166,101,mint,12)}${label(0,57,name(a)+' &amp; '+name(b),32,ink)}</g>
   </g>`
 }).join('')+`<g class="rise" style="--delay:4.3s">${label(320,331,'12 entries ÷ 2 = 6 handshakes',30,mint)}</g>`
}

function fullMeeting(){
 const matrix=repeat(8,i=>{
  const at=j=>48+35*j
  return label(at(i),36,name(i),24,gold)+label(18,at(i)+22,name(i),24,gold)+repeat(8,j=>{
   const x=at(j),y=at(i)+14
   if(i===j)return `<path d="M${x-6} ${y-6}l12 12m0 -12l-12 12" stroke="#829bbd" stroke-width="3"/>`
   if(j<i)return ''
   return `<circle class="pairDot pop" cx="${x}" cy="${y}" r="11" fill="${mint}" style="--delay:${i*.39+(j-i)*.068}s"/>`
  })
 })
 return matrix+label(467,71,'8 people',33,white)+label(467,119,'7 partners each',28,gold)+
  label(467,183,'8 × 7 = 56',32)+label(467,221,'entries',27)+
  `<g class="rise" style="--delay:2.5s">${card(329,253,277,63,'#174942',16)}${label(467,295,'56 ÷ 2 = 28',31,mint)}</g>`+
  label(160,345,'1 dot per pair',25,mint)
}

function photos(n){
 const total=n==null?45:n*(n-1)/2
 const cols=total===55?11:9,rows=total/cols
 return label(320,40,n==null?'One photo per pair':n+' friends at the booth')+
  repeat(total,i=>{
   const x=320+50*((i%cols)-(cols-1)/2),y=172+47*(Math.floor(i/cols)-(rows-1)/2)
   return `<g transform="translate(${x} ${y})"><g class="pop" style="--delay:${.03*i}s">
    <rect class="snapshot" x="-21" y="-20" width="42" height="40" rx="4" fill="${white}"/>
    ${card(-18,-17,36,29,colour[(i+Math.floor(i/cols))%4],2)}
    <path d="M-16 12Q-16 -4 -1 4Q15 -4 16 12" fill="#243650"/>
    <circle cx="-8" cy="-5" r="6" fill="#243650"/><circle cx="8" cy="-5" r="6" fill="#243650"/>
   </g></g>`
  })+label(320,335,n==null?'45 photos · how many friends?':n+' × '+(n-1)+' ÷ 2 = '+total,31,mint)
}

export function pairScene(step){
 return [fourFriends,matchCopies,fullMeeting,photos][step]()
}
export function pairControls(step){
 if(step!==0&&step!==3)return ''
 return `<section id="pairLab" aria-label="Test your prediction">
  <p>${step===0?'How many handshakes for 4 people?':'Which group makes 45 photos?'}</p>
  <div>${(step===0?[6,12]:[9,10,11]).map(n=>`<button data-guess="${n}" aria-pressed="false">${n}</button>`).join('')}</div>
  <output aria-live="polite"></output>
 </section>`
}
export function bindPairs(step){
 const lab=document.querySelector('#pairLab')
 if(!lab)return
 const buttons=lab.querySelectorAll('button')
 for(const b of buttons)b.onclick=()=>{
  const n=+b.dataset.guess
  const correct=n===(step===0?6:10)
  for(const el of buttons)el.setAttribute('aria-pressed',String(el===b))
  lab.classList.toggle('retry',!correct)
  let message
  if(step===0){
   message=correct?'Yes! Each handshake appears on two lists. 12 ÷ 2 gives 6 handshakes.':'12 counts the entries. A lists B and B lists A for the same shake. Pair them up to get 6 handshakes.'
  }else{
   const count=n*(n-1)/2
   message=n+' friends make '+count+' photos. '+(correct?'Exactly! Each photo uses two of the 90 entries.':count<45?'Try a larger group.':'Try a smaller group.')
   const svg=document.querySelector('#picture svg')
   svg.innerHTML=photos(n)
   svg.setAttribute('aria-label',message)
  }
  lab.querySelector('output').textContent=message
 }
}
