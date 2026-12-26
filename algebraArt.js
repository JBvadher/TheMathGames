import {budgetScene} from './budget.js'
import {pairScene} from './pairs.js'
import {savingScene} from './savings.js'
import {contactScene} from './contacts.js'
// Diagrams are drawn in lesson coordinates. Colour has the same role
// across scenes: mint is the target, gold is a clue, coral flags a miss.
const M='#63ebbf',V='#b5a2ff',G='#ffce71',R='#ff8b89',W='#f4f7ff',D='#acc1dd',B='#203450',N='#101b31',F='#416082'
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const group=(body,delay=0,cls='rise')=>`<g class="${cls}" style="--delay:${delay}s">${body}</g>`
const rect=(x,y,w,h,c,r=12,edge='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}" stroke-width="2"/>`
const dot=(x,y,r,c,edge='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="3"/>`
const path=(d,c,w=3,delay=0,fill='none',anim=true)=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${anim?'class="draw" pathLength="1" style="--delay:'+delay+'s"':''}/>`
const line=(x,y,a,b,c=F,w=3,delay=0)=>path(`M${x} ${y}L${a} ${b}`,c,w,delay)
const text=(x,y,s,c=W,z=26,anchor='middle',cls='')=>`<text ${cls?'class="'+cls+'" ':''}x="${x}" y="${y}" text-anchor="${anchor}" style="font-size:${z}px;font-weight:700;fill:${c}">${s}</text>`
const pill=(x,y,s,c=M,w=102,z=26)=>rect(x-w/2,y-25,w,50,c,13)+text(x,y+9,s,N,z)
const title=s=>text(320,41,s,D,25)
const note=(s,c=M)=>group(rect(44,287,552,58,B,16)+text(320,325,s,c,27),.35)
const list=(x,y,a,c=M,size=52)=>a.map((v,i)=>group(pill(x+i*(size+9),y,v,Array.isArray(c)?c[i]:c,size),i*.08,'pop')).join('')
const eqs=(label,s,rows,foot)=>title(label)+rows.slice(0,s+1).map((v,i)=>group(rect(70,64+i*73,500,60,i===s?B:'#17263e',12,i===s?F:'none')+text(320,105+i*73,v,i===s?[G,V,M][i]:D,30),i*.15)).join('')+note(foot[s],s===2?M:G)
function photos(s){
 const n=[6,5,4][s]
 const photo=(x,y,i)=>{
  const sky=[G,V,M,R][i%4]
  // Move each print from its actual position in the previous arrangement.
  const oldCount=[6,6,5][s]
  const dx=320-(oldCount*83-13)/2+83*(i%oldCount)-x
  const dy=(s===2?60:98)+74*Math.floor(i/oldCount)-y
  const art=rect(x,y,70,61,W,6)+rect(x+4,y+4,62,47,sky,3)+dot(x+49,y+17,8,W)+
   path(`M${x+4} ${y+45}l21 -24 12 15 9 -10 20 20v5h-62Z`,'none',0,0,B,false)+
   (s===1&&i>=10?rect(x-3,y-3,76,67,'none',7,R):'')
  return s?`<g class="movePrint" style="--dx:${dx}px;--dy:${dy}px;--delay:${.12+i*.068}s">${art}</g>`:group(art,i*.075,'pop')
 }
 return title(['12 photos · one blank wall','Try 5 photos per row','Try 4 photos per row'][s])+
  rep(12,i=>photo(320-(n*83-13)/2+83*(i%n),[98,60,60][s]+74*Math.floor(i/n),i))+
  note(['Which rows will fit exactly?','5 + 5 + 2 · two left over','4 + 4 + 4 = 12'][s],s===1?R:M)
}
function numbers(p,s){
 if(p===1)return photos(s)
 if(p===2){
  const widths=[17,4,17],n=widths[s]
  return title(['17 wristbands','Four per pile','Only one positive factor pair'][s])+
   rep(17,i=>{
    const x=s===1?80+102*Math.floor(i/n):64+32*i,y=s===1?85+50*(i%n):166
    return group(dot(x,y,s===1?18:13,s===1&&i===16?R:i%2?V:G)+dot(x,y,s===1?11:7,N),.045*i,'pop')
   })+(s===2?group(text(320,105,'1 × 17',M,40),.3):'')+note(['Can we split these evenly?','4 × 4 + 1 · one left over','17 is prime'][s],s===1?R:M)
 }
 if(p===3){
  function tree(x,a,b,l,r,open){
   return line(x,94,x-63,146,F)+line(x,94,x+63,146,F)+pill(x,81,60,G,79)+
    (open?[-63,63].map((dx,i)=>line(x+dx,172,x+dx-29,235,F)+line(x+dx,172,x+dx+29,235,F)+list(x+dx-29,240,i?r:l,M,49)).join(''):'')+
    pill(x-63,159,a,V,74)+pill(x+63,159,b,V,74)
  }
  return title('Same number, two routes')+tree(169,6,10,[2,3],[2,5],s>=1)+tree(471,4,15,[2,2],[3,5],s>1)+
   note(['Keep splitting until every leaf is prime','6 × 10 = 2 × 3 × 2 × 5','60 = 2² × 3 × 5'][s],s===2?M:G)
 }
 if(p===4){
  if(s===2)return title('Six identical bags')+rep(6,i=>{
   const x=28+99*i
   return group(path(`M${x+16} 128v-18a24 24 0 0 1 48 0v18`,D,6)+rect(x,125,81,112,B,9,F)+
    rect(x+13,143,24,29,G,4)+rect(x+44,143,24,29,G,4)+rep(3,j=>rect(x+10+j*22,182,17,37,M,8)),i*.09)
  })+note('Each bag · 2 juices + 3 wraps')
  if(!s)return title('Use every item')+text(134,106,'12 juices',G)+text(134,222,'18 wraps',M)+
   rep(12,i=>group(rect(245+i%6*53,63+42*Math.floor(i/6),34,34,G,5),.04*i))+
   rep(18,i=>group(rect(240+i%9*36,175+43*Math.floor(i/9),22,37,M,11),.04*i))+
   note('How many identical bags?',G)
  return title('Find the factors in common')+text(90,117,'12',G,33)+text(90,224,'18',V,33)+
   list(160,108,[1,2,3,4,6,12],[M,M,M,G,M,G],54)+list(160,215,[1,2,3,6,9,18],[M,M,M,M,V,V],54)+note('Shared factors · 1, 2, 3, 6')
 }
 if(p===5){
  return title('Seconds after the first flash')+([4,6].map((n,i)=>{
   const y=111+105*i
   return text(60,y+8,n+' s',i?V:G)+line(110,y,580,y,F)+rep(s?1+12/n:2,j=>{
    const x=110+39*j*n,col=j*n===12&&s===2?M:i?V:G
    return group(dot(x,y,25,col+'22')+dot(x,y,13,col)+text(x,y+47,n*j,col,23),.09*j,'pop')
   })
  }).join(''))+(s===2?group(rect(544,73,68,203,'none',19,M),.4):'')+note(['When do both flash again?','Where do the times line up?','First shared positive time · 12 s'][s])
 }
 if(p===6){
  const table=s===2?[[2,2],[2,2,2,3]]:[[2,2,2],[2,2,3]]
  return title(['Break both numbers into primes','Use the fewest shared copies','Keep every prime copy'][s])+
   table.map((a,i)=>text(130,116+105*i,s===2?['HCF','LCM'][i]:[8,12][i],W,29)+list(240,107+i*105,a,a.map((v,j)=>j<2&&s?M:v===2?V:G),72)).join('')+
   note(['8 × 12 = 96','Both have two copies of 2','4 × 24 = 96'][s])
 }
 if(p===7)return title('Across a square')+rect(227,65,186,186,B,0,V)+
   (s?path('M227 65H413V251Z','none',0,0,'#29475a',false)+path('M396 65v17h17',W,2):'')+
   text(320,55+223,'1 cm',V,22)+text(175,168,'1 cm',V,22)+line(227,65,413,251,M,5,.18)+
   group(text(367,136,s?'√2':'?',M,33),.4)+note(['How long is the cut?','1² + 1² = 2','1.414² = 1.999396 ≠ 2'][s])
 if(p===8)return title('Which primes appear in a square?')+text(320,94,'6² = 6 × 6',W,35)+
   (s===0?list(276,181,[6,6],V,80):list(200,181,s===1?[2,3,2,3]:[2,2,3,3],s===1?[V,G,V,G]:[V,V,G,G],71))+
   (s===2?group(rect(163,144,154,74,'none',14,V)+rect(323,144,154,74,'none',14,G),.4):'')+
   note(['Can a new prime appear?','Each 6 contributes a 2 and a 3','36 = 2² × 3²'][s])
 if(p===9)return eqs('Suppose the fraction is in lowest terms',s,['√2 = a / b','a² = 2b²    →    a = 2k','4k² = 2b²    →    b² = 2k²'],['a and b share no prime','a must be even','Both even · a contradiction'])
 return eqs('Can adding 2 hide √5?',s,['2 + √5 = a fraction?','a² = 5b²    →    5 divides a','b² = 5k²    →    5 divides b'],['Could √5 itself be a fraction?','Assume √5 = a / b in lowest terms','Subtract 2 to expose √5 again'])
}
export function algebraArt(ch,part,step){
 return [numbers,polynomials,linear,quadratic,progression][ch-1](part,step)
}

// A quadratic Bézier is exact here because x is linear in the
// parameter and y is quadratic. The visible endpoints set its domain.
function graph(label,footer,{box=[-4,4,-5,5],curves=[],points=[],guides=[]}){
 const [l,r,b,t]=box
 const X=x=>78+484*(x-l)/(r-l),Y=y=>256-190*(y-b)/(t-b)
 const ticks=(a,c,n)=>Array.from({length:n+1},(_,i)=>a+(c-a)*i/n)
 const vCount=r-l>12?6:r-l
 const hCount=t-b>12?6:t-b
 return title(label)+rect(56,53,528,223,'#122644',15)+
  ticks(l,r,vCount).map(x=>line(X(x),65,X(x),259,'#274060',1)).join('')+
  ticks(b,t,hCount).map(y=>line(78,Y(y),562,Y(y),'#274060',1)).join('')+
  line(74,Y(0),567,Y(0),D,2)+line(X(0),259,X(0),62,D,2)+
  text(594,Y(0)+7,'x',D,23)+text(X(0)-19,80,'y',D,21)+
  guides.map(([x,y])=>path(`M${X(0)} ${Y(y)}H${X(x)}V${Y(0)}`,G,2,.35)).join('')+
  curves.map(([f,a,z,c],i)=>{
   const y=Y(f(a)),e=Y(f(z)),h=2*Y(f((a+z)/2))-(y+e)/2
   return path(`M${X(a)} ${y}Q${X((a+z)/2)} ${h} ${X(z)} ${e}`,c,5,i*.2)
  }).join('')+
  points.map(([x,y,copy,c,dx=0,dy=-30],i)=>{
   const u=X(x)+dx,v=Y(y)+dy,w=String(copy).length*14+16
   return group(dot(X(x),Y(y),10,c,N)+(copy?rect(u-w/2,v-17,w,34,N,8)+text(u,v+8,copy,c,23):''),.35+.1*i,'pop')
  }).join('')+note(footer)
}
function polynomials(p,s){
 if(p===1)return title('Paper for one print')+
  rect(224,76,140,140,'#254459',4,M)+dot(330,113,24,G)+
  path('M226 189l51 -55 34 34 20 -16 31 43v19H226Z','none',0,0,'#388177',false)+
  rect(224,216,140,50,V,4)+text(294,203,s?'x²':'PHOTO',W,28)+text(294,249,s?'2x':'CAPTION',N,24)+
  text(190,155,'x',M)+text(190,250,'2',V)+text(294,68,'x',M,22)+
  note(['What is the total area?','x × x  +  2 × x','x² + 2x'][s])
 if(p===2)return title('Read the coefficients')+[3,2,5].map((v,i)=>{
  const x=140+i*177,c=[M,V,G][i]
  return group(rect(x-72,76,144,163,B,17,s?c:F)+text(x,148,['3x²','2x','5'][i],c,47)+
  (s?text(x,207,['a = 3','b = 2','c = 5'][i],W):'')+(i<2?text(x+89,154,'+',D,27):''),i*.12)
 }).join('')+note(['3x² + 2x + 5','The 5 is constant','Highest power · 2'][s])
 if(p===3)return title('p(x) = x² − 4')+
  line(108,169,530,169,F,5)+pill(100,169,'−2',V)+rect(213,90,211,156,B,18,G)+
  text(318,152,s?'(−2)²':'x²',G,35)+text(318,207,s===2?'4 − 4':'− 4',W,31)+
  group(pill(535,169,s===2?'0':'?',s===2?M:D),.3,'pop')+
  note(['Input −2 · what comes out?','Square the entire input','p(−2) = 0'][s])
 if(p===4)return graph('y = x² − 4',['Which axis tells us the zeroes?','x = 0 gives the y-intercept','y = 0 gives the zeroes'][s],
  {curves:[[x=>x*x-4,-3,3,V]],points:!s?[]:s===1?[[0,-4,'(0, −4)',G,82,0]]:[[-2,0,'−2',M,-30,30],[2,0,'2',M,30,30]]})
 if(p===5){
  const h=s-1
  return graph(['y = x² − 1','y = x²','y = x² + 1'][s],['Two crossings','One touch · repeated zero','No real zeroes'][s],
   {box:[-3,3,-2,5],curves:[[x=>x*x+h,-2,2,V]],points:!s?[[-1,0,'−1',M,0,29],[1,0,'1',M,0,29]]:s===1?[[0,0,'0',M,35,28]]:[[0,1,'(0, 1)',G,88,9]]})
 }
 if(p===6)return title('Which factor turns zero?')+
  text(320,94,'(x − 4)(x + 1) = 0',W,33)+[0,1].map(i=>{
   const x=174+i*293
   return group(rect(x-116,124,232,132,B,16,i<s?M:F)+text(x,179,['x − 4','x + 1'][i],i<s?M:W,32)+
    text(x,230,i<s?['4 − 4 = 0','−1 + 1 = 0'][i]:'?',D),i*.2)
  }).join('')+note(['Find both passwords','x = 4 opens the gate','x = 4 or x = −1'][s])
 if(p===7)return title('(x − 2)(x − 3)')+text(330,84,'x',W)+text(466,84,'−3',G)+text(210,149,'x',W)+text(210,229,'−2',G)+
  ['x²','−3x','−2x','6'].map((v,i)=>{
   const x=330+i%2*136,y=141+80*Math.floor(i/2)
   return group(rect(x-65,y-37,130,74,B,8,i===1||i===2?V:F)+
    text(x,y+11,s?v:'?',i===1||i===2?V:M,32),i*.16)
  }).join('')+note(['Multiply row by column','x² − 3x − 2x + 6','x² − 5x + 6'][s])
 if(p===8)return eqs('Divide every term by 2',s,['2x² − 10x + 12','x² − 5x + 6','(x − 2)(x − 3)'],['Did the zeroes double?','Zero divided by 2 is still zero','Same zeroes · 2 and 3'])
 if(p===9)return graph('y = x² + 3x − 4',['Which pair fits both clues?','Sum −3   ·   product −4','−4 + 1 = −3   ·   (−4) × 1 = −4'][s],
  {box:[-5,2,-7,6],curves:[[x=>(x+4)*(x-1),-5,2,V]],points:s===2?[[-4,0,'−4',M,-15,29],[1,0,'1',M,14,29]]:s?[[0,-4,'(0, −4)',G,80,5]]:[]})
 return graph(['Zeroes −1 and 3','y = (x + 1)(x − 3)','y = −2(x + 1)(x − 3)'][s],['Aim for height 6 when x = 0','Height −3 · which multiplier gives 6?','Multiply by −2 · height 6'][s],
 {box:[-3,5,-5,9],curves:s===0?[]:s===1?[[x=>(x+1)*(x-3),-1.8,3.8,V]]:[[x=>-2*(x+1)*(x-3),-1.5,3.5,M]],
  points:[[-1,0,'−1',M,9,37],[3,0,'3',M,-9,37],[0,6,'(0, 6)',G,-76,0],...(s===1?[[0,-3,'−3',V,32,4]]:[])]})
}

// Matching positions represent matching goods at the same unit price.
// Keep the original rows legible when the difference appears underneath.
function receipt(s,cafe){
 const roll=`<g transform="rotate(28)">
  <rect x="-17" y="-32" width="34" height="63" rx="13" fill="#e59b4c"/>
  <rect x="-17" y="-32" width="28" height="58" rx="13" fill="#ffce71"/>
  <path d="M-12 -16l12 -8m-11 19l18 -12" stroke="#ca783a" stroke-width="4" stroke-linecap="round"/>
  <path d="M-20 -4L18 2L15 31H-14Z" fill="#fff1cd"/><path d="M-17 12l34 5" stroke="#eb6e45" stroke-width="6"/>
 </g>`
 const tea=`<path d="M14 -11h6q16 0 0 23h-7" fill="none" stroke="${M}" stroke-width="6"/>
 <path d="M-21 -15h39l-3 27q-1 10 -11 10h-10q-11 0 -12 -10Z" fill="${M}"/>
 <ellipse cx="-1" cy="-15" rx="18" ry="5" fill="#ae522d" stroke="#c5ffee" stroke-width="3"/>
 <path d="M-8 -24q-5 -4 0 -9m10 9q-5 -4 0 -9" stroke="#c5ffee" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M-21 26H20" stroke="${M}" stroke-width="5" stroke-linecap="round"/>`
 const print=rect(-21,-26,42,52,W,4)+rect(-17,-22,34,37,G,1)+dot(8,-12,5,W)+
  '<path d="M-17 7L-5 -9L4 4L10 -1L17 9V15H-17Z" fill="#cb633f"/>'
 const frame=rect(-18,-23,36,46,M,3)+rect(-12,-17,24,34,N,2)
 const item=(art,x,y)=>`<g transform="translate(${x} ${y})">${art}</g>`
 const headings=text(135,37,cafe?'Rolls':'Prints',G,28)+text(350,37,cafe?'Teas':'Frames',M,28)+text(554,37,'Bill',W,28)
 if(cafe&&s===2){
  const split=x=>`<g class="splitTea" style="--dx:${320-x}px;--delay:.55s">${item(tea,x-55,158)+text(x+33,169,'₹20',M,37)}</g>`
  return title('Two equal shares')+text(320,91,'₹40',W,42)+
   path('M298 99L195 122M342 99L445 122',M,4,.25)+
   split(168)+split(472)+group(rect(39,213,562,120,B,16)+
    text(320,254,'₹110 − ₹20 = ₹90 for 2 rolls',W,31)+
    item(roll,133,292)+text(209,303,'₹45',G,33)+text(320,303,'+',D,33)+item(roll,414,292)+text(490,303,'₹45',G,33),2.1)
 }
 if(!cafe&&s===1){
  // Each new row travels as one bundle, price included.
  return headings+rep(3,i=>{
   const y=84+i*68
   const row=rect(61,y-30,557,60,B,12)+item(print,135,y)+item(frame,322,y)+item(frame,378,y)+text(554,y+11,'₹230',W,32)
   return i?`<g class="copyBill" style="--from:${-68*i}px;--delay:${.2+i*.55}s">${row}</g>`:row
  })+group(text(135,304,'3 prints',G,30)+text(350,304,'6 frames',M,30)+text(554,304,'₹690',W,34)+line(58,264,617,264,D,3,0),2.4)
 }
 const subtract=cafe?s===1:s===2
 const rows=cafe?[[2,3,150],[2,1,110]]:[[subtract?3:1,subtract?6:2,subtract?690:230],[3,1,240]]
 const left=j=>cafe?99+j*72:84+j*51
 const right=j=>cafe?270+j*80:240+j*44
 const result=cafe?'2 teas = ₹40':'5 frames = ₹450'
 const calculation=cafe?'₹150 − ₹110 = ₹40':'₹450 ÷ 5 = ₹90 per frame'
 return headings+rows.map(([n,m,price],i)=>{
  const y=92+i*96
  const matched=(art,x,delay)=>art+line(x-23,y+30,x+23,y-30,R,5,delay)
  return rect(51,y-39,566,78,B,13)+
   rep(n,j=>{
    const art=item(cafe?roll:print,left(j),y)
    return subtract?matched(art,left(j),.15+j*.35):art
   })+rep(m,j=>{
    const art=item(cafe?tea:frame,right(j),y)
    return subtract&&j===0?matched(art,right(j),1.36):art
   })+text(554,y+12,'₹'+price,W,34)
 }).join('')+(subtract?
  text(30,201,'−',R,38)+line(45,240,615,240,D,3,1.75)+
  group(text(320,285,result,M,36)+text(320,332,calculation,W,30),2.7):
  note(cafe?'Which items match?':'Can we cancel all the prints?',G))
}

function linear(p,s){
 if(p===1||p===2){
  const rows=p===1?[[0,6],[1,4],[2,2]]:[[1,3],[2,2],[3,1]]
  return title(p===1?'Toast ₹20  ·  Soda ₹10':'Four items · which bill is ₹60?')+
   rows.map(([a,b],i)=>{
    const y=97+i*70,show=s===2||s===1&&i===1
    return group(rect(58,y-31,524,60,i===1&&s===2?M+'22':B,13)+
     rep(a,j=>rect(89+j*53,y-20,42,40,G,10)+rect(96+j*53,y-13,28,26,'#e69346',6))+
     rep(b,j=>rect(92+(a+j)*53,y-20,31,40,M,5)+line(95+(a+j)*53,y-10,120+(a+j)*53,y-10,N,3))+
     text(501,y+10,show?'₹'+(20*a+10*b):'?',show&&20*a+10*b===60?M:W,29),i*.16)
   }).join('')+note((p===1?['Can we recover the order?','2x + y = 6','All three bills cost ₹60']:['x + y = 4','2 toasts + 2 sodas','Only (2, 2) fits both clues'])[s])
 }
 if(p===3)return graph('x + y = 4     and     2x + y = 6',
  ['Start with the axes','Join (0, 4) and (4, 0)','Both lines pass through (2, 2)'][s],
  {box:[0,6,0,6],curves:s===0?[]:s===1?[[x=>4-x,0,4,G]]:[[x=>4-x,0,4,G],[x=>6-2*x,0,3,M]],
   guides:s===2?[[2,2]]:[],points:s===1?[[0,4,'4',G,33,1],[4,0,'4',G,20,-24]]:s===2?[[2,2,'(2, 2)',M,73,-18],[0,6,'6',M,49,5],[3,0,'3',M,30,5]]:[]})
 if(p===4)return graph('₹7 + 2x     and     ₹2 + 4x',
  ['x counts minutes · y is the bill','The lead flips between 2 and 3','2.5 minutes · ₹12 per ride'][s],
  {box:[0,5,0,24],curves:[[x=>7+2*x,0,5,G],[x=>2+4*x,0,5,M]],
   points:[[[0,7,'7',G,33,-11],[0,2,'2',M,33,8]],[[2,11,'2 min',G,-49,-28],[3,14,'3 min',M,49,26]],[[2.5,12,'(2.5, 12)',W,0,-52]]][s],guides:s?[[s===1?2:2.5,s===1?11:12],...(s===1?[[3,14]]:[])]:[]})
 if(p===5)return graph('₹10 + 2x     and     ₹15 + 2x',
  ['x counts kilometres','At 3 km · ₹16 and ₹21','The gap is always ₹5'][s],
  {box:[0,6,0,30],curves:[[x=>10+2*x,0,6,G],[x=>15+2*x,0,6,M]],
   points:!s?[[0,10,'10',G,42,18],[0,15,'15',M,42,-30]]:[[3,16,'16',G,0,31],[3,21,'21',M,0,-31]],guides:s===1?[[3,21]]:[]})
 if(p===6)return graph(['x + y = 3','2x + 2y = 6','Both equations'][s],
  ['What does the second receipt add?','Divide all three terms by 2','Infinitely many shared points'][s],
  {box:[0,4,0,4],curves:[[x=>3-x,0,3,G]],points:s===0?[[0,3,'3',G,30,-20],[3,0,'3',G,25,-25]]:
   s===1?[[1,2,'(1, 2)',V,68,-21]]:[[0,3,'',M],[1,2,'',M],[1.5,1.5,'(1.5, 1.5)',M,87,-25],[2,1,'',M],[3,0,'',M]]})+
  (s?'<path d="M78 113.5L441 256" stroke="'+M+'" stroke-width="6" stroke-dasharray="7 8" fill="none"/>':'')
 if(p===7)return title('Together · ₹900')+text(118,125,'Case',M,25)+text(118,211,'Headset',M,25)+
  [0,1].map(i=>group(rect(200,88+i*86,96,58,M,9)+text(248,128+i*86,s===2?'₹200':'x',N,24)+
   (i?rect(296,174,240,58,G,9)+text(416,213,'₹500',N):''),i*.15)).join('')+
  note(['What does the case cost?','x + (x + 500) = 900','2x = 400   →   x = 200'][s])
 if(p===8||p===9)return receipt(s,p===8)
 return eqs('Compare with x + 2y = 3',s,['2x + ky = 6','2x + 4y = 6','2x + 4y = 7'],['Which k repeats the first line?','k = 4 · same line','Different total · parallel lines'])
}

// A small screenprint. The horizon is also the cut between the 3 cm
// strip of sky and a square of side x.
function printArt(x,y,scale=1){
 return `<g transform="translate(${x} ${y}) scale(${scale})">
  <path fill="#7362bd" d="M0 0H120V192H0Z"/>
  <circle cx="80" cy="54" r="31" fill="${G}"/>
  <path d="M0 72H120V192H0Z" fill="#245c78"/>
  <path fill="#3f879a" d="M0 72V24L48 72Z"/>
  <path d="M45 72L120 43V72Z" fill="#205477"/>
  <path d="M51 82h52M63 90h28M74 99h11M69 108h8" stroke="#ffdf93" stroke-width="4"/>
  <path fill="#113952" d="M0 85L63 133L120 109V192H0Z"/>
  <path fill="${M}" d="M120 120L20 150L76 159L0 184V192H28L99 156L42 149Z"/>
  <path d="M12 18q7 -2 11 4q1 -6 7 -7M32 32q7 -3 10 3q3 -7 9 -8" stroke="#faf6ff" stroke-width="3" fill="none"/>
  <rect width="120" height="192" stroke="#edf3ff" stroke-width="3" fill="none"/>
 </g>`
}
function poster(s,solve=false){
 const split=s>0
 return title(solve?'Width × height = 40 cm²':['A 40 cm² poster','Add a strip to a square','Add the two areas'][s])+
  text(175,76,'x',W,32)+
  (split?
   rect(115,164,120,120,'#154344',0,M)+text(175,234,'x²',M,36)+
   group(rect(115,92,120,72,V,0)+text(175,140,'3x',N,33)+text(74,139,'3',V,30),.2,'skyStrip')+
   text(74,231,'x',M,30):
   printArt(115,92))+
  path('M115 85H235M115 80v10M235 80v10',W,2)+
  path('M250 92h13v192h-13',D,3)+
  (split?
   group(text(447,131,s===1?'Strip · 3 × x':'Strip · 3x',V,30)+text(447,228,s===1?'Square · x × x':'Square · x²',M,30),1.25):
   text(439,180,'Height',D,28)+text(439,223,'x + 3',G,38))+
  group(text(320,336,solve?'x(x + 3) = 40':['Width and height in cm','x × (x + 3) = 40','x² + 3x − 40 = 0'][s],W,30),split?1.9:.2)
}
function positions(s){
 const chest='<path d="M-28 0v-12q0 -14 14 -14h28q14 0 14 14V0Z" fill="#df8854"/><rect y="1" x="-28" width="56" height="28" rx="4" fill="#ad5e3f"/><path d="M-19 -25V29M19 -25V29M-28 1H28" stroke="#ffce71" stroke-width="5"/><rect x="-5" y="-3" width="10" height="13" rx="3" fill="#ffe5a4"/>'
 return title(['The clue is x² = 16','Four steps either way','Two positions · one distance'][s])+
  rect(47,171,546,4,D,2)+rep(11,i=>{
   const x=60+52*i
   return rect(x-2,161,4,23,D,1)+text(x,221,(i-5+'').replace('-','−'),i===5?W:D,27)
  })+
  [-1,1].map(d=>{
   const x=320+208*d,c=d<0?V:M
   if(!s)return group(text(x,126,'?',c,56),d<0?.7:.15)
   return rep(4,i=>group(dot(320+52*(i+1)*d,173,8,c,N),.15+.27*i,'pop'))+
    `<g transform="translate(${x} 110)">${group(chest,1.15,'pop')}</g>`+
    group(text(320+145*d,274,d<0?'(−4)² = 16':'4² = 16',c,31),1.35)
  }).join('')+dot(320,173,10,G,N)+
  group(text(320,333,['Where would you dig?','x = −4 or x = 4','√16 = 4     ·     x² = 16 gives ±4'][s],W,30),s?2:.1)
}
function roots(s){
 if(!s)return poster(0,true)
 if(s===1)return title('x² + 3x − 40 = 0')+
  group(pill(179,100,'8',G,90,32)+pill(285,100,'−5',V,90,32)+text(464,108,'Sum 3',W,30),.15)+
  group(text(320,176,'8 × (−5) = −40',W,32),.85)+
  group(text(320,244,'(x + 8)(x − 5) = 0',M,38),1.45)+
  group(text(320,315,'Which factor could be zero?',D,29),2.1)
 return title('Two roots · one possible width')+
  rect(61,78,518,5,D,2)+rep(15,i=>rect(66+36*i,70,4,21,D,1))+
  text(356,125,'0',D,26)+
  [[68,'−8',V],[536,'5',M]].map(([x,v,c],i)=>group(dot(x,80,12,c,N)+text(x,127,v,c,33),i*.4,'pop')).join('')+
  group(rect(32,150,284,138,B,13)+text(174,192,'(−8) × (−5)',W,30)+text(174,232,'= 40',W,30)+text(174,271,'No cut',R,28),.7)+
  group(rect(326,150,282,138,B,13)+printArt(347,168,.53)+text(508,197,'5 × 8',W,31)+text(508,238,'= 40',W,31)+text(508,273,'Fits',M,28),1.4)+
  group(text(320,333,'Both lengths must be positive',G,29),2)
}
function border(){
 return title('Photo + border = 96 cm²')+
  rect(71,78,160,240,'#413753',2,G)+printArt(91,98,'1 1.041666667')+
  rep(2,i=>group(rect(71+140*i,78,20,240,G,0)+rect(91,78+220*i,120,20,V,0),i*.6))+
  text(443,108,'Photo',D,27)+text(443,151,'6 cm × 10 cm',W,33)+
  group(text(443,218,'Width · 6 + 2b',G,29),1.1)+
  group(text(443,265,'Height · 10 + 2b',V,29),1.6)+
  group(text(443,322,'Each edge adds b',W,27),2)
}
// The scale is fixed across trials, including the negative test values.
// The cyan square and purple strip only represent physical lengths.
export function posterBoard(min,max){
 const count=max-min,span=530/count
 return title('Does x(x + 3) equal 40?')+
  rect(37,54,222,212,B,16)+
  '<g class="paper">'+rect(0,-17,17,17,M,0)+'</g>'+
  '<g class="extension">'+rect(0,-51,17,51,V,0)+'</g>'+
  '<g class="noPaper">'+text(148,157,'No poster',R,32)+text(148,202,'x must be > 0',D,26)+'</g>'+
  text(442,99,'x + 3',D,31,'middle','heightValue')+
  text(442,164,'×',W,33,'middle','productValue')+
  text(442,226,'?',G,29,'middle','sizeStatus')+
  rect(54,291,532,4,D,2)+rep(count+1,i=>{
   const x=55+span*i,n=min+i
   return rect(x-2,282,4,21,D,1)+(count<10||[min,-4,0,3,5].includes(n)?text(x,340,String(n).replace('-','−'),D,27):'')
  })+'<g class="mark"><path d="M-12 -26H12L0 -6Z" fill="'+G+'"/></g>'
}

function quadratic(p,s){
 if(p===1)return poster(s)
 if(p===4)return s===3?border():roots(s)
 if(p===2)return eqs('Does a square survive?',s,['(x + 1)² = x² + 7','x² + 2x + 1 = x² + 7','2x + 1 = 7'],['Expand the bracket','Subtract x² from both sides','Linear equation · x = 3'])
 if(p===3)return positions(s)
 if(p===5)return title('2x² + 7x + 3')+
  text(281,88,s?'x':'?',M)+text(438,88,s?'3':'?',M)+text(145,149,s?'2x':'?',G)+text(145,229,s?'1':'?',G)+
  ['2x²','6x','x','3'].map((v,i)=>{
   const x=281+i%2*157,y=141+80*Math.floor(i/2)
   return group(rect(x-75,y-37,150,74,B,8,i===1||i===2?V:F)+text(x,y+11,s||i===0||i===3?v:'?',i===1||i===2?V:M,31),i*.13)
  }).join('')+note(['Which terms add to 7x?','6x + x = 7x','(2x + 1)(x + 3)'][s])
 if(p===6)return title('x² + 6x = 7')+
  rect(216,62,137,137,B,1,V)+text(284,142,'x²',V,38)+
  (s?group(rect(353,62,71,137,'#4a4032',1,G)+rect(216,199,137,71,'#4a4032',1,G)+
  text(388,142,'3x',G)+text(284,245,'3x',G)+rect(353,199,71,71,s===2?M:N,1,M)+text(388,245,s===2?'9':'?',s===2?N:M),.14):'')+
  (s===2?group(path('M433 62h11v208h-11',W)+text(509,179,'x + 3',W),.28):'')+
  note(['Split 6x into two equal strips','Missing corner · 3 × 3','(x + 3)² = 7 + 9 = 16'][s])
 if(p===7)return eqs('2x² − 3x − 2 = 0',s,['a = 2     b = −3     c = −2','D = (−3)² − 4 × 2 × (−2)','x = (3 ± 5) / 4'],['Keep both minus signs','D = 9 + 16 = 25','x = 2 or x = −1/2'])
 if(p===8)return eqs('x² − 4x − 4 = 0',s,['D = 16 + 16 = 32','√32 = √16 × √2 = 4√2','x = (4 ± 4√2) / 2'],['Which square divides 32?','Take the 4 outside','x = 2 ± 2√2'])
 if(p===9)return contactScene(s)
 return pairScene(s)
}

function progression(p,s){
 if(p===1)return title('Seats in each row')+
  [8,11,14,17,20].slice(0,s===2?5:4).map((n,i)=>{
   const y=78+44*i
   return group(text(69,y+8,n,W,24)+rep(n,j=>rect(342-11*n+j*22,y-15,17,25,s&&i>0&&j>=n-3?G:M,5)),i*.14)
  }).join('')+note(['How many next?','Each new row adds 3','17 + 3 = 20 seats'][s])
 if(p===2)return title('Battery readings')+[90,83,76,69,62].map((n,i)=>{
  const x=100+110*i,c=i===4?G:i>1?V:M
  return group(rect(x-15,79,30,8,D,4)+rect(x-33,86,66,125,N,11,D)+
   (i<4||s===2?rect(x-27,204-1.1*n,54,1.1*n,c,6):'')+
   text(x,251,i<4||s===2?n+'%':'?',c,25)+(i<4&&s?text(x+55,151,'−7',R,23):''),i*.15)
 }).join('')+note(['What happens next?','83 − 90 = −7','69 − 7 = 62%'][s])
 if(p===3)return savingScene(s)
 if([4,5,6,7].includes(p)){
  const [label,values,indices,step,shown,feet]={
   4:['Seats by row',[8,11,14,'…',80],[1,2,3,'…',25],'+3',[2,3,5],['Find row 25','24 jumps of 3 add 72','8 + 24 × 3 = 80']],
   5:['Score after each level',[7,11,'…',27,31],[0,1,'…',5,6],'+4',[2,2,5],['Can we reach 30?','23 ÷ 4 = 5.75 jumps','27 → 31 skips 30']],
   6:['Rows 3 and 8 are visible',[10,13,16,'…',31],[1,2,3,'…',8],'+3',[0,0,5],['What is the first row?','15 ÷ 5 = 3 seats per gap','16 − 2 × 3 = 10']],
   7:['Pixel positions',[10,11.5,13,14.5,16],[1,2,3,4,5],'+1.5',[0,0,5],['Where are the middle frames?','6 pixels ÷ 4 gaps = 1.5','Four equal jumps of 1.5']]
  }[p]
  return title(label)+text(320,87,p===5?'Levels completed':p===7?'Frame number':'Row number',V,23)+
   values.map((n,i)=>{
    const x=92+i*114,visible=i<shown[s]||n==='…'||p===6&&(i===2||i===4)||p===7&&(i===0||i===4)
    const arc=i<4&&n!=='…'&&values[i+1]!=='…'&&s
    return group(text(x,128,indices[i],V,25)+
     (arc?path(`M${x+11} 204q46 -70 92 0l-12 -5m12 5l1 -13`,G,3,i*.11)+text(x+57,160,step,G,22):'')+
     pill(x,236,visible?n:'?',visible?M:F,88,25),i*.09)
   }).join('')+note(feet[s])
 }
 if(p===8)return title('Six days of photos')+
  rep(6,i=>group(pill(85+94*i,227,i+1,[G,V,M,M,V,G][i],70),i*.05))+
  (s?rep(3,i=>{
   const x=85+94*i,y=71+44*i,c=[G,V,M][i]
   return path(`M${x} 193V${y}H${640-x}V193`,c,3,.17*i)+group(rect(296,y-17,48,34,c,8)+text(320,y+8,'7',N,23),.15*i+.2)
  }):'')+note(['What is the total?','1 + 6 = 2 + 5 = 3 + 4','3 × 7 = 21'][s])
 if(p===9)return prizeScene(s)
 return budgetScene(s)
}

// 5.9. Each purple amount travels from its original to the opposite column.
const prize=i=>2+3*i
function envelopes(){
 return text(320,39,'Five prizes · two pairs',W,31)+
  rep(2,i=>{
   const x=88+i*116,y=81+53*i,c=i?V:M
   return path(`M${x} 165V${y}H${640-x}V165`,c,4,i*.5)+
    group(rect(274,y-21,92,43,c,10)+text(320,y+10,'₹16',N,30),.65+i*.5)
  })+
  rep(5,i=>{
   const x=88+i*116,c=[M,V,G,V,M][i]
   return rect(x-50,181,100,86,c,8)+
    path(`M${x-49} 184l49 27 49 -27`,N,3,0,'none',false)+
    text(x,249,'₹'+prize(i),N,31)
  })+group(text(320,327,'₹8 + ?  =  ₹16',G,37),1.65)
}

function reversed(n){
 const gap=Math.min(108,530/n),total=prize(0)+prize(n-1),both=n*total
 const at=i=>320+(i-(n-1)/2)*gap
 const last=(n-1)*.68+1.16
 return text(320,36,'Prizes + reversed copy  (₹)',W,29)+
  rep(n,i=>{
   const x=at(i),middle=i===(n-1)/2
   return (middle?rect(x-gap/2+2,49,gap-4,232,'#493c32',12,G):'')+
    pill(x,82,prize(i),M,gap-14,31)+
    group(text(x,136,'+',middle?G:D,28),last)+
    group(pill(x,248,total,middle?G:W,gap-14,30),last+.2)
  })+
  rep(n,i=>{
   const j=n-1-i,x=at(j)
   return `<g class="reverseTile" style="--offset:${at(i)-x}px;--delay:${i*.68}s">${pill(x,178,prize(i),V,gap-14,31)}</g>`
  })+
  line(42,213,598,213,D,3,last)+group(text(320,331,n+' × '+total+' = '+both+'  →  '+both+' ÷ 2 = '+both/2,G,30),last+.65)
}

function stacks(){
 return text(166,39,'Prizes · ₹40',M,30)+text(463,39,'Copy · ₹40',V,30)+
  rep(5,i=>{
   const x=76+104*i,v=prize(i),h=v*10
   return rect(x,77,72,160,B,5)+rect(x,237-h,72,h,M,3)+
    group(rect(x,77,72,160-h-1,V,3),.4+i*.34,'prizeCap')+
    group(text(x+36,273,'16',W,30),.95+i*.34)
  })+group(text(320,330,'5 × ₹16 = ₹80',G,36),2.55)
}

function cinema(guess){
 const hint=guess===119?'119? Count the gaps again.':guess===210?'210 seats in two copies':guess===105?'105 seats in one cinema':'7 rows · 4 more seats each time'
 return text(46,34,'Row',D,25)+text(320,34,'Cinema',W,29)+text(586,34,'Seats',W,25)+
  rep(7,i=>{
   const count=3+i*4,y=55+i*34
   return group(text(46,y+21,i+1,D,25)+
    rep(count,j=>rect(320-count*8+16*j,y,13,21,i&&(j<2||j>=count-2)?G:M,4))+
    text(591,y+21,i>1&&!guess?'?':count,W,27),i*.32)
  })+text(320,336,hint,guess&&guess!==105?G:M,28)
}
export function prizeScene(step,value){
 if(step===0)return envelopes()
 if(step===1)return reversed(value??5)
 if(step===2)return stacks()
 return cinema(value)
}
