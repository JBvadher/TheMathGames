// Small, isolated experiments in the tutor. Only the firefly experiment
// uses the current puzzle's values. None of these controls change an attempt.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const gold='#ffcd5e',mint='#69edd1',paper='#fff5d9',sky='#b9d9ff',ink='#071935',coral='#ffad92'
const at=(x,y,art)=>`<g transform="translate(${x} ${y})">${art}</g>`
const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const label=(x,y,t,c=paper,size=15)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="900" text-anchor="middle">${t}</text>`
const svg=(height,art)=>`<svg aria-hidden="true" viewBox="0 0 228 ${height}">${art}</svg>`
const count=(n,noun)=>n+' '+noun+(n===1?'':'s')

function picnic(){
 const monkey=disc(-12,0,5,'#c97751')+disc(12,0,5,'#c97751')+disc(0,-1,13,'#aa5b42')+
  disc(-4,-2,6,'#ffce8a')+disc(4,-2,6,'#ffce8a')+disc(0,4,7,'#ffce8a')+
  disc(-4,-2,1.6,ink)+disc(4,-2,1.6,ink)+'<path d="M-4 4Q0 9 4 4" stroke="#78382a" stroke-width="1.8" fill="none"/>'
 const banana='<path fill="#ffdc43" d="M-7 2Q2 4 5 -6L7 -5Q6 9 -7 4Z"/><path d="M5 -6L6 -8" stroke="#91db68" stroke-width="3"/>'
 const bun=disc(0,0,6.5,'#e78950')+disc(0,-1,5.5,'#ffbe82')+'<path d="M-3 -1L-1 -4 M1 -1L3 -4" stroke="#fff5d9" stroke-width="1.6"/>'
 return {title:'Share 6 bananas and 9 buns',less:'Remove one monkey',more:'Invite one monkey',min:1,max:6,start:4,draw(n){
  const a=Math.floor(6/n),b=Math.floor(9/n)
  const row=(k,y,food)=>repeat(k,i=>at(19*(i-(k-1)/2),y,food))
  const art=repeat(n,i=>at((i+.5)*228/n,16,monkey+row(a,26,banana)+row(b,44,bun)))
  const spare=6%n+9%n
  return [count(n,'monkey'),svg(70,art),
   `Each gets ${count(a,'banana')} and ${count(b,'bun')}. `+
   (spare?`Left over · ${count(6%n,'banana')} and ${count(9%n,'bun')}.`:
    n===1?'No scraps! Can we invite more monkeys?':'No scraps! 2 and 3 share only 1 as a factor. Three monkeys is the most we can feed equally.')]
 }}
}

function rhythm(){
 return {title:'Clap every 2 beats, stomp every 3',less:'Previous beat',more:'Next beat',min:0,max:6,start:0,draw(n){
  const x=i=>62+25*i
  const lane=(title,y,gap,c)=>label(24,y+5,title,c)+repeat(7,i=>
   disc(x(i),y,i%gap===0?7:2.5,i%gap===0?c:'#7493b7')+(i===n&&i%gap===0?disc(x(i),y,3,ink):''))
  const art=`<rect x="${x(n)-11}" y="2" width="22" height="70" rx="8" fill="#345481" stroke="${paper}"/>`+
   repeat(7,i=>label(x(i),18,i))+lane('Clap',36,2,gold)+lane('Stomp',59,3,mint)
  return ['Beat '+n,svg(75,art),[
   'Both! This is the start. Tap + to find the first encore.',
   'A rest. Neither rhythm plays here.',
   'Clap! The stomp needs one more beat.',
   'Stomp! We’re between claps 2 and 4.',
   'Clap! The next stomp is on 6.',
   'Shh. Both rhythms are resting.',
   'Clap AND stomp! 6 is the first positive multiple of both 2 and 3.'
  ][n]]
 }}
}

function gears(){
 return {title:'How many twos can both spare?',less:'Remove a copy of two',more:'Add a copy of two',min:0,max:3,start:1,draw(n){
  const row=(y,number,last)=>label(25,y+5,number+' =')+repeat(3,i=>{
   const value=i===2?last:2,c=i>=n?sky:i===2?coral:mint
   return at(72+60*i,y,`<circle r="15" stroke="${c}" stroke-width="6" stroke-dasharray="5 4.425" fill="${i<n?c:ink}"/>`+
    label(0,5,value,i<n?ink:paper)+(i<2?label(30,5,'×',sky):''))
  })
  return [n===1?'One copy of 2':n+' copies of 2',svg(80,row(20,8,2)+row(60,12,3)),[
   'With no twos you have 2⁰ = 1. That fits both. Can we go bigger?',
   '2 fits both. The leftover 4 and 6 can still give us another 2 each.',
   '2 × 2 = 4 fits both. Only a 2 and a 3 remain, so 4 is the highest common factor.',
   '8 has three twos. The last gear in 12 is a 3, so it can only give us two twos.'
  ][n]]
 }}
}

const signed=n=>String(n).replace('-','−')
function fireflies({solution:[p,q]}){
 // Keep every integer factor pair within both fireflies’ playable range.
 const product=p*q,sum=p+q,pairs=[]
 for(let a=-5;a<0;a++){
  const b=product/a
  if(Number.isInteger(b)&&b<=5)pairs.push([a,b])
 }
 return {title:`Your puzzle · Find a sum of ${signed(sum)}`,less:'Previous factor pair',more:'Next factor pair',min:0,max:pairs.length-1,
  start:pairs[0][0]===p?pairs.length-1:0,draw(i){
   const [a,b]=pairs[i],s=a+b
   const x=v=>114+20*v
   const arrow=(from,to,y,c)=>`<path d="M${x(from)} ${y}H${x(to)}m${from<to?-6:6} -5L${x(to)} ${y}l${from<to?-6:6} 5" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`
   const art=repeat(11,j=>label(x(j-5),74,signed(j-5),j-5===s?mint:sky,13))+
    `<path d="M${x(a)} 21V49 M${x(s)} 49V60" stroke="${mint}" stroke-width="2" stroke-dasharray="3 3"/>`+
    disc(x(0),21,4,gold)+arrow(0,a,21,gold)+disc(x(a),49,4,mint)+arrow(a,s,49,mint)+
    label((x(0)+x(a))/2,13,signed(a),gold)+label((x(a)+x(s))/2,41,'+'+b,mint)
   return [`${signed(a)} and ${b}`,svg(78,art),
    `${signed(a)}\u00a0×\u00a0${b}\u00a0=\u00a0${signed(product)}. ${signed(a)}\u00a0+\u00a0${b}\u00a0=\u00a0${signed(s)}. `+
    (s===sum?'Both clues match! Put the negative number on the left.':'Right product. Switch pairs to change the sum.')]
  }}
}

const experiments={0:picnic,1:rhythm,2:gears,4:fireflies}
export function mountModel(container,id,puzzle){
 container.replaceChildren()
 if(!experiments[id])return
 const {title,less:down,more:up,min,max,start,draw}=experiments[id](puzzle)
 let n=start
 container.innerHTML=`<section class="miniLab" aria-label="${title}">
  <strong>${title}</strong>
  <div class="labControls">
   <button type="button" aria-label="${down}">${id===4?'‹':'−'}</button>
   <b></b>
   <button type="button" aria-label="${up}">${id===4?'›':'+'}</button>
  </div>
  <div class="labArt"></div>
  <div role="status" aria-atomic="true"><span class="labVoice"></span><span class="labNote"></span></div>
 </section>`
 const [less,more]=container.querySelectorAll('button')
 function paint(){
  const [value,art,note]=draw(n)
  container.querySelector('b').textContent=value
  container.querySelector('.labArt').innerHTML=art
  container.querySelector('.labVoice').textContent=value+'. '
  container.querySelector('.labNote').textContent=note
  less.setAttribute('aria-disabled',n===min)
  more.setAttribute('aria-disabled',n===max)
 }
 less.onclick=()=>{if(n>min){n--;paint()}}
 more.onclick=()=>{if(n<max){n++;paint()}}
 paint()
}
