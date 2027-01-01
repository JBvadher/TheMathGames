// 8.5. Colours belong to physical sides, even after the reference angle changes.
const sky='#90d6ff',gold='#ffd276',mint='#71efc7',rose='#ffa194',paper='#f4f8ff',ink='#10213a',dim='#294463',purple='#d4baff'
const text=(x,y,label,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${label}</text>`
const path=(d,c,w=5,extra='')=>`<path d="${d}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" fill="none" ${extra}/>`
const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}"/>`
const show=(time,body)=>`<g class="angleFade" style="--delay:${time}s">${body}</g>`
const trace=(d,c,time,w=7)=>path(d,c,w,`class="draw" pathLength="1" style="--delay:${time}s"`)
const final=(msg,time=5.7,c=gold)=>show(time,text(320,335,msg,c,32))
const note=(y,s,c=paper,size=30)=>text(512,y,s,c,size)
const arcA=path('M108 217A65 65 0 0 1 121 256',purple,5)
const arcB=path('M328 102A50 50 0 0 1 288 82',purple,5)
const triangle=()=>
 '<path d="M56 256L328 52V256Z" fill="#1a3452"/>'+
 path('M308 256V236H328',paper,3)+path('M56 256H328',mint,6)+
 path('M328 256V52',gold,6)+path('M56 256L328 52',sky,7)+
 text(35,279,'A')+text(328,35,'B')+text(352,285,'C')+
 text(192,295,'4 m',mint)+text(377,166,'3 m',gold)
const length=()=>text(165,143,'5 m',sky)
function car(){
 // The wheels touch AB. Move along the local x axis, then rotate the track.
 return triangle()+trace('M56 256L328 52',sky,.25,9)+
  '<g transform="translate(56 256) rotate(-36.86989765)"><g class="swapCar">'+
  '<path d="M-37 -13V-31L-23 -33L-13 -49H11L26 -33L38 -30V-13Z" fill="#ffa194"/>'+
  '<path d="M-15 -34L-9 -44H8L17 -34Z" fill="#294463"/>'+
  [-22,22].map(x=>`<circle cx="${x}" cy="-10" r="10" fill="${ink}" stroke="${paper}" stroke-width="3"/>`).join('')+
  '</g></g>'+show(3.65,length())+note(74,'Square at C')+
  show(1.1,note(135,'Across from C',paper,27))+
  show(2.25,note(193,'Ramp AB',sky)+note(237,'5 m',sky,36))+
  final('AB is the hypotenuse',4.2,sky)
}
function mark(top){
 return '<circle class="swapSpot" cx="'+(top?328:56)+'" cy="'+(top?52:256)+'" r="13" fill="'+purple+'" stroke="'+ink+'" stroke-width="3"/>'+
  (top?arcB:arcA)
}
const calculation=top=>(top?'cos B':'sin A')+' = 3 ÷ 5 = 3/5'
function beam(top){
 const light=top?trace('M328 52V256',gold,.65,10):
  '<path class="swapTorch" d="M56 256L328 65V242Z" fill="#ffd276" opacity=".19"/>'+
  trace('M56 256L328 154',gold,.55,3)+trace('M328 52V256',gold,1.84,10)
 return triangle()+length()+light+mark(top)+note(71,top?'At B':'At A',purple,35)+
  show(.65,note(123,top?'Set 5 m aside':'Look across',paper,27))+
  show(2.55,note(197,top?'Adjacent':'Opposite',gold)+note(240,'3 m',gold,36))+
  final(calculation(top),4.15)
}
function proof(){
 return triangle()+length()+show(.4,arcA)+show(2.5,arcB)+
  trace('M328 256V52',gold,1,10)+
  show(.55,note(73,'Opposite A',gold,28)+note(117,'sin A = 3/5'))+
  show(2.7,note(193,'Adjacent to B',gold,27)+note(237,'cos B = 3/5'))+
  final('Same rise · same ramp',4.75)
}
function otherLeg(){
 return triangle()+length()+show(.5,arcB)+trace('M328 52L192 256',mint,1,3)+
  trace('M328 256H56',mint,2.25,10)+show(3.95,arcA)+
  show(1.1,note(69,'Opposite B',mint,28)+note(114,'sin B = 4/5'))+
  show(4.1,note(191,'Adjacent to A',mint,27)+note(236,'cos A = 4/5'))+
  final('Both use the 4 m floor',6.2,mint)
}
function trap(){
 const bar=(y,n,label,c,t)=>show(t,text(128,y+10,label,c,31)+
  path('M252 '+y+'h300',dim,28)+trace('M252 '+y+'h'+(n*60),c,t,24)+
  [1,2,3,4].map(k=>path('M'+(252+60*k)+' '+(y-15)+'v30',ink,4)).join(''))
 return text(320,50,'Stay at A · do they match?',paper,33)+'<g class="swapBar">'+
  bar(115,3,'sin A = 3/5',gold,.6)+bar(200,4,'cos A = 4/5',mint,2.4)+'</g>'+
  show(4.2,path('M432 227v12h60v-12',rose,4)+text(320,281,'One fifth apart',rose,30))+
  final('Switch corners · sin A = cos B')
}
function card(){
 return text(320,44,'B is what’s left of 90°',paper,32)+
  show(.7,text(320,97,'B = 90° − A',purple,34))+
  box(50,136,540,117,dim)+text(489,211,'= 3/5',gold,42)+
  '<g class="swapFront">'+box(50,136,340,117,sky)+text(220,210,'sin A',ink,42)+'</g>'+
  '<g class="swapBack">'+box(50,136,340,117,purple)+text(220,209,'cos (90° − A)',ink,36)+'</g>'+
  final('sin A = cos (90° − A)',5.1)
}
export const swapViews={1:car,2:()=>beam(false),3:()=>beam(true),8:otherLeg,9:trap,10:card}

function transfer(key){
 const pick={
  '12/13':['sin Q','The 12 m side is across from Q. Set the 13 m string aside. Which leg touches Q?'],
  '5/12':['12 m or 13 m?','You found the 5 m side. Cosine divides by the side across from the square corner. That’s the string.'],
  '5/13':['cos Q','Exactly! The 5 m side was opposite P. Now it’s beside Q. Same side, new job.']
 }[key]
 const ok=key==='5/13',c=ok?mint:rose
 // P at the kite, Q at the anchor. Each metre spans 20 drawing units.
 const graphic=path('M174 58V298',key==='12/13'||key==='5/12'?rose:paper,6)+
  path('M174 298H274',key==='12/13'?paper:gold,7)+path('M174 58L274 298',sky,6)+
  path('M174 280H192V298',paper,3)+
  '<path d="M174 12L196 31L174 58L152 31Z" fill="#ffd276"/><path d="M174 12L196 31L174 58Z" fill="#ffa194"/>'+
  text(134,52,'P')+text(304,310,'Q')+text(149,316,'R')+
  text(104,187,'12 m')+text(224,340,'5 m',gold)+text(285,166,'13 m',sky)+
  trace('M224 298A50 50 0 0 1 254.769 251.846',purple,.45,5)+
  note(73,'sin P = 5/13')+note(128,'cos Q = ?',purple,34)+
  (pick?show(.2,note(207,'Pick · '+key,c,32)+note(264,pick[0],c,29)):show(1.25,note(225,'Start at Q',gold)))
 return {graphic,ok,feedback:pick?'Pick · '+key+' · '+pick[1]:''}
}
export function swapScene(step,key){
 if(step===0)return {graphic:car()}
 if(step===2)return {graphic:proof()}
 if(step===3)return transfer(key)
 const top=key==='B'
 return {graphic:beam(top),
  feedback:calculation(top)+(top?' · The rise touches B.':' · The rise is across from A.'),
  detail:'At B, the ramp and the rise both touch you. Set aside the ramp, the longest side. The 3 m rise is the leg beside you. That’s the adjacent leg. Cosine divides it by the 5 m ramp.'}
}
