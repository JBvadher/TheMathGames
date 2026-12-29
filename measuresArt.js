import {rollScene} from './wheels.js'
// Coordinates belong to the 640 × 360 lesson stage. All labels are SVG text.
const mint='#63ebbf',gold='#ffce71',violet='#b5a2ff',rose='#ff8b89',ice='#edf4ff',muted='#a6b8d8',ink='#101b31'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const motion=(kind,i=0)=>`class="${kind}" style="--delay:${i*.07}s"`
const text=(x,y,t,color=ice,size=25,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${color};font-size:${size}px">${t}</text>`
const box=(x,y,w,h,fill,edge='none',radius=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${radius}" stroke="${edge}" stroke-width="2"/>`
const path=(d,c,w=3,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}" ${extra}/>`
const line=(x,y,a,b,c,w=3,dash=false)=>path(`M${x} ${y}L${a} ${b}`,c,w,'none',dash?'stroke-dasharray="6 7"':'')
const trace=(d,c,w=4,i=0)=>path(d,c,w,'none',`pathLength="1" ${motion('draw',i)}`)
const oval=(x,y,a,b,fill,c='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`
const dot=(x,y,c=gold,r=6)=>oval(x,y,r,r,c)
const layer=(content,i=0,cls='rise')=>`<g ${motion(cls,i)}>${content}</g>`
function notes(rows,cx=480,width=280){
 const H=rows.length*54+16,top=180-H/2
 return box(cx-width/2,top,width,H,'#172943','#344965',18)+rows.map((item,i)=>{
  const [s,c]=typeof item==='string'?[item,i===rows.length-1?mint:ice]:item
  return layer(text(cx,top+43+i*54,s,c,Math.min(26,Math.floor((width-16)/(s.length*.6)))),i*2)
 }).join('')
}
const size=(x,y,x2,y2,label,c=gold)=>{
 const v=x===x2
 return line(x,y,x2,y2,c,2)+[ [x,y],[x2,y2] ].map(([u,w])=>line(u-(v?6:0),w-(v?0:6),u+(v?6:0),w+(v?0:6),c,2)).join('')+
 text(v?x+10:(x+x2)/2,v?(y+y2)/2+8:y+28,label,c,23,v?'start':'middle')
}
function circles(p,s){
 const x=172,y=178,r=125
 const ring=oval(x,y,r,r,'#16374b',muted,3)
 if(p===1)return ring+many(30,i=>`<g transform="rotate(${12*i} ${x} ${y})">${dot(x,y-108,muted,2.5)}</g>`)+
  oval(x,y,81,81,'#163048','#375779')+oval(x,y,45,45,'#10233d','#34516b')+trace('M172 178H297',gold)+text(231,163,'7 cm',gold)+
  (s?trace('M172 178H47',mint,5,2)+text(111,163,'7 cm',mint):'')+dot(x,y)+notes(s===0?['Centre → rim','7 cm']:s===1?['Two radii','7 cm + 7 cm']:['Diameter','2 × 7 cm','14 cm'])
 if(p===2)return rollScene(s).graphic
 if(p===3)return pizzaScene(s).graphic
 if(p===4)return beamScene(s).graphic
 if(p===6)return fenceScene(s).graphic
 if(p===7)return cutScene(s).graphic
 if(p===10){
  return box(68,102,504,168,'#154543',mint,84)+path('M152 102H488V270H152Z','none',0,'#283862')+
   [152,488].map(a=>line(a,102,a,270,ice,2,true)).join('')+size(152,45,488,45,'40 m')+
   (s===1?trace('M152 102A84 84 0 0 0 152 270',gold,7)+trace('M488 102A84 84 0 0 1 488 270',gold,7):'')+
   (s===2?trace('M152 102H488A84 84 0 0 1 488 270H152A84 84 0 0 1 152 102Z',gold,5):'')+
   text(320,192,s===2?'800 m²':'20 m across',ice)+text(320,323,s===0?'A lap and the area inside':s===1?'Two halves make a full circle':'Total area = 800 + 100π m²',mint)
 }
 const deg={5:60,8:60,9:120}[p]
 const a=Math.PI*deg/360,d=r*Math.sin(a),h=r*Math.cos(a),l=x-d,u=x+d,v=y-h
 const arc=`M${l} ${v}A125 125 0 0 1 ${u} ${v}`
 const tri=`M${l} ${v}L172 178L${u} ${v}`
 const rows={
  5:[['60° bend','r = 9 m'],['60 ÷ 360','1/6 of a rim'],['Rim = 18π m','18π ÷ 6','3π m']],
  8:[['Radius 6 cm','60° cut'],['Three 60° angles','Chord = 6 cm'],['Height 3√3','Triangle 9√3','(6π − 9√3) cm²']],
  9:[['Radius 4 cm','120° cut'],['Each half','30° · 60° · 90°','Height = 2 cm'],['Triangle 4√3','Keep the rest','(32π/3 + 4√3) cm²']]
 }[p][s]
 const chord=p>=7
 return ring+path(arc+'L172 178Z',violet,2,'#504588')+
  (chord?layer(path(arc+'Z',mint,2,'#20806e'),1)+(s?trace(`M${l} ${v}H${u}`,gold):''):'')+
  (p===9&&s===2?layer(path(`M${u} ${v}A125 125 0 1 1 ${l} ${v}Z`,gold,4,'#70512a')):'')+
  path(tri,ice,2)+
  ((p===8&&s===2)||(p===9&&s)?line(x,v,x,y,gold,3,true)+path(`M172 ${v+10}h10v-10`,gold,2):'')+
  trace(arc,p===9&&s===2?muted:mint,p===5?9:5)+dot(x,y)+text(x,218,deg+'°',gold)+
  text(x,263,chord?(p===9&&s===2?'Larger part':'Chord cut'):p===5?'Arc':'Sector',ice,23)+notes(rows)
}
export function measuresArt(ch,part,step){
 return [circles,solids,statistics,probability][ch-11](part,step)
}
const shade=(x,y,R,H)=>many(12,i=>line(x-R+i*R/12,y,x-R+i*R/12,y+H,'#d8fff7',1,false).replace('<path','<path opacity=".12"'))
function cylinder(x,y,R,H,top=true){
 const b=R*.25
 return path(`M${x-R} ${y}v${H}a${R} ${b} 0 0 0 ${R*2} 0v-${H}Z`,mint,2,'#164e59')+shade(x,y,R,H)+
  oval(x,y,R,b,top?'#207875':'none',mint)
}
function sphere(x,y,r){
 return oval(x,y,r,r,'#8d5f37',gold,3)+many(16,i=>oval(x-i*.024*r,y-i*.023*r,r*(1-.06*i),r*(1-.06*i),'#fff0a315'))+
 oval(x-r*.36,y-r*.44,r*.19,r*.11,'#fff9d5aa')+oval(x,y,r,r*.25,'none',gold,1.3)
}
function dome(x,y,r){
 return path(`M${x-r} ${y}a${r} ${r} 0 0 1 ${2*r} 0a${r} ${r*.25} 0 0 1 -${2*r} 0Z`,gold,3,'#946039')+
 many(7,i=>path(`M${x-r+i*r*.135} ${y}Q${x-r+i*r*.135} ${y-r*.75} ${x} ${y-r}`,'#ffcf7335',2))+
 oval(x-r*.32,y-r*.62,r*.22,r*.105,'#fff0ae77')
}
function solids(p,s){
 let art='',rows
 if(p===1)return tankScene(s).graphic
 if(p===3)return tinScene(s).graphic
 if(p===8)return joinScene(s).graphic
 if(p===10){
  const y=124,h=149,w=146,j=78,X=51,b=y+h
  art=path(`M51 ${y}h${w}v${h}H51Z`,mint,2,'#225557')+path(`M${X+w} ${y}l${j} -63v${h}l-${j} 63Z`,mint,2,'#15384c')+
   path(`M51 ${y}l${j} -63h${w}l-${j} 63Z`,mint,2,'#2e8c85')+
   size(X,b+12,X+w,b+12,'8 cm')
  art+=layer(oval(163,92,55,24,'#10283b',gold,3)+oval(160,97,44,17,'#235269')+line(163,92,218,92,gold)+dot(163,92,gold,4))+
  (s===1?layer(path('M108 92a55 55 0 0 0 110 0','#f7cf84',3,'#16213699','stroke-dasharray="6 6"')):'')+
  (s===2?layer(oval(163,92,55,24,'#60412e',gold,3)+oval(153,95,37,14,'#e6a84b55')):'')
  rows=[['Side 8 cm','Bowl r = 3 cm'],['Cube 512 cm³','Remove 18π cm³','512 − 18π'],['Lose disc 9π','Gain bowl 18π','(384 + 9π) cm²']]
 }else if(p===2){
  const R=62,H=206
  art=cylinder(148,76,R,H)+size(148+R+14,76,148+R+14,76+H,'10 cm')+line(148,76,148+R,76,gold,4)+text(149,39,'3 cm',gold)
  if(s)art+=many(s===1?1:10,i=>layer(oval(148,76+H-i*H/10,R,R*.25,'#5bead934',mint,1.7),i))
  rows=[['Water depth','10 cm'],['Base area','π × 3²','9π cm²'],['10 × 9π','90π cm³','≈ 283 mL']]
 }else if(p===4||p===5){
  const x=p===4?150:95,R=p===4?89:52,H=p===4?213.6:139,y=p===4?63:106,b=y+H
  art=path(`M${x} ${y}L${x-R} ${b}a${R} ${R/4} 0 0 0 ${R*2} 0Z`,violet,3,'#493f70')+oval(x,b,R,R/4,'none',violet,2)
  if(p===4){
   art+=line(x,y,x,b,mint,3,true)+text(x-13,212,'12',ice,24,'end')+line(x,b,x+R,b,mint,3)+text(x+45,251,'5',mint)+
    (s?layer(path(`M${x} ${y}V${b}h${R}Z`,gold,3,'#ffce712d')+path(`M150 ${b-13}h13v13`,gold,2)+text(235,172,s===2?'13':'?',gold)):'')
   rows=[['Height 12 cm','Radius 5 cm'],['Right triangle','ℓ² = 12² + 5²','ℓ² = 169'],['Slant 13 cm','π × 5 × 13','65π cm²']]
  }else{
   art+=cylinder(247,y,R,H)+text(171,55,'r = 3 cm  ·  h = 8 cm')+
    (s?many(s===1?1:3,i=>layer(box(197,b-(i+1)*H/3,100,H/3,'#63ebbf46',mint,2)+text(247,b-(i+.5)*H/3+8,String(i+1)),i*3)):'')
   rows=[['Same height','Same base'],['Full cylinder','9π × 8','72π cm³'],['Three fills','72π ÷ 3','24π cm³']]
  }
 }else if(p===6||p===7){
  if(p===6){
   art=s===1?many(4,i=>layer(oval(105+i%2*125,111+124*Math.floor(i/2),57,57,'#865937',gold),i*2,'pop')):sphere(165,165,116)+line(165,165,281,165,ice,3)
   rows=[['Sphere','r = 3 cm'],['Four discs','4 × 9π','36π cm²'],['Volume','4π × 27 ÷ 3','36π cm³']]
  }else{
   art=dome(165,s===2?153:196,117)+(s===2?layer(oval(165,265,117,30,'#244e60',mint)+text(165,274,'9π cm²',mint)):text(164,265,'r = 3 cm',gold))
   rows=[['Paint the dome','r = 3 cm'],['Half the skin','2 × 9π','18π cm²'],['Add one disc','18π + 9π','27π cm²']]
  }
 }else{
  const r=61,y=s===1?141:117,h=122
  art=`<g transform="rotate(180 163 ${y+h+(s===1?22:0)})">${dome(163,y+h+(s===1?22:0),r)}</g>`+
   cylinder(163,y,r,h)+layer(dome(163,y-(s===1?48:0),r))+
   size(249,y,249,y+h,'6 mm')
  rows=[['Inner r = 3 mm','Two caps'],['Cylinder','π × 9 × 6','54π mm³'],['One sphere','54π + 36π','90π mm³']]
 }
 return art+notes(rows[s])
}
function statistics(p,s){
 if(p===2)return groupScene(s).graphic
 if(p===3)return meanScene(s).graphic
 if(p===6)return queueScene(s).graphic
 if(p===7)return medianScene(s).graphic
 if(p===8)return modeScene(s).graphic
 if(p===1){
  const scores=s?[4,4,5,7,30]:[4,7,5,4,30]
  return scores.map((v,i)=>{
   const x=81+i*94,y=251-(s===2?10:v)*6,c=s===1?(i===2?gold:i<2?violet:muted):mint
   return layer(box(x,y,72,251-y,c,'none',5)+text(x+36,y-12,s===2?'10':String(v),c),i)
  }).join('')+text(320,41,['Lunch waits · min','Sorted waits · min','Shared equally · min'][s],ice)+
   line(62,253,548,253,muted,2)+text(320,308,['Five orders','Mode 4  ·  Median 5','50 ÷ 5 = 10'][s],gold)
 }
 if(p===10)return roundsScene(s).graphic
 if(p<=5){
  const freq=[2,5,3],marks=[105,115,125]
  const rows={
   4:[['Assume 115','for each score'],['Differences','−10 · 0 · +10'],['−20 + 0 + 30','10 ÷ 10 = 1','115 + 1 = 116']],
   5:[['Step size','10 points'],['−10 ÷ 10 = −1','0 ÷ 10 = 0','10 ÷ 10 = 1'],['−2 + 0 + 3 = 1','0.1 step = 1 point','115 + 1 = 116']]
  }[p][s]
  return text(170,44,'One dot per score',ice,23)+marks.map((m,i)=>{
   const c=[violet,mint,gold][i],x=77+i*92
   const label=p===4&&s?['−10','0','+10'][i]:p===5&&s?['−1','0','+1'][i]:String(m)
   return box(x-44,64,88,193,'#172943','#344965')+
    many(freq[i],j=>layer(dot(x,232-j*35,c,13),i+j,'pop'))+
    text(x,287,label,c,26)+text(x,329,'× '+freq[i],ice,23)
  }).join('')+notes(rows)
 }
 return peakScene(s).graphic
}
function probability(p,s){
 if(p===6)return diceScene(s).graphic
 if(p===9)return tossScene(s).graphic
 if(p===10)return ticketScene(s).graphic
 const rows=[
  [['One fair die','Win above 4'],['6 equal chances','1, 2, 3, 4, 5, 6'],['2 winning faces','2 ÷ 6 = 1/3']],
  [['Two colours','Same chance?'],['Four equal parts','90° each'],['Green 3/4','Gold 1/4']],
  [['Any purple?','Six tokens'],['Purple 0/6','Green or gold 6/6'],['Impossible = 0','Certain = 1']],
  [['12 tracks','3 adverts'],['Adverts 3/12','Music 9/12'],['1 − 3/12','Music 3/4']],
  [['Two coins','One head?'],['First · Second','4 equal chances'],['HT and TH','2 ÷ 4 = 1/2']],
  null, // Dice use their own interactive grid.
  [['Hearts or kings','52 cards'],['13 hearts','4 kings','1 overlap'],['13 + 4 − 1 = 16','16/52 = 4/13']],
  [['Green 6','Chance 2/5'],['2 shares = 6','1 share = 3'],['5 shares = 15','15 − 6 = 9 gold']]
 ][p-1][s]
 let art=''
 if(p===1){
  art=many(6,i=>{
   const x=75+93*(i%3),y=130+102*Math.floor(i/3)
   const points=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][i]
   return layer(box(x-40,y-40,80,80,s===2&&i>3?mint:ice,'none',15)+
    (s===1?text(x,y+11,i+1,ink,34):points.map(j=>dot(x-21+j%3*21,y-21+Math.floor(j/3)*21,ink,7)).join('')),i,'pop')
  })
 }else if(p===2){
  art=oval(170,177,126,126,mint)+path('M170 177V51A126 126 0 0 1 296 177Z',gold,1,gold)+
   (s?trace('M170 51V303',ink,4)+trace('M44 177H296',ink,4,1):'')+dot(170,177,ink,9)+
   (s===2?many(4,i=>layer(text(170+(i%2?53:-53),133+101*Math.floor(i/2),'¼',ink,31),i)):'')
 }else if(p===3||p===8){
  const count=p===3?6:15,cols=p===3?3:5
  art=many(cols,i=>{
   const x=p===3?76+93*i:60+56*i
   return (p===8&&s?box(x-24,73,48,216,'#172943',muted,7):'')+many(count/cols,j=>{
    const n=i*count/cols+j,y=p===3?135+92*j:115+66*j,c=n<(p===3?4:6)?mint:gold
    const hidden=p===8&&s!==2&&i>=2
    if(hidden)return j===1?text(x,y+8,'?',muted,32):''
    return layer(dot(x,y,c,p===3?32:19)+oval(x,y,p===3?24:14,p===3?24:14,'none',ink,1.5)+(p===3&&s?text(x,y+8,s===1?String(n+1):'✓',ink):''),i+j,'pop')
   })
  })
 }else if(p===4){
  art=many(12,i=>{
   const x=37+69*(i%4),y=85+68*Math.floor(i/4),ad=[2,5,11].includes(i)
   return layer(box(x,y,57,57,ad?(s===2?'#542d49':rose):mint)+
    (ad&&s===2?path(`M${x+15} ${y+15}l27 27m0 -27l-27 27`,rose,4):
    text(x+28,y+38,ad?'Ad':s?'✓':'♫',ink,25)),i,'pop')
  })
 }else if(p===5){
  art=many(4,i=>{
   const x=33+146*(i%2),y=96+91*Math.floor(i/2)
   const label=i.toString(2).padStart(2,'0').replaceAll('0','H').replaceAll('1','T')
   const win=i===1||i===2,c=s===2?(win?mint:rose):violet
   return layer(box(x,y,127,77,s===2&&win?'#155657':'#182945',c,13)+text(x+63,y+49,s?label:'?',c,28),i,'pop')
  })
 }else if(p===7){
  art=many(4,i=>{
   const y=65+60*i,c=i===0?rose:ice
   return text(38,y+35,['♥','♣','♦','♠'][i],c,24)+many(13,j=>{
    const king=j===12,high=s>0&&(i===0||king)
    const color=high?(king?(i===0?gold:violet):rose):'#395075'
    return layer(box(58+j*20,y,17,44,color,'none',3),i+j/4)
   })
  })+(s?text(305,51,'K',gold):'')+(s===2?trace('M290 60h29v54h-29Z',ice,3)+text(172,331,'One shared card',gold,22):'')
 }
 return art+notes(rows,484,276)
}

// 11.3. A common drawing scale for both the original and resized pizzas.
function miniPizza(x,y,r){
 const topping=many(8,i=>`<g transform="rotate(${i*45+19})">
  ${dot(60,0,'#cb5137',12)+line(24,-12,30,-4,'#347146',6)+dot(42,-24,'#ffe897',6)}
 </g>`)
 return `<circle data-pizza="" cx="${x}" cy="${y}" r="${r}" fill="#ae542b" stroke="${gold}" stroke-width="3"/>
  <g transform="translate(${x} ${y}) scale(${r/100})">
   ${dot(0,0,'#da7836',93)+dot(0,0,'#fabf56',84)+topping}
  </g>`+line(x,y,x+r,y,ink,5)+dot(x,y,ink,6)
}
function pizzaOrder(){
 return miniPizza(140,163,59)+layer(miniPizza(443,163,118),4,'pop')+
  text(140,266,'3 cm',gold,32)+layer(text(443,325,'6 cm',gold,32),5,'angleFade')+
  trace('M225 163H296m-17 -14l17 14 -17 14',mint,5,2)+text(259,133,'×2',mint,33)
}
function pizzaSize(r,previous){
 const factor=r/3,area=factor**2
 const scale=`style="--from-size:${previous/3};--to-size:${factor};--pizza-count:${factor}"`
 const comparison=(y,c,count,kind)=>box(330,y-8,261,16,'#2c405d','none',0)+
  `<g class="${kind}">${box(330,y-8,29*count,16,c,'none',0)}</g>`+
  many(8,i=>line(359+29*i,y-10,359+29*i,y+10,ink,3))
 const graphic=`<g class="pizzaScale" ${scale}>
   <g class="growPizza">${miniPizza(155,162,r*15)}</g>
   ${comparison(103,gold,factor,'pizzaRim')+comparison(237,mint,area,'pizzaTop')}
  </g>`+text(460,47,'Rim length',gold,29)+text(460,182,'Top area',mint,29)+
  layer(text(155,340,'r = '+r+' cm',ice,30)+text(460,81,2*r+'π cm',ice,28)+
    text(460,216,r*r+'π cm²',ice,28)+text(464,309,'Rim ×'+factor+' · Top ×'+area,ice,27),18,'angleFade')
 const detail=r===6?'Twice the radius, twice the crust. But the cheese has to cover twice the width and twice the height. That’s four times the area. The menu owes us an update.':
  'Triple the radius and the edge gets three times as long. The top grows in two directions. Three times the width and three times the height give nine times the area.'
 return {graphic,detail,feedback:'Rim '+2*r+'π cm · Top '+r*r+'π cm²'}
}
function sliceStrip(){
 // Four chains of sectors hinge at the ends of their chords. No slice scales or morphs.
 const r=122,half=Math.PI/16,w=r*Math.sin(half),h=r*Math.cos(half)
 function chain(i,c){
  const edge=`M0 0A${r} ${r} 0 0 1 ${2*w} 0`
  const piece=path(edge+`L${w} ${h}Z`,ink,2,c,'data-slice=""')+
   path(edge,gold,6)+dot(w,26,'#b24630',7)+dot(w,58,'#fff1aa',4)
  const next=i===3?'':`<g transform="translate(${2*w} 0)">${chain(i+1,c)}</g>`
  return `<g class="sliceHinge" style="--angle:${i?22.5:11.25}deg">${piece+next}</g>`
 }
 const rows=[1,-1].map(sign=>`<g transform="translate(320 174) scale(1 ${sign})">
  <g class="sliceRow" style="--shift:${-sign*w/2}px;--level:${-h/2}px">
   ${[1,-1].map(side=>`<g transform="scale(${side} 1)">${chain(0,sign===1?'#ffd078':'#ec9055')}</g>`).join('')}
  </g>
 </g>`).join('')
 const x=320-w/2
 const guides=line(x-8*w,87,x+8*w,87,muted,3)+
  line(x-8*w,79,x-8*w,95,muted,3)+line(x+8*w,79,x+8*w,95,muted,3)+
  text(x,64,'Half the crust ≈ width',gold,29)+
  line(543,174-h/2,543,174+h/2,muted,3)+line(534,174-h/2,552,174-h/2,muted,3)+
  line(534,174+h/2,552,174+h/2,muted,3)+text(585,183,'≈ r',mint,29)+
  text(320,313,'Area = πr × r = πr²',mint,33)
 return rows+layer(guides,67,'angleFade')
}
function ribbonTrial(key){
 const n=Number(key),ok=n===18,c=ok?mint:rose,x=161,y=173
 const mat=dot(x,y,'#294a61',72)+many(12,i=>`<g transform="rotate(${i*30} ${x} ${y})">
   ${path('M161 161q-19 -21 0 -48q19 27 0 48Z','#52afac',2,'#22726f')}
  </g>`)+dot(x,y,gold,10)+oval(x,y,72,72,'none',gold,6)
 const hints={9:'This loop is only half as wide as the mat. The radius is 9 cm. Use two radii to get the diameter.',
  18:'A perfect fit. The radius is 9 cm, so the diameter is 18 cm. Multiply that by π.',
  27:'This loop is too wide. Find the radius by taking the square root of 81. Then double it for the diameter.'}
 const trial=key?`<circle data-trim="" cx="${x}" cy="${y}" r="${4*n}" stroke="${c}" fill="none" stroke-width="6"/>`+
   text(462,249,n+'π cm',c,35)+text(161,328,ok?'Fits':n<18?'Too small':'Too big',c,29):
   text(462,249,'?',mint,36)
 const graphic=mat+text(462,72,'Mat area',gold,29)+text(462,121,'81π cm²',ice,35)+
  text(462,203,'Ribbon loop',ice,29)+layer(trial,3,'angleFade')
 return {graphic,ok,feedback:key?key+'π cm · '+hints[n]:''}
}
export function pizzaScene(step,key,previous){
 if(step===0)return {graphic:pizzaOrder()}
 if(step===1)return pizzaSize(Number(key??3),Number(previous??3))
 if(step===2)return {graphic:sliceStrip()}
 return ribbonTrial(key)
}

// 11.4. A radial sweep. The wide stroke at half radius fills the sector
// while the narrow one at the outer radius traces only the arc.
function sweepArc(r,angle){
 const t=angle*Math.PI/180
 return `M${-r} 0A${r} ${r} 0 0 1 ${-r*Math.cos(t)} ${-r*Math.sin(t)}`
}
function roundStage(lawn=false){
 const ticks=many(36,i=>`<g transform="rotate(${i*10})">${dot(0,-140,i%3?muted:gold,i%3?2:4)}</g>`)
 return oval(0,0,126,126,lawn?'#194440':'#202f55',muted,3)+
  many(3,i=>oval(0,0,32*(i+1),32*(i+1),'none',lawn?'#255f58':'#304569',2))+
  (lawn?'':ticks)
}
function beamSweep(angle,edge=gold,fill='#218d7c'){
 return `<g class="lightSweep" style="--turn:${angle}deg">
   <path class="sweepStroke" d="${sweepArc(63,angle)}" stroke="${fill}" stroke-width="126" fill="none" pathLength="1"/>
   <path class="sweepStroke" data-arc="" d="${sweepArc(126,angle)}" stroke="${edge}" stroke-width="9" fill="none" pathLength="1"/>
   ${line(0,0,-126,0,ice,3)}
   <g class="beamArm" transform="rotate(${angle})">${line(0,0,-126,0,ice,4)+dot(-126,0,edge,7)}</g>
   ${dot(0,0,ink,13)+dot(0,0,ice,8)}
  </g>`
}
function litFloor(angle,question=false){
 const whole=360/angle,area=angle/10+'π m²',arc=angle/30+'π m'
 const caption=question?text(477,89,'Stage light',ice,33)+text(477,181,'Floor area?',mint,31)+text(477,250,'Curved edge?',gold,30):
  text(479,53,'1 of '+whole+' parts',ice,31)+text(479,124,'Lit floor',mint,29)+text(479,170,area,mint,37)+
  text(479,245,'Curved edge',gold,29)+text(479,291,arc,gold,37)
 const graphic=`<g transform="translate(170 178)">${roundStage()+beamSweep(angle)+
  text(0,52,angle+'°',ice,31)+text(0,89,'r = 6 m',ice,26)}</g>`+layer(caption,question?5:21,'angleFade')
 const detail=angle===90?'A 90° turn lights one quarter of the floor. It also traces a quarter of the rim. The green part takes square metres of carpet. The gold part takes metres of strip lights.':
  'At 120° you’ve swept a third of the floor and traced a third of the rim. The straight sides just show where the light started and stopped. Only the curve needs strip lights.'
 return {graphic,detail,feedback:'Floor '+area+' · Arc '+arc}
}
function thirds(){
 const pieces=many(3,i=>{
  const turn=120*i,t=(60+turn)*Math.PI/180
  const sector=`<g transform="rotate(${turn})">${path(sweepArc(126,120)+'L0 0Z',ink,3,['#197966','#344a71','#51457a'][i])+
    path(sweepArc(126,120),i?muted:gold,6)}</g>`
  return layer(sector+text(-73*Math.cos(t),10-73*Math.sin(t),'120°',ice,26),i*10,'angleFade')
 })
 return `<g transform="translate(165 177)">${pieces+dot(0,0,ice,6)}</g>`+
  text(462,68,'120° ÷ 360°',ice,31)+text(462,119,'= ⅓',ice,38)+
  layer(text(462,204,'36π ÷ 3',mint,31)+text(462,252,'= 12π m²',mint,34)+text(319,335,'Three equal sectors',ice,29),24,'angleFade')
}
function lawnTurn(key){
 const angle=Number(key),ok=angle===90,c=ok?mint:rose
 const hints={45:'That wets 8π m², only half the target. Double the turn.',
  90:'Yes! A quarter of 64π m² gives exactly 16π m².',
  180:'That wets half the circle, twice the target. Try half this turn.'}
 const lawn=roundStage(true)+many(12,i=>`<g transform="rotate(${30*i})">${path('M-6 -98L0 -89L5 -101','#338278',3)}</g>`)
 const trial=key?beamSweep(angle,c,'#2766a5')+text(0,49,angle+'°',ice,31)+text(0,89,'r = 8 m',ice,26):
  trace('M0 0H-126',gold,5)+dot(0,0,ice,9)+text(0,57,'8 m',gold,31)
 const graphic=`<g transform="translate(164 180)">${lawn+trial}</g>`+
  text(471,84,'Target area',ice,30)+text(471,136,'16π m²',gold,37)+
  text(471,229,'Wet grass',ice,30)+text(471,281,key?64*angle/360+'π m²':'?',key?c:mint,37)
 return {graphic,ok,feedback:key?key+'° · '+hints[angle]:''}
}
export function beamScene(step,key){
 if(step===0)return litFloor(120,true)
 if(step===1)return litFloor(Number(key??60))
 if(step===2)return {graphic:thirds()}
 return lawnTurn(key)
}

// 12.1. Project a rectangular tank with a fixed depth direction (0.55, -0.44).
// Water rises one 1 dm layer at a time. The top grid has one cell per litre in a layer.
function glassTank(length,width,height,depth,unit){
 const x=36,y=261,w=length*unit,h=height*unit,u=.55*width*unit,v=.44*width*unit
 const floor=`M0 0h${w}l${u} ${-v}h${-w}Z`
 const back=path(floor,muted,2,'#1e4559')+box(u,-v-h,w,h,'#224761',muted,0)+
  path(`M0 0V${-h}l${u} ${-v}v${h}Z`,muted,2,'#173550')
 const grid=path(floor,mint,3,'#197e94')+
  many(length-1,i=>line(unit*(i+1),0,unit*(i+1)+u,-v,'#79d5d4',2))+
  many(width-1,i=>line(u*(i+1)/width,-v*(i+1)/width,w+u*(i+1)/width,-v*(i+1)/width,'#79d5d4',2))
 const water=many(depth,i=>`<g data-water-layer="" transform="translate(0 ${-unit*i})" style="--delay:${.25+.88*i}s;--lift:${unit}px">
   <g class="waterFace">${box(0,-unit,w,unit,'#115c94',mint,0)+
    many(length-1,j=>line(unit*(j+1),0,unit*(j+1),-unit,'#508fbc',2))}</g>
   <g transform="translate(${w} 0) skewY(${-Math.atan(v/u)*180/Math.PI})">
    <g class="waterFace">${box(0,-unit,u,unit,'#15477c',mint,0)+
     many(width-1,j=>line(u*(j+1)/width,0,u*(j+1)/width,-unit,'#477eab',2))}</g>
   </g>
   <g class="waterSurface">${grid}</g>
  </g>`)
 const glass=box(0,-h,w,h,'#69cceb12',ice,0)+path(`M${w} 0l${u} ${-v}v${-h}l${-u} ${v}Z`,ice,3,'#6ad2fa15')+
  path(`M0 ${-h}l${u} ${-v}h${w}`,ice,3)+line(0,-h,w,-h,ice,4)+
  many(height-1,i=>line(-6,-unit*(i+1),10,-unit*(i+1),gold,4))
 return `<g transform="translate(${x} ${y})">${back+water+glass}</g>`+
  text(x+w/2,y+45,length+' dm',ice,30)+
  text(x+u/2-12,y-h-v/2-30,width+' dm',ice,27)+
  text(x+w+u+10,y-h/2-v+9,height+' dm',ice,27,'start')
}
function tankDepth(depth){
 const litres=24*depth
 const graphic=glassTank(6,4,3,depth,38)+
  text(511,81,'Water',mint,30)+layer(text(511,132,litres+' L',mint,40),Math.ceil((depth*.88+.25)/.07),'angleFade')+
  text(511,243,'Glass',gold,30)+text(511,291,'5 panels',gold,31)
 const detail=depth===2?'Two layers hold 24 + 24 = 48 litres. The water now reaches 2 dm up the walls. The tank still has the same four walls and one base.':
  'Three layers fill the tank. That’s 3 × 24 = 72 litres. The fish could order more water, but the five glass panels haven’t grown.'
 return {graphic,detail,feedback:depth+' dm deep · '+litres+' L · 5 glass panels'}
}
function glassNet(){
 // The four walls hinge on the edges of the base. Final SVG transforms also
 // provide the exact flat net when animation is disabled.
 const panel=(kind,matrix,w,h,c,fill)=>`<g data-panel="${kind}" class="panel${kind}" transform="matrix(${matrix})">${box(0,0,w,h,fill,c,0)}</g>`
 const glass=panel('Back','1 0 0 -1 0 -116',174,87,gold,'#755130ad')+
  panel('Left','0 -1 -1 0 0 0',116,87,violet,'#554785bd')+
  panel('Base','1 0 0 -1 0 0',174,116,mint,'#156357dc')+
  panel('Right','0 -1 1 0 174 0',116,87,violet,'#554785bd')+
  panel('Front','1 0 0 1 0 0',174,87,gold,'#755130ad')
 const labels=text(191,86,'18',ice,32)+text(191,275,'18',ice,32)+text(191,188,'24',ice,34)+
  text(61,188,'12',ice,32)+text(322,188,'12',ice,32)
 return `<g class="foldGlass" transform="translate(104 235)">${glass}</g>`+
  layer(labels+text(498,61,'Glass in dm²',ice,29)+text(495,123,'Base · 24',mint,29)+
   text(498,173,'Long · 2 × 18',gold,28)+text(498,223,'Short · 2 × 12',violet,28)+
   text(498,303,'84 dm²',ice,37),50,'angleFade')
}
function smallerNet(){
 const face=(x,y,w,h,c,fill)=>box(x,y,w*32,h*32,fill,c,0)+text(x+w*16,y+h*16+10,w*h,ice,30)
 return face(96,116,5,3,mint,'#156357')+
  [52,212].map(y=>face(96,y,5,2,gold,'#755130')).join('')+
  [32,256].map(x=>face(x,116,2,3,violet,'#554785')).join('')+
  text(176,326,'Areas in dm²',ice,29)
}
function tankTrial(key){
 const ok=key==='47',lid=key==='62',c=ok?mint:rose
 const hints={30:'5 × 3 × 2 counts cubes of space. For glass, add the areas of the flat panels.',
  47:'Yes! The base uses 15 dm². The four walls add 20 + 12 = 32 dm².',
  62:'That includes a 15 dm² lid. Take it off to leave the tank open.'}
 const picture=ok?smallerNet():glassTank(5,3,2,key==='30'?2:0,44)
 const cap=path('M36 76L108.6 17.92H328.6L256 76Z',rose,3,'#834051')+text(179,56,'Extra lid',ice,25)
 const info=key?text(516,83,'Your guess',ice,28)+text(516,132,key+' dm²',c,32)+
  text(510,247,lid?'6 panels':ok?'5 panels':'Volume',ice,28)+
  text(510,291,lid?'1 extra':ok?'No lid':'30 dm³',c,29):
  text(509,103,'Open top',gold,29)+text(508,248,'Glass area?',ice,30)
 return {graphic:picture+(lid?cap:'')+layer(info,3,'angleFade'),ok,feedback:key?key+' dm² · '+hints[key]:''}
}
export function tankScene(step,key){
 if(step===0)return {graphic:glassTank(6,4,3,0,38)+layer(text(512,89,'Open top',gold,31)+
  text(510,232,'Water?',mint,34)+text(510,291,'Glass?',ice,34),4,'angleFade')}
 if(step===1)return tankDepth(Number(key??1))
 if(step===2)return {graphic:glassNet()}
 return tankTrial(key)
}

// 11.6. Trace a continuous walk clockwise. A dotted edge still needs fencing.
function garden(step,n,previous){
 const arc='M78 42A240 240 0 0 1 318 282'
 const sides=['M318 282H78','M78 282V42']
 const total=['4π m','(4π + 8) m','(4π + 16) m'][n]
 const gap=['Two gaps','One gap','Closed'][n]
 const patch=path(arc+'H78Z','#356672',3,'#134b4b')+
  many(3,i=>{
   const y=242-54*i
   return many(3-i,j=>{
    const x=144+54*j
    return oval(x,y,21,18,'#103d40')+oval(x-7,y-7,12,8,'#3e9a68')+oval(x+8,y-6,8,12,'#75b86b')+
     dot(x,y+5,rose,9)+dot(x-2,y+2,'#ffd69a',3)
   })
  })+path('M78 308V319M318 308V319M78 314H146M250 314H318',muted,2)+
  text(198,324,'8 m',ice,31)+text(41,169,'8 m',ice,27)+path('M78 255h27v27',ice,3)
 const fence=(d,i)=>path(d,i?mint:gold,9,'none',
  `data-${i?'rail':'arc'}="" pathLength="1" ${motion('draw',20*i)}`)
 const walk=line(318,282,78,282,rose,4,true)+line(78,282,78,42,rose,4,true)+
  (step===0?trace(arc,muted,5):fence(arc,0)+many(n,i=>fence(sides[i],i+1)))+
  dot(78,42,ice,10)+dot(78,282,ice,5)+dot(318,282,ice,5)
 const captions=step===0?text(470,90,'Quote',ice,31)+text(470,143,'4π m',gold,40)+
  text(470,222,'Enough for',ice,30)+text(470,265,'every edge?',ice,30):
  text(474,54,'Arc · 4π m',gold,31)+
  text(474,107,n?'+ 8 m':'Gap · 8 m',n?mint:rose,30)+
  text(474,155,n===2?'+ 8 m':'Gap · 8 m',n===2?mint:rose,30)+
  line(352,184,596,184,'#3e5776',2)+text(474,235,total,ice,31)+
  layer(text(474,307,gap,n===2?mint:rose,31),20*(n+1),'angleFade')
 const detail=n===1?'The fence now reaches the centre. Look up from the corner. There’s still an 8 m gap to the white dot.':
  'Back at the white dot! Two straight sides add 16 m to the curved fence. The vegetables can relax.'
 const startAt=previous==null?0:1400*(1+Math.min(n,Number(previous)))
 return {graphic:patch+walk+captions,startAt,detail,feedback:total+' · '+gap}
}
function windowFrame(key){
 const ok=key==='frame',full=key==='full',base=full||ok
 const arc='M30 177A141 141 0 0 1 312 177'
 const pane=path(arc+'Z',muted,4,'#27476b')+
  path('M66 158L128 96M92 158L114 136','#567ca2',6)+dot(171,177,ice,7)
 const frame=trace(arc,gold,7)+(base?trace('M312 177H30',mint,7,20):line(30,177,312,177,key?rose:ice,4,true))+
  (full?trace('M312 177A141 141 0 0 1 30 177',rose,6,40):'')
 const length={arc:'5π cm',frame:'(5π + 10) cm',full:'(10π + 10) cm'}
 const hint={arc:'You trimmed the arch. The dotted straight edge still needs 10 cm.',
  frame:'Yes! Half the rim takes 5π cm. The straight edge takes another 10 cm.',
  full:'The red curve would go below the window. Keep the straight edge and use only half the rim.'}
 return {graphic:pane+frame+text(171,226,'10 cm',ice,30)+text(481,102,key?'Your trim':'Trim needed',ice,30)+
  text(481,162,key?length[key]:'?',key&&!ok?rose:mint,30)+
  text(481,253,({arc:'Base missing',frame:'Fits exactly',full:'Extra curve'})[key]??'Half circle',ice,28),
  ok,feedback:key?length[key]+' · '+hint[key]:''}
}
export function fenceScene(step,key,previous){
 if(step===3)return windowFrame(key)
 return garden(step,step===2?2:Number(key??0),previous)
}

// 12.3. One full turn of a 4 cm rim at 12 SVG units per centimetre.
// The contact point travels 2πr along the top edge of the paper.
function labelRoll(n,previous){
 const r=48,width=2*Math.PI*r,area=(96+16*n)+'π cm²'
 const end=(i,y)=>i<=n?
  layer(`<circle data-end="" cx="522" cy="${y}" r="48" fill="#4a3b72" stroke="${violet}" stroke-width="3"/>`+
   text(522,y+10,'16π',ice,30),38+7*i,'angleFade'):
  `<circle cx="522" cy="${y}" r="48" stroke="#536887" stroke-width="3" stroke-dasharray="6 7" fill="none"/>`
 const dial=`<g class="tinRim">${oval(0,0,r,r,'#234065',gold,4)+
  many(12,i=>`<g transform="rotate(${30*i})">${line(0,36,0,44,muted,3)}</g>`)+
  line(0,0,0,r,gold,5)+dot(0,0,ice,5)+dot(0,r,ice,8)}</g>`
 const sheet=`<g class="rollingLabel" style="--travel:${width}px" transform="translate(64 117)">
  <g class="labelSheet"><rect data-wrap="" width="${width}" height="144" fill="#16534f" stroke="${mint}" stroke-width="4"/>
  ${line(0,0,width,0,gold,6)}</g>
  <g class="tinTravel" transform="translate(${width} -48)">${dial}</g></g>`
 const caption=layer(text(163,77,'2π × 4 = 8π cm',gold,29)+text(215,181,'Side',ice,28)+text(215,227,'96π cm²',mint,35),38,'angleFade')+
  `<g transform="translate(45 189) rotate(-90)">${text(0,0,'12 cm',ice,28)}</g>`
 const ends=text(522,39,'Ends in cm²',violet,27)+end(2,103)+end(1,214)
 const detail=n===1?'Add a paper circle for the base. Its area is π × 4² = 16π cm². The side still needs exactly the same rectangle.':
  'A lid gets the same size circle as the base. Two circles add 32π cm². The label hasn’t grown a millimetre.'
 const startAt=previous==null?0:3150+490*Math.min(n,Number(previous))
 return {startAt,graphic:sheet+caption+ends+text(320,326,'Total · '+area,ice,34),detail,feedback:'Side + '+n+(n===1?' end':' ends')+' · '+area}
}
function snackTin(worked){
 const tin=cylinder(168,84,64,192)+
  line(168,84,232,84,gold,5)+dot(168,84,ice,6)+(worked?'':text(200,46,'4 cm',gold,29))+
  line(81,84,81,276,ice,2)+path('M72 84h18M72 276h18',ice,3)+
  `<g transform="translate(60 180) rotate(-90)">${text(0,0,'12 cm',ice,29)}</g>`
 const seam=trace('M104 84V276',mint,6)+
  trace('M104 84a64 16 0 1 0 128 0a64 16 0 1 0 -128 0',gold,4,16)
 const logo=box(115,141,106,96,'#102943',mint,18)+text(168,179,worked?'Side':'CHIP',ice,29)+text(168,218,worked?'96π':'DIP',mint,32)
 const ends=[28,330].map((y,i)=>`<g class="looseEnd" style="--from:${i?-54:56}px">${oval(168,y,64,16,'#514775',violet,3)}</g>`).join('')
 const notes=worked?text(452,43,'r = 4 cm',gold,29)+text(452,89,'Areas in cm²',ice,29)+
  layer(text(452,138,'Lid · 16π',violet,31)+text(452,182,'Side · 96π',mint,31)+
  text(452,236,'Base · 16π',violet,31)+text(452,313,'Total · 128π',ice,34),22,'angleFade'):
  text(450,90,'One label',ice,33)+text(450,170,'Height · 12 cm',mint,30)+
  text(450,221,'Width · ?',gold,31)+text(450,302,'Paper area?',ice,33)
 return {graphic:(worked?ends:'')+tin+seam+logo+notes}
}
function penPot(key){
 const ok=key==='51'
 const pot=cylinder(166,103,78,182,false)+oval(166,103,76,18,'#101c35',ice,3)+
  trace('M88 103H244',gold,4)+text(166,74,'6 cm',gold,31)+
  line(69,103,69,285,ice,2)+path('M61 103h16M61 285h16',ice,3)+
  `<g transform="translate(49 194) rotate(-90)">${text(0,0,'7 cm',ice,29)}</g>`
 const cover=key?text(166,194,'Wall',ice,29)+text(166,238,'42π',mint,34)+
  (key!=='42'?oval(166,332,78,19.5,'#514775',violet,3):oval(166,332,78,19.5,'none',rose,3))+
  (key==='60'?oval(166,28,78,19.5,'#693948',rose,3):''):''
 const hint={42:'That covers the wall. The bottom circle still needs paper. Its radius is 3 cm.',
  51:'Yes! The wall takes 42π cm² and one circle underneath adds 9π cm².',
  60:'That includes a lid. The pens need a way in! Take away one circle of area 9π cm².'}
 const rows=key?text(447,71,'Your paper',ice,30)+text(447,130,key+'π cm²',ok?mint:rose,37)+
  text(447,224,({42:'No base',51:'One base',60:'Extra lid'})[key],ok?mint:rose,32):
  text(447,93,'Open pot',ice,33)+text(447,177,'Wall + base',mint,31)+text(447,259,'Paper area?',ice,31)
 return {graphic:pot+cover+rows,ok,feedback:key?key+'π cm² · '+hint[key]:''}
}
export function tinScene(step,key,previous){
 if(step===1)return labelRoll(Number(key??0),previous)
 if(step===3)return penPot(key)
 return snackTin(step===2)
}

// 11.7. The same two 45° directions locate both ends of the chord.
function stickerShape(r,part,lift=false){
 const d=r/Math.SQRT2
 const arc=`M${-d} ${-d}A${r} ${r} 0 0 1 ${d} ${-d}`
 const chord=`M${-d} ${-d}H${d}`
 const radii=`M${-d} ${-d}L0 0L${d} ${-d}`
 const sector=part==='sector',tri=part==='triangle'
 const edge=path(arc,mint,5,'none','data-arc=""')
 const cut=path(chord,gold,5,'none',`data-chord="" pathLength="1" ${motion('draw',3)}`)
 const wedge=path(arc+'Z','none',0,tri?'#24405b':'#167569')+edge+(sector?'':cut)
 const triangle=path(radii,'none',0,sector?'#167569':tri?'#694f99':'#263c59')+
  path(radii,sector?mint:tri?violet:ice,4)+path('M-15 -15L0 -30L15 -15',ice,3)+
  text(0,-43,'90°',ice,27)
 // The cut is complete before the triangle slides away. Leave a matching edge on it.
 const bottom=triangle+(lift?trace(chord,gold,4,3):'')
 return `<g class="stickerBase" transform="translate(0 ${lift?60:0})">${bottom}</g>`+
  `<g class="stickerCap">${wedge}</g>`
}
function roundSticker(practice,key){
 const guess={18:'triangle',10:'scrap',28:'sector'}[key]
 const circle=oval(171,179,147,147,'#172e49','#567693',3)
 const art=`<g transform="translate(171 179)">${stickerShape(147,guess)}</g>`
 const measure=practice?line(24,179,318,179,ice,3)+dot(171,179,ice,6)+text(171,225,'12 cm',ice,31):
  line(171,179,318,179,ice,4)+dot(171,179,ice,6)+text(242,218,'10 cm',ice,29)
 const ok=key==='10'
 const hints={18:'That’s the triangle below the cut. Take it away from the whole quarter.',
  10:'Yes! The radius is 6 cm. The quarter covers about 28.26 cm². Removing 18 cm² leaves about 10.26 cm².',
  28:'That’s the full quarter, rounded. Subtract the triangle first. Its two short sides are each 6 cm.'}
 const captions=key?text(480,98,'You chose',ice,30)+text(480,157,key+' cm²',ok?mint:rose,38)+
  text(480,237,({18:'Triangle',10:'Small scrap',28:'Whole quarter'})[key],ice,29):
  text(480,79,'Straight cut',gold,30)+path('M370 96H293L261 75',gold,3)+dot(261,75,gold,4)+
  text(480,186,practice?'Badge':'Sticker',ice,32)+text(480,249,'Scrap area?',mint,31)
 return {graphic:circle+art+measure+captions,feedback:key?key+' cm² · '+hints[key]:'',ok}
}
function stickerPieces(piece,reason){
 const split=piece==='scrap',tri=piece==='triangle'
 const area=split?'(25π − 50) cm²':tri?'50 cm²':'25π cm²'
 const heading=split?'Minor segment':tri?'Right triangle':'Quarter circle'
 const c=tri?violet:mint
 const label=(sign)=>`<g transform="translate(${102*sign} -60) rotate(${-45*sign})">${text(0,0,'10 cm',ice,27)}</g>`
 const part=`<g transform="translate(182 247)"><g class="${split?'splitSticker':tri?'markSticker':'zoomSticker'}">
  ${stickerShape(216,piece,split)}
  <g class="stickerBase" transform="translate(0 ${split?60:0})">${label(-1)+label(1)}</g></g></g>`
 const math=split?text(489,141,'25π',mint,34)+text(489,193,'− 50',violet,34):
  text(489,173,tri?'½ × 10 × 10':'100π ÷ 4',ice,30)
 const caption=text(489,76,heading,c,29)+math+line(373,217,605,217,'#476181',2)+
  layer(text(489,277,area,c,30),split?40:20,'angleFade')
 const detail=tri?'The straight cut joins the ends of the curve. Below it, the two radii meet at a right angle. Half of a 10 cm by 10 cm square fits here.':
  'Slide the triangle away. The scrap hugs the arc above the straight cut. That’s why we subtract 50 from 25π. Even the leftovers get a name in maths.'
 return {graphic:part+caption+(reason?layer(text(182,76,'Scrap',ice,27),41,'angleFade'):''),
  detail,feedback:heading+' · '+area}
}
export function cutScene(step,key){
 if(step===0||step===3)return roundSticker(step===3,key)
 return stickerPieces(step===2?'scrap':key??'sector',step===2)
}

// 12.8. Each mating surface is a separate disc until the pieces touch.
const flatFace=(x,y,r,colour=violet,fill='#51427c')=>
 `<ellipse data-disc="" cx="${x}" cy="${y}" rx="${r}" ry="${r/4}" fill="${fill}" stroke="${colour}" stroke-width="4"/>`
function observatory(step,build,previous){
 const apart=build==='apart',fixed=build==='fixed',question=step===0
 const discs=apart?3:fixed?0:1,area=(66+9*discs)+'π cm²'
 const model=`<g transform="translate(163 145)" class="${apart?'openRoof':'closeRoof'}${fixed?' onPlinth':''}">`
 const board=fixed?`<g class="mountBoard">${path('M-108 160L0 131L108 160L0 189Z',ice,3,'#354767')+
  path('M-108 160L0 189L108 160V172L0 201L-108 172Z',ice,2,'#273755')}</g>`:''
 const contact=(y,filled)=>filled?flatFace(0,y,60):
  `<g class="glueFace">${oval(0,y,60,15,'#51427c',violet,4)}</g>`
 const bottom=fixed?`<g class="boardFace">${oval(0,160,60,15,'#51427c',violet,4)}</g>`:flatFace(0,160,60)
 const wall=cylinder(0,0,60,160)+many(3,i=>box(-43+32*i,54,21,43,'#132e48',mint,9))
 const tower=wall+bottom+contact(0,apart)
 const roof=`<g class="roofCap" transform="translate(0 ${apart?-70:0})">${dome(0,0,60)+contact(0,apart)}</g>`
 const height=path('M-80 0h-14M-87 0V160M-80 160h-14',ice,3)+
  `<g transform="translate(-104 80) rotate(-90)">${text(0,0,'8 cm',ice,28)}</g>`
 const radius=question?line(0,160,60,160,gold,4)+dot(0,160,gold,5)+text(110,169,'3 cm',gold,27):''
 const building=model+board+tower+roof+height+radius+'</g>'
 const labels=question?text(455,64,'Paint outside',ice,30)+text(455,134,'Dome',gold,32)+
  text(455,192,'Wall',mint,32)+text(455,250,'Underside',violet,32)+text(455,322,'Area?',ice,34):
  text(459,46,'Areas in cm²',ice,29)+text(459,102,'Dome · 18π',gold,30)+text(459,151,'Wall · 48π',mint,30)+
  layer(text(459,202,discs===1?'1 disc · 9π':discs===3?'3 discs · 27π':'No flat faces',violet,29),apart?18:fixed?44:26,'angleFade')+
  line(335,231,583,231,'#436081',2)+layer(text(459,294,area,ice,38),apart?18:fixed?44:26,'angleFade')
 const detail=fixed?'Glue the finished model flat onto a board before painting. Now even the bottom is hidden. Leave the board unpainted. Only the curved wall and roof need paint.':
  'Two purple circles meet and disappear inside. That removes 2 × 9π cm². The bottom is still exposed. Our brush can reach it if we flip the model over.'
 return {graphic:building+labels,detail,feedback:area+' · '+discs+' flat '+(discs===1?'face':'faces'),
  startAt:fixed&&previous==='joined'?1800:0}
}
function stackedTins(key){
 const ok=key==='40',extra=key==='48',missing=key==='32'
 const ring=y=>oval(162,y,64,16,'none',missing?rose:ice,3)
 const ends=y=>key&&!missing?flatFace(162,y,64):ring(y)
 const cap=y=>flatFace(162,y,64,rose,'#753847')
 const top=extra?34:56,bottom=extra?177:152
 const height=(y,h,label)=>path(`M79 ${y}h-12M73 ${y}v${h}m-6 0h12`,ice,2)+
  `<g transform="translate(53 ${y+h/2}) rotate(-90)">${text(0,0,label,ice,26)}</g>`
 const stack=cylinder(162,bottom,64,160)+(extra?cap(bottom):ring(bottom))+ends(bottom+160)+
  cylinder(162,top,64,96)+(extra?cap(top+96):ring(top+96))+ends(top)+
  line(162,top,226,top,gold,4)+dot(162,top,gold,5)+height(top,96,'3 cm')+height(bottom,160,'5 cm')
 const hints={32:'The walls are covered. Add a circle at the top and another at the bottom.',
  40:'Yes! The outside looks like one tall tin. Two ends add 8π cm² to the wall’s 32π cm².',
  48:'That counts all four circles. The two red faces are glued together. Take away 4π cm² twice.'}
 const caption=key?text(451,80,'Your paint',ice,32)+text(451,149,key+'π cm²',ok?mint:rose,38)+
  text(451,228,extra?'Two hidden':missing?'Ends missing':'Two ends',ok?mint:rose,30)+
  text(451,270,extra?'faces counted':missing?'Add both':'Wall + ends',ice,27):
  text(448,90,'Radius · 2 cm',gold,31)+text(448,178,'Glued stack',ice,31)+text(448,257,'Paint area?',mint,33)
 return {graphic:layer(stack,0,'angleFade')+caption,ok,feedback:key?key+'π cm² · '+hints[key]:''}
}
export function joinScene(step,key,previous){
 if(step===3)return stackedTins(key)
 return observatory(step,step===1?key??'apart':'joined',previous)
}

// 13.2. A point at the shared boundary belongs to the group on its right.
const timeColours=[violet,mint,gold]
function clockBoundary(){
 const bands=many(3,i=>{
  const x=50+i*180
  return box(x+4,188,172,76,['#3b365f','#12504e','#554326'][i],timeColours[i],12)+
   text(x+90,237,i*10+'–'+(i+1)*10,timeColours[i],32)
 })
 const watch=oval(230,90,57,57,'#193453',gold,5)+path('M217 19H243M230 19V32M272 46L283 35',gold,6)+
  many(12,i=>`<g transform="rotate(${i*30} 230 90)">${line(230,40,230,46,gold,2)}</g>`)+
  text(230,101,'10 s',ice,32)
 return bands+watch+trace('M230 148V183',gold,5)+
  text(441,86,'Which group?',ice,31)+text(320,322,'Round times in seconds',ice,30)
}
function timedRound(seconds,previous){
 const selected=Math.floor(seconds/10),mark=selected*10+5
 const target=93+selected*78,from=previous==null?32:93+Math.floor(Number(previous)/10)*78
 const heading=text(116,40,'Time (s)',ice,29)+text(328,40,'Rounds',ice,29)+text(545,40,'Count',ice,29)
 let background=''
 const counts=[2,4,3]
 const rows=counts.map((others,i)=>{
  const y=93+78*i,chosen=selected===i,c=chosen?mint:muted
  const fixed=many(others,j=>`<circle data-round="" cx="${225+47*j}" cy="${y}" r="16" fill="${ice}"/>`)
  // Only the new round moves, along the free lane beside the other nine.
  const token=chosen?`<g class="timedDot" style="--travel-y:${from-target}px">
    <circle data-round="" data-timed="" cx="435" cy="${y}" r="22" fill="${gold}"/>
    ${text(435,y+9,seconds,ink,25)}</g>`:''
  background+=box(23,y-33,594,66,chosen?'#18454a':'#172943',chosen?mint:'#344965',12)
  return `<g data-bin="${i}">${
   text(115,y+11,i*10+'–'+(i+1)*10,c,32)+fixed+
   layer(text(545,y+12,others+Number(chosen),c,35),chosen?16:0,'angleFade')+token}</g>`
 })
 const graphic=background+heading+rows.join('')+layer(text(320,335,seconds+' s   →   Mark '+mark+' s',gold,33),18,'angleFade')
 const detail=seconds===9?'Nine is still below 10. The first group now holds three rounds. Its midpoint is halfway from 0 to 10. That’s 5 seconds.':
  'Twenty starts the third group. There are now four rounds in it. Its midpoint is halfway from 20 to 30. That’s 25 seconds.'
 return {graphic,detail,feedback:seconds+' s · Mark '+mark+' s · '+(counts[selected]+1)+' rounds in this group'}
}
function middleMark(){
 const axis=line(82,171,558,171,muted,5)+
  trace('M82 171H320',mint,8,2)+trace('M558 171H320',mint,8,2)
 const pins=dot(82,171,gold,12)+oval(558,171,12,12,ink,ice,5)+layer(dot(320,171,mint,12),20,'angleFade')
 return text(320,47,'10 ≤ time < 20',ice,34)+axis+pins+
  text(201,142,'5 s',mint,30)+text(439,142,'5 s',mint,30)+
  text(82,223,'10',gold,33)+text(558,223,'20',ice,33)+
  text(82,268,'Included',gold,26)+text(558,268,'Excluded',ice,26)+
  layer(text(320,223,'15',mint,35)+text(320,268,'Midpoint',mint,28)+text(320,332,'Mark = 15 s',mint,31),21,'angleFade')
}
function deliveryMark(key){
 const ok=key==='35',x=60+(Number(key)-20)*26
 const axis=path('M60 162H320',violet,7)+path('M320 162H580',mint,7)+
  many(5,i=>line(60+i*130,150,60+i*130,174,ice,3)+text(60+i*130,215,20+i*5,ice,29))
 const marker=key?dot(x,162,ok?mint:rose,13)+text(x,270,key+' min',ok?mint:rose,30):''
 const hints={25:'That’s the middle of the earlier group. It stops just before 30.',
  35:'Yes! 30 belongs to the 30–40 group. Five minutes from either end gives its midpoint.',
  30:'That’s the actual delivery time. Count halfway from 30 to 40 to get the class mark.'}
 const graphic=text(320,46,'Delivery · 30 min',gold,32)+trace('M320 68V130L306 116M320 130L334 116',gold,6)+
  text(172,114,'20–30',violet,29)+text(468,114,'30–40',mint,29)+axis+marker+
  text(320,331,key?ok?'Midpoint':'Your choice':'Which midpoint?',ice,30)
 return {graphic,ok,feedback:key?key+' min · '+hints[key]:''}
}
export function groupScene(step,key,previous){
 if(step===0)return {graphic:clockBoundary()}
 if(step===1)return timedRound(Number(key??10),previous)
 if(step===2)return {graphic:middleMark()}
 return deliveryMark(key)
}

// 13.3. Each tag stands for a single observation, in seconds.
function timeTable(){
 const rows=[2,5,3].map((count,i)=>{
  const y=92+76*i,c=timeColours[i]
  return box(34,y-34,572,68,'#172943','#364964',12)+
   text(117,y+10,i*10+'–'+(i+1)*10,c,31)+text(300,y+11,count,ice,33)+
   layer(text(492,y+10,(10*i+5)+' s',c,31),4+10*i,'angleFade')
 })
 return text(117,40,'Time (s)',ice,28)+text(300,40,'Rounds',ice,28)+text(492,40,'Midpoint',ice,28)+
  rows.join('')+text(320,331,'10 rounds · Mean?',ice,32)
}
function tagTable(n,previous){
 const groups=[2,5,n]
 const count=groups.reduce((a,b)=>a+b,0),sum=groups.reduce((a,b,i)=>a+b*(10*i+5),0),mean=sum/count
 const rows=groups.map((freq,i)=>{
  const mark=i*10+5,y=91+76*i,c=timeColours[i]
  const tags=many(freq,j=>{
   const dx=59*j
   const moving=previous==null||i===2&&j>=Number(previous)
   const shift=previous==null?-dx:59*(Number(previous)-1)-dx
   return `<g transform="translate(${177+dx} ${y})"><g class="${moving?'spreadTag':'placedTag'}" style="--shift:${shift}px;--delay:${previous==null?i*.8:0}s">
    <rect data-vote="" x="-26" y="-27" width="52" height="54" rx="10" fill="${c}"/>
    ${text(0,10,mark,ink,28)}</g></g>`
  })
  return `<g data-mark="${mark}">${text(74,y+11,freq,ice,34)+tags+layer(text(538,y+10,mark*freq+' s',c,31),previous==null?18+12*i:i===2&&n>Number(previous)?18:0,'angleFade')}</g>`
 })
 const graphic=text(74,40,'Count',ice,28)+text(295,40,'One tag each (s)',ice,27)+text(538,40,'Total',ice,28)+
  rows.join('')+line(41,287,599,287,'#546b8b',2)+
  layer(text(320,336,sum+' ÷ '+count+' = '+mean+' s',mint,34),previous==null?48:n>Number(previous)?24:5,'angleFade')
 const detail=n===1?'Only one round gets a 25-second tag. The tags now add up to 110 seconds across eight rounds. Divide by eight, even though there are still three groups.':
  'Five long rounds now get a 25-second tag each. The tags total 210 seconds across twelve rounds. More long rounds pull the mean up.'
 return {graphic,detail,feedback:count+' rounds · Estimated mean '+mean+' s'}
}
function shareTime(){
 // The bars move together. At each instant the time taken from taller bars
 // equals the time given to shorter bars. The original heights stay outlined.
 const values=[5,5,15,15,15,15,15,25,25,25],unit=7
 const bars=values.map((mark,i)=>{
  const h=unit*mark,x=34+58*i,c=timeColours[(mark-5)/10]
  return `<g transform="translate(${x} 257)" data-time="${mark}">
   <g class="sharedTime" style="--ratio:${16/mark}" transform="scale(1 ${16/mark})">
    ${box(0,-h,46,h,c,'none',2)}</g>
   <rect y="${-h}" width="46" height="${h}" stroke="${ice}" fill="none" stroke-width="2" stroke-dasharray="6 4"/>
   ${text(23,37,mark,c,28)}</g>`
 }).join('')
 return text(320,43,'Original tags in seconds',ice,30)+bars+
  line(26,145,614,145,ice,3,true)+text(320,342,'160 ÷ 10 = 16 s each',mint,33)
}
function rideBalance(key){
 const n=Number(key??0),ok=n===4,total=100+n*50,count=6+n
 const mean=total/count,x=116+(mean-10)*10.2
 const stacks=[4,2,n].map((quantity,i)=>{
  const cx=116+i*204,c=timeColours[i]
  return text(cx,42,i===2&&!key?'? rides':quantity+' rides',ice,29)+
   many(quantity,j=>box(cx-49,175-j*23,98,19,c,'none',6))+
   text(cx,257,(10+20*i)+' min',c,28)
 }).join('')
 const answer=key?path(`M${x-12} 220l12 -20l12 20Z`,ice,2,ice)+
  text(320,336,'Mean · '+(n===6?'33⅓':mean)+' min',ok?mint:rose,32):text(320,330,'Target · 30 min',ice,34)
 const hints={2:'That gives 25 min. Two short rides still need a long ride each to balance them.',
  4:'Exactly! Each long ride balances one short ride. The two middle rides are already at 30 min.',
  6:'That gives 33⅓ min. The two middle rides already match the target. Only the four short rides need partners.'}
 return {graphic:layer(stacks,0,'angleFade')+line(61,200,579,200,muted,4)+answer,
  ok,feedback:key?key+' rides · '+hints[key]:''}
}
export function meanScene(step,key,previous){
 if(step===0)return {graphic:timeTable()}
 if(step===1)return tagTable(Number(key??3),previous)
 if(step===2)return {graphic:shareTime()}
 return rideBalance(key)
}

// 13.6. Each row is one interval. Reading the dots down the rows gives
// the order of the observations without inventing individual waiting times.
const concertCounts=[2,8,5,3]
function waitList(counts,width,mode,limit,previous){
 const ranked=mode==='rank',cumulative=mode==='count',orders=mode==='orders'
 const total=counts.reduce((a,b)=>a+b,0)
 const heading=text(91,38,'Wait (min)',ice,27)+text(336,38,orders?'Orders':ranked?'Position':'Fans',ice,29)+
  text(562,38,cumulative?'So far':'Count',ice,27)
 const previousCount=counts.reduce((sum,n,i)=>sum+((i+1)*width<=previous?n:0),0)
 let count=0
 const rows=counts.map((freq,i)=>{
  const y=81+60*i,lo=i*width,hi=lo+width
  const chosen=orders&&limit===lo,active=cumulative&&hi<=limit
  const hot=ranked&&count<total/2&&count+freq>total/2
  const edge=chosen?(i===1?mint:rose):hot?gold:active?mint:'#354d6d'
  const outline=box(18,y-26,604,52,hot?'#413927':active?'#154341':'#172943',edge,11)
  const dots=many(freq,j=>{
   const x=180+44*j,rank=count+j+1
   const middle=rank===total/2||rank===total/2+1
   const circle=`<circle data-fan="" ${active?'data-counted="" ':''}cx="${x}" cy="${y}" r="19" fill="${cumulative?'#243752':ranked&&middle?gold:chosen?edge:ice}" stroke="${cumulative?muted:'none'}" stroke-width="2"/>`
   if(active){
    const old=hi<=previous
    const fill=dot(x,y,mint,19)
    return circle+(old?fill:layer(fill,2*(rank-1-previousCount),'angleFade'))
   }
   if(cumulative)return circle
   if(ranked)return circle+layer(text(x,y+9,rank,ink,25),rank,'angleFade')
   return layer(circle,2*i+j,'angleFade')
  })
  count+=freq
  const number=cumulative?(active?count:'–'):freq
  const delay=active&&hi>previous?2*(count-previousCount):0
  return `<g data-band="${lo}">${outline+text(90,y+10,lo+'–'+hi,ice,28)+dots+
    layer(text(562,y+11,number,active?mint:ice,31),delay,'angleFade')}</g>`
 })
 return heading+rows.join('')
}
function concertQueue(limit,previous){
 const included=concertCounts.slice(0,limit/10)
 const value=included.reduce((a,b)=>a+b,0)
 const added=previous<limit?included.slice(previous/10).reduce((a,b)=>a+b,0):0
 const detail=limit===20?'Eight more fans waited from 10 to just under 20 minutes. Add them to the first two. That makes ten fans under 20 minutes in total.':
  limit===30?'Five fans waited from 20 to just under 30 minutes. Add five to the ten already counted. Now 15 fans have waited less than 30 minutes.':
  'The last two rows add five fans, then three. Now every dot is lit. The running total ends at 18, the number of fans we started with.'
 const graphic=waitList(concertCounts,10,'count',limit,previous)+
  layer(text(320,335,'Under '+limit+' min · '+value+' fans',mint,31),added*2,'angleFade')
 return {graphic,detail,feedback:(included.length>1?included.join(' + ')+' = ':'')+value+' fans'}
}
function cafeOrders(key){
 const ok=key==='5',range=key?key+'–'+(Number(key)+5)+' min':''
 const hints={0:'That’s the busiest group. It ends at order 6. Find orders 8 and 9 instead.',
  5:'Yes! Six orders came before this group. The next four take positions 7, 8, 9 and 10.',
  10:'The first two groups already cover ten orders. Your group starts at position 11. Look one row earlier.',
  15:'That’s the last three orders. The middle pair comes much earlier. Count six orders, then two more.'}
 const graphic=waitList([6,4,3,3],5,'orders',Number(key))+
  text(320,334,key?'Your choice · '+range:'16 orders · Find 8 and 9',key&&!ok?rose:mint,30)
 return {graphic,ok,feedback:key?range+' · '+hints[key]:''}
}
export function queueScene(step,key,previous){
 if(step===1)return concertQueue(Number(key??10),Number(previous??0))
 if(step===3)return cafeOrders(key)
 return {graphic:waitList(concertCounts,10,step===2?'rank':'question')+
  (step===2?layer(text(320,334,'9th and 10th · 10–20 min',gold,31),21,'angleFade'):
    text(320,334,'18 fans · Which group?',mint,31))}
}

// 13.7. The half-count is a position in the distribution. Only the portion
// beyond the preceding cumulative frequency is measured inside this band.
function crowd(before,inside,after){
 return [before,inside,after].map((count,i)=>{
  const cx=112+208*i,c=[violet,mint,muted][i]
  return box(cx-94,11,188,90,'#172943','#374c69',14)+
   text(cx,46,['Before','Inside','After'][i],c,27)+text(cx,85,count,ice,34)
 }).join('')
}
function eighths(start,width,steps,from,colour){
 const unit=64,travel=unit*steps,origin=unit*from
 const fill=`<g class="bandTravel" transform="scale(${travel} 1)">${box(0,0,1,50,colour,'none',0)}</g>`
 const track=many(8,i=>`<rect data-part="" ${i<steps?'data-used="" ':''}x="${unit*i}" width="${unit}" height="50" fill="none" stroke="#9fb5ce" stroke-width="3"/>`)
 const marker=`<g class="bandPointer" transform="translate(${travel} 0)">
  ${line(0,-10,0,61,gold,6)+dot(0,-10,gold,8)}</g>`
 return `<g transform="translate(64 191)" style="--from:${origin};--to:${travel}">
   ${box(0,0,512,50,'#243955','none',0)+fill+track+marker}</g>`+
  text(64,285,start+' min',ice,28)+text(576,285,(start+width)+' min',ice,28)
}
function concertEstimate(before,previous,reason){
 const need=9-before,estimate=10+need/8*10
 const from=previous==null?0:9-Number(previous)
 const math=reason?'10 + 8.75 = '+estimate+' min':'Estimate · '+estimate+' min'
 const top=reason?text(320,48,'7 of 8 steps',ice,32)+text(320,101,'7/8 × 10 = 8.75 min',mint,34):
  crowd(before,8,10-before)
 const graphic=top+text(320,153,reason?'Start at 10 min':'9 − '+before+' = '+need+' of 8 steps',ice,30)+
  eighths(10,10,need,from,mint)+layer(text(320,340,math,gold,31),28,'angleFade')
 const detail=before===5?'Five fans counted already. To reach nine we need four more. Four of eight steps take us exactly halfway from 10 to 20 minutes.':
  'Seven fans are already counted. We only need two more. With the same 18 fans in total, the halfway point now comes earlier in the group.'
 return {graphic,detail,feedback:need+' of 8 steps · '+estimate+' min'}
}
function raceEstimate(key){
 const ok=key==='16.25',steps=key?(Number(key)-15)*8/5:0
 const hints={'17.5':'That’s the middle of the time group. We have 8 runners already. How many more take us to 10?',
  '16.25':'Yes! Two more runners take us to 10. Two eighths of 5 minutes is 1.25 minutes. Add that to 15.',
  '18.75':'That’s six steps from 15. Eight plus six would be 14 runners. We only need to reach 10.'}
 const graphic=crowd(8,8,4)+text(320,153,key?steps+' of 8 steps':'Half of 20 = 10 runners',ice,30)+
  eighths(15,5,steps,0,ok?mint:rose)+
  text(320,339,key?'Your estimate · '+key+' min':'How far from 15 min?',key&&!ok?rose:mint,31)
 return {graphic,ok,feedback:key?key+' min · '+hints[key]:''}
}
export function medianScene(step,key,previous){
 if(step===0)return {graphic:crowd(2,8,8)+text(320,153,'Half of 18 = 9 fans',ice,31)+
  layer(eighths(10,10,0,0,mint),4,'angleFade')+text(320,339,'How far from 10 min?',mint,31)}
 if(step===3)return raceEstimate(key)
 return concertEstimate(Number(key??2),previous,step===2)
}

// 13.8. One ticket per wait. Height measures frequency. Ticket numbers
// locate the middle pair independently of the busiest interval.
const cafeDays={mon:[6,4,3,3],tue:[3,7,3,3],wed:[3,3,4,6]}
const waitRange=(i,width)=>i*width+'–'+(i+1)*width
function receiptPiles(day,question){
 const counts=cafeDays[day],peak=counts.indexOf(Math.max(...counts))
 let rank=0,middle
 const piles=counts.map((n,i)=>{
  const x=92+i*152
  const colour=question?ice:i===peak?mint:muted
  const stack=many(n,j=>{
   rank++
   const mid=rank===8||rank===9
   if(mid)middle=i
   const y=247-30*j
   const face=`<rect data-order="${rank}" ${mid?'data-middle="" ':''}x="-56" y="-27" width="112" height="27" rx="5" fill="${colour}"/>`
   const number=question?line(-20,-14,20,-14,'#8399ae',4):
    text(0,-5,'#'+rank,ink,24)
   const notch=dot(-56,-13,ink,5)+dot(56,-13,ink,5)
   const highlight=mid&&!question?layer(box(-47,-27,94,27,gold,'none',5),27,'angleFade'):''
   return `<g transform="translate(${x} ${y})"><g class="stackReceipt" style="--delay:${(rank-1)*.095}s">${face+notch+highlight+number}</g></g>`
  })
  return `<g data-shift="${i}">${stack+text(x,284,waitRange(i,5),colour,29)+
   layer(text(x,241-n*30,n+' orders',colour,26),Math.ceil(rank*.095/.07)+3,'angleFade')}</g>`
 }).join('')
 const busy=waitRange(peak,5)+' min',centre=waitRange(middle,5)+' min'
 const caption=question?text(320,336,'16 orders · Wait in minutes',ice,30):
  layer(text(320,336,'Most orders · '+busy,mint,32),26,'angleFade')
 const detail=day==='tue'?'Seven orders took 5 to under 10 minutes. This time the biggest pile also holds orders 8 and 9. The two groups can match!':
  'Six orders took 15 to under 20 minutes. That’s the busiest group. The middle pair is one pile earlier. Same number of orders, different shape.'
 return {graphic:piles+caption,detail,feedback:'Most in '+busy+'. Middle pair in '+centre+'.'}
}
function receiptRanks(){
 let rank=0
 const rows=cafeDays.mon.map((n,i)=>{
  const y=80+i*60
  const row=many(n,j=>{
   const x=197+j*64,r=++rank,c=r===8||r===9?gold:i===0?mint:ice
   return layer(box(x-28,y-23,56,46,c,'none',8)+text(x,y+10,r,ink,28),r*2,'angleFade')
  })
  return text(85,y+10,waitRange(i,5),ice,29)+row
 })
 return text(86,35,'Wait (min)',ice,27)+text(366,35,'Shortest to longest',ice,29)+
  rows+layer(text(157,338,'Most · 0–5 min',mint,28)+text(458,338,'Middle · 5–10 min',gold,27),36,'angleFade')
}
function pizzaReport(key){
 const totals=[3,10,16,21],ok=key==='10',chosen=Number(key)/10
 const rows=totals.map((total,i)=>{
  const y=74+60*i,prev=totals[i-1]??0,selected=chosen===i
  const c=selected?(ok?mint:rose):ice
  return box(22,y-25,596,51,selected?'#223b58':'#182b45',selected?c:'#354e70',10)+
   text(107,y+10,waitRange(i,10),c,30)+text(302,y+10,total,ice,30)+
   layer(text(489,y+10,key?(i?total+' − '+prev+' = ':'')+(total-prev):'?',c,28),i*4,'angleFade')
 }).join('')
 const range=key?waitRange(chosen,10)+' min':''
 const hint={30:'21 counts everyone. The last group adds 21 − 16 = 5 orders. Look for the largest increase.',
  10:'Yes! The count jumps from 3 to 10. Seven new orders beat every other group.',
  20:'This group includes order 11, the middle order. It adds six orders. Can you find a bigger jump?',
  0:'Three orders were ready in under 10 minutes. Check how many more were ready by the next cutoff.'}
 const graphic=text(107,34,'Wait (min)',ice,26)+text(302,34,'So far',ice,27)+text(489,34,'This group',ice,27)+rows+
  text(320,331,key?'Your pick · '+range:'Which group added most?',key&&!ok?rose:mint,29)
 return {graphic,ok,feedback:key?range+' · '+hint[key]:''}
}
export function modeScene(step,key){
 if(step===2)return {graphic:receiptRanks()}
 if(step===3)return pizzaReport(key)
 return receiptPiles(key??'mon',step===0)
}

// 14.6. Gold selects a column, purple a row. The same two physical dice
// supply all 36 pairs, including both orders of unlike faces.
const pipMap=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]]
function dieFace(x,y,face,c,size){
 const half=size/2
 const pips=pipMap[face-1].map(i=>dot(x+(i%3-1)*size*.27,y+(Math.floor(i/3)-1)*size*.27,ink,size*.084)).join('')
 return box(x-half,y-half+size*.07,size,size,c===gold?'#af6d32':'#6d57ae','none',size*.2)+
  box(x-half,y-half,size,size,c,'none',size*.2)+pips
}
function rollQuestion(){
 const roll=(y,first,delay)=>layer(dieFace(156,y,first,gold,102)+text(252,y+13,'+',ice,39)+
  dieFace(348,y,6,violet,102)+text(491,y+14,'= '+(first+6),ice,45),delay,'angleFade')
 return roll(77,1,0)+roll(222,6,12)+text(320,335,'Which total is more likely?',mint,31)
}
function pairGrid(sum,challenge){
 const unit=49,x=54,y=54
 const axes=many(6,i=>text(x+unit*i+23,38,i+1,gold,29)+text(28,y+unit*i+32,i+1,violet,29))
 const pairs=[]
 const grid=many(36,i=>{
  const a=i%6+1,b=Math.floor(i/6)+1,t=a+b
  const hit=challenge?t>=10:t===sum
  const left=x+unit*(a-1),top=y+unit*(b-1)
  const cell=`<rect data-gold="${a}" data-purple="${b}" ${hit?'data-hit="" ':''}x="${left}" y="${top}" width="45" height="45" rx="7" fill="#243b5b"/>`
  const number=c=>text(left+22.5,top+32,t,c,26)
  if(!hit)return cell+number(muted)
  const delay=pairs.length*6
  pairs.push([a,b])
  return cell+number(muted)+`<g data-reveal="${pairs.length}" ${motion('angleFade',delay)}>${box(left,top,45,45,mint,'none',7)+number(ink)}</g>`
 })
 return {grid:axes+grid,pairs}
}
function targetSum(sum){
 const {grid,pairs}=pairGrid(sum,false)
 const valuesY=pairs.length===1?239:186
 const list=pairs.map(([a,b],i)=>{
  const y=valuesY+(i-(pairs.length-1)/2)*39
  return `<g data-match="${i+1}" ${motion('angleFade',i*6)}>${text(436,y,a,gold,30)+text(490,y,'+',ice,28)+text(544,y,b,violet,30)}</g>`
 }).join('')
 const fraction=pairs.length+'/36'
 const photo=pairs.length===1?layer(dieFace(446,138,6,gold,70)+dieFace(534,138,6,violet,70),1,'angleFade'):''
 const graphic=grid+text(490,41,'Sum · '+sum,ice,32)+photo+list+
  layer(text(490,338,fraction,mint,38),pairs.length*6,'angleFade')
 const detail=sum===12?'Only the bottom right square works. Each die must show 6. Swapping the numbers gives the very same roll.':
  'Start with gold 4 and purple 1. Move one square left and one down. Gold loses one, purple gains one. The sum stays 5. Stop before either die would need a zero.'
 return {graphic,detail,feedback:pairs.length+(pairs.length===1?' pair':' pairs')+' · Chance '+fraction}
}
function dicePhotos(){
 const rolls=many(6,i=>{
  const x=54+(i%3)*130,y=108+Math.floor(i/3)*103
  return layer(box(x-33,y-33,120,70,'#233a56','#455b77',14)+dieFace(x,y,i+1,gold,49)+dieFace(x+54,y,6-i,violet,49),i*5,'angleFade')
 })
 return text(211,44,'Sum of 7',ice,32)+text(521,44,'Sum of 12',ice,32)+
  line(410,20,410,335,'#3d5572',3)+rolls+
  layer(box(451,120,140,78,'#233a56','#455b77',14)+dieFace(488,157,6,gold,56)+dieFace(554,157,6,violet,56),30,'angleFade')+
  layer(text(211,308,'6/36 = 1/6',mint,34)+text(521,308,'1/36',mint,34),36,'angleFade')
}
function highRoll(key){
 const {grid,pairs}=pairGrid(0,Boolean(key))
 const ok=key==='pairs',choice={names:'3/11',pairs:'6/36',one:'3/36'}[key]
 const hints={names:'Some totals have more ways to happen than others. Count the 36 equally likely squares, then count the green ones.',
  pairs:'Yes! Three ways to make 10, two to make 11 and one to make 12. Six squares win.',
  one:'Count every square for 10, 11 and 12. The sum of 10 alone already fills three squares.'}
 const counts=[10,11,12].map((t,i)=>{
  const n=pairs.filter(([a,b])=>a+b===t).length
  return layer(text(492,127+i*53,t+' → '+(key?n:'?')+(n===1?' pair':' pairs'),key?mint:ice,28),i*5,'angleFade')
 }).join('')
 const graphic=grid+text(492,51,key?'Winning rolls':'At least 10',ice,30)+counts+
  text(492,307,key?'Pick · '+choice:'How many?',key&&!ok?rose:mint,30)
 return {graphic,ok,feedback:key?choice+' · '+hints[key]:''}
}
export function diceScene(step,key){
 if(step===0)return {graphic:rollQuestion()}
 if(step===1)return targetSum(Number(key??7))
 if(step===2)return {graphic:dicePhotos()}
 return highRoll(key)
}

// 13.9. The two diagonals span the same class width. Their intersection
// lies leftGap / (leftGap + rightGap) of the way across the modal class.
function cafeHistogram(left,previous,step,key){
 const practice=step===3,question=step===0,show=!question&&(!practice||key)
 const high=practice?9:8,right=practice?3:5
 const start=practice?30:10,width=practice?6:10
 const rise=high-left,drop=high-right,f=rise/(rise+drop)
 const estimate=Math.round((start+f*width)*100)/100
 const x=163,w=140,bottom=253,unit=22,top=bottom-high*unit
 const moving=step===1&&previous!=null&&Number(previous)!==left
 const numbers=[left,high,right]
 const bars=numbers.map((n,i)=>{
  const a=x+(i-1)*w,h=unit*n,c=[violet,mint,gold][i]
  const bar=`<rect data-frequency="${n}" x="${a}" y="${bottom-h}" width="${w}" height="${h}"
   fill="${['#493c77','#115957','#664d26'][i]}" stroke="${c}" stroke-width="3" ${i===0?'class="leftBar"':''}/>`
  return bar+layer(text(a+w/2,bottom-h-12,n,c,32),i===0&&moving?21:0,'angleFade')
 }).join('')
 const scale=many(4,i=>text(x+(i-1)*w,291,start+(i-1)*width,ice,28))
 const crossX=x+w*f,crossY=top+drop*unit*f
 const rising=`M${x} ${top+unit*rise}L${x+w} ${top}`
 const falling=`M${x} ${top}L${x+w} ${top+unit*drop}`
 const risingLine=`<line class="peakRise" x1="163" y1="${top+unit*rise}" x2="303" y2="${top}" stroke="${ice}" stroke-width="3" vector-effect="non-scaling-stroke"/>`
 const marker=`<g class="peakPoint">
   <g class="peakGuide">${line(crossX,crossY,crossX,bottom,rose,4,true)}</g>
   <circle data-cross="" cx="${crossX}" cy="${crossY}" r="9" fill="${rose}" stroke="${ink}" stroke-width="3"/>
   ${path(`M${crossX-9} ${bottom-10}l9 10l9 -10`,rose,5)}</g>`
 const lines=show?(moving?risingLine+path(falling,ice,4)+marker:
  trace(rising,ice,4,3)+trace(falling,ice,4,16)+layer(marker,36,'angleFade')):''
 const changing=moving?`class="movingPeak" style="--old:${previous};--new:${left};--fraction:${f};--rise:${rise}"`:''
 const graph=`<g ${changing}>${bars+scale+lines}</g>`
 const gaps=question?text(537,83,'Orders',ice,30)+text(537,148,'Peak',mint,31)+text(537,193,'10–20',mint,32)+text(537,230,'minutes',mint,28):
  text(537,65,'Left gap',violet,29)+layer(text(537,111,high+' − '+left+' = '+rise,violet,30),moving?21:0,'angleFade')+
  text(537,195,'Right gap',gold,29)+text(537,241,high+' − '+right+' = '+drop,gold,30)
 const caption=question?text(320,340,'Wait in minutes · Where inside?',ice,29):
  practice?text(320,340,key?'Your pick · '+key+' min':'Delivery time in minutes',key&&Number(key)!==estimate?rose:mint,32):
  layer(text(320,340,'Estimated mode · '+estimate+' min',ice,32),moving?22:38,'angleFade')
 return {graphic:graph+gaps+caption,estimate}
}
function peakRatio(){
 // Zoom in on the two similar triangles. The sides of length 6 and 3
 // correspond to horizontal runs in the same 2:1 ratio.
 const triangles=path('M112 54L390 104L112 204Z','none',0,'#51447b')+
  path('M529 54L390 104L529 129Z','none',0,'#765227')
 const lines=line(112,54,112,204,violet,6)+line(529,54,529,129,gold,6)+
  trace('M112 204L529 54',ice,4)+trace('M112 54L529 129',ice,4,12)
 return triangles+lines+text(55,136,'6',violet,38)+text(583,103,'3',gold,38)+
  layer(dot(390,104,rose,9)+line(390,104,390,248,rose,4,true)+
    line(112,248,390,248,violet,7)+line(390,248,529,248,gold,7)+
    text(112,289,'10',ice,28)+text(390,289,'16.67',rose,31)+text(529,289,'20',ice,28)+
    text(320,340,'6 to 3 · Twice as far on the left',ice,28),31,'angleFade')
}
export function peakScene(step,key,previous){
 if(step===2)return {graphic:peakRatio()}
 const practice=step===3,left=practice?6:Number(key??2)
 const {graphic,estimate}=cafeHistogram(left,previous,step,key)
 if(practice){
  const hint={33:'That’s halfway. The left bar is taller than the right, so the crossing is left of centre.',
   32:'Yes! The left gap is 3 and the gaps add to 9. A third of 6 minutes takes us 2 minutes past 30.',
   34:'You travelled two thirds of the width. Start with the left gap, 3. What fraction of 3 + 6 is that?'}
  return {graphic,ok:Number(key)===estimate,feedback:key?key+' min · '+hint[key]:''}
 }
 const detail=left===5?'Both neighbours have five orders. Equal gaps put the crossing exactly halfway along the tallest bar. Halfway from 10 to 20 is 15 minutes.':
  'Seven orders on the left bring that bar close to the peak of eight. The crossing shifts left. The busiest group is still 10 to under 20 minutes.'
 return {graphic,detail,feedback:'Left gap '+(8-left)+' · Right gap 3 · '+estimate+' min'}
}

// 14.10. Keep the row and column identities fixed as diagonal pairs
// disappear and reappear. Every allowed ordered pair gets one square.
function fourTickets(){
 const cards=many(4,i=>{
  const x=107+i*142,c=i<2?mint:muted
  return `<g transform="translate(${x} 0)"><g ${i?'':'class="firstPick" transform="translate(0 -65)"'}>
    ${box(-56,127,112,134,c,'none',14)+
     line(-51,210,51,210,ink,3,true)+dot(-56,210,ink,8)+dot(56,210,ink,8)+
     text(0,188,'ABCD'[i],ink,49)+text(0,245,i<2?'Win':'Blank',ink,27)}
    </g></g>`
 })
 return cards+layer(text(108,43,'First',mint,28)+text(382,95,'What’s left?',ice,35)+
  text(320,331,'Two draws · Two wins?',ice,32),23,'angleFade')
}
function pairTable(rule,practice,reveal){
 const letters=practice?'ABCDE':'ABCD',size=letters.length,unit=practice?56:69,edge=unit-4
 const win=practice?'ABC':'AB',back=rule==='return'
 let possible=0,hits=0
 const axes=many(size,i=>{
  const c=win.includes(letters[i])?mint:ice
  return text(54+unit*i+edge/2,39,letters[i],c,29)+text(27,56+unit*i+edge/2+10,letters[i],c,29)
 })
 const cells=many(size*size,k=>{
  const i=Math.floor(k/size),j=k%size,a=letters[i],b=letters[j],pair=a+b
  const blocked=!back&&i===j
  const hit=!blocked&&(practice?win.includes(a)!==win.includes(b):win.includes(a)&&win.includes(b))
  const x=54+j*unit,y=56+i*unit
  if(!blocked)possible++
  if(hit)hits++
  const base=`<rect data-pair="${pair}" ${blocked?'data-blocked="" ':''}${hit?'data-win="" ':''}x="${x}" y="${y}" width="${edge}" height="${edge}" fill="#253d5e" rx="8"/>`
  const label=(t,c)=>text(x+edge/2,y+edge/2+9,t,c,practice?25:28)
  const shade=practice&&!win.includes(a)?gold:mint
  const cover=blocked?box(x,y,edge,edge,'#5e3345','none',8)+label('×',rose):
   box(x,y,edge,edge,shade,'none',8)+label(pair,ink)
  const highlight=blocked||hit&&reveal
  const delay=blocked?i*5:back?hits*4:18+hits*4
  return base+label(pair,ice)+(highlight?`<g data-cover="${pair}" ${motion('angleFade',delay)}>${cover}</g>`:'')
 })
 return {graphic:axes+cells,hits,possible}
}
function ticketRules(rule,reason){
 const back=rule==='return',table=pairTable(rule,false,true)
 const chance=table.hits+'/'+table.possible
 const sample=back?'A, B, C, D':'B, C, D'
 const side=reason?text(485,52,'No repeats',ice,31)+text(485,115,'4 × 3 = 12',ice,32)+
  text(485,184,'AB or BA',mint,33)+layer(text(485,254,'2/12',mint,40)+text(485,308,'= 1/6',mint,33),30,'angleFade'):
  text(485,51,'If A is first',ice,30)+text(485,102,'Next ticket',muted,28)+
  text(485,149,sample,ice,32)+line(379,185,591,185,'#496684',2)+
  text(485,222,'All draws',ice,26)+text(485,262,'Two wins',mint,29)+layer(text(485,314,chance,mint,42),back?21:30,'angleFade')
 const detail='Putting the first ticket back is called replacement. Mix again and any letter can come next. AA and BB now win too. The chance of two wins rises to one in four.'
 return {graphic:table.graphic+side,detail,feedback:table.hits+' winning pairs · '+chance}
}
function onePrize(key){
 const table=pairTable('keep',true,Boolean(key))
 const choices={half:'6/20',either:'12/20',back:'12/25'}
 const hints={half:'Six pairs start with a winner and end with a blank. The gold pairs work too. Count both orders.',
  either:'Yes! The six green pairs and six gold pairs each have one winner. Five repeated pairs are impossible.',
  back:'You found the twelve wins. Cross off AA, BB, CC, DD and EE from the 25 squares. How many pairs remain?'}
 const ok=key==='either'
 const side=key?text(487,56,'Win first',mint,30)+text(487,100,'6 pairs',mint,32)+
  text(487,169,'Blank first',gold,30)+text(487,213,'6 pairs',gold,32)+
  text(487,303,'Pick · '+choices[key],ok?mint:rose,31):
  text(487,77,'A, B, C win',mint,31)+text(487,142,'D, E blank',ice,30)+
  text(487,229,'Exactly',gold,31)+text(487,273,'one win?',gold,31)
 return {graphic:table.graphic+side,ok,feedback:key?choices[key]+' · '+hints[key]:''}
}
export function ticketScene(step,key){
 if(step===0)return {graphic:fourTickets()}
 if(step===3)return onePrize(key)
 return ticketRules(key??'keep',step===2)
}

// 13.10. One column is one round. Height is its payout, in tickets.
function roundChart(known,value,count){
 const payouts=[...known,...Array(count).fill(value)]
 const total=payouts.reduce((a,b)=>a+b,0)
 const unit=known.length===7?47:68,y=221
 const equation=total+' ÷ '+payouts.length+' = '+total/payouts.length
 const bars=payouts.map((n,i)=>{
  const x=64+i*unit,h=n*6,extra=i>=known.length
  const c=extra?gold:n===5?violet:mint
  const bar=`<rect data-payout="${n}" x="${x}" y="${y-h}" width="${unit-6}" height="${h}" rx="4" fill="${c}"/>`
  return (extra?layer(bar,5*(i-known.length),'payoutBar'):bar)+
   layer(text(x+unit/2-3,y-6,n,ink,26),extra?5*(i-known.length)+6:0,'angleFade')
 }).join('')
 const title=text(32,37,value===10&&count?count+' rounds at 10':'Tickets per round',ice,30,'start')+text(608,37,'Target · 16',rose,30,'end')
 const target=text(30,y-16*6+9,'16',rose,27)+line(54,y-16*6,626,y-16*6,ink,6)+line(54,y-16*6,626,y-16*6,rose,4,true)
 const label=count?layer(text(320,274,total+' tickets ÷ '+payouts.length+' rounds',ice,30)+
   text(320,333,equation,total===16*payouts.length?mint:gold,39),count*5+2,'angleFade'):
  text(320,275,total+' tickets in '+known.length+' known rounds',ice,30)+
  layer(text(320,332,'How many paid '+value+'?',gold,35),5,'angleFade')
 return {graphic:title+bars+target+line(54,y+2,626,y+2,muted,3)+label,equation,mean:total/payouts.length}
}
function fillShortfall(){
 // Five horizontal units per ticket throughout. The spare nines slide
 // into the 27-ticket gap. The new rounds keep their share of 16.
 const track=text(320,37,'7 × 16 = 112 tickets needed',ice,32)+
  box(40,68,425,55,mint,'none',4)+text(252,106,'85 tickets · 27 short',ink,30)+
  box(465,68,135,55,'#47334b',rose,3)
 const rounds=many(3,i=>{
  const x=66+192*i
  return box(x,211,80,55,violet,'none',4)+text(x+40,248,'16',ink,31)+
   box(x+80,211,45,55,'none',muted,4)+
   text(x+62,306,'16 + 9',ice,29)+text(x+62,342,'= 25',gold,29)
 })
 const spares=many(3,i=>{
  const x=465+i*45,from=66+192*i+80
  return `<g class="ticketSpare" style="--dx:${from-x}px;--delay:${.85+(2-i)*.95}s">
   ${box(x,68,45,55,gold,ink,4)+text(x+22.5,106,'9',ink,31)}</g>`
 })
 return track+rounds+spares+layer(text(320,177,'3 × 9 fills the gap of 27',gold,30),54,'angleFade')
}
export function roundsScene(step,key){
 if(step===2)return {graphic:fillShortfall()}
 const practice=step===3,n=Number(key??(step===1?1:0))
 const chart=practice?roundChart([20,20,20],10,n):roundChart([5,5,15,15,15,15,15],25,n)
 if(practice){
  const why={3:'Equal numbers of high and low rounds give a mean of 15. Try fewer low rounds.',
   2:'Yes! The three high rounds have 12 tickets to spare. Two low rounds need 6 each.',
   5:'Five low rounds make eight rounds in all. We need five in total. Three already paid 20. How many are left?'}
  return {graphic:chart.graphic,ok:chart.mean===16,feedback:n?n+' rounds · '+why[n]:''}
 }
 const detail=n===3?'The three gold bars add 75 tickets and three rounds. Now 160 tickets shared across ten rounds give exactly 16 each.':
  'Five gold bars add 125 tickets and five rounds. The mean climbs past 16. Each new round pays more than the target, so try fewer.'
 return {graphic:chart.graphic,feedback:chart.equation+' · '+(chart.mean===16?'On target':chart.mean<16?'Below 16':'Above 16'),detail}
}

// 14.9. Keep all tosses in the same places as the winning rule changes.
function coinQuestion(){
 const faces=many(3,i=>{
  const x=138+182*i,c=i===2?violet:gold
  return `<g transform="translate(${x} 154)"><g class="coinFace" style="--delay:${i*.65}s">
   ${dot(0,6,c,74)+dot(0,0,c,74)+oval(0,0,61,61,'none',ink,4)+text(0,21,'HHT'[i],ink,65)}
   </g></g>`
 })
 return text(320,39,'Win with at least one head',ice,33)+faces+
  layer(text(320,280,'Heads · Heads · Tails',ice,31)+text(320,336,'Does this win?',mint,36),30,'angleFade')
}
function tossGrid(rule,reason){
 let hits=0
 const cards=many(8,i=>{
  const word=i.toString(2).padStart(3,'0').replaceAll('0','H').replaceAll('1','T')
  const heads=word.split('H').length-1
  const win=rule==='one'?heads===1:rule==='none'?heads===0:heads>=1
  if(win)hits++
  const x=16+(i%2)*195,y=16+Math.floor(i/2)*72
  const stamp=win?path('M145 31l9 9 17 -20',mint,6):path('M148 22l18 18m0 -18l-18 18',rose,5)
  const faces=many(3,k=>text(27+k*42,42,word[k],word[k]==='H'?gold:ice,32))
  return `<g data-toss="${word}" ${win?'data-win=""':''} transform="translate(${x} ${y})">
    ${box(0,0,181,60,'#1b304c','none',10)+faces+
      layer(box(0,0,181,60,'none',win?mint:rose,10)+stamp,reason?(win?9+i*2:0):i*2,'angleFade')}
    </g>`
 })
 const chance=hits+'/8'
 const heading={least:'At least 1',one:'Exactly 1',none:'No heads'}[rule]
 const side=reason?text(515,56,'Only loss',rose,31)+text(515,107,'TTT',rose,39)+
  text(515,171,'1 − 1/8',ice,37)+layer(text(515,248,'= '+chance,mint,43),25,'angleFade'):
  text(515,58,heading,ice,32)+text(515,123,hits+(hits===1?' win':' wins'),mint,33)+
  layer(text(515,190,chance,mint,48),17,'angleFade')+text(515,265,rule==='least'?'HHT wins':'HHT loses',rule==='least'?mint:rose,30)
 const detail=rule==='one'?'HHT has one head too many now. Only HTT, THT and TTH have exactly one head. The chance drops to three out of eight.':
  'No heads means three tails in a row. Only TTT works. It’s the one result that loses under the original rule.'
 return {graphic:cards+side+text(320,340,'H = heads   ·   T = tails',ice,30),feedback:heading+' · '+chance,detail}
}
function atLeastSix(key){
 // A bottom row and a right column meet at a single ordered pair.
 const unit=46,x0=58,y0=55
 const axes=many(6,i=>text(x0+unit*i+21,36,i+1,violet,28)+text(29,y0+unit*i+30,i+1,gold,28))
 const cells=many(36,i=>{
  const a=1+Math.floor(i/6),b=1+i%6,hit=a===6||b===6
  const x=x0+(b-1)*unit,y=y0+(a-1)*unit
  const c=a===b?mint:a===6?gold:violet
  const tile=`<rect data-roll="${a}${b}" ${hit?'data-win="" ':''}x="${x}" y="${y}" width="42" height="42" rx="6" fill="#253d5e"/>`
  const mark=a===b?'★':'✓'
  return tile+(hit&&key?layer(box(x,y,42,42,c,'none',6)+text(x+21,y+30,mark,ink,26),i===35?23:a===6?b*2:10+a*2,'angleFade'):'')
 })
 const picks={once:'10/36',union:'11/36',twice:'12/36'},ok=key==='union'
 const hints={once:'Ten pairs have exactly one six. The starred pair has two sixes. Does that still meet the rule?',
  union:'Yes! All but the 25 pairs in the top left win. The two winning strips share the starred corner.',
  twice:'Both strips include the starred pair. That’s one roll of the two dice. Count it only once.'}
 const side=key?text(484,60,'Gold six',gold,31)+text(484,113,'Purple six',violet,31)+
  layer(text(484,183,'★  Two sixes',mint,30)+text(484,228,'Count once',ice,29),23,'angleFade')+
  text(484,308,'Pick · '+picks[key],ok?mint:rose,32):
  text(484,64,'Rows · gold',gold,29)+text(484,118,'Columns · purple',violet,28)+
  layer(text(484,211,'At least',ice,34)+text(484,257,'one six?',ice,34),4,'angleFade')
 return {graphic:axes+cells+side,ok,feedback:key?picks[key]+' · '+hints[key]:''}
}
export function tossScene(step,key){
 if(step===0)return {graphic:coinQuestion()}
 if(step===3)return atLeastSix(key)
 return tossGrid(key??'least',step===2)
}
