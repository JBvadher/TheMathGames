// Fixed fees and rates feed both the segmented bills and the graph.
const mint='#66edc2',gold='#ffd071',ice='#edf6ff',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const dot=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`

const ride={fees:[7,2],rates:[2,4],unit:'min',end:5,focus:2.5}
const parcel={fees:[10,15],rates:[2,2],unit:'km',end:6,focus:3}
const colours=[gold,mint],names=['Gold','Green']
const amounts=(plan,x)=>plan.fees.map((fee,i)=>fee+x*plan.rates[i])
const gap=([a,b])=>a===b?'Same price!':(a>b?'Gold':'Green')+' costs ₹'+Math.abs(a-b)+' more'

function vehicle(scooter,c){
 const wheel=x=>dot(x,0,22,ink,'stroke="#c4d8ee" stroke-width="5"')+dot(x,0,7,c)
 if(scooter)return wheel(-70)+wheel(70)+path('M-70 -24H27L58 -69M71 0L51 -94H22',c,10)+
  path('M-92 -25Q-70 -39 -48 -25',muted,5)+path('M45 -45L27 -38',ice,5)
 return box(-99,-91,117,82,c,8)+path('M23 -70H61L93 -32V-9H23Z',c,5,c)+
  path('M37 -57H56L74 -32H37Z',ink,1,ink)+path('M-69 -66h58m-58 23h30',ink,7)+wheel(-61)+wheel(56)
}
function opening(plan){
 return text(320,40,plan===ride?'Same ride time':'Same delivery distance',ice,32)+many(2,i=>{
  const x=169+302*i,c=colours[i]
  return box(x-142,62,284,281,slate,18)+
   `<g transform="translate(${x} 179)">${appear(.25*i,vehicle(plan===ride,c))}</g>`+
   text(x,253,names[i]+' · ₹'+plan.fees[i],c,33)+
   appear(.9+.45*i,text(x,308,'+ ₹'+plan.rates[i]+' per '+plan.unit,ice,30))
 })
}

// Both bars use the same clock. The mark stays at the fee even in transit.
function bars(plan,key,previous){
 const x=Number(key??(plan===ride?2:0)),unit=x+' '+plan.unit
 const fares=amounts(plan,x),before=amounts(plan,Number(previous??0))
 const moving=fares[0]!==before[0],delay=moving?2.35:.25
 const graphic=text(320,39,unit,ice,35)+fares.map((fare,i)=>{
  const fee=plan.fees[i],y=109+113*i,c=colours[i],width=16*fare
  const bar=box(126,y,width,39,c,3,`data-fare="${i}" class="billLength" style="--initial:${before[i]/fare}"`)
  return text(62,y+30,names[i],c,29)+box(126,y,448,39,slate,4)+bar+
   box(126,y,16*fee,39,ink,3,'opacity=".38"')+
   path(`M${126+16*fee} ${y-5}v49`,ice,5)+
   text(221,y-17,'₹'+fee+' + ₹'+plan.rates[i]+' × '+x,muted,28)+
   appear(delay,text(502,y-17,'= ₹'+fare,c,33))
 }).join('')+appear(delay,text(320,331,gap(fares),ice,32))
 const detail=plan===ride?
  (x===2.5?'Half a minute adds ₹1 to Gold and ₹2 to Green. That clears the last rupee of the gap. Both meters show ₹12. What happens after another 30 seconds?':
   'At 3 minutes, Gold costs ₹13 and Green costs ₹14. Green went from ₹1 cheaper to ₹1 dearer. Go back to 2.5 minutes to see the exact tie.'):
  (x===3?'Each courier adds 3 × ₹2 = ₹6. Gold now costs ₹16 and Green costs ₹21. Both bars grew the same amount. Try doubling the distance.':
   'At 6 km both add ₹12. The bills are ₹22 and ₹27. The distance doubled from 3 km but the gap is still ₹5. Would a trip to the Moon help?')
 return {graphic,detail,feedback:unit+' · Gold ₹'+fares[0]+' · Green ₹'+fares[1]}
}

const gx=(plan,x)=>132+456*x/plan.end
const gy=price=>261-7*price
function probe(plan,x){
 const [a,b]=amounts(plan,x),u=gx(plan,x)
 return path(`M${u} 60V261`,ice,2,'none','stroke-dasharray="6 7"')+
  dot(u,gy(a),12,gold,'stroke="#10213a" stroke-width="2"')+dot(u,gy(b),7,mint,'stroke="#10213a" stroke-width="2"')+
  text(320,345,x+' '+plan.unit+' · ₹'+a+' and ₹'+b,ice,31)
}
function graph(plan){
 return many(2,i=>text(161+i*317,36,names[i]+' · '+plan.fees[i]+' + '+plan.rates[i]+(plan===ride?'t':'x'),colours[i],29))+
  many(plan.end+1,i=>path(`M${gx(plan,i)} 60V261`,slate,2)+text(gx(plan,i),299,i,muted,26))+
  path('M132 56V261H603',muted,3)+text(60,300,plan.unit,ice,27)+
  plan.fees.map((fee,i)=>{
   const y=gy(fee),c=colours[i]
   return text(74,y+9,'₹'+fee,c,27)+dot(132,y,6,c)+
    path(`M132 ${y}L588 ${gy(fee+plan.end*plan.rates[i])}`,c,6,'none','class="draw" pathLength="1"')
  }).join('')+'<g class="probe angleFade" style="--delay:1.45s">'+probe(plan,plan.focus)+'</g>'
}
export function bindFareGraph(scan,isRide){
 const plan=isRide?ride:parcel,input=scan.querySelector('input'),out=scan.querySelector('output')
 const original=document.querySelector('#picture svg').getAttribute('aria-label')
 function update(){
  if(!scan.isConnected)return
  const svg=document.querySelector('#picture svg')
  const x=scan.open?Number(input.value):plan.focus,unit=x+' '+plan.unit
  const prices=amounts(plan,x),status=unit+' · Gold ₹'+prices[0]+' · Green ₹'+prices[1]
  // A scan can begin before the line draw ends, or after replay replaced the SVG.
  for(const a of svg.getAnimations({subtree:true}))a.finish()
  svg.querySelector('.probe').innerHTML=probe(plan,x)
  svg.setAttribute('aria-label',scan.open?status+'. '+gap(prices)+'.':original)
  input.setAttribute('aria-valuetext',input.value+' '+plan.unit)
  out.innerHTML=`<b>${status}</b>${gap(prices)}`
 }
 input.oninput=scan.ontoggle=update
}

function missingRate(key){
 const rate=Number(key),cost=3+1.5*rate,title=key?'Pick · ₹'+key+'/min':'90 seconds = 1.5 minutes'
 const hint={
  2:'Green costs ₹6. With equal rates it stays ₹3 cheaper. Try a faster meter.',
  4:'Yes! ₹6 for the timed part, plus ₹3 at the start. Both meters reach ₹9.',
  6:'Green reaches ₹12. The extra ₹6 we need is for the whole 90 seconds. How much is that per minute?'
 }
 // At a per-minute rate r, each of the three 30-second intervals adds r/2.
 const graphic=text(320,40,title,ice,33)+text(168,96,'Start',muted,26)+
  many(3,j=>text(263+92*j,96,'30 s',muted,26))+
  many(2,i=>{
   const y=116+i*88,c=colours[i],increment=i?rate/2:1
   return text(61,y+44,names[i],c,29)+box(129,y,78,66,slate,9)+text(168,y+44,i?'₹3':'₹6',c,30)+
    many(3,j=>appear(.25+.42*j,box(224+92*j,y,78,66,c,9)+
     text(263+92*j,y+44,increment?'+'+increment:'?',ink,31)))+
    appear(1.64,text(553,y+44,'= ₹'+(i?key?cost:'?':9),c,32))
  })+appear(1.9,text(320,330,key?'Green adds ₹'+rate/2+' every 30 s':'What does half a minute cost?',ice,29))
 return {graphic,ok:rate===4,animateChoice:true,feedback:key?title+' · '+hint[key]:''}
}
const plans={once:['A',14,2],always:['B',8,3],never:['C',14,3]}
function deliveryChoice(key){
 const title=key?'Pick · Plan '+plans[key][0]:'Gold · ₹8 + ₹3 per km'
 const hint={
  once:'At 6 km they both cost ₹26. Plan A starts higher, but Gold catches up by ₹1 per kilometre.',
  always:'The fees and rates both match! These are two copies of one price rule.',
  never:'Yes! Each adds ₹3 per kilometre. Plan C starts ₹6 higher and stays there.'
 }
 const headers=['Plan','Start','Per km','At 6 km']
 const graphic=text(320,40,title,ice,33)+headers.map((label,i)=>text(94+150*i,91,label,muted,27)).join('')+
  [['Gold',8,3],...Object.values(plans)].map(([name,fee,rate],i)=>{
   const y=106+i*62,c=i?mint:gold,active=i&&name===plans[key]?.[0]
   const price=key?'₹'+(fee+6*rate):'?'
   return box(25,y,590,54,active?'#2d5573':slate,8,active?'stroke="#8edcff" stroke-width="3"':'')+
    text(94,y+38,name,c,30)+text(244,y+38,'₹'+fee,c,30)+text(394,y+38,'₹'+rate,c,30)+
    appear(.18+.32*i,text(544,y+38,price,c,30))
  }).join('')
 return {graphic,ok:key==='never',animateChoice:true,feedback:key?title+' · '+hint[key]:''}
}
export function rideScene(step,key,previous){
 if(step===0)return {graphic:opening(ride)}
 if(step===1)return bars(ride,key,previous)
 if(step===2)return {graphic:graph(ride)}
 return missingRate(key)
}
export function parcelScene(step,key,previous){
 if(step===0)return {graphic:opening(parcel)}
 if(step===1)return bars(parcel,key,previous)
 if(step===2)return {graphic:graph(parcel)}
 return deliveryChoice(key)
}
