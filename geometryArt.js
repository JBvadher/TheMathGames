import {roadScene} from './wheels.js'
import {mapScene,flightScene,bridgeScene} from './maps.js'
// Shared drawing vocabulary, in a 640 by 360 coordinate system.
const mint='#63ebbf',gold='#ffce71',rose='#ff8b89',violet='#b5a2ff',white='#f4f7ff',muted='#8ca2c4',night='#101b31'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,c=muted,w=3,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
const line=([x,y],[u,v],c,w,extra='')=>path(`M${x} ${y}L${u} ${v}`,c,w,'none',extra)
const dash='stroke-dasharray="6 9"'
const draw='pathLength="1" class="draw"'
const poly=(pts,c=mint,alpha='18')=>path('M'+pts.join('L')+'Z',c,4,c+alpha)
const dot=([x,y],c=mint,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const txt=(x,y,s,c=white,size=25,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${c}" stroke="${night}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${s}</text>`
const label=([x,y],dx,dy,s,c=white,size=24)=>txt(x+dx,y+dy,s,c,size)
const group=(s,cls='rise',delay=.12)=>`<g class="${cls}" style="--delay:${delay}s">${s}</g>`
const right=([x,y],i=-1,j=-1,n=15)=>path(`M${x+i*n} ${y}v${j*n}h${-i*n}`,white,2.5)
const ring=([x,y],r,c=mint,fill='none',w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`
const banner=(s,c=gold)=>group(txt(320,335,s,c,27))
const lerp=([x,y],[u,v],k=.5)=>[x+k*(u-x),y+k*(v-y)]
const degree=Math.PI/180
function arc([x,y],r,a,b,c=gold){
 const coord=d=>[x+r*Math.cos(d*degree),y+r*Math.sin(d*degree)]
 return path(`M${coord(a)}A${r} ${r} 0 0 1 ${coord(b)}`,c,4,'none',draw)
}
function triangles(p,s){
 if(p===1)return logoScene(s)
 if(p===3)return stickerScene(s)
 if(p<=6){
  function shape(second){
   const k=second?2:1
   const c=second?(p===2?rose:violet):mint
   const h=p===2&&second?5:3*k
   const width=4*k
   const scale=34
   const x=second?570:224
   const B=[x,254],A=[x-width*scale,254],C=[x,254-scale*(p===4?width/Math.sqrt(3):h)]
   let out=poly([A,B,C],c)+right(B)
   if(p===4){
    out+=arc(A,31,330,360)+label(A,45,-18,'30°',gold,21)+arc(C,26,90,150,rose)+label(C,-27,39,'60°',rose,21)
    if(s)out+=label(B,-37,-9,'90°',white,21)
   }else{
    out+=label(lerp(A,B),0,33,width,c)+label(lerp(B,C),30,9,h,c)
    if(p===5){out+=label(lerp(A,C),-16,-13,k*5,c);if(s)out+=line(A,C,gold,5,draw)}
    if(p===6&&s)out+=group(arc(B,39,180,270,gold)+label(B,-41,-19,'90°',gold,22))
    if(s&&p<=2)out+=line(A,B,gold,5,draw)
    if(s===2&&p<=2)out+=line(B,C,p===2?rose:gold,6,draw)
   }
   return out
  }
  const caption=['','','8/4 ≠ 5/3','','180° − 30° − 60° = 90°','6/3 = 8/4 = 10/5','3/6 = 4/8     ·     90° = 90°']
  return shape(false)+group(shape(true),'pop')+(s===2?banner(caption[p]):'')
 }
 if(p<=9){
  const A=[157,45],B=[88,261],C=[A[0]+Math.sqrt(4*(69**2+216**2)-216**2),261],D=lerp(A,B,.4),E=lerp(A,C,.4)
  let out=poly([A,B,C],muted,'09')
  if(p===8){
   if(!s)out+=poly([A,D,E],gold,'22')
   if(s)out+=group(poly([B,D,E],mint,'38')+poly([C,D,E],violet,'38'))+line(B,E,mint,3,draw)+line(C,D,violet,3,draw)
   if(s===2)out+=group(poly([A,D,E],gold,'38'))
  }else{
   for(const [U,V,n,i] of [[A,D,2,-1],[D,B,3,-1],[A,E,4,1],[E,C,p===7&&s<2?'?':6,1]]){
    const color=U===A?mint:violet
    out+=line(U,V,color,4)+label(lerp(U,V),19*i,i<0?6:-11,n,color)
   }
  }
  out+=line(D,E,gold,5,draw)+line(B,C,gold,5)
  for(const [point,dx,dy,name] of [[A,0,-10,'A'],[B,-19,17,'B'],[C,19,15,'C'],[D,-24,6,'D'],[E,26,-6,'E']])out+=dot(point,white,5)+label(point,dx,dy,name)
  if(s&&p!==8)out+=txt(477,73,p===7&&s===1?'2/3 = 4/?':'2/3 = 4/6',mint)
  return out+(s===2?banner(p===7?'EC = 6':p===8?'AD/DB = AE/EC':'DE ∥ BC'):s===1&&p===8?banner('Area BDE = Area CDE'):'')
 }
 return shadowScene(s)
}

export function geometryArt(ch,part,step){return [triangles,coordinates,trig,applications,circles][ch-6](part,step)}

function coordinates(p,s){
 if(p===10)return bridgeScene(s).graphic
 if(p===9)return flightScene(s)
 if(p===1||p===8)return mapScene(p,s)
 const [x,y,u,v]=[null,[0,0,-3,-2],[-3,1,1,4],[-2,-1,2,2],[3,2,-1,-1],[-1,-1,2,2],[-4,-2,2,2]][p-1]
 const at=(a,b)=>[181+34*a,180-34*b],A=at(x,y),B=at(u,v),C=at(u,y)
 const sign=n=>String(n).replace('-','−')
 const name=(a,b)=>'('+sign(a)+', '+sign(b)+')'
 const move=name(u-x,v-y)
 const side=(pos,str,c=white,n=24)=>txt(480,pos,str,c,n)
 const P=lerp(A,B,.5)
 let panel=''
 for(let j=-4;j<=4;j++){
  panel+=line(at(j,-4.4),at(j,4.4),j?'#314460':muted,j?1.5:3)+line(at(-4.4,j),at(4.4,j),j?'#314460':muted,j?1.5:3)
  if(j&&j%2===0){
   panel+=label(at(j,0),0,22,sign(j),muted,19)
   if(!(j===-2&&(p===5||p===6)))panel+=label(at(0,j),-18,6,sign(j),muted,19)
  }
 }
 panel+=txt(348,188,'x',white,22)+txt(181,22,'y',white,22)+line([371,38],[371,320],muted+'66',2)
 if(p<7){
  if(p>=3)panel+=line(A,B,s===2?gold:muted,s===2?4:2,s===2?draw:dash)
  if(s)panel+=line(A,C,mint,5,draw)+dot(C,mint)
  if(s===2||s&&p>=4)panel+=line(C,B,violet,5,draw)+right(C,x>u?1:-1,y<v?-1:1,11)
  panel+=side(66,p<=2?'Origin (0, 0)':'A '+name(x,y),white)+side(106,(p<=2?'Pin ':'B ')+name(u,v),gold)
  if(s)panel+=group(side(165,'x change',mint,21)+side(197,sign(u)+' − '+(x<0?'('+sign(x)+')':x)+' = '+sign(u-x),mint))
  if(s===2||s&&p>=4)panel+=group(side(242,'y change',violet,21)+side(274,sign(v)+' − '+(y<0?'('+sign(y)+')':y)+' = '+sign(v-y),violet))
  if(s===2)panel+=group(side(326,['','I · upper right','III · lower left','Move '+move,'d = √25 = 5','d = √25 = 5','d = 3√2'][p],gold))
 }else{
  panel+=line(A,B,muted,3,dash)+side(60,'A '+name(x,y),mint)+side(99,'B '+name(u,v),gold)
  if(s){
   panel+=line(A,P,mint,5,draw)
   panel+=line(P,B,violet,5,draw)
   panel+=dot(P,violet,9)+label(P,0,-16,'M',violet)
  }
  if(s)panel+=group(side(159,'Total move',white,21)+side(193,move)+side(242,'Take 1/2',mint))
  if(s===2)panel+=group(side(304,'M (−1, 0)',gold))
 }
 panel+=dot(A,mint,7)
 if(p>=3)panel+=label(A,0,y>v?-14:31,'A',mint)
 if(s===2||p>=3)panel+=dot(B,gold,8)+ring(B,13,gold+'99')+(p>=3?label(B,0,v>y?-17:34,'B',gold):'')
 return panel
}

function trig(p,s){
 if(p===1)return rampScene(s).graphic
 if(p===2)return sineScene(s).graphic
 if(p===3)return cosineScene(s).graphic
 if(p===4)return slopeScene(s).graphic
 const A=[52,267],B=[332,57],C=[332,267]
 const panel=(y,text,c=white,size=25)=>txt(510,y,text,c,size)
 if(p===7){
  const U=[76,56],V=[296,56],W=[296,276],Z=[76,276]
  return poly([U,V,W,Z],muted)+poly([Z,W,V],mint)+right(W)+line(Z,V,gold,5,draw)+
   label(lerp(W,Z),0,32,1,mint)+label(lerp(W,V),24,8,1,mint)+
   (s?group(arc(Z,50,315,360)+arc(V,50,90,135)+label(Z,70,-18,'45°',gold)+label(V,-35,75,'45°',gold)):'')+
   (s===2?group(label(lerp(Z,V),-27,-10,'√2',gold)+panel(110,'sin = cos',mint)+panel(148,'1 / √2')+panel(222,'tan = 1',violet)):'')
 }
 if(p===8){
  const U=[205,44],V=[68,44+137*Math.sqrt(3)],W=[342,V[1]],M=lerp(V,W)
  return poly([U,V,W],mint)+label(lerp(U,V),-22,3,'2',mint)+label(lerp(U,W),22,3,'2',mint)+
   (!s?label(M,0,34,'2',mint)+arc(U,53,60,120)+label(U,0,93,'60°',gold):
   group(poly([U,M,W],violet)+line(U,M,gold,4,draw)+right(M,1)+label(M,-70,34,'1')+label(M,70,34,'1')+
    arc(U,63,60,90)+label(U,27,110,'30°',gold,21)+arc(W,38,180,240)+label(W,-63,-18,'60°',gold,21)))+
   (s===2?group(label(lerp(U,M),-29,6,'√3',gold)+panel(97,'sin 30°',mint)+panel(136,'1 / 2')+panel(201,'sin 60°',violet)+panel(240,'√3 / 2')):'')
 }
 if(p===9){
  const O=[80,267],X=[300,267],Y=[80,47]
  const angle=[36,0,90][s],P=[80+220*Math.cos(angle*degree),267-220*Math.sin(angle*degree)]
  return arc(O,220,270,360,muted)+line(O,X,muted,3)+line(O,Y,muted,3)+
   line(O,[P[0],267],mint,5)+line([P[0],267],P,violet,5)+line(O,P,gold,3,draw)+
   group(dot(P,gold,8)+label(P,13,-12,angle+'°',gold),'pop')+dot(O,white)+
   label(lerp(O,P),s===2?-25:0,s===2?8:28,'1',gold)+
   panel(91,s?'Angle '+angle+'°':'Unit radius',gold)+
   panel(153,s?'cos = '+(s===1?1:0):'Run = cos',mint)+panel(205,s?'sin = '+(s===1?0:1):'Rise = sin',violet)+
   (s===2?banner('cos 90° = 0, so tan 90° is undefined',rose):s?banner('tan 0° = 0 / 1 = 0'):'')
 }
 const top=p===5&&s
 const rise=top?mint:violet,run=top?violet:mint
 const marks=()=>line(A,C,run,5)+line(B,C,rise,5)+line(A,B,gold,5)+right(C)+
  label(A,-15,27,'A')+label(B,0,-16,'B')+
  label(lerp(A,B),-20,-12,5,gold)+label(lerp(A,C),0,35,4,run)+label(lerp(B,C),27,9,3,rise)
 const info=[
  [],[],
  [],[],
  [],
  ['Stand at A','Top angle B','Opposite · 4','Adjacent · 3'],
  ['Flip each pair','cosec A = 5/3','sec A = 5/4','cot A = 4/3'],
  [],[],[],['3² + 4² = 5²','9/25 + 16/25','= 25/25','= 1']
 ][p]
 let out=poly([A,C,B],muted)+marks()+(top?arc(B,50,90,143.13):arc(A,54,323.13,360))
 if(s===0)return out+panel(171,info[0],white,23)
 const highlights={5:[gold,violet,mint],6:[violet,mint,gold],10:[white,white,mint]}[p]
 out+=group(panel(103,info[1],highlights[0],23)+panel(156,info[2],highlights[1],23))
 if(s===2)out+=group(panel(218,info[3],highlights[2],23))
 if(p===5&&s===2)out+=banner('sin A = cos B = 3/5')
 if(p===10&&s===2)out+=banner('sin² A + cos² A = 1')
 return out
}

function applications(p,s){
 if(p===1)return moonScene(s).graphic
 if(p===2)return towerScene(s).graphic
 if(p===3)return muralScene(s).graphic
 if(p===4)return fieldScene(s).graphic
 if(p===5)return climbScene(s).graphic
 if(p===6)return kiteScene(s).graphic
 if(p===7)return lookScene(s).graphic
 if(p===8)return harbourScene(s).graphic
 // Sight lines use one common pixels-per-metre scale within each scene.
 const H=272,root=Math.sqrt(3)
 const skyline=seq(15,i=>{
  const x=i*44,h=12+((i*i*41+11*i)%74)
  return path(`M${x} ${H}v-${h}h39v${h}`,'none',0,'#203653')+seq(4,j=>line([x+7+j*8,H-h+8],[x+9+j*8,H-h+8],i%3?muted+'55':gold+'55',3))
 })
 const floor=line([22,H],[618,H],muted,3)+seq(29,i=>line([30+20*i,H+2],[23+20*i,H+9],muted+'66',2))
 const sky=skyline+floor+seq(21,i=>dot([17+i*30,28+(i*i*23)%140],white+'48',i%3?1:2))
 const camera=([x,y],tilt)=>`<g transform="translate(${x} ${y}) rotate(${tilt})">`+
  path('M-19 -7H-5V7H-19Z',mint,3,night)+path('M-5 -4L2 -8V8L-5 4Z',mint,2,night)+'</g>'
 const wall=(T,B)=>path(`M${T}h30V${B[1]}H${B[0]}Z`,violet,2,violet+'33')+seq(Math.floor((B[1]-T[1]-5)/22),i=>line([T[0]+9,T[1]+14+22*i],[T[0]+20,T[1]+14+22*i],gold+'88',6))
 if(p===9){
  const T=[364,56],B=[364,H],A=[364-216,H],C=[364+216/root,H]
  return sky+line(B,T,violet,6)+label(lerp(B,T),-42,5,'18 m',violet,23)+right(B)+line(A,T,gold,3,draw)+line(C,T,gold,3,draw)+
   arc(A,51,315,360)+arc(C,41,180,240)+label(A,72,-18,'45°',gold,21)+label(C,-61,-17,'60°',gold,21)+
   camera(A,-45)+camera(C,240)+(s?line(A,B,mint,5,draw)+txt(254,301,'18 m',mint):'')+
   (s===2?line(B,C,rose,5,draw)+txt(431,301,'6√3 m',rose)+banner('18 + 6√3 m'):'')
 }
 const A=[112,H],B=[496,H],C=[368,H],T=[496,H-128*root]
 return sky+wall(T,B)+line(A,T,gold,3,draw)+line(C,T,rose,3,draw)+right(B)+
  camera(A,-30)+camera(C,-60)+arc(A,46,330,360)+arc(C,40,300,360,rose)+
  label(A,66,-12,'30°',gold,21)+label(C,52,-16,'60°',rose,21)+label(lerp(T,B),57,6,'h',violet)+
  label(lerp(A,C),0,31,'20 m',mint)+line(A,C,mint,4)+
  (s?label(lerp(C,B),0,31,'x',rose)+line(C,B,rose,4)+group(txt(170,51,'h = x√3',rose)+txt(170,91,'h = (x + 20)/√3',gold)):'')+
  (s===2?banner('x = 10 m     ·     h = 10√3 m'):'')
}

function circles(p,s){
 const O=[221,170],R=112,L=[109,170],T=[221,282],Q=[221+R*4/3,282]
 const panel=(y,str,c=white,n=24)=>txt(487,y,str,c,n)
 const base=ring(O,R,mint,mint+'0c',4)+dot(O,white,5)+label(O,-18,-9,'O')
 if(p===1){
  const whole=[333,170]
  const pizza=ring(O,R-10,gold,gold+'18',12)+seq(6,i=>{
   const a=(i*60+14)*degree
   return dot([221+68*Math.cos(a),170+68*Math.sin(a)],rose+'cc',12)
  })+seq(3,i=>{const a=(i*120+45)*degree;return ring([221+44*Math.cos(a),170+44*Math.sin(a)],8,white+'88',night,5)})
  return pizza+base+line(L,whole,white,2,dash)+ring(whole,10,white,night,5)+
   panel(105,'Diameter',white)+panel(140,'28 cm',gold)+
   (s?line(O,whole,gold,5,draw)+panel(201,'Radius',white)+panel(236,s===1?'?':'14 cm',mint):'')+
   (s===2?line(O,L,violet,5,draw)+banner('14 + 14 = 28 cm'):'')
 }
 if(p===2)return rimScene(s).graphic
 if(p===3)return pinScene(s).graphic
 if(p===4)return roadScene(s).graphic
 if(p<=6){
  const name=p===6?'P':'Q'
  return base+line([49,T[1]],[404,T[1]],gold,4)+dot(T,gold,7)+label(T,0,30,'T',gold)+line(O,T,violet,4,draw)+
   dot(Q,white,6)+label(Q,0,30,name)+line(O,Q,mint,4,draw)+
   (p===5||s?right(T,1):'')+
   (p===6?label(lerp(O,T),-23,10,'3',violet)+label(lerp(O,Q),18,-6,'5',mint)+label(lerp(T,Q),0,-12,s===2?'4':'?',gold)+panel(131,'5² − 3²',white,26)+
    (s===2?panel(184,'PT = 4 cm',gold):''):
    s?panel(126,'OT ⟂ TQ',mint)+
     (s===2?panel(177,'OQ > OT',gold):''):'')
 }
 if(p===10){
  const A=[116,279],B=[116,51],C=[420,279],I=[192,203],D=[116,203],E=[192,279],F=[237.6,142.2]
  const pair=(V,X,Y,c)=>line(V,X,c,5,draw)+line(V,Y,c,5,draw)
  let out=poly([A,B,C],muted,'09')+ring(I,76,white,mint+'0f',3)+
   txt(46,169,'6')+txt(268,337,'8')+txt(302,141,'10')
  if(s)out+=pair(A,D,E,mint)+pair(B,D,F,gold)+pair(C,E,F,violet)+
   txt(92,248,'x',mint)+txt(154,309,'x',mint)+txt(92,131,'y',gold)+txt(191,81,'y',gold)+
   txt(308,309,'z',violet)+txt(355,204,'z',violet)
  return out+dot(D,white)+dot(E,white)+dot(F,white)+
   (s?panel(74,'x + y = 6',mint)+panel(113,'x + z = 8',violet)+panel(152,'y + z = 10',gold):'')+
   (s===2?panel(235,'x = 2',mint,29):'')
 }
 const P=[445,170],A=[277,170-56*Math.sqrt(3)],B=[277,170+56*Math.sqrt(3)]
 const norm=(U,V)=>lerp(U,V,15/Math.hypot(V[0]-U[0],V[1]-U[1]))
 let out=base+line(A,P,gold,4,draw)+line(B,P,violet,4,draw)+dot(P,white)+label(P,25,8,'P')
 for(const [V,j] of [[A,-1],[B,1]]){
  const q=norm(V,O),r=norm(V,P)
  out+=dot(V,white)+label(V,10,j<0?-12:33,j<0?'A':'B')
  if(s||p===9)out+=line(O,V,mint,4,draw)
  if(s&&p!==8)out+=path(`M${q}l${r[0]-V[0]} ${r[1]-V[1]}L${r}`,white)
 }
 if(p===7&&s)out+=line(O,P,white,3,dash)+poly([A,O,P],gold,'14')+poly([B,O,P],violet,'14')
 if(p===8)out+=txt(395,100,s===2?'5':'x + 2',gold)+txt(413,267,s===2?'5':'2x − 1',violet)
 if(p===9)out+=arc(O,53,300,420,mint)+label(O,92,8,'120°',mint)+arc(P,42,150,210,gold)+label(P,-67,8,s===2?'60°':'?',gold)
 if(s===2)out+=banner(p===7?'△OAP ≅ △OBP    ·    PA = PB':p===8?'x + 2 = 2x − 1    ·    x = 3':'180° − 120° = 60°')
 return out
}

// 6.1. The peak sits over the square corner. Scale the whole print
// around that corner so even the sun changes shape on a bad resize.
function peak(x,y,scale=1,height=scale){
 return `<g transform="translate(${x} ${y}) scale(${scale} ${height})">
  <path d="M0 0H-160L0 -120Z" fill="#6be8cb"/>
  <circle cx="-25" cy="-75" r="13" fill="#fcbd57"/>
  <path d="M-160 0L-87 -55L-37 0Z" fill="#28847d"/>
  <path d="M-119 -24L-87 -55L-67 -31L-81 -37L-92 -29L-97 -36Z" fill="#e9fffa"/>
  <path d="M-100 0L-46 -53L0 -8V0Z" fill="#235174"/>
  <path d="M-67 -32L-46 -53L-27 -34L-43 -38L-53 -32L-55 -39Z" fill="#e9fffa"/>
  <path d="M0 0H-160L0 -120Z" fill="none" stroke="${mint}" stroke-width="3" stroke-linejoin="round"/>
 </g>`
}
function hoodie(){
 return `<g transform="translate(42 15)" stroke-linejoin="round">
  <path fill="#575b9e" stroke="#bcb5ff" stroke-width="4" d="M78 75Q48 5 138 4Q224 5 198 75L246 99L296 244L247 263L217 183V314H59V183L29 263L-20 244L30 99Z"/>
  <path fill="#33345a" d="M78 75Q138 -5 198 75L138 111Z"/>
  <path fill="#7375bc" d="M59 314V141L30 99L78 75L138 111L198 75L246 99L217 141V314Z"/>
  <path fill="#51538d" d="M76 290L92 255H184L200 290Z"/>
  <path stroke="#d6daff" stroke-width="4" fill="none" d="M106 94V142M169 94V142M60 297H216M-13 228L33 246M242 246L290 228"/>
  ${group(peak(194,234,.7),'pop',.35)}
 </g>`+txt(475,55,'Original logo',white,30)+peak(535,215)+right([535,215])+
 txt(455,252,'4 cm',mint,30)+txt(588,166,'3 cm',mint,27)+group(txt(475,318,'8 cm × ?',gold,36))
}
function resizeLogo(h){
 const fit=h===6
 return txt(137,44,'Original',white,29)+txt(422,44,fit?'Zoom × 2':'Width × 2 only',fit?mint:gold,29)+
  peak(190,258,.8)+right([190,258])+
  txt(126,300,'4 cm',white,29)+txt(59,188,'3 cm',white,27)+
  `<g transform="translate(518 258)"><g class="${fit?'peakZoom':'peakStretch'}">${peak(0,0,1.6,h/3*.8)}</g></g>`+
  right([518,258])+
  path('M262 258L518 66',gold,4,'none','stroke-dasharray="8 9"')+
  group(txt(390,300,'8 cm',white,29)+txt(575,268-h*16,h+' cm',fit?mint:gold,28),'rise',1.28)+
  group(txt(320,344,fit?'Same slope · round sun':'Flatter slope · oval sun',fit?mint:gold,27),'rise',1.65)
}
function steps(){
 return txt(320,38,'Two identical climbs',white,31)+
  poly([[136,284],[424,284],[424,68]],violet)+right([424,284])+
  seq(2,i=>{
   const x=136+144*i,y=284-108*i
   return group(path(`M${x} ${y}h144v-108Z`,mint,4,mint+'19')+
    right([x+144,y])+txt(x+72,y+34,'4 cm',mint,28)+txt(x+198,y-30,'3 cm',gold,28),'rise',.5+i*1.2)
  })+
  seq(2,i=>path(`M${136+144*i} ${284-108*i}l144 -108`,gold,6,'none',draw+` style="--delay:${.8+i*1.2}s"`))
}
function sail(){
 return txt(133,49,'Sketch',white,29)+txt(425,49,'Model sail',white,29)+
  poly([[63,207],[143,207],[143,175]],mint)+right([143,207],-1,-1,9)+
  txt(104,245,'5 cm',mint,28)+txt(148,152,'2 cm',mint,28)+
  path('M170 273H592L553 309H216Z',violet,4,'#554988')+
  path('M501 273V86',muted,7)+
  group(poly([[181,237],[501,237],[501,109]],mint,'55')+right([501,237]),'pop',.4)+
  txt(341,267,'20 cm',white,28)+txt(559,181,'? cm',gold,28)+
  path('M209 328q30 -16 60 0t60 0t60 0t60 0t60 0t60 0t60 0',mint,4,'none',draw)
}
export function logoScene(step,height=6){
 return [hoodie,resizeLogo,steps,sail][step](height)
}

// 6.3. The square corner is the local origin. The original sticker
// extends left, the mirrored one extends right, both in a 4:3 ratio.
function pizza(x,y,width){
 const slice='M0 0H-200L0 -150Z'
 return `<g class="slice" transform="translate(${x} ${y}) scale(${-width/200} ${Math.abs(width)/200})">`+
  path(slice,'#fff7e9',14,'#f29a41')+
  path('M-185 -5L-23 -127V-5Z','#d96437',7,'#ffd067')+
  path('M-18 -122V-16','#ffb456',12)+
  path('M-12 -113V-96M-12 -69V-40','#ffd781',5)+
  [[-52,-72],[-99,-30],[-41,-23]].map(([a,b])=>
   ring([a,b],14,'#b84133','#ec5646',3)+dot([a-5,b-4],'#ffa178',3)+dot([a+4,b+4],'#ffa178',2)).join('')+
  ring([-74,-44],7,'#463545','#efab52',6)+ring([-135,-17],6,'#463545','#efab52',5)+
  path('M-75 -18q12 -16 18 1q-14 14 -18 -1M-46 -45q-2 -14 13 -12q0 14 -13 12','#318154',2,'#55a65e')+
  '</g>'
}
function pizzaLabels(x,y,width,marked){
 const flipped=width>0,tip=[x+width,y],square=[x,y],top=[x,y-.75*Math.abs(width)]
 return label(tip,0,39,flipped?'P':'A',marked?gold:white,32)+
  label(square,0,39,flipped?'Q':'B',marked?mint:white,32)+
  label(top,0,-15,flipped?'R':'C',white,32)+
  (marked?path('M'+(x+(flipped?19:-19))+' '+y+'v-19H'+x,night,4)+ring(tip,9,night,gold)+ring(square,9,night,mint):'')
}
function pizzaFlip(){
 return txt(156,42,'Original',white,30)+txt(484,42,'Mirror copy',white,30)+
  line([320,21],[320,283],muted,3,dash)+pizza(261,231,-200)+
  group(pizza(379,231,200),'pizzaFlip',.35)+pizzaLabels(261,231,-200,false)+
  group(pizzaLabels(379,231,200,false),'rise',1.9)+
  line([61,231],[261,231],night,13)+line([61,231],[261,231],gold,8,draw)+banner('Which side matches AB?')
}
function pizzaPrint(scale,from){
 const width=120*scale
 const zoom=`<g transform="translate(360 239)"><g class="pizzaZoom" style="--start:${from/scale}">${pizza(0,0,width)}</g></g>`
 return txt(154,48,'Original',white,30)+txt(505,48,'Print × '+scale,white,30)+
  pizza(214,239,-120)+zoom+
  line([94,239],[214,239],night,10)+line([94,239],[214,239],gold,6,draw)+
  group(line([360+width,239],[360,239],night,10)+line([360+width,239],[360,239],gold,6,draw+' style="--delay:1.1s"'),'rise',.8)+
  pizzaLabels(214,239,-120,true)+group(pizzaLabels(360,239,width,true),'rise',.82)+
  txt(154,332,'AB = 4 cm',gold,31)+txt(475,332,'PQ = '+scale*4+' cm',gold,31)
}
export const stickerEdges={AB:'PQ',BC:'QR',AC:'PR'}
function matchSides(edge){
 function triangle(points,names,offset){
  const [a,b,c]=points
  const start=points['ABC'.indexOf(edge[0])],end=points['ABC'.indexOf(edge[1])]
  return poly(points,muted,'28')+right(b,offset)+
   line(start,end,gold,8,draw+` style="--delay:${offset===1?1.25:.2}s"`)+
   dot(start,gold,8)+dot(end,gold,8)+
   points.map((pt,i)=>label(pt,0,i===2?-16:39,names[i],edge.includes('ABC'[i])?gold:white,31)).join('')
 }
 return txt(320,38,'Follow both ends',white,30)+
  triangle([[42,229],[222,229],[222,94]],'ABC',-1)+
  triangle([[598,229],[418,229],[418,94]],'PQR',1)+
  seq(3,i=>group(txt(320,115+53*i,'ABC'[i]+' ↔ '+'PQR'[i],edge.includes('ABC'[i])?gold:muted,30),'rise',.2*i))+
  banner(edge+' matches '+stickerEdges[edge])
}

function kitePanels(guess){
 // DE = 6, EF = 8, FD = 10. The second right triangle is turned
 // clockwise and enlarged 1.5 times. Both panels use 18 units per cm.
 const D=[87,97],E=[87,205],F=[231,205],Y=[556,65],Z=[394,65],X=[394,281]
 function fabric(a,b,c,colour){
  const centre=lerp(a,c)
  return poly([a,b,c],colour,'40')+poly([a,centre,b],colour,'50')+
   line(centre,b,white,2,'stroke-dasharray="4 6"')
 }
 const note=guess===10?'10 cm is the small edge':guess===12?'12 cm fits ZX':guess===15?'XY = 15 cm':'How long is XY?'
 return txt(161,42,'△DEF ∼ △YZX',white,29)+
  fabric(D,E,F,violet)+fabric(Y,Z,X,mint)+right(E,1,-1)+right(Z,1,1)+
  line(D,E,mint,6,draw)+line(Y,Z,mint,6,draw)+
  line(D,F,guess===10?rose:gold,5,draw)+line(X,Y,gold,5,draw+' style="--delay:.75s"')+
  (guess===12?line(Z,X,rose,6,draw)+line(E,F,rose,6,draw):'')+
  label(D,-19,-10,'D',white,30)+label(E,-22,19,'E',white,30)+label(F,24,10,'F',white,30)+
  label(Y,25,10,'Y',white,30)+label(Z,-26,10,'Z',white,30)+label(X,-25,11,'X',white,30)+
  txt(40,158,'6 cm',mint,26)+txt(157,244,'8 cm',white,26)+txt(209,125,'10 cm',gold,27)+
  txt(475,44,'9 cm',mint,27)+txt(534,198,guess===15?'15 cm':'? cm',gold,29)+
  banner(note,guess===15?mint:gold)
}
export function stickerScene(step,value,from=1){
 if(step===0)return pizzaFlip()
 if(step===1)return pizzaPrint(value??1,from)
 if(step===2)return matchSides(value??'AB')
 return kitePanels(value)
}

// 6.10. The photo and the changing sun use 21 diagram units per metre.
// A single horizontal stretch moves each ray and its shadow together.
function clockTower(){
 return `<g transform="translate(255 257)">
  <path d="M-24 0V-116H24V0Z" fill="#ea9670"/>
  <path d="M7 0V-116H24V0Z" fill="#a45b61"/>
  <path d="M-29 -120L0 -168L29 -120Z" fill="#85d5d5"/>
  <path d="M0 -168L29 -120H12Z" fill="#2d7b92"/>
  <path d="M-28 -118H28M-27 -62H27M-27 -5H27" stroke="#ffc88c" stroke-width="7"/>
  <path d="M-10 0V-29a10 10 0 1 1 20 0V0" fill="#563b50"/>
  ${ring([0,-90],20,night,'#fff1cf',4)}
  ${seq(12,i=>dot([15*Math.sin(i*Math.PI/6),-90-15*Math.cos(i*Math.PI/6)],night,1.6))}
  ${path('M-9 -96L0 -90V-102',night,3)}
 </g>`
}
const sunPosition=n=>{
 const radius=115/Math.hypot(n,2)
 return [179-n*radius,145-2*radius]
}
function sunshine(n,from){
 const [x,y]=sunPosition(n),[u,v]=sunPosition(from)
 return `<g class="skySun" style="--dx:${u-x}px;--dy:${v-y}px">`+
  dot([x,y],'#ffcd6910',45)+dot([x,y],'#ffcd6920',34)+dot([x,y],gold,23)+
  seq(10,i=>{
   const at=r=>[x+r*Math.cos(i*Math.PI/5),y+r*Math.sin(i*Math.PI/5)]
   return line(at(32),at(39),gold,3)
  })+'</g>'
}
function photo(){
 return path('M0 257V219L37 192L73 207L164 170L262 200L330 167L390 188L440 160L520 178L568 144L640 177V257Z','#243b60',1,'#243b60')+
  seq(18,i=>{
   const x=i*36,y=212-(i*29)%38
   return path(`M${x} 257V${y}h32V257`,'#152c48',2,'#152c48')+
    seq(3,j=>line([x+7+8*j,y+9],[x+7+8*j,y+15],(i+j)%3?'#355275':'#b18460',3))
  })+clockTower()+line([77,215],[77,257],white,9)+line([77,226],[77,238],rose,9)+
  line([22,257],[618,257],muted,3)+sunshine(3,3)+
  [[77,215,63],[255,89,252]].map(([x,y,w],i)=>
   line([x,y],[x+w,257],gold,4,draw)+
   group(line([x,257],[x+w,257],mint,9)+txt(x+w/2,300,w/21+' m',mint,31),'rise',.75+i*.5)
  ).join('')+
  txt(40,219,'2 m',white,27)+txt(198,179,'? m',white,32)+
  txt(459,64,'One photo',white,32)+txt(459,103,'Two shadows',mint,28)
}
function movingSun(n,from){
 function object(x,k){
  const h=42*k,w=21*n*k,top=257-h
  const angle=Math.atan2(h,w)/degree
  return `<g transform="translate(${x} 257)">
   <g class="rayShift" style="--ratio:${from/n}">
    ${path(`M0 0V${-h}L${w} 0Z`,'none',0,'#68e8c324')}
    ${line([0,-h],[w,0],gold,4,'class="shadowRay"')}
    ${line([0,0],[w,0],mint,7)}
   </g></g>`+
   line([x,top],[x,257],violet,7)+right([x,257],1,-1,10)+
   group(arc([x+w,257],k===1?17:39,180,180+angle,gold)+
    txt(x+w/2,300,n*k+' m',mint,31),'rise',.73)
 }
 return sunshine(n,from)+line([22,257],[618,257],muted,3)+
  object(77,1)+object(255,4)+txt(40,213,'2 m',violet,27)+txt(199,180,'? m',violet,31)+
  txt(451,43,'Parallel rays',gold,30)+
  group(txt(320,345,(4*n)+' ÷ '+n+' = 4',white,31),'rise',1.04)
}
function fourClimbs(){
 // The diagonal is four consecutive 3 m runs with a 2 m rise each.
 return txt(320,40,'Four equal climbs',white,32)+'<g transform="translate(95 0)">'+
  poly([[152,65],[152,265],[452,265]],muted,'12')+
  seq(4,i=>{
   const x=152+75*i,y=65+50*i
   return group(
    path(`M${x} ${y}v50h75Z`,gold,3,gold+'25')+
    line([152,y+4],[152,y+46],violet,8)+txt(91,y+35,'2 m',violet,28)+
    line([x+4,265],[x+71,265],mint,8)+txt(x+37,306,'3 m',mint,26),
    'rise',.64*(3-i))
  })+'</g>'+group(path('M131 65H117V265H131',violet,3)+txt(61,175,'8 m',violet,34)+txt(397,347,'12 m',mint,34),'rise',2.55)
}
function flagpole(guess){
 // All three objects share a scale of 24 units per metre. Draw a ray
 // only when a length matches a measured sun angle.
 function stick(y,length,name){
  const w=24*length
  return txt(118,y-61,name,white,28)+line([67,y-36],[67,y],violet,6)+
   line([67,y-36],[67+w,y],gold,3,draw)+line([67,y],[67+w,y],mint,6)+
   txt(67+w/2,y+36,length+' m',mint,28)
 }
 const w=(guess??0)*24
 return txt(119,37,'1.5 m stick',violet,29)+stick(141,3,'Morning')+stick(277,2,'Now')+
  line([231,26],[231,322],muted,2,dash)+txt(427,42,'6 m flagpole',white,29)+
  path('M302 133Q273 148 245 134L257 151L245 170Q274 183 302 169Z',gold,2,gold)+
  line([302,133],[302,277],violet,7)+txt(467,115,guess===12?'Morning':guess===4.5?'Your guess':'Now',white,28)+
  line([302,277],[606,277],muted,3,dash)+
  (!guess?group(txt(435,322,'? m',mint,32)):
    group(line([302,277],[302+w,277],guess===8?mint:rose,8)+
     txt(434,322,guess===8?'8 m now':guess===12?'12 m this morning':'4.5 m is too short',guess===8?mint:rose,28))+
    (guess===8||guess===12?line([302,133],[302+w,277],gold,3,draw+' data-flag-ray="true"'):''))
}
export function shadowScene(step,value,from=1.5){
 if(step===0)return photo()
 if(step===1)return movingSun(value??3,from)
 if(step===2)return fourClimbs()
 return flagpole(value)
}

// 8.1. One fixed right triangle. Only the reference angle changes.
const rampAngle=Math.atan2(3,4)/degree
function stuntRamp(){
 const A=[96,274],B=[384,58],C=[384,274]
 const wheel=x=>`<g transform="translate(${x} -12)">${ring([0,0],12,night,'#495578',3)}
  <g class="toyWheel">${seq(3,i=>line([0,0],[8*Math.cos(i*2*Math.PI/3),8*Math.sin(i*2*Math.PI/3)],white,3))}</g></g>`
 const car=`<g transform="translate(96 274) rotate(${-rampAngle})"><g class="rampCar">
  ${path('M-26 -28L-8 -49H13L29 -28Z',rose,5,'#abd9ff')+line([2,-47],[2,-29],rose,5)}
  ${path('M-46 -12V-23L-40 -29H39Q46 -29 46 -20V-12Z','#ff8873',3,'#dc4750')}
  ${line([-45,-21],[-38,-21],gold,6)+wheel(-27)+wheel(27)}
 </g></g>`
 return line([28,279],[603,279],muted,4)+poly([A,B,C],'#5684a4','40')+
  seq(5,i=>line([144+48*i,269],[144+48*i,244-36*i],'#446682',9))+
  line(A,B,violet,7)+line(A,C,mint,5)+line(B,C,rose,5)+right(C,-1,-1,25)+
  arc(A,63,360-rampAngle,360)+txt(67,276,'A',gold,34)+txt(419,65,'B',white,30)+
  txt(411,312,'C',white,30)+txt(240,326,'4 m floor',mint,32)+txt(490,179,'3 m rise',rose,32)+car
}
function rampTriangle(x,y,unit,top){
 const a=[x,y],b=[x+4*unit,y-3*unit],c=[b[0],y]
 const floor=top?gold:mint,rise=top?mint:gold
 const opposite=top?a:b
 return poly([a,b,c],muted)+line(a,b,violet,7)+line(a,c,floor,6)+line(b,c,rise,6)+
  right(c,-1,-1,unit*.33)+line(c,opposite,white,2,draw+' data-opposite="'+(top?4:3)+'"')+
  (top?arc(b,unit*.72,90,180-rampAngle):arc(a,unit*.82,360-rampAngle,360))+
  label(a,-22,8,'A',top?muted:gold,30)+label(b,19,-10,'B',top?gold:muted,30)+label(c,18,30,'C',white,26)+
  label(lerp(a,c),0,40,'4 m',floor,30)+label(lerp(b,c),46,10,'3 m',rise,30)+label(lerp(a,b),-33,-16,'5 m',violet,30)
}
function rampRoles(key){
 const top=key==='B',other=top?4:3,touching=7-other
 const graphic=rampTriangle(50,272,67,top)+
  txt(495,69,'From '+key,white,33)+
  group(txt(495,147,'Opposite '+other+' m',gold,29)+txt(495,200,'Adjacent '+touching+' m',mint,29))+
  group(txt(495,272,'Hypotenuse',violet,29)+txt(495,314,'5 m',violet,31),'rise',.65)
 return {graphic,feedback:'Opposite '+other+' m · Adjacent '+touching+' m',
  detail:'Look down from B. The 3 m rise touches B, so it’s the adjacent leg. The 4 m floor is across from B, so it’s opposite. Did the ramp move? Just your viewpoint!'}
}
function kiteTrial(key){
 const a=[75,277],b=[507,97],c=[507,277],ok=key==='12'
 const edges={5:[b,c],12:[a,c],13:[a,b]}
 const hints={5:'The vertical line touches the kite. It’s the adjacent leg.',12:'Yes! Only the ground misses the kite completely.',13:'The string faces the square corner. It’s the hypotenuse.'}
 const chosen=ok?mint:rose
 const graphic=line([30,282],[609,282],'#38716a',7)+line(a,b,white,4,draw)+line(b,c,muted,4,dash)+line(a,c,white,4)+
  (key?line(...edges[key],chosen,7,'data-choice="'+key+'"'):'')+right(c,-1,-1,22)+
  arc(b,58,90,180-Math.atan2(5,12)/degree)+
  path('M507 97L460 49L483 12L535 30Z',gold,3,'#ff865a')+poly([[507,97],[483,12],[535,30]],gold,'cc')+
  line([460,49],[535,30],white,2)+dot(a,gold,10)+dot(b,gold,7)+
  txt(267,158,'13 m',white,31)+txt(567,201,'5 m',white,31)+txt(291,324,'12 m',white,31)+
  group(txt(204,61,key?'You chose '+key+' m':'At the kite',key?chosen:gold,31))
 return {graphic,feedback:key?key+' m · '+hints[key]:'',ok}
}
export function rampScene(step,key){
 if(step===0)return {graphic:stuntRamp()}
 if(step===1)return rampRoles(key??'A')
 if(step===2)return {graphic:rampTriangle(43,214,44,false)+rampTriangle(359,214,44,true)+
  group(txt(164,312,'Opposite 3 m',gold,30))+
  group(txt(475,312,'Opposite 4 m',gold,30),'rise',.82)}
 return kiteTrial(key)
}

// 8.2 and 8.3. Measure from one fixed point on the horizontal.
// Rotate about that point, then show the matching projection.
function slopeArm(a,length,rise,unit,oldLength,oldRise,striped=false){
 const angle=Math.asin(rise/length),turn=angle-Math.asin(oldRise/oldLength)
 const run=Math.sqrt(length**2-rise**2),b=[a[0]+unit*run,a[1]-unit*rise],c=[b[0],a[1]]
 const beam=`<line data-arm="" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${striped?white:gold}" stroke-width="${striped?16:7}" stroke-linecap="round"/>`
 const stripes=striped?seq(8,i=>line(lerp(a,b,i/8),lerp(a,b,(i+.5)/8),'#ec665f',15)):''
 const arm=`<g class="pivotArm" style="transform-origin:${a[0]}px ${a[1]}px;--turn:${turn}rad;--ratio:${oldLength/length}">${beam+stripes+dot(b,gold,8)}</g>`
 return {b,c,arm,run,mark:angle?arc(a,55,360-angle/degree,360,gold):''}
}

function cableCamera(){
 const a=[75,283],b=[395,43],c=[395,283]
 const rig=`<g class="cableCarriage">
  ${line([0,0],[0,27],white,5)+ring([0,0],10,white,night,4)}
  <rect x="-42" y="22" width="84" height="53" rx="11" fill="#e36a52" stroke="${night}" stroke-width="4"/>
  ${ring([0,48],20,white,night,5)+dot([0,48],violet,11)+dot([-4,43],white,4)+dot([28,34],gold,4)}
 </g>`
 return line([25,283],[580,283],muted,4)+line(a,b,gold,7)+line(b,c,mint,5,dash)+right(c)+
  dot(a,white,8)+dot(b,white,8)+arc(a,65,360-rampAngle,360)+label(a,-24,8,'A',gold,33)+
  txt(157,125,'5 m cable',gold,31)+txt(504,177,'3 m rise',mint,31)+txt(240,330,'Level ground',white,28)+
  `<g transform="translate(327 94)">${rig}</g>`
}
const cableSizes={base:[5,3],double:[10,6],low:[10,3]}
function measureCable(key,previous){
 const [length,rise]=cableSizes[key],a=[46,282]
 const {arm,b,c,mark}=slopeArm(a,length,rise,38,...cableSizes[previous])
 const fraction=rise+'/'+length
 const guides=line(a,c,muted,4)+line(c,b,mint,6,draw)+right(c)+mark+
  label(lerp(a,b),-24,-22,length+' m',gold,30)+label(lerp(b,c),35,8,rise+' m',mint,29)
 const graphic=line(a,[436,282],'#476480',3)+arm+dot(a,white,8)+label(a,0,40,'A',gold,33)+
  group(guides,'rise',1.05)+txt(535,72,'sin A',white,36)+
  group(txt(535,128,'Rise',mint,30)+line([471,145],[599,145],muted,3)+txt(535,183,'Cable',gold,30)+
   txt(535,274,fraction,white,44),'rise',1.24)
 const detail=key==='double'?'Double both lengths. The cable is now 10 m long and the rise is 6 m. The tilt stays the same. Six tenths is still three fifths.':
  'Try a 10 m cable with its tip just 3 m above the ground. Now the cable is flatter. The camera gains only 0.3 m per metre along it.'
 return {graphic,feedback:fraction+' · '+rise/length+' m up per metre of cable',detail}
}
function similarCables(){
 const a=[46,283],b=[366,43],m=lerp(a,b),p=[206,283],q=[366,163],c=[366,283]
 const first=poly([a,p,m],muted)+right(p)+line(a,m,gold,6)+line(p,m,mint,6)+
  arc(a,61,360-rampAngle,360)+label(a,0,41,'A',gold,32)+txt(105,202,'5 m',gold,29)+txt(249,230,'3 m',mint,29)
 const second=line(m,b,gold,6)+line(b,q,mint,6)+line(m,q,muted,3,dash)+right(q)+
  txt(272,82,'5 m',gold,29)+txt(408,113,'3 m',mint,29)
 return line(a,c,muted,3)+first+group(second,'rise',.7)+
  group(line(q,c,mint,6)+right(c)+txt(408,233,'3 m',mint,29),'rise',1.35)+
  dot(m,white,7)+txt(536,108,'3/5',white,38)+group(txt(536,187,'= 6/10',white,36),'rise',1.55)+
  group(txt(320,334,'Same angle, same sine',gold,30),'rise',1.72)
}
function glassLift(guess){
 const a=[45,254],b=[453,84],m=lerp(a,b),c=[453,254],ok=guess==='10',colour=ok?mint:rose
 const cabin=`<g transform="translate(453 84)"><g class="hillLift">
 <rect x="-30" y="-61" rx="8" width="60" height="49" fill="#9ae4f6" stroke="${white}" stroke-width="4"/>
 ${line([0,-60],[0,-14],night,3)+line([-26,-20],[26,-20],night,5)+dot([0,0],white,9)}
 </g></g>`
 const hints={5:'That covers the first 13 m of track. There’s another 13 m to go.',10:'Exactly. Two stretches of 13 m each lift you 5 m.',24:'That’s how far across you travel. The rise is only 5 of every 13 m along the track.'}
 const highlight=guess==='24'?line(a,c,rose,6):guess?
  line(c,ok?b:lerp(c,b),colour,6)+line(m,lerp(c,b),muted,3,dash)+dot(lerp(c,b),white,7):''
 const graphic=line(a,c,muted,4)+line(a,b,gold,7)+line(c,b,mint,5,dash)+highlight+right(c)+
  dot(m,white,8)+arc(a,64,360-Math.atan2(5,12)/degree,360)+label(a,-14,26,'A',gold,27)+
  line([147,139],[147,199],muted,2,dash)+line([351,54],[351,114],muted,2,dash)+
  txt(147,125,'13 m',gold,28)+txt(351,40,'13 m',gold,28)+
  txt(545,162,guess&&!ok?'Your pick':'Rise',white,28)+txt(545,207,guess?guess+' m':'?',guess?colour:mint,32)+
  txt(146,326,'sin A = 5/13',white,31)+txt(456,326,'26 m of track',gold,31)+cabin
 return {graphic,ok,feedback:guess?guess+' m · '+hints[guess]:''}
}
export function sineScene(step,key,previous='base'){
 if(step===0)return {graphic:cableCamera()}
 if(step===1)return measureCable(key??'base',previous)
 if(step===2)return {graphic:similarCables()}
 return glassLift(key)
}

function barrierPost([x,y]){
 return `<rect x="${x-24}" y="${y-21}" width="48" height="77" fill="#336587" rx="8"/>
 ${ring([x,y],14,white,night,4)+dot([x,y],gold,6)}`
}
function carPark(){
 const a=[86,233],{b,c,arm,mark}=slopeArm(a,5,3,60,5,0,true)
 const sun=dot([538,69],gold,25)+seq(8,i=>{
  const ray=d=>[538+d*Math.cos(i*Math.PI/4),69+d*Math.sin(i*Math.PI/4)]
  return line(ray(36),ray(45),gold,5)
 })
 const rays=seq(4,k=>{
  const i=k+1
  const x=a[0]+60*i
  return line([x,22],[x,224-45*i],'#f8de93',3,draw)+path(`M${x-7} ${214-45*i}l7 10 7 -10`,gold,3)
 })
 return line([21,289],[613,289],muted,4)+group(rays,'rise',1.18)+arm+barrierPost(a)+sun+
  label(a,-41,10,'A',gold,32)+txt(530,151,'Light falls',white,28)+txt(530,189,'straight down',gold,27)+
  group(mark+line([113,233],c,muted,4,dash)+line(b,[326,289],violet,4,dash)+right(c)+
    txt(178,120,'5 m',white,31)+txt(368,158,'3 m',violet,30)+
    line([86,289],[326,289],mint,9,draw)+txt(208,335,'Shadow = ?',mint,30),'rise',1.16)
}
function liftBarrier(rise,previous){
 const a=[75,267],{arm,mark,b,c,run}=slopeArm(a,5,rise,60,5,previous,true)
 const guides=(rise?line([90,267],c,mint,5)+line(b,[c[0],323],muted,3,dash)+right(c)+mark+
   label(lerp(b,c),40,10,rise+' m',violet,29):line(b,[b[0],323],muted,3,dash)+txt(219,154,'A = 0°',gold,36))+
  label(lerp(a,b),-23,-26,'5 m',white,31)+line([75,323],[c[0],323],mint,8,draw)+
  txt((75+c[0])/2,309,run+' m',mint,30)
 const graphic=line([33,323],[407,323],muted,4)+arm+barrierPost(a)+label(a,-42,10,'A',gold,32)+
  group(guides,'rise',1.1)+txt(524,71,'cos A',white,36)+
  group(txt(524,127,'Reach',mint,30)+line([452,146],[596,146],muted,3)+txt(524,184,'Arm',white,30)+
   txt(524,263,run+'/5',gold,44),'rise',1.2)
 const detail=rise?'The tip is 4 m above the pivot. The arm still measures 5 m but it sticks out only 3 m. The steeper the arm gets, the shorter its shadow under overhead light.':
  'The arm lies flat. The whole 5 m stretches across. The angle has shrunk to zero and the triangle has flattened into a line. The full shadow shows why cos 0° = 1.'
 return {graphic,feedback:run+'/5 · '+run/5+' m across per metre of arm',detail}
}
function barrierParts(){
 const a=[67,253],b=[347,43],c=[347,253]
 return line(a,b,white,6)+line(b,c,violet,5)+right(c)+arc(a,64,360-rampAngle,360)+
  label(a,-27,10,'A',gold,31)+txt(171,116,'5 m',white,31)+txt(387,158,'3 m',violet,28)+
  seq(5,i=>{
   const t=lerp(a,b,i/5),p=lerp(a,c,i/5),q=lerp(a,c,(i+1)/5)
   return group((i?line(t,p,muted,2,dash):'')+dot(t,gold,7)+
    line([p[0]+6,p[1]],[q[0]-6,q[1]],mint,9),'rise',i*.34)
  })+dot(b,gold,7)+txt(207,300,'4 m reach',mint,30)+txt(521,96,'1 m along',white,29)+
  group(txt(521,149,'0.8 m',mint,35)+txt(521,185,'across',mint,27),'rise',.38)+
  group(txt(520,279,'cos A = 4/5',gold,32),'rise',1.52)
}
function craneBoom(guess){
 const a=[64,263],b=[352,47],c=[352,263],ok=guess==='15',colour=ok?mint:rose
 const tip=guess?lerp(a,b,Number(guess)/15):b
 const boom=guess?line(a,tip,colour,12)+line(tip,[tip[0],263],colour,4,dash)+dot(tip,white,8):
   line(a,b,gold,10,draw)
 const hints={'9.6':'A boom shorter than 12 m can’t reach 12 m across. The reach is the four parts you already know.',
  12:'Only a level boom can reach its full length across. The sloping boom must be longer.',
  15:'Right! Four parts cover 12 m. Five parts along the boom give 15 m.'}
 const graphic=line(a,b,muted,4,dash)+line(b,c,muted,4,dash)+line(a,c,mint,6)+right(c)+
  arc(a,58,360-rampAngle,360)+boom+line([64,266],[64,306],muted,17)+
  line([32,306],[99,306],white,10)+ring(a,12,gold,night,5)+label(a,-33,6,'A',gold,28)+
  ring(c,10,mint,night,4)+txt(220,330,'12 m reach',mint,30)+
  txt(498,69,'cos A = 4/5',white,32)+txt(498,165,guess&&!ok?'Your pick':'Boom',white,30)+
  group(txt(498,218,guess?guess+' m':'?',guess?colour:gold,37))+
  (guess?txt(496,290,'Reaches '+Number((guess*4/5).toFixed(2))+' m',colour,26):'')
 return {graphic,ok,feedback:guess?guess+' m · '+hints[guess]:''}
}
export function cosineScene(step,key,previous){
 if(step===0)return {graphic:carPark()}
 if(step===1)return liftBarrier(Number(key??3),Number(previous??0))
 if(step===2)return {graphic:barrierParts()}
 return craneBoom(key)
}

// 8.4. The top of each plank rests on the same shelf.
function shelfCat(){
 const a=[64,285],b=[336,81],c=[336,285]
 const cat=`<g transform="translate(451 68)">
  ${path('M22 -3Q62 0 54 29T74 52',gold,11)}
  ${path('M-21 2Q-32 -33 1 -33T33 2Z',gold,4,'#ef9754')}
  ${path('M-48 -33L-49 -56L-33 -46Q-22 -50 -13 -46L1 -57L0 -31Q0 -14 -23 -14T-48 -33Z',gold,3,gold)}
  ${path('M-41 -33q5 6 10 0M-20 -33q5 6 10 0',night,3)+dot([-25,-26],night,2.6)}
  ${line([-22,-1],[-15,-1],white,9)+line([-5,-1],[1,-1],white,9)}
 </g>`
 const prints=seq(7,i=>{
  const [x,y]=lerp(a,b,(i+1)/8)
  return group(`<g transform="translate(${x} ${y}) rotate(53.13)">${dot([0,4],night,6)+seq(3,j=>dot([7*j-7,j===1?-7:-4],night,3))}</g>`,'rise',.15+i*.29)
 })
 return line([22,285],[607,285],muted,4)+line([336,81],[575,81],'#a67e63',15)+
  line([548,92],[572,129],'#a67e63',8)+cat+line(b,c,violet,5,dash)+right(c)+
  line(a,c,mint,6)+line(a,b,gold,25)+prints+arc(a,67,360-rampAngle,360)+
  txt(34,273,'A',gold,30)+txt(130,164,'5 m along',gold,30)+txt(456,204,'3 m up',violet,32)+
  txt(201,333,'4 m across',mint,32)
}
function plank(run,old){
 const a=[326-64*run,269],b=[326,77],c=[326,269]
 const turn=Math.atan((run-old)/3),ratio=run?'3/'+run:'undefined'
 const moving=`<line data-plank="" x1="${a[0]}" y1="269" x2="326" y2="77" stroke="${gold}" stroke-width="9" stroke-linecap="round"
  class="slidingFoot" style="--skew:${turn}rad"/>`
 const marks=run?line(a,c,mint,6)+right(c)+arc(a,53,360-Math.atan2(3,run)/degree,360)+
  label(lerp(a,c),0,42,run+' m',mint,32)+label(a,-27,10,'A',gold,32):
  arc(c,48,270,360,gold)+txt(222,175,'A = 90°',gold,34)+txt(274,319,'0 m across',mint,30)
 const graphic=line([32,269],[391,269],muted,3)+line(b,c,violet,6)+line(b,[386,77],muted,10)+
  label(lerp(b,c),42,9,'3 m',violet,30)+moving+group(marks,'rise',.93)+
  txt(510,73,'tan A',white,35)+txt(510,136,'Rise',violet,30)+line([447,150],[573,150],white,3)+
  txt(510,189,'Run',mint,30)+group(txt(510,275,ratio,gold,run?44:30),'rise',1.15)
 const detail=run?'A shorter plank reaches the same shelf in only 2 m across. Now the cat climbs 3 ÷ 2 = 1.5 m per metre across. Tangent can be greater than one.':
  'The plank stands straight up. There’s no distance across. What number times 0 could give 3? None. That’s why 3 ÷ 0 and tan 90° are undefined.'
 return {graphic,detail,feedback:run?ratio+' · '+3/run+' m up per metre across':'tan 90° is undefined · zero run'}
}
function twoPlanks(){
 const a=[40,275],c=[352,275],b=[352,41],mid=lerp(a,b)
 const step=([x,y],delay)=>group(line([x,y],[x+156,y],mint,6)+line([x+156,y],[x+156,y-117],violet,6)+
  right([x+156,y])+txt(x+78,y+36,'4 m',mint,28)+txt(x+194,y-47,'3 m',violet,28),'rise',delay)
 return line(a,c,muted,3,dash)+line(c,b,muted,3,dash)+line(a,b,gold,6)+
  step(a,.1)+step(mid,1.05)+dot(mid,white,8)+
  txt(105,173,'5 m',gold,28)+txt(247,74,'5 m',gold,28)+
  txt(520,74,'Tangent',white,31)+txt(520,129,'3/4 = 6/8',mint,31)+
  group(txt(520,225,'Sine',white,31)+txt(520,279,'3/5 = 6/10',gold,30),'rise',1.48)
}
function droneSlope(guess){
 const a=[51,274],b=[339,58],c=[339,274],ok=guess==='3/4',color=ok?mint:rose
 const prop=x=>line([0,0],[x,0],white,5)+line([x,0],[x,-16],violet,7)+line([x-13,-17],[x+13,-17],mint,4)
 const drone=`<g transform="translate(339 58)"><g class="droneClimb">${prop(31)+prop(-31)}
  ${path('M-21 -8H21L15 7H-15Z',white,2,violet)+ring([0,5],8,white,night)}
 </g></g>`
 const hint={'3/5':'9 ÷ 15 uses the flight path. That gives sine. Find the run with Pythagoras.',
  '3/4':'Yes! With 9 m up and 12 m across, 9/12 simplifies to 3/4.',
  '4/3':'12 ÷ 9 puts the run first. For tangent, put the 9 m rise on top.'}
 const fraction={'3/5':'9/15','3/4':'9/12','4/3':'12/9'}
 const graphic=line(a,b,gold,5)+line(b,c,violet,5)+line(a,c,mint,5)+right(c)+
  arc(a,62,360-rampAngle,360)+label(a,-9,42,'A',gold,29)+
  txt(124,126,'15 m',gold,32)+txt(380,180,'9 m',violet,30)+
  txt(200,322,guess&&guess!=='3/5'?'12 m':'Run = ?',mint,31)+drone+
  (guess?txt(515,85,'Your pick',white,28)+txt(515,156,guess,color,39)+txt(515,224,'= '+fraction[guess],color,32):
   txt(514,173,'tan A = ?',white,32))
 return {graphic,ok,feedback:guess?guess+' · '+hint[guess]:''}
}
export function slopeScene(step,key,previous){
 if(step===0)return {graphic:shelfCat()}
 if(step===1)return plank(Number(key??4),Number(previous??4))
 if(step===2)return {graphic:twoPlanks()}
 return droneSlope(key)
}

// 9.1. The same direction gets two readings, depending on the zero line.
const aim=([x,y],r,up)=>[x+r*Math.cos(up*degree),y-r*Math.sin(up*degree)]
const moonAt=([x,y],r)=>ring([x,y],r,gold,'#fff1be',2)+
 dot([x-.32*r,y+.18*r],'#e3c184',r*.25)+dot([x+.27*r,y-.39*r],'#dfbc84',r*.18)+dot([x+.37*r,y+.4*r],'#e4c888',r*.15)
function skyWatch(){
 const lens=[150,246],moon=aim(lens,380,30),pivot=aim(lens,-46,30)
 const sky=seq(42,i=>dot([13+(i*151)%618,17+i*i*61%242],i%3?'#a6cfe9':'#fcecc3',i%4?1.4:2.6))+
  seq(18,i=>{
   const h=14+i*i*23%50
   return path(`M${i*36} 360v-${h}h34v${h}Z`,'none',0,'#254063')+
    line([i*36+11,370-h],[i*36+16,370-h],i%2?gold:muted,4)
  })
 const tripod=seq(3,i=>line(pivot,[pivot[0]+(i-1)*49,342],muted,7))
 const scope=`<g transform="translate(150 246) rotate(-30)">
  ${line([-122,0],[-69,0],white,13)+path('M-87 -13L-3 -20V20L-87 13Z',violet,3,'#806ac4')+
   line([-4,-21],[-4,21],mint,9)+line([-72,-13],[-72,13],white,6)}
 </g>`
 return sky+tripod+scope+dot(pivot,gold,9)+line(lens,[150,37],violet,4)+line(lens,[570,246],mint,4,dash)+
  line(lens,moon,gold,5,draw)+arc(lens,85,270,330,violet)+dot(lens,white,7)+moonAt(moon,32)+
  txt(79,43,'Up',violet,30)+txt(218,145,'60°',violet,35)+txt(444,286,'Horizontal',mint,29)+
  group(arc(lens,108,330,360,mint)+txt(302,219,'?',mint,38),'rise',.88)
}
function moonDial(fromUp,previous){
 const o=[100,271],elev=90-fromUp,b=aim(o,233,elev)
 const ray=`<g class="dialTurn" style="--start:${previous-fromUp}deg">
 <line data-sight="" x1="100" y1="271" x2="${b[0]}" y2="${b[1]}" stroke="${gold}" stroke-width="5"/>${moonAt(b,19)}</g>`
 const labelAt=(angle,str,color)=>label(aim(o,129,angle),0,10,str,color,29)
 const graphic=line(o,[100,35],violet,5)+line(o,[363,271],mint,5)+
  txt(53,55,'Up',violet,28)+txt(221,322,'Horizontal',mint,28)+
  seq(19,i=>line(aim(o,182,5*i),aim(o,i%3?187:195,5*i),muted,i%3?2:4))+
  ray+dot(o,white,9)+group(arc(o,82,270,360-elev,violet)+arc(o,82,360-elev,360,mint)+
   labelAt((90+elev)/2,fromUp+'°',violet)+labelAt(elev/2,elev+'°',mint),'angleFade',1.1)+
  txt(500,74,'Dial',white,30)+group(txt(500,124,fromUp+'°',violet,38),'angleFade',1.1)+
  group(txt(500,207,'Elevation',white,30)+txt(500,260,elev+'° up',mint,38),'rise',1.24)
 const detail=fromUp===45?'The telescope points halfway between horizontal and straight up. Each angle is 45°. Copying the dial works only at this halfway point.':
  'The dial reads just 30° from straight up. That puts the Moon higher in the sky. Look from the horizontal and you have to turn up 60° to see it.'
 return {graphic,detail,feedback:fromUp+'° from vertical · '+elev+'° up'}
}
function skyClock(){
 const o=[92,265],p=aim(o,199,30)
 const wedge=(start,end,color,delay)=>group(
  path(`M${o}L${aim(o,182,start)}A182 182 0 0 1 ${aim(o,182,end)}Z`,color,3,color+'38'),'angleFade',delay)
 return wedge(90,30,violet,.1)+wedge(30,0,mint,1.14)+
  seq(16,i=>line(aim(o,i%5?184:177,i*6),aim(o,196,i*6),white,i%5?2:5))+
  txt(92,48,'12',white,32)+txt(321,275,'3',white,32)+line(o,p,gold,5)+dot(o,white,9)+
  moonAt(p,17)+txt(158,158,'60°',violet,34)+group(txt(217,241,'30°',mint,32),'rise',1.12)+
  txt(477,80,'Quarter turn',white,29)+txt(477,140,'90°',gold,38)+
  group(txt(480,228,'60° + 30°',white,34),'rise',1.36)+txt(324,335,'90° − 60° = 30° up',mint,31)
}
function stageLight(guess,previous){
 const o=[82,276],target=aim(o,258,60),up=90-Number(guess??0),ok=guess==='30',color=ok?mint:rose
 const lamp=`<g transform="translate(82 276) rotate(${-up})">${path('M-35 -14L-5 -22V22L-35 14Z',white,3,'#536697')+line([0,-20],[0,20],gold,6)}</g>`
 const ball=`<g transform="translate(${target})">
  ${ring([0,0],30,violet,'#6870bd',3)+path('M0 -29C-21 -18 -21 18 0 29C21 18 21 -18 0 -29Z',white,2)}
  ${seq(3,i=>line([-24+i%2*-5,(i-1)*15],[24+i%2*5,(i-1)*15],white,2))}
  ${path('M19 -42L23 -29L37 -25L23 -21L19 -7L15 -21L1 -25L15 -29Z',gold,1,gold)}
 </g>`
 const beam=guess?poly([o,aim(o,257,up-4),aim(o,257,up+4)],color,'44')+line(o,aim(o,258,up),color,5,'data-beam=""'):''
 const hint={60:'That aims only 30° above level. Measure the gap from straight up to the ball.',30:'Hit! The 30° dial angle and 60° elevation fill the right angle.',90:'A full quarter turn from straight up points along the horizontal.'}
 const turn=Number(previous??0)-Number(guess??0)
 const light=`<g class="spotTurn" style="--start:${turn}deg">${beam+lamp}</g>`
 const graphic=line(o,[82,36],violet,4,dash)+line(o,[358,276],muted,4)+
  line(o,target,gold,4,dash)+arc(o,70,300,360,gold)+
  (guess?group(arc(o,106,270,360-up,violet),'angleFade',.85):'')+light+ball+
  txt(41,43,'0°',violet,29)+txt(223,326,'Horizontal',white,27)+
  txt(483,66,'Target 60° up',gold,30)+txt(483,146,'Dial',white,30)+
  group(txt(483,196,guess?guess+'°':'?',guess?color:violet,38)+
   (guess?txt(483,270,up===0?'Level':up+'° up',color,31):''),'rise',guess ? .85 : .1)
 return {graphic,ok,animateChoice:true,feedback:guess?guess+'° · '+hint[guess]:''}
}
export function moonScene(step,key,previous){
 if(step===0)return {graphic:skyWatch()}
 if(step===1)return moonDial(Number(key??60),Number(previous??90))
 if(step===2)return {graphic:skyClock()}
 return stageLight(key,previous)
}

// 9.2–9.3. Both 45° diagrams use equal units across and up.
// Keep the source and the two ends of the ray in sync throughout a move.
function ray45([x,y],length,oldLength,dx,dy,source){
 const style=`--dx:${dx}px;--dy:${dy}px;--factor:${oldLength/length}`
 return `<line data-ray="" x1="${x}" y1="${y}" x2="${x+length}" y2="${y-length}" stroke="${gold}" stroke-width="6"
  class="heightRay" style="${style};transform-origin:${x}px ${y}px"/>
  <g class="heightSource" style="${style}">${source}</g>`
}
function heightAngle(a){
 return arc(a,45,315,360,gold)+label(a,77,-19,'45°',gold,27)
}
function clockFace(x,y,r){
 const at=(n,d)=>[x+d*Math.cos(n*Math.PI/6),y+d*Math.sin(n*Math.PI/6)]
 return ring([x,y],r,gold,'#162840',4)+seq(12,i=>line(at(i,r*.78),at(i,r*.87),white,2))+
  line(at(7,.46*r),[x,y],white,4)+line([x,y],at(11,.66*r),white,3)+dot([x,y],gold,3)
}
function towerArt(x,top,w,base){
 const mid=x+w/2
 return path(`M${x} ${top}h${w}V${base}H${x}Z`,'#90b2de',3,'#30547c')+
  line([x+4,top+6],[x+w-4,top+6],mint,5)+clockFace(mid,top+.59*w,w*.38)+
  line([x,top+1.13*w],[x+w,top+1.13*w],muted,5)+
  seq(3,i=>{
   const u=mid+w*(i-1)*.26
   return line([u,top+1.34*w],[u,base-17],night,w*.13)+
    line([u,top+1.39*w],[u,base-29],i===1?gold:muted,w*.07)
  })
}
function towerShow(){
 const a=[84,287],top=[324,47],base=[324,287]
 const city=seq(19,i=>{
  const h=20+(i*i*17+13)%82,x=i*34
  return path(`M${x} 287v-${h}h30v${h}Z`,'none',0,'#233956')+
   seq(2,j=>line([x+8+j*12,297-h],[x+8+j*12,302-h],i%4?muted+'77':gold+'88',5))
 })+seq(34,i=>dot([14+(i*139)%612,19+(i*17)%144],'#abbcde',i%3?1.3:2.3))
 const birds=seq(2,i=>`<g transform="translate(${390+i*25} 46) scale(${i?-.73:.9} ${i ? .73 : .9})">
  ${line([-2,-7],[-2,0],gold,2)+path('M-11 -16Q-9 -22 -4 -17Q-1 -10 11 -12Q5 -3 -5 -5Q-11 -6 -11 -16Z',muted,2,'#aebfdb')}
  ${dot([-8,-19],white,5)+dot([-10,-20],night,1.6)+line([-13,-18],[-16,-17],gold,2)}
 </g>`)
 return city+towerArt(324,47,108,287)+birds+line([12,287],[628,287],muted,4)+
  line(a,base,mint,6)+line(a,top,gold,7,draw)+heightAngle(a)+right(base)+
  ring(a,10,white,night)+group(dot(top,gold,9),'pop',1.15)+
  line([458,47],[458,287],violet,4)+seq(2,i=>line([448,47+240*i],[468,47+240*i],violet,4))+
  txt(536,151,'Height',white,29)+txt(536,198,'?',violet,39)+txt(200,333,'12 m',mint,32)
}
function moveBeam(d,old){
 const a=[338-16*d,292],end=[338,292-16*d],base=[338,292]
 const message=d===12?'At the top':d<12?'4 m below':'4 m above'
 const detail=d<12?'Move closer. In 8 m across, the beam can only climb 8 m. It touches the tower 4 m below the roof. The tower hasn’t shrunk.':
  'Move back to 16 m. The beam climbs 16 m by the time it passes the tower. It misses the roof by 4 m. The dotted line shows the gap.'
 const graphic=towerArt(338,100,69,292)+line([22,292],[610,292],muted,4)+
  line([324,100],[422,100],white,2,dash)+
  ray45(a,16*d,16*old,16*(d-old),0,ring(a,9,white,night)+heightAngle(a))+
  group(line(a,base,mint,5)+line(base,[338,Math.max(100,end[1])],violet,5)+right(base)+
   (d>12?line([338,100],end,violet,4,dash):'')+dot(end,gold,9)+
   txt(338-d*8,337,d+' m across',mint,28)+txt(522,159,d+' m up',violet,32)+
   txt(522,222,message,gold,29),'angleFade',1.05)+txt(522,67,'Tower 12 m',white,29)
 return {graphic,detail,feedback:d+' m up · '+message}
}
function foldSquare(){
 const a=[81,276],b=[313,44],c=[313,276],side=232*Math.SQRT2
 const paper=`<g transform="translate(81 276) rotate(-45)"><g class="paperHalf">
  ${poly([[0,0],[side,0],[side/2,-side/2]],violet,'44')}
 </g></g>`
 return path('M81 276V44H313V276Z',muted,3,'#203555',dash)+paper+
  line(a,b,gold,6)+line(a,c,mint,6)+line(c,b,violet,6)+right(c,-1,-1,22)+heightAngle(a)+
  arc(b,51,90,135)+label(b,-37,83,'45°',gold,25)+
  txt(194,323,'12 m',mint,32)+group(txt(369,177,'12 m',violet,30),'angleFade',2.3)+
  txt(493,84,'One square',white,30)+group(txt(507,226,'Equal legs',white,28)+txt(507,274,'tan 45° = 1',mint,29),'rise',2.35)
}
function balloonHeight(key){
 const a=[84,290],b=[254,120],c=[254,290]
 const values={half:['5√2 m',5*Math.SQRT2,'Halving the cord splits it into two sloping pieces. Try two equal legs and Pythagoras.'],
  ten:['10 m',10,'Exactly. Two legs of 10 m give a diagonal of 10√2 m.'],
  cord:['10√2 m',10*Math.SQRT2,'That measures the cord. The vertical leg is shorter than the diagonal.']}
 const [labelText,h,hint]=values[key]??[],ok=key==='ten',colour=ok?mint:rose
 const balloon=path('M254 120C244 99 209 88 213 50C218 2 290 2 295 50C299 88 264 99 254 120Z',rose,3,'#c75268')+
  path('M254 120Q209 52 254 16Q299 52 254 120Z',gold,3,gold)+path('M246 128L254 120L262 128Z',rose,2,rose)
 const gauge=key?line([355,290],[355,290-17*h],colour,7)+dot([355,290-17*h],colour,9)+
  txt(499,159,'Your pick',white,28)+txt(499,218,labelText,colour,36):txt(490,205,'Height = ?',white,32)
 const graphic=line([31,290],[592,290],muted,4)+line(a,b,gold,5,draw)+line(b,c,violet,5,dash)+
  line(b,[387,120],muted,3,dash)+right(c)+heightAngle(a)+balloon+dot(a,white,8)+
  txt(102,174,'10√2 m',gold,30)+txt(290,240,'h',violet,31)+txt(165,332,'h',mint,31)+gauge
 return {graphic,feedback:key?labelText+' · '+hint:'',ok}
}
export function towerScene(step,key,previous){
 if(step===0)return {graphic:towerShow()}
 if(step===1)return moveBeam(Number(key??12),Number(previous??12))
 if(step===2)return {graphic:foldSquare()}
 return balloonHeight(key)
}

// Mural outline and sea level stay fixed even when the lens moves.
function whaleWall(x,y,w,h){
 const painting=path('M0 0H120V230H0Z','#6ccde7',3,'#205880')+
  dot([36,43],gold,23)+path('M0 100Q34 73 68 100T120 100V230H0Z','none',0,'#0d7184')+
  path('M10 134C8 94 34 85 59 98Q88 119 91 96L86 89Q73 82 75 66Q89 68 95 78Q103 64 115 65Q113 86 103 90Q108 152 58 160Q17 167 10 134Z',white,2,'#8ac1ff')+
  path('M12 137Q44 160 85 139Q64 164 31 155Q17 151 12 137Z','none',0,white)+
  path('M42 134Q69 131 71 155Q54 155 42 134Z',night,2,'#658ee2')+
  dot([30,120],night,5)+dot([31,119],white,1.8)+
  path('M37 87Q37 59 24 67M37 87Q42 54 55 69',mint,4)+
  seq(3,i=>path(`M5 ${176+i*18}q14 -10 28 0t28 0t28 0t26 0`,i===1?mint:muted,4))
 return `<g transform="translate(${x} ${y}) scale(${w/120} ${h/230})">${painting}</g>`
}
function lensIcon([x,y]){
 return `<g transform="translate(${x} ${y})">
  ${path('M-56 -29H-22V-2H-56Z',white,3,'#5373a8')+path('M-22 -21L-8 -28V-5L-22 -11Z',mint,3,night)}
  ${line([-48,-34],[-40,-34],rose,4)+line([-11,-8],[0,0],mint,3)+ring([0,0],7,white,gold,3)}
 </g>`
}
function whalePhoto(){
 const lens=[118,250],top=[318,50],edge=[318,250]
 return line([18,280],[604,280],muted,4)+whaleWall(318,50,120,230)+
  line([78,250],[61,280],muted,4)+line([78,250],[95,280],muted,4)+
  line(lens,top,gold,5,draw)+line(lens,edge,mint,4,dash)+heightAngle(lens)+right(edge)+
  lensIcon(lens)+line([118,255],[118,280],rose,6)+
  txt(221,319,'10 m across',mint,29)+txt(67,319,'1.5 m',rose,27)+
  line([461,50],[461,280],violet,4)+seq(2,i=>line([452,50+230*i],[470,50+230*i],violet,4))+
  txt(541,155,'Height',white,29)+txt(541,202,'?',violet,38)
}
function liftLens(lens,old){
 const rise=11.5-lens,d=20*rise,a=[338-d,50+d],edge=[338,50+d]
 const amount=lens-old,offset=20*amount
 const detail=lens?'Raise the lens to 3.5 m. Move the camera closer until it points at the top at 45° again. The rise and run both shrink to 8 m. The mural still measures 8 + 3.5 = 11.5 m.':
  'Lower the lens to ground level. Move back to keep the top at 45°. Now the whole mural fits above the lens. The rise is 11.5 m, so the camera must be 11.5 m away.'
 const graphic=line([26,280],[596,280],muted,4)+whaleWall(338,50,101,230)+
  ray45(a,d,20*(11.5-old),-offset,offset,lensIcon(a)+heightAngle(a))+
  group(line(a,edge,mint,5)+right(edge)+line([338,50],edge,violet,6)+
   (lens?line(edge,[338,280],rose,7)+line([a[0],a[1]+6],[a[0],280],rose,4,dash):'')+
   line(edge,[439,edge[1]],white,3,dash)+txt(221,335,rise+' m across',mint,30)+
   txt(536,101,rise+' m rise',violet,28)+txt(536,167,'+ '+lens+' m',rose,31)+txt(536,239,'= 11.5 m',white,32),'angleFade',1.1)
 return {graphic,detail,feedback:rise+' m rise + '+lens+' m below = 11.5 m'}
}
function measureWhale(){
 const lens=[105,252],top=[305,52],edge=[305,252]
 const gauge=`<g class="muralStrip">${line(top,edge,violet,10)+line(edge,[305,282],rose,10)}</g>`
 return whaleWall(305,52,108,230)+line([39,282],[589,282],muted,4)+
  line(lens,top,gold,5)+line(lens,edge,mint,4,draw)+right(edge)+heightAngle(lens)+lensIcon(lens)+
  line(edge,[450,252],white,3,dash)+gauge+txt(201,328,'10 m',mint,31)+
  group(txt(531,150,'10 m',violet,32)+txt(531,277,'1.5 m',rose,30)+txt(512,333,'11.5 m tall',white,30),'angleFade',2.45)
}
function concert(key){
 const h=Number(key??0),ok=key==='2',colour=ok?mint:rose
 const lens=[160,292-8*h],target=[288,148],end=[288,lens[1]-128]
 const hint={0:'Starting at ground level takes the ray to 16 m. It falls 2 m short.',
  2:'Yes! Starting 2 m up and climbing 16 m reaches the 18 m mark.',
  16:'16 m is the rise. Starting that high puts the ray at 32 m, far above the screen.'}
 const screen=path('M288 148H405V256H288Z',white,3,'#283b6d')+
  seq(9,i=>{
   const x=300+11.5*i
   return line([x,234],[x,216-49*Math.sin(i*.92)**2],i%2?violet:mint,7)
  })+line([306,257],[306,292],muted,7)+line([386,257],[386,292],muted,7)
 const trial=key?line(lens,end,colour,5)+line(lens,[288,lens[1]],muted,3,dash)+heightAngle(lens)+
  (h?line([160,292],lens,rose,4,dash):'')+lensIcon(lens)+
  `<circle data-lens-pin="" cx="160" cy="${lens[1]}" r="7" fill="${colour}"/>`+
  dot(end,colour,8)+txt(512,201,'Lens '+key+' m',colour,30)+txt(512,253,'Beam at '+(16+h)+' m',colour,26):
  group(txt(509,216,'Lens = ?',gold,30)+txt(145,175,'45° up',gold,30))
 const graphic=line([42,292],[592,292],muted,4)+screen+line([160,130],[160,292],muted,3,dash)+
  line([288,19],[288,292],muted,3,dash)+ring(target,12,gold,night,4)+
  txt(476,104,'Target 18 m',gold,30)+txt(222,337,'16 m across',mint,29)+trial
 return {graphic,ok,feedback:key?key+' m · '+hint[h]:''}
}
export function muralScene(step,key,previous){
 if(step===0)return {graphic:whalePhoto()}
 if(step===1)return liftLens(Number(key??1.5),Number(previous??1.5))
 if(step===2)return {graphic:measureWhale()}
 return concert(key)
}

// 9.4. Hold the pole still. The ray and shadow share one horizontal scale.
const root3=Math.sqrt(3)
function fieldSun([x,y],r){
 return dot([x,y],gold,r)+seq(8,i=>line(aim([x,y],r+5,45*i),aim([x,y],r+10,45*i),gold,3))
}
function sportsField(){
 const a=[58,277],base=[388,277],top=[388,277-330/root3]
 const stands=seq(18,i=>{
  const x=36*i,y=216-24*Math.cos(i*.36)
  return path(`M${x} 258V${y}h35V258Z`,'none',0,'#274564')+
   seq(3,j=>line([x+5+j*11,y+10],[x+7+j*11,y+10],i%3?muted:gold,5))
 })
 const lamps=path(`M388 ${top[1]}h74v52h-74Z`,white,3,'#3b5480')+
  seq(6,i=>dot([402+(i%3)*23,top[1]+14+Math.floor(i/3)*24],white,8))+
  line([388,top[1]+81],[451,top[1]+52],muted,5)
 return stands+path('M0 251H640V360H0Z','none',0,'#174e48')+
  seq(8,i=>line([i*91,253],[i*128-135,360],'#20685c',21))+
  line([0,277],[640,277],white,3)+lamps+line(top,base,violet,9)+right(base,-1,-1,21)+
  line(aim(top,81,30),a,gold,4,draw)+fieldSun(aim(top,94,30),21)+
  group(line(a,base,mint,9)+dot(a,white,8)+arc(a,74,330,360)+label(a,104,-18,'30°',gold,30),'angleFade',.85)+
  txt(220,329,'9 m shadow',mint,32)+txt(510,207,'Height = ?',white,30)
}
function compareSun(angle,old){
 const h=108*root3,top=[380,274-h],base=[380,274]
 const run=n=>h/Math.tan(n*degree)
 const span=run(angle),a=[380-span,274]
 const length={30:'9 m',45:'3√3 m',60:'3 m'}[angle]
 const orbit=`<g transform="translate(${top})"><g class="sunOrbit" transform="rotate(${-angle})">
  ${line([0,0],[48,0],gold,3,dash)+fieldSun([64,0],17)}
 </g></g>`
 const rays=`<g class="fieldAngle" style="--from-cot:${run(old)/h};--cot:${span/h};--to-cot:${span/h}">
  ${orbit}<g class="fieldRays">
  <line data-field="" x1="${a[0]}" y1="274" x2="380" y2="${top[1]}" stroke="${gold}" stroke-width="5"/>
  ${line(a,base,mint,8)}
 </g></g>`
 const graphic=line([25,274],[607,274],muted,3)+rays+
  line(top,base,violet,7)+right(base)+dot(top,white,6)+
  txt(515,105,'Pole',white,29)+txt(515,152,'3√3 m',violet,36)+
  group(arc(a,43,360-angle,360)+dot(a,white,7)+label(a,angle===60?64:77,angle===30?-15:-25,angle+'°',gold,28)+
   txt(380-span/2,326,length,mint,32)+txt(515,221,'Shadow',white,28)+txt(515,264,length,mint,33),'angleFade',1.1)
 const detail=angle===45?'At 45°, each metre across goes with one metre up. The shadow now matches the pole’s height. Both measure 3√3 m, about 5.2 m.':
  'At 60°, the sunlight comes down more steeply. The pole still measures 3√3 m. Divide by tan 60° = √3 to get a shadow just 3 m long.'
 return {graphic,detail,feedback:angle+'° · Shadow '+length+' · Same pole'}
}
function scaleShadow(){
 const a=[44,265],base=[404,265],top=[404,265-360/root3]
 const small=1/(3*root3),unit=lerp(a,base,small),high=lerp(a,top,small)
 const whole=poly([a,base,top],violet,'24')+line(a,base,mint,6)+line(base,top,violet,6)+line(a,top,gold,5)
 return `<g class="scaleField" style="--factor:${small}">${whole}</g>`+
  line(unit,high,white,3,dash)+line(a,unit,mint,5)+line(a,high,gold,5)+
  group(right(base)+arc(a,102,330,360)+label(a,138,-25,'30°',gold,28)+
   txt(225,321,'9 m across',mint,30),'angleFade',1.7)+
  txt(521,53,'Small',white,27)+txt(521,97,'1 up',violet,28)+txt(521,140,'√3 across',mint,29)+
  group(txt(521,212,'Full size',white,27)+txt(521,255,'3√3 m up',violet,29)+txt(521,300,'9 m across',mint,28),'angleFade',1.7)
}
function flagTrial(key){
 const base=[407,262],top=[407,58],target=[407-204*root3,262]
 const options={
  short:[2*root3,'2√3 m','That gives 6 × tan 30°. We know the rise, so divide by the tangent to get the run.'],
  long:[6*root3,'6√3 m','Yes! The ray from the top meets your tip. Dividing by 1/√3 multiplies 6 by √3.'],
  same:[6,'6 m','That would work at 45°. At 30°, the shadow stretches farther than the pole is tall.']
 }
 const ok=key==='long',colour=ok?mint:rose
 let marker=txt(215,321,'Shadow = ?',mint,30),feedback=''
 if(key){
  const [value,labelText,hint]=options[key],tip=[407-34*value,262]
  feedback=labelText+' · '+hint
  marker=line(target,top,gold,4)+dot(target,gold,8)+line(tip,base,colour,8)+dot(tip,white,8)+
   txt(238,320,'Your pick  '+labelText,colour,30)+arc(target,60,330,360)+label(target,93,-17,'30°',gold,27)
 }
 const graphic=line([15,262],[621,262],muted,4)+line(base,top,violet,7)+
  path('M408 58q30 15 78 0v52q-33 14 -78 0Z',rose,3,'#cd5067')+
  dot(top,white,7)+line(top,aim(top,59,210),gold,4,draw)+right(base)+
  txt(161,86,'Sun at 30°',gold,31)+txt(477,198,'6 m',violet,32)+marker
 return {graphic,feedback,ok}
}
export function fieldScene(step,key,previous){
 if(step===0)return {graphic:sportsField()}
 if(step===1)return compareSun(Number(key??30),Number(previous??30))
 if(step===2)return {graphic:scaleShadow()}
 return flagTrial(key)
}

// 9.5. A fixed wall and a 60° sight line. Measure from the lens.
function climbingWall(x,w){
 const handholds=seq(16,i=>{
  const u=x+w*(.16+((i*5)%7)/9),v=55+i*14
  return `<g transform="translate(${u} ${v}) rotate(${(i%5-2)*27})">
   ${path('M-9 0Q-7 -6 5 -5L9 2L5 6L-7 4Z',night,1.5,[gold,mint,rose,violet][i%4])+dot([0,0],night,1.5)}
  </g>`
 })
 return path(`M${x} 40h${w}V280H${x}Z`,muted,3,'#2b4469')+
  path(`M${x} 40l${w} 140v100Z`,'none',0,'#3d5273')+
  seq(2,i=>line([x+w*(i+1)/3,40],[x+w*(i+1)/3,280],muted+'55',2,dash))+
  handholds+line([x,40],[x+w,40],white,4)
}
function wallShot(){
 const top=[365,40],base=[365,280],lens=[365-240/root3,280]
 return line([27,280],[611,280],muted,4)+climbingWall(365,112)+
  line(top,base,violet,7)+line(lens,base,mint,5)+line(lens,top,gold,5,draw)+
  right(base)+arc(lens,45,300,360)+label(lens,71,-29,'60°',gold,32)+
  lensIcon(lens)+txt(285,329,'How far?',mint,31)+txt(548,172,'12 m',violet,35)+
  group(txt(129,135,'Aim here',white,29)+path('M205 123L336 47l-23 -1M336 47l-10 20',white,3),'angleFade',1.15)
}
function cameraDistance(height,previous){
 const rise=12-height,run=20*rise/root3,earlier=12-previous
 const a=[315-run,280-height*20],corner=[315,a[1]],answer=rise/3+'√3 m'
 const offset=20*(height-previous),sourceStyle=`--dx:${-offset/root3}px;--dy:${offset}px`
 const lineOfSight=`<line data-wall="" x1="${a[0]}" y1="${a[1]}" x2="315" y2="40" stroke-width="5" stroke="${gold}"
  class="heightRay" style="${sourceStyle};transform-origin:${a[0]}px ${a[1]}px;--factor:${earlier/rise}"/>
  <g class="heightSource" style="${sourceStyle}">${lensIcon(a)+arc(a,35,300,360)+label(a,53,-21,'60°',gold,26)}</g>`
 const detail='The lens is '+height+' m up. The wall above it measures 12 − '+height+' = '+rise+' m. Keep the angle at 60° and divide this smaller rise by √3. The new distance is '+answer+', about '+(rise/root3).toFixed(1)+' m.'
 const graphic=line([21,280],[601,280],muted,3)+climbingWall(315,90)+lineOfSight+
  group(line([315,40],corner,violet,6)+right(corner)+line(a,corner,mint,5)+
   (height?line(corner,[315,280],rose,6)+line(a,[a[0],280],rose,3,dash)+label(a,-64,31,height+' m',rose,27):'')+
   txt(516,75,'Rise',white,28)+txt(516,119,rise+' m',violet,35)+txt(516,190,'Run',white,28)+
   txt(516,237,answer,mint,32)+txt(244,329,'≈ '+(rise/root3).toFixed(1)+' m across',mint,31),'angleFade',1.1)
 return {graphic,detail,feedback:rise+' m rise ÷ √3 = '+answer+' across'}
}
function fourClimbsUp(){
 const a=[100,279],d=60/root3,b=[100+4*d,39],c=[b[0],a[1]]
 const pieces=seq(4,i=>{
  const p=lerp(a,b,i/4),q=lerp(a,b,(i+1)/4),corner=[q[0],p[1]]
  return group(line(p,corner,mint,6)+line(corner,q,violet,6)+dot(q,white,6),'angleFade',.25+i*.49)
 })
 return line(a,b,gold,4)+line(a,c,muted,2,dash)+line(b,c,muted,2,dash)+pieces+
  txt(171,328,'4 × √3 m',mint,32)+line([283,39],[283,279],violet,3)+
  seq(5,i=>line([275,39+60*i],[291,39+60*i],violet,3))+
  txt(346,169,'12 m',violet,29)+txt(484,54,'One step',white,30)+
  line([427,248],[510,248],mint,6)+line([510,248],[510,248-83*root3],violet,6)+
  line([427,248],[510,248-83*root3],gold,5)+right([510,248])+arc([427,248],24,300,360)+
  txt(470,225,'60°',gold,23)+txt(565,184,'3 m',violet,29)+txt(468,296,'√3 m',mint,30)
}
function festivalGap(key){
 const x=335,y=252,far=[x-204,y],near=[x-204/root3,y],top=[x,48],base=[x,y]
 const trials={
  near:['4√3 m','That goes from B to the tower. We want the stretch from A to B.'],
  gap:['12 − 4√3 m','Yes! Subtract the shared stretch from the full 12 m.'],
  sum:['12 + 4√3 m','Adding puts the cameras on opposite sides. Both cameras here are left of the tower.']
 }
 const ok=key==='gap',color=ok?mint:rose
 const left=key==='near'?near[0]:far[0],rightX=key==='sum'?x+204/root3:key==='near'?x:near[0]
 const measure=key?line([left,296],[rightX,296],color,6)+
  [left,rightX].map(u=>line([u,262],[u,305],color,4)).join('')+
  txt(309,338,'Your pick  '+trials[key][0],color,30):txt(246,323,'Gap = ?',mint,32)
 const graphic=line([40,y],[610,y],muted,4)+line(top,base,violet,7)+
  seq(4,i=>line([x+40*i,48],[x+40*i,76],muted,2)+dot([x+i*40,76],[rose,mint,gold,violet][i],9))+
  line(top,[x+130,48],white,5)+txt(426,162,'12 m',violet,32)+
  line(far,top,gold,4,draw)+line(near,top,mint,4,draw)+right(base)+
  arc(far,33,315,360)+arc(near,32,300,360,mint)+
  label(far,54,-14,'45°',gold,24)+label(near,54,-22,'60°',mint,25)+
  dot(far,gold,8)+dot(near,mint,8)+label(far,-22,27,'A',gold,25)+label(near,17,27,'B',mint,25)+
  measure
 return {graphic,feedback:key?trials[key].join(' · '):'',ok}
}
export function climbScene(step,key,previous){
 if(step===0)return {graphic:wallShot()}
 if(step===1)return cameraDistance(Number(key??0),Number(previous??0))
 if(step===2)return {graphic:fourClimbsUp()}
 return festivalGap(key)
}

// 9.6. The reel, string and kite move together. The ground stays put.
function paperKite(p){
 const tail=path('M-6 49C-14 88 65 64 49 107Q40 132 79 132',white,3)
 const bows=[[13,70],[50,95],[60,129]].map(([x,y])=>
  `<g transform="translate(${x} ${y}) rotate(-24)">${path('M-10 -6L10 6V-6L-10 6Z',rose,2,rose)}</g>`).join('')
 return `<g transform="translate(${p})">
  ${tail+bows}<g transform="rotate(7)">
  ${poly([[0,-47],[40,0],[0,53],[-40,0]],gold,'ff')+
    path('M0 0L0 -47L-40 0ZM0 0L40 0L0 53Z',rose,2,'#ef635d')+
    line([0,-47],[0,53],white,3)+line([-40,0],[40,0],white,3)}
  </g></g>`
}
function reelAt(a){
 return ring(a,13,white,night,4)+dot(a,gold,5)+line([a[0]-19,a[1]-9],[a[0]-26,a[1]+6],violet,5)
}
function kitePark(){
 const a=[87,267.5],b=aim(a,340,30)
 const trees=seq(8,i=>{
  const x=16+i*87,y=246+12*Math.sin(i*2)
  return line([x,294],[x,y],'#255063',5)+dot([x,y],'#154049',24)+dot([x+8,y-9],'#195055',17)
 })
 return trees+path('M0 293H640V360H0Z','none',0,'#18434a')+line([0,293],[640,293],mint,3)+
  paperKite(b)+line(a,b,gold,5,draw)+dot(b,night,7)+line(a,[b[0],a[1]],white,3,dash)+
  arc(a,68,330,360)+label(a,102,-19,'30°',gold,32)+txt(187,148,'20 m string',gold,30)+
  line(a,[87,293],rose,6)+reelAt(a)+txt(88,335,'1.5 m',rose,30)+
  line(b,[512,b[1]],muted,3,dash)+line([512,b[1]],[512,293],violet,5)+
  group(txt(571,176,'How',white,28)+txt(571,214,'high?',white,28),'angleFade',1.17)
}
function moveReel(h,old){
 const a=[60,293-17*h],b=aim(a,340,30),c=[b[0],a[1]],reach=10*root3
 const motion=`<g class="heightSource" style="--dx:0px;--dy:${17*(h-old)}px">
  ${paperKite(b)+line(a,c,mint,4,dash)+line(c,b,violet,5)+right(c)+arc(a,57,330,360)}
  <line data-string="" x1="60" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${gold}" stroke-width="5"/>
  ${label(lerp(a,b),-25,-20,'20 m',gold,30)+label(a,88,-14,'30°',gold,27)+reelAt(a)+dot(b,night,7)}
 </g>`
 const graphic=line([15,293],[617,293],muted,3)+
  group((h?line([60,293],a,rose,7)+line(c,[c[0],293],rose,7):'')+
    txt(529,79,'10 m rise',violet,30)+txt(529,133,'+ '+h+' m',rose,31)+
    line([449,155],[609,155],muted,3)+txt(529,202,(10+h)+' m',white,35)+txt(529,248,'above ground',white,26),'angleFade',1.08)+
  motion+txt(214,339,'≈ '+reach.toFixed(1)+' m across',mint,29)
 const detail=h?'Lift the reel to 2 m. Keep the angle and string length the same. The whole triangle slides up. The knot still rises 10 m from the reel, so it is now 12 m above the ground.':
  'Put the reel on the ground. The starting height is now zero. The knot is still 10 m above the reel. This time those 10 m are the full height.'
 return {graphic,detail,feedback:(10+h)+' m above ground · 10 m above reel'}
}
function stringSteps(){
 const a=[42,264],b=aim(a,370,30)
 const steps=seq(10,i=>{
  const start=lerp(a,b,i/10),end=lerp(a,b,(i+1)/10),foot=[end[0],start[1]]
  return group(line(start,foot,mint,3)+line(foot,end,violet,4)+dot(end,gold,5),'angleFade',i*.25)
 })
 const foot=[394+110*root3,205],top=[foot[0],95]
 return line([42,292],[b[0],292],muted,3)+line(a,[42,292],rose,6)+
  line(a,b,gold,4)+steps+txt(152,140,'20 m',gold,32)+
  group(line(b,[b[0],264],violet,4,dash)+line([b[0],264],[b[0],292],rose,5),'angleFade',2.42)+
  txt(506,49,'One step',white,29)+line([394,205],top,gold,5)+line([394,205],foot,mint,4)+
  line(foot,top,violet,6)+right(foot)+arc([394,205],50,330,360)+txt(478,182,'30°',gold,26)+
  txt(462,131,'2 m',gold,28)+txt(530,98,'1 m',violet,26)+
  group(txt(497,275,'10 m rise',violet,30)+txt(320,335,'10 m + 1.5 m = 11.5 m',white,31),'angleFade',2.52)
}
function balloonCord(key){
 const a=[73,261.5],target=aim(a,336,30),end=key?aim(a,21*Number(key),30):target
 const ok=key==='16',colour=ok?mint:rose
 const hints={8:'That’s the rise. An 8 m line only climbs 4 m at 30°.',16:'Yes! Half the line gives 8 m of rise. Add 1.5 m to reach the knot.',19:'That would work from the ground. From the reel, the line reaches 11 m.'}
 const balloon=`<g transform="translate(${target})">
  ${path('M0 0C-8 -16 -43 -26 -33 -59C-22 -92 21 -92 33 -59C43 -26 8 -16 0 0Z',white,3,'#d65d80')+
    path('M0 -3Q-36 -41 0 -81Q36 -41 0 -3',gold,2,gold)}
 </g>`
 const graphic=line([12,293],[623,293],muted,4)+line(a,[604,a[1]],mint,3,dash)+
  line([73,293],a,rose,7)+txt(82,333,'1.5 m',rose,28)+line(target,[604,target[1]],muted,3,dash)+
  txt(526,71,'Knot 9.5 m',white,30)+balloon+ring(target,11,white,night)+
  line(a,target,muted,3,dash)+arc(a,65,330,360)+label(a,98,-15,'30°',gold,28)+reelAt(a)+
  (key?line(a,end,colour,6)+dot(end,colour,8)+txt(510,166,'Line '+key+' m',colour,30)+
   txt(510,218,'Up '+Number(key)/2+' m',violet,29):txt(500,188,'Line = ?',gold,32))
 return {graphic,ok,feedback:key?key+' m · '+hints[key]:''}
}
export function kiteScene(step,key,previous){
 if(step===0)return {graphic:kitePark()}
 if(step===1)return moveReel(Number(key??1.5),Number(previous??1.5))
 if(step===2)return {graphic:stringSteps()}
 return balloonCord(key)
}

// 10.2. Distances are measured perpendicular to the extended ruler edge.
function coasterTable(){
 const centre=[221,201]
 const slice=seq(8,i=>{
  const point=angle=>aim(centre,89,angle+45*i)
  return path(`M${centre}L${point(2)}A89 89 0 0 0 ${point(43)}Z`,'#ffe8ad',4,i%2?'#ed9553':'#ffc064')
 })
 const ruler=`<g class="clearRuler">
  <rect x="26" y="22" width="370" height="65" rx="4" fill="#89cbf94d" stroke="${muted}" stroke-width="2"/>
  ${seq(31,i=>line([46+i*11,85],[46+i*11,85-(i%5?10:23)],white,2))+
   line([16,87],[405,87],gold,5)+txt(214,53,'Ruler edge',white,26)}
 </g>`
 return ring(centre,114,mint,'#18655d',5)+ring(centre,102,night,'#ffdd99',3)+slice+
  dot(centre,white,11)+ruler+txt(508,100,'Radius',white,30)+txt(508,149,'5 cm',mint,37)+
  group(txt(499,239,'One point?',gold,30)+dot([221,87],gold,9),'angleFade',1.5)
}
function rimContacts(d,old){
 const o=[200,193],foot=[200,193-24*d],y=foot[1],dx=24*Math.sqrt(Math.max(0,25-d*d))
 const hits=d>5?[]:d===5?[200]:[200-dx,200+dx]
 const count=hits.length+(hits.length===1?' point':' points')
 const name=d<5?'Secant':d===5?'Tangent':'Miss'
 const rail=`<g class="rimMotion" style="--rim-start:${old};--rim-stop:${d};--rim-offset:${d}">
  <g class="rimEdge">
   <rect x="17" y="${y-33}" width="366" height="33" fill="#e7b84c35" rx="4"/>
   ${seq(29,i=>line([32+i*12,y-3],[32+i*12,y-(i%4?11:21)],gold,2))}
   <line data-edge="" x1="10" y1="${y}" x2="390" y2="${y}" stroke="${gold}" stroke-width="5"/>
   <g class="rimTravel">${[-1,1].map(sign=>`<circle class="movingTouch" style="--side:${sign}" cx="200" cy="${y}" r="10" fill="${white}" stroke="${night}" stroke-width="3"/>`).join('')}</g>
  </g>
 </g>`
 const contacts=hits.map(x=>`<circle data-contact="" cx="${x}" cy="${y}" r="10" fill="${white}" stroke="${night}" stroke-width="3"/>`).join('')
 const graphic=`<circle data-coaster="" cx="200" cy="193" r="120" stroke="${mint}" fill="#18404a" stroke-width="5"/>`+
  line(o,[320,193],mint,4)+txt(265,225,'5 cm',mint,27)+rail+
  group(line(o,foot,violet,5)+right(foot,1,1,15)+txt(151,(193+y)/2+10,d+' cm',violet,28)+
   (d===5?txt(226,55,'T',white,27):'')+
   txt(507,202,name,gold,33)+txt(507,259,count,white,32),'angleFade',1.05)+
  group(contacts,'rimFinal')+dot(o,white,7)+txt(181,225,'O',white,27)+txt(505,95,'Radius',white,28)+txt(505,138,'5 cm',mint,34)
 const detail=d===5?'At T the line touches the rim. The shortest distance from O to the line is now 5 cm, exactly one radius. A line that meets a circle just once is a tangent.':
  'Even the nearest point on the line is 6 cm from O. The rim is only 5 cm away. A 1 cm gap means there are no points in common.'
 return {graphic,detail,feedback:d+' cm from O · '+name+' · '+count}
}
function tangentRoute(){
 const o=[182,197],t=[182,62],q=[263,62]
 return ring(o,135,mint,'#18404a',5)+line([20,62],[369,62],gold,5)+
  line(o,t,violet,6,draw)+dot(o,white,7)+label(o,-22,26,'O',white,29)+
  dot(t,gold,8)+label(t,-17,-19,'T',gold,30)+right(t,1,1,17)+txt(120,140,'5 cm',violet,28)+
  group(line(t,q,rose,6)+dot(q,white,8)+label(q,16,-19,'Q',white,29)+
   txt(228,43,'3 cm',rose,24)+line(o,q,white,4,draw),'angleFade',1.04)+
  txt(482,91,'OT = 5 cm',violet,31)+group(txt(482,158,'OQ = √34 cm',white,29)+
   txt(482,208,'≈ 5.83 cm',white,29)+txt(475,286,'Only T touches',gold,28),'angleFade',2.4)
}
function badgeTrial(key){
 const centre=[187,222],r=96,move=Number(key??0),d=7+move,y=222-d*12,ok=d===8,c=ok?mint:rose
 const hints={7:'7 cm was the starting distance. Another 7 cm puts the line 14 cm away.',1:'Yes! 7 + 1 = 8 cm. The line now touches the badge at one point.',9:'That reaches 16 cm, the diameter. The target is the radius. Halve 16 first.'}
 const badge=ring(centre,r,mint,'#334373',5)+ring(centre,82,violet,'none',2)+
  seq(10,i=>dot(aim(centre,70,i*36),violet,3))+
  line([91,222],[283,222],mint,4)+dot(centre,white,7)+txt(187,259,'16 cm',mint,28)
 const trial=key?line([19,y],[344,y],c,5)+
  (ok?dot([187,y],white,9):'')+txt(484,194,'Move '+move+' cm',c,31)+txt(484,257,'Now '+d+' cm',white,29):
  txt(485,226,'Move = ?',gold,30)
 const graphic=badge+line([19,138],[344,138],gold,4,key?dash:'')+
  line(centre,[187,138],white,4,draw)+right([187,138],1,1)+txt(145,193,'7 cm',white,26)+
  txt(480,86,'Start 7 cm',gold,30)+trial
 return {graphic,ok,feedback:key?move+' cm · '+hints[move]:''}
}
export function rimScene(step,key,previous){
 if(step===0)return {graphic:coasterTable()}
 if(step===1)return rimContacts(Number(key??3),Number(previous??6))
 if(step===2)return {graphic:tangentRoute()}
 return badgeTrial(key)
}

// 9.7. Hold the camera still. Move the intersection of its ray with the ground.
const downRun=angle=>210/Math.tan(angle*degree)
function roof(a,b,angle,tilt=false){
 const [x,y]=a
 const floors=seq(4,i=>seq(2,j=>{
  const left=x-100+45*j,top=y+20+i*43
  return path(`M${left} ${top}h32v23h-32Z`,'#4a688e',2,(i+j)%3?'#253e65':'#594a52')
 }))
 const camera=`<g transform="translate(${a})"><g ${tilt?'class="tiltLens"':''} transform="rotate(${angle})">
  <rect x="-53" y="-19" width="46" height="38" rx="8" fill="#284762" stroke="${white}" stroke-width="4"/>
  ${path('M-14 -6L0 -14V14L-14 6Z',mint,4,night)+dot([-41,-7],rose,5)}
 </g></g>`
 return path(`M0 ${y}H${x}V${b[1]}H0Z`,'none',0,'#162d4b')+floors+
  line(a,b,violet,5)+line([0,y],[x,y],muted,4)+line([0,b[1]],[632,b[1]],mint,4)+
  right(b,1)+camera+dot(a,white,7)
}
function chalk(x){
 return path(`M${x-13} 267l26 26m-26 0l26 -26`,rose,7)
}
const lookLine=(a,p,c)=>`<line data-look="" x1="${a[0]}" y1="${a[1]}" x2="${p[0]}" y2="${p[1]}" stroke="${c}" stroke-width="5"/>`
function rooftop(step,angle,old){
 const a=[120,70],b=[120,280],run=downRun(angle),x=120+run,p=[x,280]
 const distance={30:'15√3 m',45:'15 m',60:'5√3 m'}[angle]
 const frame=roof(a,b,angle,step===1)+txt(61,184,'15 m',violet,30)+
  line(a,[608,70],mint,4,dash)+txt(493,47,'Horizontal',mint,29)
 const up=arc(p,61,180,180+angle)+txt(x-(angle===30?107:86),262,angle+'°',gold,27)
 const down=arc(a,64,0,angle)+txt(228,106,angle+'°',gold,27)
 if(!step)return {graphic:frame+line(a,p,gold,5,draw)+down+chalk(x)+
  txt(544,260,'Chalk',rose,29)+group(txt(300,333,'How far?',white,33),'angleFade',1)}
 if(step===2){
  // A half turn about the midpoint maps both arms of the upper angle onto the lower ones.
  const pivot=lerp(a,p)
  const wedge=path('M120 70H200A80 80 0 0 1 189.282 110Z',gold,2,gold+'50')
  return {graphic:frame+line(a,[x,70],mint,5)+line(a,p,gold,5)+line(b,p,mint,5)+wedge+
   `<g class="halfLook" style="transform-origin:${pivot[0]}px ${pivot[1]}px">${wedge}</g>`+
   down+chalk(x)+group(up+txt(301,331,'15√3 m',mint,34)+txt(478,170,'Same tilt',gold,31),'angleFade',2)}
 }
 const ray=`<g class="fieldAngle" style="--from-cot:${downRun(old)/210};--cot:${run/210};--to-cot:${run/210}">
   ${frame}<g class="lookRay">${lookLine(a,p,gold)}</g>
   <g class="lookMark" style="--run:${run}px">${chalk(x)}</g>
  </g>`
 const graphic=ray+group(down+up+txt(467,160,'Down = up',white,31)+
  txt(467,208,angle+'° = '+angle+'°',gold,32)+txt((120+x)/2,332,distance,mint,32),'angleFade',1.1)
 const detail=angle===45?'At 45° the mark looks up at 45° too. The triangle has two equal angles, so the ground distance equals the height of the camera.':
  'Now both angles are 60°. Keep the same height and aim more steeply down. The mark moves closer to the wall. Divide 15 by tan 60° to get 5√3 m.'
 return {graphic,detail,feedback:angle+'° down · '+distance+' across'}
}
function ballView(key){
 const a=[120,96],b=[120,276],p=[120+180*root3,276]
 const guesses={
  short:[2*root3,'2√3 m','That gives 60° from horizontal. The question measures from the wall.'],
  across:[6*root3,'6√3 m','Yes! The view is 30° below horizontal, so the ball looks up at 30°.'],
  long:[12,'12 m','That’s the sloping length. Laying it flat takes you past the ball.']
 }
 const [run,labelText,reason]=guesses[key]??[],ok=key==='across',c=ok?mint:rose
 const ball=ring([p[0],248],28,white,'#f7a940',3)+
  path(`M${p[0]-27} 248h54m-27 -27q-26 28 0 54m0 -54q26 28 0 54`,'#803e37',3)
 const trial=key?lookLine(a,[120+30*run,276],c)+dot([120+30*run,276],c,9)+
  line(b,[120+30*run,276],c,6)+txt(318,333,labelText,c,32):txt(318,333,'How far?',white,32)
 const graphic=roof(a,b,30)+txt(62,195,'6 m',violet,31)+line(a,[600,96],muted,3,dash)+
  txt(476,67,'Horizontal',white,28)+line(a,p,gold,5,draw)+ball+
  arc(a,60,30,90)+dot(p,white,7)+trial+txt(216,189,'60°',gold,30)
 return {graphic,ok,feedback:key?labelText+' · '+reason:''}
}
export function lookScene(step,key,previous){
 if(step===3)return ballView(key)
 return rooftop(step,Number(key??30),Number(previous??45))
}

// 10.3. One line may cut the rim twice. Two tangents touch once each.
function pinnedLogo(){
 const o=[166,179]
 const logo=ring(o,125,mint,'#22465d',6)+ring(o,108,'#428291','none',3)+
  path('M92 187A74 74 0 0 1 240 187',gold,13)+
  path('M97 179v36m138-36v36',gold,28)+
  dot([140,170],white,9)+path('M181 172q10 -11 20 0M142 201q24 27 48 0',white,7)
 const pin=`<g class="logoSlide">
  ${path('M166 179l22 -43',white,5)+ring([188,136],20,white,rose,3)+dot([181,130],white,5)+
    dot(o,white,8)+txt(195,209,'P',white,30)}
 </g>`
 return logo+line(o,[406,179],white,3,dash)+pin+
  txt(497,77,'Radius',white,30)+txt(497,122,'4 cm',mint,36)+
  group(txt(474,258,'How many',gold,32)+txt(474,301,'tangents?',gold,32),'angleFade',1.56)
}
function pinDisc(r){
 return `<circle data-logo="" cx="150" cy="180" r="${r}" fill="#1e3854" stroke="${violet}" stroke-width="5"/>`
}
function pinDot(x){
 return `<circle data-pinpoint="" cx="${x}" cy="180" r="10" fill="${white}" stroke="${night}" stroke-width="3"/>`
}
function pinLines(r,d){
 const x=150+d
 if(d<r){
  const dy=Math.sqrt(r*r-d*d)
  return line([x,34],[x,326],rose,5)+dot([x,180-dy],rose,9)+dot([x,180+dy],rose,9)
 }
 const slope=Math.sqrt(d*d-r*r)/r
 // At a contact the radius is perpendicular to the line through the pin.
 return (d===r?[1]:[1,-1]).map(sign=>{
  const c=sign===1?gold:mint,h=r*r/d
  return `<line data-graze="" x1="${x-146*slope}" y1="${180-146*sign}" x2="${x+36*slope}" y2="${d===r?326:180+36*sign}" stroke="${c}" stroke-width="5"/>`+
   (d===r?line([150,180],[x,180],violet,5)+right([x,180]):
    ring([150+h,180-sign*h*slope],9,night,c,3))
 }).join('')
}
function throughPin(distance,old){
 const d=distance*26.5,x=150+d
 const [position,count]=distance<4?['Inside','0 tangents']:distance===4?['On rim','1 tangent']:['Outside','2 tangents']
 const moving=`<g class="pinTravel" style="--pin-start:${old/4};--pin-end:${distance/4}">
  <g class="pinShift">
   ${[1,-1].map(sign=>`<g style="--sign:${sign};--tint:${sign===1?gold:mint}">
    <line class="turnLine" x1="150" y1="${180-sign*146}" x2="150" y2="${180+sign*36}" stroke-width="5"/>
    <circle class="turnHit" cx="150" cy="180" r="9"/>
   </g>`).join('')}
   ${dot([150,180],white,10)}
  </g></g>`
 const graphic=pinDisc(106)+moving+
  `<g class="pinFinish">${line([150,180],[x,180],muted,3,dash)+pinLines(106,d)+pinDot(x)+
   txt(x+(distance>4?44:29),190,'P',white,29)+txt(512,190,position,white,31)+txt(512,239,count,gold,32)+
   txt(510,309,'OP = '+distance+' cm',white,28)}</g>`+
  dot([150,180],white,7)+txt(126,191,'O',white,27)+txt(508,80,'Radius 4 cm',violet,29)
 const detail=distance===4?'P is exactly on the rim. Draw the radius OP. Only the line at a right angle to OP touches once. Tip it either way and it cuts the logo again.':
  'P is outside. Follow the gold line past the pin. It grazes the upper half once. The green line grazes the lower half once. Two lines qualify.'
 return {graphic,detail,feedback:distance+' cm · '+position+' · '+count}
}
function turningLines(){
 const sweep=[1,-1].map(sign=>`<g class="pinSweep" style="--sign:${sign};--delay:${sign===1?.55:2.8}s">
  ${line([30,180],[429,180],sign===1?gold:mint,5)}
  ${[-1,1].map(side=>`<circle class="sweepHit" style="--side:${side}" cx="362" cy="180" r="9" fill="${sign===1?gold:mint}"/>`).join('')}
 </g>`).join('')
 return pinDisc(106)+line([17,180],[362,180],rose,4,dash)+sweep+
  dot([44,180],rose,8)+dot([256,180],rose,8)+pinDot(362)+txt(412,190,'P',white,29)+
  txt(510,94,'Dashed line',rose,30)+txt(510,134,'Crosses twice',white,28)+
  group(txt(509,259,'2 tangents',mint,31)+txt(509,301,'1 touch each',white,28),'angleFade',4.42)
}
function patchMove(key){
 const n=Number(key??0),d=(4+n)*20,x=150+d
 const counts=['','0 tangents','1 tangent','2 tangents']
 const hints=['','The pin is still inside. Every line through it crosses twice.','You reached the rim. Only one tangent fits here.','Yes! The pin is past the rim. Each of the two lines touches once.']
 const patch=pinDisc(120)+'<circle cx="150" cy="180" r="107" stroke="#8ca2c4" stroke-width="2" fill="none" stroke-dasharray="9 8"/>'+
  line([30,180],[270,180],violet,4,draw)+txt(150,237,'12 cm',violet,30)+
  txt(492,65,'Start 4 cm',white,29)
 const trial=key?pinLines(120,d)+txt(495,140,'Move '+n+' cm',gold,31)+
  txt(495,199,'OP = '+(4+n)+' cm',white,28)+txt(495,282,counts[n],n===3?mint:rose,33):
  path('M250 180H355m-18 -13l18 13 -18 13',gold,4,'none',draw)+txt(495,190,'Move = ?',gold,31)
 const graphic=patch+trial+dot([150,180],white,7)+txt(125,169,'O',white,27)+
  ring([230,180],7,white,night,2)+pinDot(x)+txt(x+43,169,'P',white,29)
 return {graphic,ok:n===3,feedback:key?n+' cm · OP = '+(4+n)+' cm. '+hints[n]:''}
}
export function pinScene(step,key,previous){
 if(step===0)return {graphic:pinnedLogo()}
 if(step===1)return throughPin(Number(key??2),Number(previous??4))
 if(step===2)return {graphic:turningLines()}
 return patchMove(key)
}

// 9.8. Compare two distances measured from the same point on the waterline.
function harbourLight(x,y,height){
 const water=y+height
 return `<g transform="translate(${x} ${y})">
  ${path(`M-12 12H12L24 ${height}H-24Z`,white,2,'#e6edff')+
   path(`M-16 ${.34*height}H16L19 ${.54*height}H-19Z`,rose,2,'#e36468')+
   path(`M-22 ${.8*height}H22L24 ${height}H-24Z`,rose,2,'#e36468')+
   path('M-16 -11H16V13H-16Z',mint,3,'#23576c')+path('M-23 -12L0 -28L23 -12Z',white,2,'#d66468')+
   line([-23,15],[23,15],white,4)+dot([0,0],gold,8)}
 </g>`+line([0,water],[640,water],mint,3)+dot([x,water],white,6)
}
function markerBoat(x,y,sign,c){
 return `<g transform="translate(${x} ${y}) scale(${sign} 1)">
  ${path('M0 -18H50L38 0H0Z',c,3,c+'77')+path('M15 -22V-53L42 -22Z',white,2,white)+
   line([0,-18],[0,0],c,4)+dot([0,0],c,7)}
 </g>`
}
function harbourQuestion(){
 const top=[104,60],a=[294,250],b=[104+190*root3,250]
 const sea=path('M0 250H640V360H0Z','none',0,'#133754')+
  seq(21,i=>line([15+30*i,269+17*(i%4)],[27+30*i,269+17*(i%4)],'#265778',3))
 return sea+harbourLight(104,60,190)+line(top,[594,60],mint,3,dash)+txt(476,41,'Horizontal',mint,28)+
  txt(48,177,'10 m',white,28)+markerBoat(a[0],250,1,gold)+markerBoat(b[0],250,1,rose)+
  line(top,b,rose,4,draw)+line(top,a,gold,4,draw)+
  arc(top,64,0,45,gold)+arc(top,151,0,30,rose)+
  txt(203,93,'45°',gold,26)+txt(304,112,'30°',rose,28)+
  group(line([a[0],283],[b[0],283],mint,5)+dot([a[0],283],mint)+dot([b[0],283],mint)+
   txt(361,333,'How far apart?',white,31),'angleFade',1.35)
}
function boatGap(key){
 const base=320,water=190,nearSign=key==='right'?1:-1,farSign=key==='left'?-1:1
 const near=base+nearSign*150,far=base+farSign*150*root3
 const apart=key==='apart',gap=(Math.abs(near-far)/15).toFixed(2)+' m'
 function sight(name,x,sign,angle,c){
  return `<line data-${name}="" x1="320" y1="40" x2="${x}" y2="${water}" stroke="${c}" stroke-width="4"/>`+
   ring([x,water],8,night,c,2)+arc([x,water],50,sign===1?180:360-angle,sign===1?180+angle:360,c)+
   txt(x-sign*79,water-13,angle+'°',c,25)
 }
 function tape(x,y,c,value,delay){
  const inner=`<g class="unrollTape" style="transform-origin:320px ${y}px;--delay:${delay}s">
    ${line([base,y],[x,y],c,7)+dot([x,y],c,8)}
   </g>`
  return inner+group(txt(y===276?base+farSign*82:(base+x)/2,y-11,value,c,26),'angleFade',delay+.52)
 }
 const graphic=harbourLight(base,40,150)+txt(base-nearSign*65,132,'10 m',white,27)+
  sight('far',far,farSign,30,rose)+sight('near',near,nearSign,45,gold)+
  line([base,water],[base,282],muted,3,dash)+line([near,water],[near,298],muted,3,dash)+
  line([far,water],[far,298],muted,3,dash)+
  tape(near,230,gold,'10 m',.12)+tape(far,276,rose,'10√3 m',.48)+
  group(line([near,302],[far,302],mint,6)+dot([near,302],mint,7)+dot([far,302],mint,7)+
   txt(320,345,'Gap ≈ '+gap,mint,33),'angleFade',1.45)
 const detail=apart?'The boats are on opposite sides. The tapes meet at the base without overlapping. Walk 10 m to the lighthouse and another 10√3 m to the farther marker. Add the distances.':
  'Both boats are now on the left. The tapes still share the first 10 m. A mirror image changes which way you walk, but the gap stays the same.'
 return {graphic,detail,feedback:(apart?'Add':'Subtract')+' · Gap ≈ '+gap}
}
function sharedTape(){
 const start=79,near=start+260,far=start+260*root3
 const tape=(end,y,c)=>line([start,y],[end,y],c,13,draw)+dot([start,y],c,8)+dot([end,y],c,8)
 const shared=`<g class="sharedRun">
  <rect x="${start}" y="68" width="260" height="162" rx="8" fill="#607ca466" stroke="${muted}" stroke-dasharray="6 6" stroke-width="2"/>
  ${txt((start+near)/2,153,'Shared 10 m',white,30)}
 </g>`
 return txt(start,40,'Base',white,26)+txt(near,40,'45°',gold,30)+txt(far,40,'30°',rose,30)+
  line([start,58],[start,242],muted,3,dash)+line([near,58],[near,272],muted,3,dash)+
  line([far,58],[far,272],muted,3,dash)+tape(near,87,gold)+tape(far,210,rose)+
  txt(435,185,'10√3 m',rose,29)+shared+
  group(line([near,268],[far,268],mint,9)+dot([near,268],mint,8)+dot([far,268],mint,8)+
   txt(320,330,'Gap = 10√3 − 10 ≈ 7.32 m',mint,32),'angleFade',2.18)
}
function mastMarks(key){
 const left=64,foot=left+18*21,rightX=foot+6*21,ground=264
 const top=[foot,ground-21*6*root3],a=[left,ground],b=[rightX,ground]
 const c=key==='24'?mint:rose
 const hints={12:'Subtracting would fit two marks on the same side. Here the line stops before the mast.',
  24:'Yes! Go 18 m to the mast, then 6 m farther. Both stretches count.',
  18:'You reached the mast. The right mark is still 6 m farther along.'}
 const end=left+Number(key)*21
 const trial=key?`<line data-gap="" x1="${left}" y1="302" x2="${end}" y2="302" stroke="${c}" stroke-width="7"/>`+
  dot([left,302],c,7)+dot([end,302],c,7)+txt((left+end)/2,344,key+' m',c,32):
  txt(320,330,'How far apart?',white,30)
 const graphic=line([20,ground],[620,ground],muted,4)+line(top,[foot,ground],violet,6)+right([foot,ground])+
  line([25,top[1]],[615,top[1]],mint,3,dash)+line(top,a,gold,5,draw)+line(top,b,rose,5,draw)+
  arc(top,86,150,180,gold)+txt(317,84,'30°',gold,28)+arc(top,65,0,60,rose)+txt(547,91,'60°',rose,28)+
  txt(364,212,'6√3 m',violet,30)+dot(top,white,9)+dot(a,gold,8)+dot(b,rose,8)+
  [left,foot,rightX].map(x=>line([x,269],[x,304],muted,3,dash)).join('')+trial
 return {graphic,ok:key==='24',feedback:key?key+' m · '+hints[key]:''}
}
export function harbourScene(step,key){
 if(step===0)return {graphic:harbourQuestion()}
 if(step===1)return boatGap(key??'right')
 if(step===2)return {graphic:sharedTape()}
 return mastMarks(key)
}
