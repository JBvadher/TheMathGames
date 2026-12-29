// The square display and the skate ramp use the 640 × 360 lesson stage.
const blue='#85caff',mint='#66edc2',gold='#ffd071',ice='#edf6ff',rose='#ff9990',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const dot=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`
const border=c=>`stroke="${c}" stroke-width="3"`

function photo(x,y,size,i,c,tag=''){
 const sun=[10,22,26][i%3]
 return box(x,y,size,size,ice,3,tag)+`<g transform="translate(${x} ${y}) scale(${size/40})">
  ${box(3,3,34,30,c,1)+dot(sun,11,5,ice)+path('M3 27L14 15L22 24L28 18L37 28V33H3Z','none',0,'#26435e')}
 </g>`
}
function display(n,w,h){
 const unit=300/n,cols=n/w,rows=n/h
 // Leave the same gap around every pack, including one-row packs.
 const frames=many(cols*rows,i=>{
  const r=Math.floor(i/cols),c=i%cols,colour=(c+r)%2?gold:mint
  return appear(.1+i*.115,box(16+c*w*unit,32+r*h*unit,unit*w-5,unit*h-5,'none',5,
   border(colour)+` data-frame="${i}"`))
 })
 const pictures=many(n*n,i=>{
  const r=Math.floor(i/n),c=i%n,pack=Math.floor(r/h)*cols+Math.floor(c/w)
  const colour=(Math.floor(c/w)+Math.floor(r/h))%2?gold:mint
  return photo(20+c*unit,36+r*unit,unit-13,i,colour,`data-photo="${i}" data-pack="${pack}"`)
 })
 return pictures+frames
}
function singleRow(pack){
 const fit=Math.floor(6/pack),left=6%pack
 const pictures=many(6,i=>appear(1.5+Math.floor(i/pack)*.55,photo(354+i*44,184,34,i,i>=6-left?rose:mint)))
 const outline=many(fit,i=>box(349+i*44*pack,177,44*pack-2,48,'none',7,border(mint)))
 const remains=left?box(349+fit*44*pack,177,left*44-2,48,'none',7,border(rose)):''
 return appear(1.35,text(480,152,'Just one row',ice,30))+pictures+
  appear(2.55,outline+remains+text(480,278,fit+(fit===1?' full pack':' full packs'),ice,30)+
   text(480,321,left?left+' left over':'Exact fit',left?rose:mint,31))
}
function primePairs(){
 // The first pair is 2 × 3. A copy makes the second 6, then the
 // inner factors trade places on different arcs to collect like primes.
 const slots=[110,246,394,530]
 const pieces=slots.map((x,i)=>{
  const c=i<2?mint:gold
  const tile=box(x-44,121,88,76,c,12)+text(x,174,i<2?2:3,ink,43)
  const name=['','twoAcross','threeAcross',''][i]
  const content=name?`<g class="${name}">${tile}</g>`:tile
  return `<g data-factor="${i<2?2:3}">${i===1||i===3?appear(.6,content):content}</g>`
 }).join('')
 return text(320,37,'6 × 6 = 36',ice,35)+pieces+
  appear(1.15,text(178,171,'×',ice,34)+text(462,171,'×',ice,34)+text(320,171,'×',ice,34))+
  appear(3.25,path('M68 213v15h220v-15',mint,4)+path('M352 213v15h220v-15',gold,4)+
   text(178,277,'2 × 2 = 4',mint,31)+text(462,277,'3 × 3 = 9',gold,31)+
   text(320,339,'Same primes, twice each',ice,31))
}
function squareCheck(key){
 if(!key)return {graphic:box(39,64,246,246,slate,10,border(mint))+text(162,42,'n across',mint)+
  text(162,198,'n²',ice,55)+text(452,77,'One pack',gold,33)+
  appear(.35,many(25,i=>box(373+i%5*33,102+Math.floor(i/5)*33,28,28,gold,4)))+
  appear(1,text(452,311,'25 photos',ice,31))}
 const hints={25:'Five rows of five already fill one pack. That row is too short to have 25 as a factor.',
  5:'Yes! A pack of 25 contains a factor of 5. As 5 is prime, it must already divide the side.',
  10:'Try five rows of five. The total fits a pack of 25. You can’t make a pack of ten from one row.'}
 const ok=key==='5'
 return {graphic:display(5,5,5)+text(480,68,'Try n = 5',ice,34)+text(480,125,'5 × 5 = 25',mint,34)+
  text(480,185,'One full pack',ice,30)+text(480,236,'Row of 5',gold,30)+
  text(480,317,'Pick · '+key,ok?mint:rose,33),feedback:'Pick · '+key+' · '+hints[key],ok}
}
export function wallScene(step,key){
 if(step===3)return squareCheck(key)
 if(step===2)return {graphic:primePairs()}
 if(step===0)return {graphic:display(6,6,6)+text(480,75,'6 rows',ice,35)+text(480,125,'6 in each',ice,34)+
  appear(.5,text(480,203,'36 photos',mint,37))+appear(1.2,text(480,285,'Packs of 3?',gold,33))}
 const pack=Number(key??3),w=pack===4?2:3
 const count=36/pack+' packs'
 const graphic=display(6,w,pack/w)+text(480,49,'Whole wall',ice,31)+
  text(480,95,count,mint,37)+singleRow(pack)
 const detail=pack===4?'Each block is two by two. All 36 photos fit. But one row holds six. Pack four and two are left. How did the whole wall manage that?':
  'Each block is three by three. The wall fills four packs of nine. A single row has only six photos. It can’t fill even one pack of nine.'
 return {graphic,detail,feedback:count+' · '+(6%pack?(6%pack)+' left in one row':'One row fits exactly')}
}

// y increases upwards. Both diagrams keep the origin at the same pixel.
const X=x=>244+54*x,Y=y=>145-32*y
const signed=n=>String(n).replace('-','−')
const point=(x,y)=>'('+signed(x)+', '+signed(y)+')'
function axes(practice){
 const right=practice?469:427
 const grid=many(7,i=>path(`M${X(i-(practice?2:3))} 68V291`,'#29415f',1))+
  many(7,i=>path(`M70 ${Y(i-4)}H${right}`,'#29415f',1))
 const vertical=path('M244 294V60m-6 8l6 -8 6 8',muted,3)
 const horizontal=path(`M65 145H${right}m-9 -6l9 6 -9 6`,ice,3)
 return grid+vertical+horizontal+text(right+16,155,'x',ice,27)+text(265,76,'y',ice,27)+
  text(220,practice?182:122,'0',muted,27)
}
function ramp(step,x,previous){
 const equation=text(244,36,'y = x² − 4',ice,33)
 // This quadratic spans the two rims and its midpoint is (0, −4).
 const d='M136 145Q244 401 352 145'
 const rail=path(d,blue,7,'none','data-track=""')
 const base=path(d+'H415V299H74V145Z','none',0,'#183353')
 const labels=text(136,118,'−2',ice,28)+text(352,118,'2',ice,28)+
  text(144,282,'−4',ice,27)+path('M171 273H226',muted,2,'none','stroke-dasharray="5 5"')
 const diagram=equation+base+axes(false)+rail+labels
 const height=x*x-4,initial=Number(previous??-2)
 const moving=step===1&&initial!==x
 const marker=`<g ${moving?`class="bowlMotion" style="--from:${initial};--to:${x}"`:''}>
  ${dot(X(x),Y(height),19,rose+'44')+dot(X(x),Y(height),12,rose,'data-point="" stroke="#10213a" stroke-width="3"')}</g>`
 const side=text(546,94,'Rim',mint,32)+text(546,151,'y = 0',mint,34)
 if(step===0){
  // Begin with the physical reference level before adding graph paper.
  const supports=path('M84 151L147 296L155 191L198 296M404 151L341 296L333 191L290 296','#325373',6)
  const platform=path('M51 145H136M352 145H437',ice,8)+
   path('M59 145V83H115V145M375 145V83H429V145',muted,5)
  const deck=path('M201 232Q207 242 217 242H271Q281 242 287 232',gold,7)+
   dot(220,253,8,ice)+dot(268,253,8,ice)+dot(220,253,3,ink)+dot(268,253,3,ink)
  const guides=path('M136 145H352',mint,4,'none','stroke-dasharray="9 8"')+
   path('M244 152V229',rose,3,'none','stroke-dasharray="6 6"')
  return equation+base+supports+platform+rail+side+deck+appear(.5,guides+marker)+
   appear(1,text(546,233,'Centre',rose,31)+text(546,280,'x = 0',rose,34)+text(320,342,'Same height?',ice,32))
 }
 if(step===1){
  return diagram+marker+side+appear(moving?1.95:.1,text(546,227,'Height',muted,29)+
   text(546,276,'y = '+signed(height),height?rose:mint,34)+text(320,343,'Point · '+point(x,height),ice,33))
 }
 return diagram+side+appear(.25,dot(X(-2),Y(0),12,mint)+text(546,223,'x = −2',mint,31))+
  appear(1.25,dot(X(2),Y(0),12,mint)+text(546,276,'x = 2',mint,31))+
  appear(2,text(320,342,'Both have height zero',ice,32))
}
function newCurve(key){
 // x from -0.5 to 3.5. The vertex is at (1.5, -2.25).
 const graph=text(245,37,'y = x(x − 3)',ice,33)+axes(true)+
  path('M217 89Q325 345 433 89',blue,6,'none','data-track=""')+
  text(82,182,'−3',muted,26)+text(414,182,'3',ice,27)
 if(!key)return {graphic:graph+appear(.35,text(555,177,'y = 0',mint,33))+
  appear(.9,text(320,338,'Which two inputs?',ice,33))}
 const hints={only:'Three works. At the origin both coordinates are zero, so that point counts too.',
  both:'Yes! At 0 the first factor is zero. At 3 the second factor is zero. The origin is also the y-intercept.',
  minus:'Zero works. For the other input, solve x − 3 = 0. Move three units right from zero.'}
 const label={only:'3 only',both:'0 and 3',minus:'0 and −3'}[key],ok=key==='both'
 const roots=[0,3].map((x,i)=>appear(.3+i*.85,dot(X(x),Y(0),11,mint,'data-root="" stroke="#10213a" stroke-width="3"')+
  text(552,211+i*49,point(x,0),mint,29))).join('')
 return {graphic:graph+roots+text(554,86,'y = 0',mint,32)+text(320,335,'Pick · '+label,ok?mint:rose,33),
  feedback:label+' · '+hints[key],ok}
}
export function bowlScene(step,key,previous){
 if(step===3)return newCurve(key)
 const x=Number(key??0),y=x*x-4
 const detail=x<0?'Two units left means x = −2. Square the entire number. (−2) × (−2) is 4, so the height is 4 − 4 = 0. The left rim is a match.':
  'Two units right means x = 2. Its square is 4. Subtract 4 and you get height zero again. The right rim is a match too.'
 return {graphic:ramp(step,x,previous),detail,feedback:point(x,y)+(y?' · Below the rim':' · At the rim')}
}
