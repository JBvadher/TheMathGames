import {scaleMotion} from './scaleMotion.js'
const ink='#10213a',paper='#f4f8ff',sky='#90d6ff',gold='#ffd276',mint='#71efc7',rose='#ffa194',dim='#28415d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const t=(x,y,v,c=paper,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${s}px;fill:${c}">${v}</text>`
const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const path=(d,c,w=4,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const show=(time,body,cls='angleFade')=>`<g class="${cls}" style="--delay:${time}s">${body}</g>`
const last=msg=>show(6.25,t(320,338,msg,mint,31))
const dashed='stroke-dasharray="8 9"'
const mark=(x,y)=>path(`M${x-15} ${y}v-15h15`,paper,2.5)
// All logos share one square corner and one unit scale per drawing.
function logo(x,y,w,h,c=paper){
 return path(`M${x} ${y}h${w}v-${h}Z`,c,4,dim)+path(`M${x} ${y}h${w}`,sky,6)+
  path(`M${x+w} ${y}v-${h}`,gold,6)+mark(x+w,y)
}
function printShop(){
 const print=(x,w,h,label,delay)=>show(delay,
  t(x+w*16,43,label,paper,31)+logo(x,250,w*32,h*32)+
  t(x+w*16,288,w+' cm',sky)+t(x+w*32+48,260-h*16,h+' cm',gold))
 return print(44,4,3,'Original',0)+print(276,8,5,'Print',.95)+show(2,t(320,342,'Did the shape change?',mint,31))
}
function tryHeight(key,previous){
 const h=Number(key??5),old=Number(previous??h),delay=old===h?.42:1.68
 const diff=h-6,verdict=['1 cm short','Edges match','1 cm too tall'][h-5]
 const graphic=t(320,37,'Original · 4 cm by 3 cm',paper,30)+
  '<g transform="translate(44 280)">'+
  `<g class="printHeight" style="--start:${old/h}">`+logo(0,0,256,h*32)+'</g></g>'+
  path('M44 280L300 88H340',mint,4,'none',dashed)+
  t(172,321,'8 cm',sky,31)+t(477,93,'Target · 6 cm',mint,29)+
  show(delay,t(477,165,'Print · '+h+' cm',gold,30)+t(477,226,verdict,diff?rose:mint,29)+
   t(477,295,'3 × 2 = 6',paper,32))
 return {graphic,feedback:h+' cm · '+verdict,
  detail:h===6?'Perfect fit. The 8 cm base is twice 4 cm, and 6 cm is twice 3 cm. The print covers the dotted slope exactly.':
  'Adding 4 to both sides makes the base 8 and the height 7. That’s one centimetre too tall. Try doubling each length instead.'}
}
function transfer(key){
 const w=Number(key??9),end=354+18*w
 const title=key?'Pick · '+w+' cm':'Find the short leg'
 const graphic=t(320,36,title,paper,30)+
  logo(43,248,144,108)+t(115,288,'8 cm',sky)+t(236,206,'6 cm',gold)+
  show(.7,path(`M354 54V270H${end}Z`,paper,4,dim)+
   path('M354 54V270',sky,6)+path(`M354 270H${end}`,gold,6)+
   path('M354 254h16v16',paper,3)+t(297,156,'12 cm',sky)+
   t((354+end)/2,308,key?w+' cm':'?',gold,31))+
  show(1.56,t(116,104,'Original',paper,26)+t(508,93,'Turned',paper,26))
 const hints={'8':'That’s the old long leg. The short leg starts at 6. How many times as long did the blue leg become?',
  '9':'Yes! Half of 6 is 3. Add that half to 6 and you have 9. Both legs are now 1.5 times as long.',
  '10':'You could get 10 by adding 4 to 6. The long leg grew by half its length. Add half of 6 to the short leg too.'}
 return {graphic,ok:w===9,feedback:key?title+' · '+hints[key]:''}
}
export function scaleScene(step,key,previous){
 if(step===1)return tryHeight(key,previous)
 if(step===3)return transfer(key)
 return {graphic:step===0?printShop():zoom()}
}

function zoom(){
 return t(320,38,'Double every length',paper,32)+
  '<g transform="translate(42 273)"><g class="logoZoom">'+logo(0,0,272,204)+'</g></g>'+
  path('M42 273h136v-102Z',paper,3,'none',dashed)+
  t(111,261,'4',sky,26)+t(151,226,'3',gold,26)+show(4.65,t(179,313,'8 cm',sky))+
  show(.5,t(480,105,'Base',sky,27)+t(480,152,'4 × 2 = 8',sky,36))+
  show(3.6,t(480,220,'Height',gold,27)+t(480,267,'3 × 2 = 6',gold,36))+
  show(4.65,t(352,182,'6 cm',gold,27))
}
function overlay(){
 return t(320,39,'Line up both bases',paper,32)+logo(52,274,280,175,rose)+
  show(1.2,path('M52 274L332 64V274',mint,4,'none',dashed))+
  t(192,318,'8 cm',sky)+show(2.35,path('M350 64h15v35h-15',gold,4))+
  show(3.18,t(487,92,'1 cm gap',gold,30))+
  show(4.1,t(482,168,'Print · 5 cm',rose,29)+t(482,225,'True · 6 cm',mint,29))+
  show(5.5,t(482,300,'6 − 5 = 1',paper,28))
}
function factors(){
 const blocks=(count,x,y,c)=>many(count,i=>show(.2*i,rect(x+34*i,y,32,36,c,4),'angleArrive'))
 return t(320,38,'How many copies fit?',paper,32)+
  t(68,106,'Base',sky,27)+blocks(4,138,77,sky)+show(1.3,blocks(4,274,77,sky))+
  path('M273 67v56',paper,3)+show(2.25,t(519,105,'8 ÷ 4 = 2',sky,29))+
  t(68,209,'Height',gold,27)+show(2.8,blocks(3,138,181,gold)+blocks(2,240,181,gold))+
  show(3.75,path('M309 181h31v36h-31Z',rose,3,'none',dashed)+path('M239 170v56',paper,3))+
  show(4.52,t(505,209,'5 ÷ 3 = 1⅔',gold,29))+
  show(5.25,t(320,274,'One block is missing',rose,29))+last('Different factors change the shape')
}
function addFour(){
 return t(320,37,'What if we add 4 cm?',paper,32)+
  logo(40,269,120,90)+
  show(1.25,path('M160 269H280',sky,7)+t(221,254,'+4',sky,28),'angleArrive')+
  show(2.6,path('M280 269V179',gold,6)+path('M280 179V59',rose,6)+t(318,128,'+4',rose,28))+
  show(3.55,path('M40 269L280 59',rose,4)+path('M40 269L280 89',mint,4,'none',dashed))+
  t(100,303,'4',sky,27)+t(135,244,'3',gold,27)+
  show(1.25,t(482,106,'4 + 4 = 8',sky,32))+
  show(2.6,t(482,167,'3 + 4 = 7',rose,32))+
  show(4.6,t(482,230,'Need 6 cm',mint,30))+last('Same addition · different shape')
}
function compare(){
 const grid=(x,y,w,h,c,delay)=>'<g data-product="">'+many(h,j=>many(w,i=>
  show(delay+.06*(j*w+i),rect(x+29*i,y+29*j,26,26,c,4),'angleArrive')))+'</g>'
 return t(320,39,'Rise ÷ run · same steepness?',paper,30)+
  t(208,79,'3',sky,30)+t(208,119,'4',gold,30)+path('M183 88h50',paper,3)+
  t(432,79,'5',gold,30)+t(432,119,'8',sky,30)+path('M407 88h50',paper,3)+
  show(.95,path('M233 68L407 110',sky,4))+show(3.45,path('M233 110L407 68',gold,4))+
  grid(62,158,8,3,sky,1.65)+grid(400,141,5,4,gold,3.6)+
  show(3.25,t(178,305,'3 × 8 = 24',sky,31))+show(5,t(471,305,'4 × 5 = 20',gold,31))+
  show(6.25,t(320,348,'24 ≠ 20 · flatter print',rose,29))
}
function quarters(){
 const parts=(n,y,c,delay)=>many(n,i=>show(delay+.58*i,rect(165+i*100,y,96,51,c,7)+t(213+100*i,y+36,'2',ink,29),'angleArrive'))
 return t(320,39,'Height is ¾ of the width',paper,32)+
  t(81,115,'Width',sky,28)+parts(4,79,sky,.4)+show(2.7,t(364,168,'8 ÷ 4 = 2 cm',sky,29))+
  t(81,246,'Height',gold,28)+parts(3,210,gold,3.48)+
  last('Three parts · 3 × 2 = 6 cm')
}
export function scalePicture(i){
 const paint={1:zoom,4:overlay,7:factors,8:addFour,9:compare,10:quarters}[i]
 return paint?paint():scaleMotion(i)
}
