// 11.8. The centre sits above a horizontal chord. The triangle and the
// small piece share the very same endpoints, including during assembly.
const gold='#ffd276',mint='#71efc7',violet='#d4baff',rose='#ffa194',sky='#90d6ff',white='#f4f8ff',ink='#101b31',sea='#194952'
const text=(x,y,label,c=white,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${c}">${label}</text>`
const note=(y,label,c=white,size=30)=>text(482,y,label,c,size)
const path=(d,c,w=4,fill='none',attrs='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" ${attrs}/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const show=(t,body)=>`<g class="angleFade" style="--delay:${t}s">${body}</g>`
const trace=(d,c,t,w=5)=>path(d,c,w,'none',`class="draw" pathLength="1" style="--delay:${t}s"`)
const final=(s,t=6,c=white)=>show(t,text(320,336,s,c,31))
const six=fn=>Array.from({length:6},(_,i)=>fn(i)).join('')
const at=(x,y,g)=>`<g transform="translate(${x} ${y})">${g}</g>`
const rotate=(i,g)=>`<g transform="rotate(${i*60})">${g}</g>`
function wedge(r){
 const h=r*Math.sqrt(3)/2,a=-r/2,b=r/2
 const arc=`M${a} ${h}A${r} ${r} 0 0 0 ${b} ${h}`
 const cut=`M${a} ${h}H${b}`
 const sides=`M${a} ${h}L0 0L${b} ${h}`
 return {a,b,h,arc,cut,sides,tri:path(sides+'Z',mint,4,sea),piece:path(arc+'Z',gold,3,gold)}
}
const square=h=>path(`M0 ${h-18}h18v18`,white,3)
const angle=()=>path('M-26 45.033A52 52 0 0 0 26 45.033',white,3)+text(0,86,'60°',white,27)
function tart(){
 const {arc,sides,cut,piece}=wedge(125)
 const fruit=six(i=>rotate(i,dot(0,-87,22,'#822e51')+dot(-4,-90,14,'#db4d6d')+
  dot(-9,-95,5,'#ffd5ba')+path('M8 -100Q10 -121 29 -109Q22 -96 8 -100',mint,1,mint)+
  dot(32,-61,10,'#464d91')+dot(29,-64,4,'#b9ceff')))
 return at(169,151,dot(0,0,130,'#c97746')+dot(0,0,125,'#ffcb72')+dot(0,0,114,'#ffe6ad')+
  fruit+path(arc+'L0 0Z',ink,3,'#16344a')+path(sides,mint)+angle()+dot(0,0,6,white)+
  trace(cut,gold,.45,5)+'<g class="tartLift">'+piece+path(arc,rose,4)+'</g>')+
  note(69,'Radius 6 cm',mint,32)+show(.65,note(137,'Straight · chord',gold,29))+
  show(1.8,note(193,'Curved · arc',rose,29))+show(3.6,note(252,'Keep the strip',white,30))+
  final('Which area did we cut off?',4.6)
}
function sixth(){
 const {arc}=wedge(127)
 return at(168,166,six(i=>rotate(i,show(.35+i*.48,path(arc+'L0 0Z',ink,4,i===0?gold:i%2?sea:'#296772')+
  `<g transform="translate(0 82) rotate(${-60*i})">`+text(0,10,i+1,i?white:ink,31)+'</g>')))+dot(0,0,6,white))+
  note(69,'60° per slice',gold,30)+show(1.2,note(128,'360 ÷ 60 = 6'))+
  show(3.3,note(196,'Whole tart',mint)+note(246,'π × 6² = 36π cm²',white,28))+
  final('Sector = 36π ÷ 6 = 6π cm²',5.5,gold)
}
function measure(key){
 const height=key==='height',slant=key==='side'
 const {tri,cut,piece,sides,h}=wedge(240)
 const [label,detail]=height?['3√3 cm','Drop a line straight down from the centre to the cut. The square corner shows the height. The cut splits into two 3 cm halves. Use one right triangle to find the height.']:
  slant?['6 cm side','The side is 6 cm, but it meets the cut at 60°. Height must meet the cut at 90°. Switch to Height and look for the square corner.']:
  ['6 cm cut','The triangle has three equal sides.']
 const inside=height?
  trace('M0 0V'+h,violet,.3,6)+show(1.5,square(h)+text(-62,h-16,'3',gold)+text(65,h-16,'3',gold)+text(-24,119,'h',violet)):
  slant?trace('M0 0L120 '+h,rose,.3,7)+show(1.35,text(87,99,'6',rose)+path(`M74 ${h}a46 46 0 0 1 23 -39.837`,rose,4)+text(47,h-18,'60°',rose,25)):
  show(.6,angle()+text(-88,105,'6',mint)+text(88,105,'6',mint))
 const words=height?
  note(61,'Right triangle',violet)+show(1.35,note(125,'h² = 6² − 3²')+note(173,'= 27'))+show(3.25,note(240,'h = 3√3 cm',violet,33)):
  slant?note(66,'6 cm side',rose)+show(1.45,note(145,'Slants at 60°',rose))+show(3.25,note(225,'Height needs 90°',violet,28)):
  note(60,'Two equal radii',mint,29)+show(.65,note(120,'180° − 60° = 120°',white,27))+
   show(2.1,note(180,'120° ÷ 2 = 60°'))+show(3.6,note(248,'6 cm cut',gold,34))
 const graphic=at(165,44,piece+tri+path(sides,mint,4)+trace(cut,gold,.18,6)+inside+dot(0,0,6,white))+
  words+final(height?'Half the cut = 3 cm':slant?'Look for the square corner':'All three angles are 60°',4.2)
 return {graphic,feedback:label+(height?' · About 5.20 cm high':slant?' · Too long for the height':' · All sides equal'),detail}
}
function wrongHeight(){
 const {h,tri,cut}=wedge(232)
 return at(164,51,tri+path(cut,gold)+trace(`M0 0L116 ${h}`,rose,.2,7)+
  show(.92,text(91,97,'6',rose))+trace('M0 0V'+h,violet,2.6,6)+show(3.9,square(h)+text(-23,134,'h',violet)))+
  text(457,57,'Sloping side',rose)+trace('M343 91h232',rose,.8,10)+
  show(1.8,text(457,137,'6 cm',rose))+
  show(2.85,text(457,196,'Height',violet))+trace('M343 229h'+h,violet,3.6,10)+
  show(4.9,text(469,286,'3√3 ≈ 5.20 cm',violet,29))+final('Height meets the cut at 90°')
}
function separate(){
 const {piece,tri,cut}=wedge(238)
 return at(164,57,'<g class="tartTriangle">'+tri+angle()+path(cut,gold)+'</g><g class="tartStrip">'+piece+'</g>')+
  note(57,'Sector',white)+note(101,'6π cm²',white,33)+
  show(1.45,note(163,'Take out triangle',mint,27)+note(205,'− 9√3 cm²',mint,31))+
  show(3.9,note(265,'Strip ≈ 3.26 cm²',gold,29))+
  final('Minor segment = (6π − 9√3) cm²',5.45,gold)
}
function whole(){
 const {tri,piece}=wedge(118)
 return at(163,172,six(i=>rotate(i,tri+'<g class="tartJoin" style="--delay:'+(1.12+i*.6)+'s">'+piece+'</g>'))+
  dot(0,0,7,white))+
  note(62,'One hexagon',mint)+note(107,'6 triangles',mint)+
  show(2,note(185,'6 curved strips',gold))+
  show(4.9,note(255,'Whole tart',white,33))+final('6 triangles + 6 strips = 1 tart')
}
function grow(){
 const {piece,cut,tri}=wedge(214)
 const tile=(x,y,t)=>show(t,`<rect x="${x}" y="${y}" width="63" height="63" fill="${gold}" stroke="${ink}" stroke-width="3"/>`)
 return at(157,52,'<g class="tartGrow">'+tri+piece+path(cut,gold)+'</g>')+
  text(157,35,'Same angle',mint,29)+show(3.54,text(157,296,'6 cm → 12 cm',mint,29))+
  text(468,54,'Width × 2',white)+text(468,99,'Height × 2',white)+
  tile(405,131,.4)+tile(468,131,1.3)+tile(405,194,2.2)+tile(468,194,3.1)+
  show(4.6,text(468,296,'2 × 2 = 4',gold,32))+final('Area grows four times',5.9,gold)
}
export const tartViews={1:tart,2:sixth,7:wrongHeight,8:separate,9:whole,10:grow}
function decal(key){
 const {piece,cut,tri,arc}=wedge(228)
 const choice={
  twice:['7 cm²','Doubling a length doubles both width and height. How many of the original areas does that make?'],
  four:['13 cm²','Yes! Same angle, twice the radius. Four times the area of the tiny strip, rounded at the end.'],
  all:['75 cm²','That’s the whole sector. Take out the triangle to leave only the curved strip.']
 }[key]
 const ok=key==='four',c=ok?mint:rose
 const graphic=at(161,48,(key==='all'?path(arc+'L0 0Z',rose,4,'#763c49'):tri+piece)+
  trace(cut,gold,.5,5)+angle()+dot(0,0,7,white))+
  note(63,'Across centre',sky,29)+note(108,'24 cm',sky,34)+
  show(.55,note(169,'Radius = 12 cm',mint,29))+
  (choice?note(239,'Pick · '+choice[0],c,31):note(239,'Area?',gold,35))+
  final(key==='all'?'Sector includes the triangle':key==='twice'?'Length × 2 · area × ?':ok?'4 × (6π − 9√3) ≈ 13.04 cm²':'Same angle · new radius',1.85,choice?c:white)
 return {graphic,ok,feedback:choice?choice[0]+' · '+choice[1]:''}
}
export function tartScene(step,key){
 if(step===1)return measure(key??'cut')
 if(step===3)return decal(key)
 return {graphic:step===0?tart():separate()}
}
