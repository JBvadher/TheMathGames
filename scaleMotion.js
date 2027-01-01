// Lengths within a diagram share one scale. Match each leg even after a turn.
const ink='#10213a',paper='#f4f8ff',sky='#90d6ff',gold='#ffd276',mint='#71efc7',muted='#b6cfe7'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const label=(x,y,s,c=paper,size=29)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${c}">${s}</text>`
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const path=(d,c,w=3,fill='none',attrs='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`
const show=(delay,s,cls='angleFade')=>`<g class="${cls}" style="--delay:${delay}s">${s}</g>`
const finish=s=>show(6.35,label(320,339,s,mint,31))
const rightMark=(x,y)=>path(`M${x-16} ${y}v-16h16`,paper,3)

function grid(){
 const left=45,base=262,u=35,right=left+8*u,top=base-6*u
 const cells=repeat(8,i=>show(.65+i*.32,
  box(left+i*u+1,base+5,u-2,33,sky,4)+label(left+(i+.5)*u,base+31,i+1,ink,26)))+
  repeat(6,i=>show(3.45+i*.4,
   box(right+5,base-(i+1)*u+1,34,u-2,gold,4)+label(right+22,base-(i+.5)*u+9,i+1,ink,26)))
 return label(320,36,'Grid · 1 cm per step',paper,31)+
  path(`M${left} ${base}h280v-210Z`,'none',0,'#1b4462')+
  path(`M${left} ${base}h140v-105Z`,'none',0,'#15536b')+
  repeat(9,i=>path(`M${left+i*u} ${top}v210`,'#577791',1.6))+
  repeat(7,i=>path(`M${left} ${base-i*u}h280`,'#577791',1.6))+
  path(`M${left} ${base}L${right} ${top}`,paper,4)+
  path(`M${left} ${base}h280`,sky,5)+path(`M${right} ${base}v-210`,gold,5)+
  path(`M${left+4*u} ${base}v-105`,gold,3,'none','stroke-dasharray="6 6"')+
  label(115,253,'4',sky,26)+label(202,219,'3',gold,26)+
  rightMark(right,base)+cells+
  label(499,94,'Across',sky,28)+show(3,label(499,143,'4 + 4 = 8',sky,36))+
  label(499,212,'Up',gold,28)+show(5.75,label(499,261,'3 + 3 = 6',gold,36))+
  finish('8 cm across · 6 cm up')
}

function steps(){
 // The end of the first sloping side is the start of the second.
 const climb=i=>{
  const x=86+152*i,y=284-114*i,delay=.42+2.68*i
  const trace=d=>`class="scaleClimb" pathLength="1" style="--delay:${d}s"`
  return show(delay,path(`M${x} ${y}h152v-114Z`,'none',0,'#20445e'))+
   path(`M${x} ${y}h152`,sky,6,'none',trace(delay))+
   show(delay+.3,label(x+76,y-13,'4',sky,28))+
   path(`M${x+152} ${y}v-114`,gold,6,'none',trace(delay+.85))+
   show(delay+1.1,label(x+176,y-49,'3',gold,28)+rightMark(x+152,y))+
   path(`M${x} ${y}l152 -114`,mint,6,'none',trace(delay+1.66))+
   show(delay+2.42,`<circle cx="${x+152}" cy="${y-114}" r="7" fill="${mint}"/>`)
 }
 return label(161,47,'Same climb',paper,32)+
  path('M86 284L390 56',muted,3,'none','stroke-dasharray="8 9"')+
  climb(0)+climb(1)+
  show(5.55,path('M390 56V13l45 12 -45 13',mint,3,mint))+
  show(3.9,label(523,174,'Across',sky,27)+label(523,214,'4 + 4 = 8',sky,31))+
  show(4.85,label(523,256,'Up',gold,27)+label(523,296,'3 + 3 = 6',gold,31))+
  finish('Two steps · 8 across, 6 up')
}

function turn(){
 // Local origin at the centre of the hypotenuse. All points stay within
 // radius 140 during the turn. The two leg lengths stay 224 and 168.
 const badge=(w,h)=>path(`M${-w} ${h}H${w}V${-h}Z`,paper,4,'#20445e')+
  rightMark(w,h)+path(`M${-w} ${h}H${w}`,sky,7)+
  path(`M${w} ${h}V${-h}`,gold,7)
 return label(145,48,'Quarter turn',paper,31)+
  '<g transform="translate(133 157)">'+badge(56,42)+'</g>'+
  label(133,240,'4 cm',sky,28)+label(239,165,'3 cm',gold,28)+
  '<g transform="translate(454 153)"><g class="scaleQuarter">'+badge(112,84)+'</g></g>'+
  show(4.3,label(316,165,'8 cm',sky,28))+
  show(5.2,label(454,301,'6 cm',gold,28))+
  finish('4 × 2 = 8     ·     3 × 2 = 6')
}

function rulers(){
 const x=120,u=50
 const pair=(n,y,delay,c)=>{
  const rule=(count,base)=>repeat(count,i=>box(x+i*u,base,u,31,c,1)+
   path(`M${x+i*u} ${base}v31`,ink,2)+path(`M${x+(i+.5)*u} ${base}v10`,ink,2))
  const copy=repeat(n,i=>box(2*i*u,0,2*u,34,c,3)+
   path(`M${2*i*u} 0v34`,ink,4)+show(delay+1.75,
    path(`M${(2*i+1)*u} 0v34`,ink,2)+
    path(`M${(2*i+.5)*u} 0v10m50 -10v10`,ink,2)))
  return label(62,y+25,'Old',muted,27)+rule(n,y)+label(x+n*u+60,y+26,n+' cm',c)+
   label(62,y+75,'New',paper,27)+
   `<g transform="translate(${x} ${y+48})">`+show(delay,copy,'scaleRuler')+'</g>'+
   show(delay+2.25,label(x+2*n*u+60,y+75,2*n+' cm',c))
 }
 return label(320,38,'Each centimetre becomes two',paper,31)+
  pair(4,69,.6,sky)+pair(3,196,3.38,gold)+
  finish('Both lengths double')
}

export function scaleMotion(i){
 return ({2:grid,3:steps,5:turn,6:rulers})[i]?.()??''
}
