// Independent diagrams for exact lengths and zeroes on a waterline.
const blue='#8edcff',mint='#66edc2',gold='#ffd071',ice='#edf6ff',rose='#ff9990',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const dot=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`
const signed=n=>String(n).replace('-','−')

function squarePrint(){
 return box(79,61,238,238,ice,4)+box(88,70,220,220,'#29587b',2)+
  dot(249,120,27,gold)+path('M88 228l70 -83 62 69 39 -38 49 56v58H88Z','none',0,'#568f90')+
  path('M88 265l70 -54 60 42 42 -25 48 41v21H88Z','none',0,'#143f4d')+
  path('M79 299L317 61',mint,6,'none','class="draw" pathLength="1"')+
  text(198,341,'1 cm',ice,29)+`<g transform="translate(54 180) rotate(-90)">${text(0,0,'1 cm',ice,29)}</g>`+
  text(475,82,'Diagonal d',mint,33)+appear(.6,text(475,146,'d² = 1² + 1²',ice,32))+
  appear(1.25,text(475,210,'d = √2 cm',mint,36)+text(475,292,'A fraction?',gold,32))
}
function areaGrid(x,y,n,unit,c,when){
 const edge=unit*n,left=x-edge/2,top=y-edge/2
 const lines=many(n-1,i=>{
  const d=(i+1)*unit
  return path(`M${left+d} ${top}v${edge}M${left} ${top+d}h${edge}`,ink,1.6)
 })
 return appear(when,box(left,top,edge,edge,c,1,`data-area="${n}"`)+lines)
}
function testFraction(key){
 const [a,b]=key.split('/').map(Number),unit=128/b
 const actual=a*a,goal=2*b*b
 const comparison=actual+(actual<goal?' < ':' > ')+goal
 const graphic=text(320,36,'Does '+key+' square to 2?',ice,31)+
  areaGrid(133,155,a,unit,mint,0)+areaGrid(384,155,b,unit,gold,.48)+areaGrid(554,155,b,unit,gold,1)+
  text(469,165,'+',ice,29)+text(133,284,a+'² = '+actual,mint,30)+
  text(469,284,'2 × '+b+'² = '+goal,gold,30)+appear(1.55,text(320,338,comparison.replace('<','&lt;'),ice,33))
 const detail=a===10?'Ten sevenths is a little too long. Its square is 100/49. We need 98/49 to make exactly 2. That’s two little squares too many.':
  'Seventeen twelfths looks convincing. Its square is 289/144, just 1/144 above 2. Could a fraction we haven’t tried work? Let’s check them all with one argument.'
 return {graphic,detail,feedback:key+' · '+comparison+' · '+(actual<goal?'Too short':'Too long')}
}
function commonFactor(){
 const fraction=(x,top,bottom,c)=>text(x,137,top,c,39)+path(`M${x-40} 159h80`,ice,4)+text(x,210,bottom,c,39)
 const factors=many(2,i=>{
  const y=92+74*i
  return appear(.85+i*.8,box(239,y,54,60,gold)+text(266,y+43,'2',ink,38)+text(347,y+42,i?'× m':'× k',ice,34))
 })
 const cancel=path('M236 156l59 -69M236 230l59 -69',rose,5,'none','class="draw" pathLength="1" style="--delay:2.7s"')
 return text(320,43,'Suppose a/b is in simplest form',ice,29)+fraction(84,'a','b',ice)+
  text(175,171,'=',ice,39)+path('M232 159h158',ice,4)+factors+cancel+
  appear(3.9,text(444,171,'=',ice,39)+fraction(543,'k','m',mint))+
  appear(2.15,text(320,282,'Both share 2',gold,33))+appear(4.3,text(320,333,'We can still simplify!',rose,32))
}
function testThree(key){
 const choices={nine:'9k²',three:'3k²',one:'k²'}
 const hints={nine:'That’s a². The other side is 3b². What do you get when you divide both sides by 3?',
  three:'Yes! Divide 9k² by 3. Now b² has a factor of 3, so b does too. Both parts of the fraction share 3.',
  one:'You divided by 3 twice. We need one of the three equal shares of 9k². How many k² tiles are in one share?'}
 const pick=choices[key],ok=key==='three'
 const groups=many(3,i=>{
  const x=26+i*199
  return appear(.3+i*.5,box(x,123,190,94,slate,10)+many(3,j=>
   box(x+7+j*60,139,55,62,i===0?gold:mint,6)+text(x+34+j*60,181,'k²',ink,29))+
   path(`M${x+4} 227v10h182v-10`,ice,3)+text(x+95,274,'b²',ice,31))
 })
 const graphic=text(320,40,'a = 3k',gold,32)+text(320,93,'9k² = 3b²',ice,39)+groups+
  appear(1.8,text(320,336,pick?'Pick · '+pick:'One share = ?',pick&&!ok?rose:mint,33))
 return {graphic,ok,feedback:pick?'Pick · '+pick+' · '+hints[key]:''}
}
export function proofScene(step,key){
 if(step===0)return {graphic:squarePrint()}
 if(step===1)return testFraction(key??'7/5')
 if(step===2)return {graphic:commonFactor()}
 return testThree(key)
}

// A quadratic Bézier with a fixed width gives the exact parabola on
// the visible interval. Lifting changes every y coordinate equally.
function arc(x,y,span,rise,c,width,attr=''){
 return path(`M${x-span} ${y-rise}Q${x} ${y+rise} ${x+span} ${y-rise}`,c,width,'none',attr)
}
function tank(){
 const bubbles=many(9,i=>dot(65+(i*83)%465,212+(i*37)%80,4+i%3*2,'none','stroke="#458ab3" stroke-width="2"'))
 return box(35,167,570,134,'#1b5374',0)+bubbles+
  path('M31 70V305H609V70',muted,8)+path('M89 70H192M448 70H551',muted,5)+
  arc(320,230,128,160,gold,9,'class="draw" pathLength="1"')+
  path('M35 167H605',blue,5)+text(116,148,'y = 0',blue,31)+text(320,43,'One bent wire',gold,34)+
  appear(1.4,text(320,348,'Count the surface contacts',ice,29))
}
function threeLevels(){
 return text(320,43,'Same wire, different heights',ice,31)+many(3,i=>{
  const x=114+i*206,h=i-1
  return appear(.6*i,box(x-98,157,196,85,'#174b6b',0)+path(`M${x-98} 157h196`,blue,4)+
   arc(x,157-24*h,80,62,gold,6)+many(2-i,j=>dot(x+(i?0:(j?1:-1)*80*Math.sqrt(24/62)),157,10,mint,'stroke="#10213a" stroke-width="3"'))+
   text(x,282,['x² − 1','x²','x² + 1'][i],ice,30)+text(x,330,['2 zeroes','1 zero','0 zeroes'][i],mint,31))
 })
}
function levelGraph(h,from,practice,key){
 const moving=from!==h
 const x=254,y=177,low=y-30*h
 const count=h<0?2:h===0?1:0,label=count+(count===1?' zero':' zeroes')
 const colour=h>0?rose:mint
 const rule=practice?'(x − 3)²':'x²'
 const equation='y = '+rule+(h===0?'':h>0?' + '+h:' − '+(-h))
 const water=box(43,y,415,139,'#184c6a',0)+path('M43 177H458',blue,4,'none','data-water=""')
 const grid=many(9,i=>path(`M53 ${57+i*30}H451`,'#5682a5',1,'none','opacity=".36"'))+
  many(7,i=>path(`M${53+i*67} 52V315`,'#5682a5',1,'none','opacity=".36"'))
 const ticks=many(5,i=>{
  const pos=x+(i-2)*67
  return path(`M${pos} 172v10`,ice,3)+text(pos,347,i+(practice?1:-2),muted,26)
 })
 const axisX=practice?53:x
 const axes=path(`M${axisX} 312V47m-6 7l6 -7 6 7`,muted,3)+text(axisX+19,54,'y',muted,25)+
  text(465,157,'x',muted,25)+ticks
 const radius=67*Math.sqrt(Math.max(0,-h))
 // Ghost circles are used only in transit. The underlying still has
 // precisely the final number of contact markers, even without CSS.
 const contacts=many(moving?2:count,i=>{
  const sign=i?1:-1,active=i<count
  return dot(x+sign*radius,y,11,mint,`class="waterDot ${i?'rightDot':'leftDot'}" ${active?'data-contact=""':'opacity="0"'} stroke="${ink}" stroke-width="3"`)
 })
 const wire=arc(x,low,67*2.1,30*2.1**2,gold,7,'data-wire=""')
 const graphic=box(43,16,415,300,'#152c48',7)+water+grid+axes+
  `<g ${moving?`class="liftWire" style="--old:${from};--end:${h};--radius:${radius}px"`:''}>${wire+contacts}</g>`
 const pick=practice&&key?key+' units':''
 const status=text(547,79,'Surface',blue,27)+text(547,121,'y = 0',blue,33)
 const result=text(546,198,'Bottom',muted,27)+text(546,236,'y = '+signed(h),ice,29)+
  text(545,299,practice&&!key?'Lift by ?':label,colour,30)
 const title=pick?'Lift · '+pick:equation
 return {graphic:graphic+status+appear(moving?2.48:.2,result)+(moving&&!pick?appear(2.48,text(250,36,title,ice,28)):text(250,36,title,ice,28)),label}
}
export function wireScene(step,key,previous){
 if(step===0)return {graphic:tank()}
 if(step===2)return {graphic:threeLevels()}
 const practice=step===3,h=practice?Number(key??0)-4:Number(key??-1)
 const from=practice?-4:Number(previous??h)
 const {graphic,label}=levelGraph(h,from,practice,key)
 if(practice){
  const hints={2:'The lowest point is still two units under water. The wire crosses twice. How much farther up can you go?',
   4:'Yes! The bottom rises from −4 to 0. At x = 3, the wire just touches the surface.',
   5:'The bottom is one unit above the surface now. Lower it by one to make contact.'}
  return {graphic,ok:h===0,animateChoice:true,feedback:key?key+' units · '+hints[key]:''}
 }
 const detail=h===0?'The dots meet at x = 0. The wire just touches the surface and turns back up. One place means one distinct zero. What if we lift it again?':
  'Even the lowest point is one unit above the surface. The wire is completely dry! No real input gives a height of zero.'
 return {graphic,feedback:label+' · '+(h<0?'Crosses twice':h===0?'Touches once':'Misses the surface'),detail}
}
