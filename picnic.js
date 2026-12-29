// Real numbers, parts 4 and 5. Every count and time comes from the objects drawn.
const blue='#86cbff',gold='#ffcf74',mint='#64edc5',rose='#ff918c',ice='#eff6ff',muted='#b0c2df',ink='#0e213b'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const box=(x,y,w,h,c,edge='none',r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${edge}" stroke-width="2"/>`
const text=(x,y,t,c=ice,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${t}</text>`
const path=(d,c,w=3,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"/>`
const show=(content,time=0)=>`<g class="angleFade" style="--delay:${time}s">${content}</g>`
const juice=path('M0 -7V-14L6 -17',ice,2.5)+box(-10,-9,20,23,gold,ink,3)+
 path('M-8 -4H8',ink,2)+path('M-4 4Q0 -1 4 4Q3 12 -4 4',ink,1,ink)
const wrap=path('M-10 -8Q-12 -16 -4 -12Q1 -18 6 -12Q12 -14 10 -6',mint,2,mint)+
 path('M-11 -9L11 -7L6 14H-6Z',ink,2,mint)+path('M-8 -2L7 5M-7 5L4 10',ink,2)
const kinds=['juice','wrap']
function stock(total){
 const large=total[0]>12
 const points=total.map((n,k)=>{
  const cols=large?(k?10:6):n/3,rows=n/cols
  return Array.from({length:n},(_,i)=>[
   165+310*k+(i%cols-(cols-1)/2)*(large?27:k?44:54),
   176+(Math.floor(i/cols)-(rows-1)/2)*(large?45:61),large?1:1.45])
 })
 const background=total.map((n,k)=>box(18+310*k,60,294,230,'#192f4e')+
  text(165+310*k,40,n+(k?' wraps':' juice boxes'),k?mint:gold)).join('')
 return {points,background}
}
function packed(total,n){
 const points=[[],[]],per=total.map(t=>Math.floor(t/n)),rest=total.map(t=>t%n)
 const cols=n>6?n/2:n,span=600/cols,rows=n/cols
 const base=rows===2?103:164,height=rows===2?97:170
 const background=many(n,i=>{
  const x=20+(i%cols+.5)*span,y=base+Math.floor(i/cols)*121
  per.forEach((count,k)=>{
   const half=height/2,capacity=count>6?count/2:count
   const size=Math.min((span-18)/capacity/25,half/(count/capacity)/35,1.46)
   for(let j=0;j<count;j++){
    points[k][j*n+i]=[x+(j%capacity-(capacity-1)/2)*size*25,
     y+(k-.5)*half+(Math.floor(j/capacity)-(count/capacity-1)/2)*size*34,size]
   }
  })
  return path(`M${x-17} ${y-height/2}q17 -26 34 0`,muted,4)+
   box(x-span/2+4,y-height/2,span-8,height,'#203857','#557197',9)
 })
 rest.forEach((r,k)=>{
  for(let i=0;i<r;i++)points[k].push([435+(i-(r-1)/2)*37,318,1.12])
 })
 return {points,background,rest,per}
}
function bagChart(total,n){
 const layout=n?packed(total,n):stock(total)
 // Deal one item to every bag at once. A partial pass stays outside.
 const pass=n?Math.min(.38,3.5/(layout.per[0]+layout.per[1])):0
 function item(k,i){
  const [x,y,s]=layout.points[k][i]
  const delay=n?(Math.floor(i/n)+k*layout.per[0])*pass:(k ? .74 : 0)+(i%6)*.08
  const draw=`<g transform="scale(${s})">${k?wrap:juice}</g>`
  const piece=n?`<g class="shareSnack" style="--delay:${delay}s">${draw}</g>`:show(draw,delay)
  return `<g data-${kinds[k]}="${i}" transform="translate(${x} ${y})">${piece}</g>`
 }
 if(!n)return layout.background+total.map((count,k)=>many(count,i=>item(k,i))).join('')+
  text(320,337,'How many equal bags?',ice,33)
 const {per,rest}=layout
 const bags=many(n,i=>`<g data-bag="${i}">${per.map((count,k)=>many(count,j=>item(k,j*n+i))).join('')}</g>`)
 const loose=rest.map((r,k)=>many(r,j=>item(k,n*per[k]+j))).join('')
 const heading=text(86,34,n+' bags',ice,30)+text(220,34,'Each',muted,26)+text(365,34,per[0]+' juices',gold,29)+text(534,34,per[1]+' wraps',mint,29)
 const caption=loose?text(216,329,rest[1]+' wraps left',rose,32):text(320,329,'Nothing left over',mint,33)
 return layout.background+bags+loose+heading+show(caption,(per[0]+per[1])*pass)
}
function factorRows(){
 const totals=[12,18]
 const factors=Array.from({length:18},(_,i)=>i+1).filter(d=>totals.some(n=>n%d===0))
 const rows=totals.map((n,k)=>{
  const y=102+106*k
  return text(43,y+10,n,k?mint:gold,34)+factors.map((d,i)=>{
   if(n%d)return ''
   const x=111+66*i,shared=totals.every(t=>t%d===0)
   return show(box(x-28,y-29,56,58,shared?mint:'#284361')+text(x,y+11,d,shared?ink:ice,32),.07*i+.55*k)
  }).join('')
 }).join('')
 return text(320,37,'Which factors line up?',ice,33)+rows+
  show(box(111+66*factors.indexOf(6)-32,65,64,180,'none',gold)+
   text(320,320,'Greatest shared factor · 6',gold,34),1.45)
}
export function bagScene(step,key){
 if(step===2)return {graphic:factorRows()}
 const practice=step===3,total=practice?[24,40]:[12,18]
 const n=Number(key??(step===1?4:0))
 const graphic=bagChart(total,n)
 if(!n)return {graphic}
 const counts=total.map(t=>Math.floor(t/n))
 const label=n+' bags'
 if(practice){
  const hints={4:'Everything fits. Could you split each bag into two identical smaller bags?',
   8:'Yes! Each bag gets 3 juices and 5 wraps. Eight is the largest factor of both 24 and 40.',
   12:'The juices fit. Three wraps per bag use 36, leaving four wraps. Try fewer bags.'}
  return {graphic,feedback:label+' · '+hints[n],ok:n===8}
 }
 const detail=n===3?'Three bags use everything. But can we do better? Each bag has four juices and six wraps. Both counts are even. Try splitting every bag in two.':
  'Six bags fit perfectly. Each gets two juice boxes and three wraps. Could an even larger number of bags work? Check all the factors on the next step.'
 return {graphic,detail,feedback:label+' · '+counts[0]+' juices and '+counts[1]+' wraps each'}
}

function stageLights(){
 const lamps=[blue,gold].map((c,i)=>{
  const x=165+310*i
  const glow=path(`M${x-37} 134l-63 112h200l-63 -112Z`,'none',0,c+'28')+
   `<ellipse cx="${x}" cy="247" rx="100" ry="18" fill="${c}55"/>`
  return show(glow,.45)+path(`M${x-65} 113v-50h130v50`,muted,6)+
   box(x-53,74,106,63,'#284563',c)+box(x-41,123,82,13,c)+
   many(4,j=>box(x-37+j*20,85,13,24,'#14243d','none',4))+
   text(x,211,'Every '+(i?6:4)+' s',ice,33)
 }).join('')
 return text(320,38,'Both start at 0 seconds',ice,32)+lamps+show(text(320,326,'Next photo together?',mint,37),1)
}
function sharedPrimes(){
 const factors=[[2,2,null],[2,null,3],[2,2,3]]
 const rows=factors.map((row,i)=>{
  const y=90+i*81
  return show(text(101,y+11,['4','6','12'][i],i===0?blue:i===1?gold:mint,39)+text(176,y+10,'=',ice,35)+
   row.map((n,j)=>{
    const x=268+j*136
    if(!n)return ''
    const sign=j?text(i===1?404:x-68,y+11,'×',ice,32):''
    return sign+box(x-41,y-30,82,60,j===0?mint:i===0?blue:i===1?gold:ice)+text(x,y+12,n,ink,36)
   }).join(''),[0,.45,1.7][i])
 }).join('')
 return text(320,34,'Use the shared 2 once',mint,31)+rows+show(box(218,53,100,156,'none',mint),1)+
  show(text(320,336,'LCM = 12 · first match at 12 s',ice,31),2.15)
}
function clockRows(practice,delay,key){
 const end=practice?48:24,start=89,span=518
 const x=t=>start+span*t/end,at=t=>.2+3.6*t/end
 const times=[practice?6:4,practice?8:6].map((period,k)=>{
  const first=k?delay:0
  return Array.from({length:1+Math.floor((end-first)/period)},(_,j)=>first+period*j)
 })
 const matches=times[0].filter(t=>t>0&&times[1].includes(t))
 const reveal=!practice||key
 const rows=times.map((row,k)=>{
  const y=k?211:117,c=k?gold:blue,name=k?'gold':'blue'
  return text(40,y+9,k?'Gold':'Blue',c,26)+path(`M${start} ${y}h${span}`,'#577092',3)+row.map(t=>{
   const dot=`<circle data-${name}="${t}" cx="${x(t)}" cy="${y}" r="12" fill="${c}" stroke="${ink}" stroke-width="3"/>`
   return text(x(t),k?y+49:y-25,t,c,27)+show(dot,at(t))
  }).join('')
 }).join('')
 const sweep=`<path class="clockSweep" d="M${start} 101v126" stroke="${ice}" stroke-width="3" opacity="0"/>`
 const links=reveal?matches.map(t=>show(`<g data-meet="${t}">${path(`M${x(t)} 132V196`,mint,5)}</g>`,at(t)+.18)).join(''):''
 const [first,second]=matches
 const gap=reveal&&second?show(path(`M${x(first)} 158v12M${x(first)} 164H${x(second)}M${x(second)} 158v12`,mint,3)+
  box(x((first+second)/2)-70,143,140,42,ink)+text(x((first+second)/2),174,'+'+(second-first)+' s',mint,29),at(second)+.3):''
 const result=first?first+' s':'Never'
 const label=practice?key?'Your pick · '+key+' s':'First match?':first?'Next match · '+result:'Never · even vs odd'
 const caption=text(320,331,label,practice&&key&&Number(key)!==first?rose:mint,34)
 return {graphic:text(320,37,'Flash times in seconds',ice,32)+rows+sweep+links+gap+
  (practice?caption:show(caption,at(first??end)+.4)),result,first}
}
export function pulseScene(step,key){
 if(step===0)return {graphic:stageLights()}
 if(step===2)return {graphic:sharedPrimes()}
 const practice=step===3,delay=practice?2:Number(key??0)
 const {graphic,result,first}=clockRows(practice,delay,key)
 if(practice){
  const hints={8:'Eight is the time between gold flashes. Its first two are at 2 and 10. Follow both rows to their first match.',
   18:'Yes! Three blue jumps reach 18. Gold takes two jumps of 8 from 2 to reach the same spot.',
   24:'That’s the gap between matches. The lights start two seconds apart. Find the first pair of dots that line up.'}
  return {graphic,feedback:key?key+' s · '+hints[key]:'',ok:Number(key)===first}
 }
 const detail=delay===2?'Gold now starts at 2 and jumps 6 seconds to 8. Blue reaches 8 in two jumps of 4. They meet earlier! The gap to the next match at 20 is still 12 seconds.':
  'Gold starts at 1. Adding 6 keeps its times odd. Every blue flash lands on an even number. Even if you wait all day, they’ll never match.'
 return {graphic,detail,feedback:result+(first?' · next shared flash':' · no shared flash')}
}
