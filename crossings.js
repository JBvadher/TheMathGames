// Compare a second receipt against the same original. Keep both axes fixed.
const mint='#66edc2',gold='#ffd071',ice='#edf6ff',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const dot=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`

const blue='#82d7ff',rose='#ffa191'
const signed=n=>String(n).replace('-','−')
function wrap(x,y){
 return `<g transform="translate(${x} ${y}) rotate(-20)">`+
  dot(-12,-24,12,mint)+dot(14,-23,10,rose)+dot(0,-28,12,gold)+
  path('M-25 -20L0 -9L25 -20L14 31H-14Z',gold,3,'#ffe3b4')+
  path('M-17 -2L13 19M-14 11L3 24','#bd6f40',4)+'</g>'
}
function drink(x,y){
 return `<g transform="translate(${x} ${y})">`+
  path('M-3 -22L4 -37H15',ice,4)+path('M-20 -20H20L14 26H-14Z',mint,3,'#18736e')+
  path('M-22 -20H22',ice,5)+dot(0,3,9,mint)+'</g>'
}
function orderCard(){
 return text(320,39,'Same café, same prices',ice,32)+many(2,i=>{
  const y=113+i*108
  return box(22,y-48,596,94,slate,13)+many(i+1,j=>
   appear(.3+1.1*j+.6*i,wrap(84+j*211,y)+drink(156+j*211,y)+drink(212+j*211,y)))+
   appear(i*1.9,text(533,y+12,'₹'+100*(i+1),gold,36))
 })+appear(2.35,text(320,332,'Two bills. Two useful clues?',ice,31))
}
const bills={
 copy:['A',4,200,'Same line'],
 error:['B',4,210,'Parallel'],
 fewer:['C',3,180,'One crossing']
}
function secondBill(key,previous){
 const [name,drinks,total,kind]=bills[key],label='Bill '+name
 const [,oldDrinks,oldTotal]=bills[previous??key]
 const changing=previous&&previous!==key
 const marker=changing?`class="billPivot" style="--sx:${oldTotal/total};--sy:${oldTotal*drinks/(oldDrinks*total)}"`:''
 const gx=x=>80+4.55*x,gy=y=>262-3.05*y
 const axes=path('M80 63V262H597',muted,3)+text(79,51,'y',ice,27)+text(610,267,'x',ice,27)+
  many(6,i=>path(`M${gx(20*i)} 259v8`,muted,3)+text(gx(20*i),296,20*i,muted,25))+
  many(3,i=>path(`M75 ${gy(20+20*i)}h10`,muted,3)+text(43,gy(20+20*i)+9,20+20*i,muted,25))
 const line=(x,y,c,w,attr)=>path(`M80 ${gy(y)}L${gx(x)} 262`,c,w,'none',attr)
 const second=line(total/2,total/drinks,mint,5,'data-cost="second" stroke-dasharray="13 12" '+marker)
 const graphic=text(184,38,'x + 2y = 100',gold,30)+appear(changing?1.75:0,text(461,38,'2x + '+drinks+'y = '+total,mint,30))+axes+
  line(100,50,gold,8,'data-cost="first"')+
  (changing?second:appear(.48,second))+
  (key==='fewer'?appear(1.79,dot(gx(60),gy(20),11,ice,'stroke="#0c2037" stroke-width="3"')+
    path('M360 186L397 150',ice,2)+text(457,138,'(60, 20)',ice,29)):'')+
  appear(1.85,text(320,343,label+' · '+kind,ice,30))
 const detail=key==='error'?'Bill B lists two wraps and four drinks for ₹210. Double the first bill and you get ₹200. Same food, two totals! No prices can satisfy both.':
  'Bill C lists two wraps and three drinks for ₹180. Compare with the doubled order for ₹200. One drink vanished, along with ₹20. The crossing gives ₹60 per wrap and ₹20 per drink.'
 return {graphic,detail,feedback:label+' · '+kind+' · ₹'+total}
}
function compare(){
 return text(320,41,'Compare with a perfect double',ice,31)+
  text(320,94,'2x + 4y = 200',gold,35)+many(3,i=>{
   const y=116+80*i
   return appear(.6+i*.82,box(20,y,600,65,slate,11)+
    text(62,y+43,'ABC'[i],mint,30)+text(194,y+43,['0 = 0','0 = 10','y = 20'][i],ice,31)+
    text(448,y+43,['Every point','No solution','One solution'][i],i===1?rose:mint,29))
  })
}
function impossible(key){
 const title=key?'Pick · k = '+key:'Which k prevents a meeting?'
 const hints={4:'The lines meet at (16, −3). A negative y is allowed here. Try matching both coefficients.',
  6:'Yes! Tripling the first rule gives 3x + 6y = 30. The second needs 36 for that exact same expression.',
  8:'The pair (4, 3) works in both. Which k would give the same left side as three copies of the first rule?'}
 const header=text(320,40,title,ice,32)
 if(!key){
  const row=(y,terms,c)=>terms.map((term,i)=>{
   const x=180+90*i
   return (i%2?'':box(x-42,y-43,84,59,slate,8))+text(x,y,term,c,35)
  }).join('')
  return {graphic:header+row(112,['x','+','2y','=','10'],gold)+
   appear(.55,text(72,183,'× 3',gold,31)+path('M114 125v75m-9 -10l9 10 9 -10',gold,4))+
   appear(1.25,row(235,['3x','+','6y','=','30'],gold))+
   appear(2.1,row(322,['3x','+','ky','=','36'],mint))}
 }
 const k=Number(key),X=x=>76+29*x,Y=y=>224-18*y
 const trace=(a,b,c,colour,attr)=>path(`M76 ${Y(c/b)}L${X(17)} ${Y((c-17*a)/b)}`,colour,6,'none',attr)
 const point=k===6?'':dot(X(k===4?16:4),Y(k===4?-3:3),10,ice,'stroke="#10213a" stroke-width="3"')
 const graphic=header+path('M76 65V294M60 224H590',muted,3)+text(49,82,'y',muted,27)+text(607,232,'x',muted,27)+
  text(48,253,'0',muted,25)+trace(1,2,10,gold,'data-rule="first"')+
  trace(3,k,36,mint,'data-rule="second" class="draw" pathLength="1"')+
  text(435,89,'x + 2y = 10',gold,27)+text(435,127,'3x + '+k+'y = 36',mint,27)+
  appear(1.4,point+text(320,342,k===6?'No crossing':k===4?'Meet at (16, −3)':'Meet at (4, 3)',ice,31))
 return {graphic,feedback:title+' · '+hints[key],ok:k===6,animateChoice:true}
}
export function cafeScene(step,key,previous){
 if(step===0)return {graphic:orderCard()}
 if(step===1)return secondBill(key??'copy',previous)
 if(step===2)return {graphic:compare()}
 return impossible(key)
}

// x is horizontal position relative to the nozzle. The solid path is
// the physical water, the short dashed piece is a mathematical extension.
function spray(intro,key){
 const label={plus:'Plus',minus:'Minus',pair:'Both'}[key]
 const rule={plus:'(3 + 5)/4 = 2',minus:'(3 − 5)/4 = −0.5',pair:'(3 ± 5)/4'}[key]
 const roots=key==='plus'?[2]:key==='minus'?[-.5]:[-.5,2]
 const title=intro?'h = 2 + 3x − 2x²':label+' · '+rule
 const water=path('M201 149Q371 -28 541 267',blue,7,'none','data-water=""')+
  '<g class="streamX">'+dot(201,149,10,ice,'class="streamY"')+'</g>'
 const extension=intro?'':path('M116 267Q158.5 193.25 201 149',muted,4,'none','data-extension="" stroke-dasharray="7 10"')
 const end=intro?text(541,314,'?',gold,34):roots.map(x=>{
  const pos=201+170*x
  return dot(pos,267,12,x<0?ink:mint,`data-root="${x}" stroke="${x<0?rose:ink}" stroke-width="4"`)+
   text(pos,316,signed(x)+' m',x<0?rose:mint,29)
 }).join('')
 const graphic=text(320,42,title,ice,32)+box(32,267,576,13,slate,5)+
  path('M32 267H608',muted,4)+box(185,149,32,118,'#546c88',3)+box(177,146,48,18,gold,5)+
  path('M201 267v14',ice,3)+text(201,315,'0',ice,27)+text(594,246,'x',muted,26)+
  (intro?path('M145 150H160M152 150V267M145 267H160',gold,3)+text(92,213,'2 m',gold,29):text(100,139,'Behind',muted,26))+
  extension+water+appear(.55,end)
 const detail=key==='minus'?'Three minus five gives −2. Divide by 4 to get −0.5. The dotted extension hits the ground half a metre behind the nozzle. The water never goes there.':
  'Both positions give a height of zero. The spray only travels right, so only x = 2 is on its path. The dotted extension is just a prediction from the equation.'
 return {graphic,detail,feedback:label+' · '+rule}
}
function formula(){
 return text(320,40,'2x² − 3x − 2 = 0',ice,35)+
  ['a = 2','b = −3','c = −2'].map((t,i)=>appear(.34*i,box(39+193*i,61,174,58,slate,9)+text(126+193*i,101,t,gold,30))).join('')+
  appear(1.25,text(320,166,'(−3)² − 4 × 2 × (−2) = 25',ice,31))+
  appear(2.05,text(195,237,'x =',blue,34)+text(349,214,'3 ± 5',blue,33)+
   path('M265 225H433',blue,3)+text(349,260,'4',blue,31))+
  appear(2.86,text(167,300,'+ gives 2',mint,30)+text(475,300,'− gives −0.5',rose,30)+
   text(167,342,'Landing',mint,27)+text(475,342,'Behind',rose,27))
}
function arch(key){
 const title=key?'Pick · '+key+' m':'h = 3 + 2x − x²'
 const hints={2:'Adding the signed positions gives 2. For width, count from −1 to 0, then from 0 to 3.',
  3:'That covers the right side only. The arch starts a metre to the left of zero too.',
  4:'Yes! One metre left plus three right. The negative position belongs to this arch.'}
 const graphic=text(320,38,title,ice,32)+path('M30 263H610',muted,4)+
  path('M80 263Q324 -97 568 263',gold,12,'none','data-arch="" class="draw" pathLength="1"')+
  path('M202 176V274',muted,3,'none','stroke-dasharray="5 6"')+
  text(202,306,'0',ice,28)+text(324,164,'Marker',muted,27)+path('M262 160L202 179',muted,2)+
  (key?appear(1.36,dot(80,263,10,mint)+dot(568,263,10,mint)+text(80,306,'−1',mint,30)+text(568,306,'3',mint,30)+
   path('M80 338H202',blue,5)+path('M202 338H568',mint,5)+dot(202,338,6,ice)):
   appear(1.4,text(80,306,'?',gold,31)+text(568,306,'?',gold,31)))
 return {graphic,ok:key==='4',feedback:key?title+' · '+hints[key]:'',animateChoice:true}
}
export function jetScene(step,key){
 if(step===0)return spray(true,'plus')
 if(step===1)return spray(false,key??'plus')
 if(step===2)return {graphic:formula()}
 return arch(key)
}
