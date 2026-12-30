// The robot rolls along a linear scale. Both signal meters share a signed scale.
const blue='#8edcff',mint='#66edc2',gold='#ffd071',ice='#edf6ff',rose='#ff9990',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const dot=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`
const signed=n=>String(n).replace('-','−')

const start=190+90*Math.sqrt(5)
function rover(x){
 const shell=box(-41,-77,82,57,gold,19)+box(-33,-69,66,34,ink,12)+
  dot(-13,-52,6,mint)+dot(13,-52,6,mint)+path('M0 -78v-16',muted,4)+dot(0,-95,7,mint)
 const wheels=[-22,22].map(cx=>dot(cx,-19,14,ink,'stroke="#abc9e6" stroke-width="3"')+dot(cx,-19,6,ice)).join('')
 return `<g transform="translate(${x} 203)">${shell+wheels}</g>`
}
function roll(step,key){
 const intro=step===0,undo=step===2
 const [amount,rule,landing]={
  plus:[2,'√5 + 2','≈ 4.236'],back:[-2,'√5 − 2','≈ 0.236'],cancel:[-Math.sqrt(5),'√5 − √5','= 0']
 }[key]
 const origin=undo?start+180:start,dest=undo?start:start+90*amount
 const x=intro?origin:dest,sign=Math.sign(dest-origin)
 const scale=path('M34 203H610',muted,4)+many(6,i=>{
  const tick=190+(i-1)*90
  return path(`M${tick} 192v24`,ice,3)+text(tick,251,signed(i-1),muted,26)
 })
 const moving=`<g class="robotRoll" style="--travel:${origin-x}px">${rover(x)+dot(x,203,10,mint,'data-landing=""')}</g>`
 const arrow=path(`M${origin} 75H${dest}m${-14*sign} -10l${14*sign} 10 ${-14*sign} 10`,gold,5)
 const tag=undo?'Undo · −2':key==='plus'?'+2':key==='back'?'−2':'−√5'
 const title=undo?'Suppose √5 + 2 is a fraction':intro?'Start at √5':rule+' '+landing
 const result=undo?'√5 can’t be a fraction':intro?'A fraction after two steps?':key==='cancel'?'Exactly zero · rational':'Still irrational'
 const graphic=text(320,39,title,ice,33)+arrow+
  text(undo?270:sign>0?333:457,86,tag,gold,30)+scale+
  dot(origin,203,10,gold)+moving+appear(intro?.8:2.4,text(320,327,result,mint,33))
 const detail=key==='cancel'?'Go left by exactly √5. The two moves cancel, so we land at 0. That’s a fraction, 0/1. An irrational move can undo an irrational starting value.':
  'Two steps left almost reach zero. If we landed on a fraction, adding 2 would give another fraction. That would mean √5 is rational. Try moving left by the entire starting distance.'
 return {graphic,detail,feedback:rule+' '+landing}
}
function rootPuzzle(key){
 const labels={add:'3 + √2',triple:'3√2',undo:'3 + √2 − √2'}
 const hints={add:'Subtract 3. A fraction would stay a fraction. Could that leave √2?',
  triple:'Three copies still contain √2. If the total were rational, dividing by 3 would make √2 rational too.',
  undo:'Exactly! Equal moves in opposite directions cancel. You’re left with 3, which is 3/1.'}
 const title=key?'Pick · '+labels[key]:'Which loses its √2?'
 const rows=[['add','3','+ √2'],['triple','√2','+ √2','+ √2'],['undo','3','+ √2','− √2']]
 const graphic=text(320,42,title,ice,34)+rows.map(([id,...terms],i)=>{
  const y=72+i*93
  return appear(.5*i,box(37,y,566,79,id===key?'#32547c':slate,12,id===key?'stroke="#8edcff" stroke-width="3"':'')+
   terms.map((t,j)=>text(130+j*175,y+52,t,t==='3'?ice:t==='− √2'?gold:mint,35)).join(''))
 }).join('')+(key==='undo'?path('M228 322l156 -49M408 322l149 -49',rose,6):'')
 return {graphic,ok:key==='undo',feedback:key?title+' · '+hints[key]:''}
}
export function robotScene(step,key){
 return step===3?rootPuzzle(key):roll(step,key??'plus')
}

function consoleFace(){
 const knobs=many(2,i=>{
  const x=136+368*i
  return box(x-94,80,188,143,slate,16)+dot(x-67,102,7,mint)+
   text(x,125,'Signal '+(i+1),muted,27)+text(x,187,i?'x + 1':'x − 4',ice,40)
 })
 const dial=dot(320,92,60,'#345271')+dot(320,92,48,ink)+text(320,104,'x',gold,41)+
  many(11,i=>{
   const a=-2.35+i*.47
   return dot(320+55*Math.sin(a),92-55*Math.cos(a),3,muted)
  })
 const wires=path('M262 92H230M378 92H410M136 223V263H504V223',blue,5,'none','class="draw" pathLength="1"')
 return wires+dial+knobs+appear(.9,dot(320,263,37,gold)+text(320,276,'×',ink,44))+
  appear(1.6,text(320,344,'Which x gives silence?',ice,32))
}
const factors=x=>[x-4,x+1]
const term=n=>n<0?'('+signed(n)+')':String(n)
const product=x=>factors(x).map(term).join(' × ')
function meters(x){
 const values=factors(x),total=values[0]*values[1]
 const input='x = '+signed(x),output='Output · '+signed(total)
 const graphic=text(320,37,input,gold,34)+values.map((v,i)=>{
  const centre=166+i*308,c=v<0?gold:mint
  const bars=many(11,j=>{
   const n=5-j
   const live=n!==0&&Math.sign(n)===Math.sign(v)&&Math.abs(n)<=Math.abs(v)
   const bar=box(centre-110,167-16*n,86,12,n===0?ice:live?c:'#334e70',3,live?`data-level="${n}" data-channel="${i}"`:'')
   return live?appear(.22*Math.abs(n),bar):bar
  })
  return box(centre-135,60,270,224,ink,15)+bars+
   path(`M${centre-117} 173h100`,ice,2)+
   text(centre+52,130,i?'x + 1':'x − 4',ice,31)+
   appear(.35,text(centre+52,202,signed(v),v?c:ice,52))+
   (v===0?appear(.9,text(centre+52,252,'Mute',blue,27)):'')
 }).join('')+appear(1.7,text(320,338,output,total?gold:mint,37))
 const detail=x===4?'Four minus four gives 0. The second signal is still 5, but 0 × 5 is silent. Could you mute the other signal instead?':
  'At −1, the second signal is −1 + 1 = 0. The first is −5. Even a negative number times zero gives zero. Two different settings, same peaceful neighbours.'
 return {graphic,detail,feedback:input+' · '+product(x)+' · '+output}
}
function readings(xs,goal){
 return xs.map((x,i)=>{
  const y=73+i*112
  const [a,b]=factors(x)
  return appear(.35+i*.85,box(24,y,592,92,slate,15)+text(119,y+58,'x = '+signed(x),gold,31)+
   path(`M210 ${y+13}v66`,muted,2)+text(395,y+58,product(x)+' = '+signed(a*b),a*b===goal?mint:ice,33))
 }).join('')
}
function findPair(key){
 const pairs={old:[-1,4],both:[-2,5],mixed:[-2,4]}
 const hints={old:'Both settings give silence. This time we want 6. Look for two nonzero signals.',
  both:'Both work! Two negative signals can multiply to a positive output too.',
  mixed:'−2 works. At 4 one signal is zero, so the output drops to 0. Keep −2 and change the other setting.'}
 const title=key?'Pick · '+pairs[key].map(signed).join(' and '):'Find two settings'
 const graphic=text(320,43,title,ice,34)+(key?readings(pairs[key],6):
  appear(.4,box(49,92,542,155,slate,18)+text(320,184,'(x − 4)(x + 1) = 6',ice,44)))+
  appear(1.6,text(320,335,'Target · 6',gold,32))
 return {graphic,ok:key==='both',feedback:key?title+' · '+hints[key]:''}
}
export function mixerScene(step,key){
 if(step===0)return {graphic:consoleFace()}
 if(step===1)return meters(Number(key??0))
 if(step===2)return {graphic:text(320,43,'(x − 4)(x + 1) = 0',ice,35)+readings([4,-1],0)+
  appear(2,text(320,335,'One zero factor is enough',mint,31))}
 return findPair(key)
}
