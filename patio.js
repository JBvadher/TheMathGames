// Completing a square and measuring distances from a line of symmetry.
const mint='#66edc2',gold='#ffd071',ice='#edf6ff',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const dot=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`

const blue='#82d7ff',rose='#ffa191'
const signed=n=>String(n).replace('-','−')

const border='stroke="#122844" stroke-width="3"'
function paved(x,y,size,colour,caption){
 return box(x,y,size,size,colour,4,border)+text(x+size/2,y+size/2+11,caption,ink,33)
}
function patioStart(){
 return text(320,42,'What goes in the corner?',ice,32)+
  paved(84,94,102,mint,'x²')+
  text(133,82,'x',muted,28)+text(58,154,'x',muted,28)+
  appear(.45,box(186,94,68,102,gold,4,border)+box(84,196,102,136,gold,4,border))+
  appear(1.3,box(187,197,66,134,slate,4,'stroke="#adc4de" stroke-width="3" stroke-dasharray="7 6"')+text(220,279,'?',ice,42))+
  text(460,108,'Original square',mint,28)+text(460,150,'+ two strips',gold,30)+
  appear(1.55,text(460,216,'x² + 6x',ice,38)+text(460,278,'= 27 m²',ice,38))
}
function split(key,previous){
 const a=Number(key??1),b=6-a,old=Number(previous??a),delay=old===a?.25:1.98
 const label=a+' + '+b,area='Gap · '+a*b+' m²'
 const size=34,side=3*size,x=52,y=57,corner=x+side,base=y+side
 const piece=(name,x,y,w,h,sx,sy,c)=>box(x,y,w,h,c,0,
  `data-strip="${name}" class="patioStrip" style="--sx:${sx};--sy:${sy}" ${border}`)
 const sx=old/a,sy=(6-old)/b
 const graphic=paved(x,y,side,mint,'x²')+
  piece('right',corner,y,a*size,side,sx,1,gold)+
  piece('below',x,base,side,b*size,1,sy,gold)+
  piece('gap',corner,base,a*size,b*size,sx,sy,'#355171')+
  appear(delay,text(corner+size*a/2,y-14,a+' m',gold,26)+text(x+side/2,base+size*b/2+10,b+' m',ink,27)+
   text(corner+size*a/2,base+size*b/2+10,'?',ice,31))+
  text(450,54,label+' = 6',gold,34)+text(450,122,'Paved · 27 m²',mint,30)+
  appear(delay,text(450,180,area,ice,32)+text(450,246,'Filled · '+(27+a*b)+' m²',ice,29)+
   text(450,309,a===b?'Square!':'Unequal sides',a===b?mint:rose,31))
 const detail=a===2?'A 2 by 4 corner takes 8 m². Filling it makes a rectangle. One outside edge is x + 2 and the other is x + 4. How could you make them match?':
  'Now both sides gain 3 m. The 3 by 3 gap needs 9 m². Fill it and we have 36 m² in a perfect square. Can you find the old side before we do the algebra?'
 return {graphic,detail,feedback:label+' · '+area}
}
function complete(){
 return text(320,43,'Add the same area to both sides',ice,30)+
  paved(39,92,118,mint,'x²')+
  box(157,92,118,118,gold,4,border)+text(216,162,'3x',ink,32)+
  box(39,210,118,118,gold,4,border)+text(98,280,'3x',ink,32)+
  box(157,210,118,118,slate,4,border)+
  '<g class="cornerPiece">'+paved(157,210,118,blue,'9')+'</g>'+
  text(394,108,'x² + 6x',ice,30)+text(493,108,'=',ice,31)+text(556,108,'27',ice,31)+
  appear(1.95,text(394,166,'+ 9',blue,32)+text(556,166,'+ 9',blue,32)+path('M317 185H601',muted,3))+
  appear(2.68,text(459,240,'(x + 3)² = 36',ice,31))+appear(3.6,text(459,307,'x = 3 m',mint,34))
}
function oldSide(key){
 const title=key?'Pick · '+signed(key)+' m':'Find the original side'
 const hint={'6':'That’s the side after filling the gap. How much of that length belongs to the strip?',
  '2':'Yes! Take the 4 m strip off the 6 m side. The original square is 2 m across.',
  '-10':'That solves the equation, but we can’t cut a negative length. Try the positive square root of 36.'}
 const graphic=text(320,38,title,ice,33)+paved(54,93,80,mint,'x²')+
  box(134,93,160,80,gold,4,border)+box(54,173,80,160,gold,4,border)+
  text(94,81,'x',mint,26)+text(214,81,'4 m',gold,26)+text(94,266,'4 m',ink,26)+
  appear(.64,box(134,173,160,160,slate,4,border)+text(214,264,'16 m²',blue,33))+
  text(463,123,'x² + 8x = 20',ice,31)+appear(1.14,text(463,209,'20 + 16 = 36',blue,30))+
  appear(1.85,text(463,291,'x + 4 = ?',mint,34))
 return {graphic,ok:key==='2',feedback:key?title+' · '+hint[key]:''}
}
export function patioScene(step,key,previous){
 if(step===0)return {graphic:patioStart()}
 if(step===1)return split(key,previous)
 if(step===2)return {graphic:complete()}
 return oldSide(key)
}

// The two ground positions are 2 ± √8. The nozzle is at x = 0.
// Each Bézier segment uses the tangent at its start and a linear x scale.
const px=x=>150+86*x,py=h=>268-24*h
const ground=2+Math.sqrt(8)
function sprayPath(intro){
 const stream=path(`M150 172Q${px(ground/2)} ${py(4+2*ground)} ${px(ground)} 268`,blue,7,'none','data-stream=""')
 const left=2-Math.sqrt(8)
 const continuation=path(`M150 172Q${px(left/2)} ${py(4+2*left)} ${px(left)} 268`,muted,4,'none','data-back="" stroke-dasharray="6 9"')
 const marks=path('M45 268H600',muted,5)+
  box(137,172,26,96,'#526982',4)+box(128,168,44,13,muted,4)+
  text(150,302,'0',ice,27)+text(599,249,'x',muted,26)+
  path('M322 80V268',muted,2,'none','stroke-dasharray="5 8"')+text(322,302,'2',muted,27)
 if(intro)return text(320,40,'h = 8 − (x − 2)²',ice,33)+marks+text(83,176,'4 m',gold,28)+
  stream.replace('data-stream=""','data-stream="" class="draw" pathLength="1"')+
  appear(1.43,text(px(ground),302,'?',gold,32)+text(320,345,'Exact distance from 0?',ice,30))
 return marks+continuation+stream
}
function lift(key,previous){
 const h=Number(key??0),from=Number(previous??h),span=Math.sqrt(8-h),moving=h!==from
 const count=h===4?2:1,word=count===1?'1 contact':'2 contacts',label=h+' m'
 const line=path(`M43 ${py(h)}H598`,gold,4,'none','data-beam=""')
 const dotStyle=`stroke="${ink}" stroke-width="3"`
 const right=dot(px(2+span),py(h),11,mint,`class="nearRight" data-hit="${2+span}" ${dotStyle}`)
 const left=dot(px(2-span),py(h),11,h===0?ink:mint,
  `class="nearLeft" ${h===4?'data-hit="0"':h===8?'opacity="0"':''} stroke="${h===0?rose:ink}" stroke-width="4"`)
 const title='Line at '+label
 const caption=h===0?'Right of 0 only':h===4?'x = 0 and 4':'x = 2 once'
 const graphic=sprayPath(false)+
  `<g class="levelBeam" style="--start:${from};--stop:${h};--radius:${span*86}px">${line+left+right}</g>`+
  appear(moving?2.32:.38,text(320,39,title+' · '+word,ice,32)+text(320,345,caption,mint,30))
 const detail=h===4?'The line meets the water at x = 0 and again at x = 4. The nozzle counts too! At this height (x − 2)² = 4, so x − 2 can be −2 or 2.':
  'The two contacts merge at the top. At 8 m we need (x − 2)² = 0. Only x = 2 works. The same root occurs twice, but there is just one place to get wet.'
 return {graphic,detail,feedback:label+' · '+word+' · '+caption}
}
function squareRoot(){
 return text(320,41,'The square inside 32',ice,34)+
  many(2,i=>appear(.54*i,many(16,j=>box(147+i*200+(j%4)*37,68+Math.floor(j/4)*37,34,34,i?blue:mint,4))))+
  text(320,151,'+',ice,33)+appear(1.2,text(320,261,'32 = 16 × 2',ice,32))+
  appear(2.12,text(320,327,'√32 = √16 × √2 = 4√2',gold,35))
}
function spanQuestion(key){
 const labels={half:'2√3 m',full:'4√3 m',right:'3 + 2√3 m'}
 const title=key?'Pick · '+labels[key]:'h = 12 − (x − 3)²'
 const hints={half:'That’s the distance from the centre to one foot. There is an equal stretch on the other side.',
  full:'Yes! Each half is 2√3 m. The two halves together measure 4√3 m.',
  right:'That is the right foot’s position from the sign. The left foot is a little to the left of zero. Include that bit too!'}
 const d=72*Math.sqrt(12),left=320-d,right=320+d,sign=104
 const guide=path('M320 78V267',muted,3,'none','stroke-dasharray="8 7"')+text(320,304,'3',muted,28)+
  path('M104 256V279',ice,4)+box(85,277,38,34,slate,6)+text(104,304,'0',ice,26)
 const arch=path(`M${left} 267Q320 -117 ${right} 267`,gold,12,'none','data-stone="" class="draw" pathLength="1"')
 const [a,b]=key==='half'?[320,right]:key==='right'?[sign,right]:[left,right]
 return {graphic:text(320,40,title,ice,33)+path('M40 267H600',muted,4)+arch+guide+
  appear(1.4,text(222,183,'2√3',mint,30)+text(418,183,'2√3',mint,30))+
  appear(2,path(`M${a} 320v16H${b}v-16`,key&&key!=='full'?rose:mint,5,'none','data-width=""')+
   (!key?box(209,205,222,54,ink,9)+text(320,243,'Full width?',ice,31):'')),ok:key==='full',feedback:key?title+' · '+hints[key]:''}
}
export function sprayScene(step,key,previous){
 if(step===0)return {graphic:sprayPath(true)}
 if(step===1)return lift(key,previous)
 if(step===2)return {graphic:squareRoot()}
 return spanQuestion(key)
}
