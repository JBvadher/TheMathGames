// 10.2 · a ruler's edge represents the entire line, even beyond its ends.
const mint='#71efc7',gold='#ffd276',paper='#f4f8ff',lilac='#d4baff',rose='#ffa194',sky='#90d6ff',ink='#101b31'
const text=(x,y,label,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${label}</text>`
const note=(y,s,c=paper,size=30)=>text(504,y,s,c,size)
const path=(d,c,w=5,extra='')=>`<path d="${d}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" fill="none" ${extra}/>`
const dot=(x,y,c=paper,r=9,cls='')=>`<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="3"/>`
const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#183d4a" stroke="${mint}" stroke-width="5"/>`
const show=(time,body)=>`<g class="angleFade" style="--delay:${time}s">${body}</g>`
const trace=(d,c,time,w=6)=>path(d,c,w,`class="draw" pathLength="1" style="--delay:${time}s"`)
const final=(msg,time=5.9,c=paper)=>show(time,text(320,337,msg,c,31))
const dash='stroke-dasharray="6 9"'
function sweep(){
 // At a distance d the two crossings are ±√(25 − d²) from the perpendicular.
 return ring(178,186,110)+
  path('M178 186H288',mint,5)+text(235,221,'5 cm',mint,28)+
  '<g class="touchSweep"><g class="touchLift">'+path('M20 54H336',gold,6)+
  dot(178,54,paper,10,'touchWest')+dot(178,54,paper,10,'touchEast')+'</g></g>'+
  dot(178,186)+text(154,217,'O')+
  note(54,'Count the dots',sky,29)+
  show(.4,note(121,'3 cm · two'))+
  show(3.24,note(186,'5 cm · one',mint,32))+
  show(5.6,note(251,'6 cm · none'))+
  final('At 6 cm the line misses',6.35,gold)
}
function diameter(){
 return ring(182,170,116)+path('M22 170H342',gold,5)+
  trace('M182 170H66',sky,.75,9)+trace('M182 170H298',lilac,2.15,9)+
  dot(182,170)+text(182,210,'O')+
  show(1.55,dot(66,170)+text(126,146,'5 cm',sky,28))+
  show(2.95,dot(298,170)+text(238,146,'5 cm',lilac,28))+
  note(83,'Through O')+show(3.75,note(156,'2 crossings',gold))+
  show(4.75,note(231,'5 + 5 = 10',mint,32))+final('Diameter = 10 cm')
}
function turn(){
 return ring(185,172,100)+
  '<g class="touchTurn">'+path('M58 72H312',gold,6)+path('M185 172V72',lilac,6)+
  path('M166 72V91H185',paper,4)+dot(185,72,gold,10)+'</g>'+
  dot(185,172)+text(155,200,'O')+
  note(79,'Turn around O',sky,29)+note(152,'Radius 5 cm',lilac)+
  show(3.7,note(225,'Still 90°',gold,34))+final('The touch point moves',5.25)
}
function hidden(){
 // The visible segment from the middle to the right contains only one crossing.
 return ring(184,185,115)+path('M184 116H342',gold,7)+dot(276,116)+
  path('M184 185V116',lilac,5)+path('M201 116v17h-17',paper,3)+dot(184,185)+
  text(149,166,'3 cm',lilac,26)+text(184,221,'O')+
  note(73,'Just one dot?',gold)+
  trace('M184 116H24',gold,2.4,7)+show(3.27,dot(92,116,rose,11))+
  show(2.1,note(150,'Extend the line',sky,28))+
  show(4.2,note(230,'2 crossings',rose))+final('The full line is a secant')
}
function gap(){
 return ring(182,188,109)+path('M23 57.2H341',gold,3,dash)+
  path('M182 188V79',lilac,6)+dot(182,188)+text(155,158,'5 cm',lilac,26)+
  '<g class="touchIn">'+path('M23 79H341',gold,6)+'</g>'+
  show(.6,path('M208 57.2h13V79h-13',rose,3)+text(273,48,'1 cm',rose,28))+
  note(97,'Start at 6 cm',gold)+show(1.75,note(168,'6 − 5 = 1',rose,34))+
  show(3.2,note(236,'Move 1 cm in',sky,29))+show(5.2,dot(182,79,gold))+
  final('Now it touches once')
}
function reverse(){
 return ring(182,184,110)+path('M22 140H342',sky,3,dash)+
  '<g class="touchOut">'+path('M22 74H342',gold,6)+'</g>'+
  trace('M182 184V140',sky,.38)+trace('M182 140V74',gold,2.4)+dot(182,184)+
  text(133,177,'2 cm',sky,27)+show(2.75,text(144,129,'3 cm',gold,25))+
  show(3.45,dot(182,74,gold)+path('M182 91h17V74',paper,3))+
  note(70,'Find the radius',paper,28)+show(3.85,note(141,'2 + 3 = 5 cm',gold))+
  show(5.14,path('M182 187V294',mint,6)+text(232,242,'5 cm',mint,28)+note(228,'2 × 5 = 10',mint))+
  final('Diameter = 10 cm',6.55)
}
export const touchViews={1:sweep,2:diameter,7:turn,8:hidden,9:gap,10:reverse}

// Pivot the edge through T. The second crossing sweeps twice the angle at O.
// All measurements are in a common scale of 22 drawing units per centimetre.
export function pivotScene(key='flat',previous='flat'){
 const turns={flat:0,left:-30,right:30},angle=turns[key],side=Math.sign(angle)
 const tilted=angle!==0
 const wheel=ring(186,210,110)+path('M186 210V100',lilac,6)+
  dot(186,210)+text(186,250,'O')+
  `<g style="--before:${turns[previous]}deg;--after:${angle}deg">`+
  '<g class="coasterPivot">'+path('M20 100H352',gold,6)+'</g>'+
  dot(186,100,rose,10,'coasterOther')+'</g>'+dot(186,100,gold,11)+text(tilted?186:164,68,'T',gold,30)
 const tiltedArt=()=>{
  const x=186+side*55*Math.sqrt(3)
  const mirror=path(`M186 210L${(186+x)/2} 127.5`,sky,3,dash)+
   `<g transform="translate(${(186+x)/2} 127.5) rotate(${angle})">`+
   path(`M0 14h${side*14}v-14`,sky,3)+'</g>'
  return path(`M186 210L${x} 155`,rose,4)+dot(x,155,rose,10)+
   text(x+side*32,148,'S',rose,28)+show(2.48,mirror)+
   note(69,'T stays put',gold)+note(133,'S appears',rose)+
   note(210,'OT = OS',lilac,32)+note(255,'= 5 cm',lilac,32)+note(315,'2 crossings',paper)
 }
 const level=path('M186 118h18v-18',paper,3)+text(132,190,'5 cm',lilac,28)+
  trace('M186 100H252',rose,1.92)+
  show(2.9,dot(252,100)+text(277,74,'Q')+text(220,74,'3 cm',rose,26))+
  trace('M186 210L252 100',paper,3.06,4)+
  note(78,'OT = 5 cm',lilac)+
  show(3.55,note(155,'OQ = √34 cm',paper,29)+note(206,'≈ 5.83 cm',paper,29))+
  show(4.5,note(281,'Only T touches',gold,28))
 return {graphic:wheel+show(1.78,tilted?tiltedArt():level),
  feedback:tilted?'2 crossings · T and S. The line cuts the circle.':'1 point · OT is at 90° to the edge.',
  detail:'Keep T pinned. Tip the ruler and a second crossing S appears. The dashed line is a mirror. T and S are the same distance from O, so both sit on the rim. Switch back to level to see the two dots meet.'}
}
