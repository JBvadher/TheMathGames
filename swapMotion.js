// 8.5 · the same 3–4–5 triangle in four different explanations.
const gold='#ffd276',mint='#71efc7',sky='#90d6ff',paper='#f4f8ff',ink='#10213a',violet='#d4baff'
const text=(x,y,value,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${value}</text>`
const path=(d,c,w=4,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${fill}"/>`
const show=(time,body)=>`<g class="angleFade" style="--delay:${time}s">${body}</g>`
const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`
const finish=words=>show(6.4,text(320,337,words,gold,31))

function pieces(){
 // At radius 100, the diagonal unit direction gives (80, −60) at A.
 // Half a turn puts the other end of that same ray on top of it.
 const a=path('M0 0H100A100 100 0 0 0 80 -60Z',ink,2,mint)
 const b=path('M0 0V100A100 100 0 0 1 -80 60Z',ink,2,violet)
 return text(320,40,'Fit the two corners together',paper,33)+
  path('M50 261L290 81V261Z',sky,4,'#203754')+path('M270 261v-20h20',paper,3)+
  at(50,261,a)+at(290,81,b)+
  text(290,296,'C',paper,28)+
  '<g class="swapPieceA">'+a+'</g><g class="swapPieceB">'+b+'</g>'+
  text(119,248,'A',ink)+text(259,155,'B',ink)+
  show(2.75,text(516,239,'A',ink,32))+
  show(4.92,text(474,182,'B',ink,32)+path('M425 237h24v24',ink,4))+
  show(5.24,text(504,103,'A + B = 90°',paper,32))+
  finish('A and B are complementary')
}

function rulers(){
 function ruler(y,name,role,start){
  return text(73,y+41,name,paper,33)+
   Array.from({length:5},(_,i)=>{
    const left=152+70*i
    const cell=c=>`<rect x="${left}" y="${y}" width="66" height="58" rx="6" fill="${c}"/>`
    return cell('#2e4968')+(i<3?show(start+.46*i,cell(gold)):'')+
     show(start+.46*i,text(left+33,y+39,i+1,i<3?ink:paper,28))
   }).join('')+
   show(start+2,text(566,y+41,'3/5',gold,34)+text(325,y+94,role,sky,28))
 }
 return text(320,40,'Five equal parts on each ruler',paper,32)+
  ruler(69,'sin A','opposite ÷ hypotenuse',.32)+
  ruler(190,'cos B','adjacent ÷ hypotenuse',3.12)+
  finish('Same 3 m side ÷ 5 m ramp')
}

function double(){
 // A remains fixed. No length label rides on a changing side.
 return text(320,41,'Double every side',paper,33)+
  at(45,259,'<g class="swapDouble">'+
   path('M0 0L256 -192',sky,5)+path('M256 -192V0',gold,6)+path('M0 0H256',mint,5)+
   path('M238 0v-18h18',paper,3)+'</g>')+
  path('M45 259H91A46 46 0 0 0 81.8 231.4Z',violet,2,violet)+
  text(43,294,'A',violet)+
  show(.4,text(492,106,'3 m ÷ 5 m',paper,31))+
  show(1.08,text(442,152,'×2',gold,29)+text(542,152,'×2',sky,29))+
  '<g class="swapSmall">'+text(120,181,'5',sky,28)+text(193,232,'3',gold,28)+'</g>'+
  show(4.04,path('M173 163V259','#96afce',3)+
   text(151,143,'10 m',sky,29)+text(344,177,'6 m',gold,29)+
   text(492,201,'6 m ÷ 10 m',paper,31))+
  show(5.25,text(492,260,'6/10 = 3/5',gold,33))+
  finish('Same angle A · same sine')
}

function spin(){
 // Rotate the diagram about the midpoint of the ramp. Counter-rotate
 // the writing about each anchor to keep the numbers upright.
 const mark=(x,y,value,c,dx=0,dy=10)=>at(x,y,'<g class="swapUpright">'+text(dx,dy,value,c,29)+'</g>')
 return at(188,173,'<g class="swapSpin">'+
   path('M-100 75L100 -75',sky,6)+path('M100 -75V75',gold,8)+path('M-100 75H100',mint,6)+
   path('M80 75V55H100',paper,3)+
   path('M-100 75H-56A44 44 0 0 0 -64.8 48.6Z',violet,2,violet)+
   mark(-100,75,'A',violet,-26)+mark(100,-75,'B',paper,26)+mark(100,75,'C',paper,0,34)+
   mark(0,105,'4',mint)+mark(132,0,'3',gold)+mark(-18,-24,'5',sky)+'</g>')+
  text(493,78,'Quarter turn',paper,32)+
  show(1,text(493,142,'Watch A',violet,31))+
  show(4.45,text(493,206,'Still across',paper,30)+text(493,244,'from A',paper,30))+
  show(6.24,text(493,301,'3 m side',gold,33))
}

export function swapMotion(i){
 return ({4:pieces,5:rulers,6:double,7:spin})[i]?.()??''
}
