// The same wheel illustrates two independent questions about contact with the road.
const mint='#63ebbf',gold='#ffce71',rose='#ff8b89',violet='#b5a2ff',white='#f4f7ff',muted='#8ca2c4',ink='#101b31'
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const label=(x,y,value,c=white,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}" stroke="${ink}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${value}</text>`
const dot=(x,y,r,c=white)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,u,v,c,width=4,attr='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${width}" ${attr}/>`
const show=(delay,s)=>`<g class="angleFade" style="--delay:${delay}s">${s}</g>`
const draw='class="draw" pathLength="1"',dash='stroke-dasharray="7 8"'
const square=(x,y)=>`<path d="M${x} ${y-18}h18v18" fill="none" stroke="${white}" stroke-width="3"/>`
function wheel(x,y,r){
 const spokes=repeat(12,i=>`<g transform="rotate(${30*i})">
  ${line(-8,0,0,-83,'#8ba9cd',2.5)+line(8,0,0,-83,'#526789',2)}
  <path d="M-9 -94l9 5 9 -5" fill="none" stroke="#416282" stroke-width="4"/>
 </g>`)
 return `<circle data-tyre="" cx="${x}" cy="${y}" r="${r}" fill="#233858" stroke="${white}" stroke-width="3"/>
  <g transform="translate(${x} ${y}) scale(${r/100})">
   <circle r="90" fill="#11243c" stroke="#0a1428" stroke-width="13"/>
   <circle r="82" fill="none" stroke="${mint}" stroke-width="5"/>
   ${spokes+dot(0,0,16,ink)+dot(0,0,12,white)+dot(0,0,7,'#405371')}
  </g>`
}
function road(y){
 return `<path d="M0 ${y}H640v35H0Z" fill="#243a57"/>`+
  line(0,y,640,y,muted,4)+line(0,y+23,640,y+23,'#526783',4,'stroke-dasharray="28 25"')
}
function wheelThread(){
 return road(274)+wheel(180,152,122)+line(180,152,180,274,gold,6,draw)+
  dot(180,152,8)+label(153,149,'O')+dot(180,274,9,gold)+label(180,328,'T',gold,32)+
  label(471,101,'Radius',white,31)+label(471,157,'4 cm',mint,40)+
  show(1.15,label(471,220,'Shortest path?',gold,31))
}

// The end moves on the road. A shear keeps the other end fixed at O.
function slideThread(key,previous){
 const offsets={left:-3,touch:0,right:3}
 const d=offsets[key],old=offsets[previous]??0,x=180+26*d
 const length=Math.hypot(4,d),c=d?gold:mint
 const detail=d?'Q is 3 cm to the right of T. The thread reaches the rim and still has another centimetre to go. A mirror image of the left side gives the same length.':
  'At T, the thread stops exactly at the rim. It uses just the radius, 4 cm. Can moving along the road in either direction ever use less?'
 const graphic=road(253)+wheel(180,149,104)+line(180,149,180,253,mint,5,dash)+
  label(152,144,'O')+dot(180,253,8,mint)+label(180,303,'T',mint)+
  label(467,66,'Radius · 4 cm',mint)+line(376,95,556,95,mint,11)+line(556,102,556,200,muted,3,dash)+label(471,157,'Thread',white)+
  `<g class="slideThread" style="--thread-x:${d};--old:${old};--end:${d};--length:${length}">
    <g class="threadRay">${line(180,149,x,253,c,6,'data-spoke=""')}</g>
    <g class="threadTip">${dot(x,253,9,c)}</g>
    <g class="threadGauge">${line(376,186,376+45*length,186,c,11)}</g>
   </g>`+dot(180,149,8)+show(1.15,(d?label(x,303,'Q',c):'')+
    label(481,237,length+' cm',c,36)+label(467,316,d?'3 cm '+key:'At T',white,28))
 return {graphic,detail,feedback:(d?'3 cm '+key+' of T':'At T')+' · '+length+' cm of thread'}
}
function closestRoute(){
 return `<circle cx="180" cy="149" r="104" fill="#193053" stroke="${violet}" stroke-width="5"/>`+
  line(12,253,628,253,muted,4)+line(180,149,180,253,mint,6,draw)+
  line(180,149,258,253,gold,5,draw)+dot(180,149,8)+label(152,144,'O')+
  dot(180,253,8,mint)+label(180,294,'T',mint)+dot(258,253,8,gold)+label(258,294,'Q',gold)+
  label(467,67,'OT = 4 cm',mint,33)+label(467,122,'OQ > OT',gold,33)+
  show(1.45,square(180,253)+label(467,197,'Shortest at T',white,30)+
   label(134,228,'90°',mint,29))+show(2.3,label(320,342,'Radius ⟂ tangent at T',mint,31))
}
function mirrorTrial(key){
 const x=155+23*Number(key),ok=key==='12',c=ok?mint:rose
 const hints={8:'Subtracting 5 from 13 would work on one straight line. Here the two legs meet at 90°.',
  12:'Yes! The 5 cm radius and 12 cm shelf distance give a 13 cm diagonal.',
  13:'The 13 cm goes diagonally to the dot. Laying it flat takes you 1 cm past the dot.'}
 const mirror=`<circle cx="155" cy="144" r="115" stroke="${mint}" stroke-width="5" fill="#204862"/>
  <path d="M79 124L134 69M85 148L161 72" stroke="#47789b" stroke-linecap="round" stroke-width="12"/>`
 const trial=key?line(155,144,x,259,c,5,'data-spoke=""')+line(155,259,x,259,c,6)+dot(x,259,8,c):''
 const graphic=mirror+line(10,259,629,259,muted,5)+line(155,144,155,259,violet,6)+
  dot(155,144,7)+label(180,127,'O')+label(101,214,'5 cm',violet,29)+
  line(155,144,431,259,gold,5,draw)+label(382,186,'13 cm',gold,32)+
  trial+dot(155,259,8)+label(155,304,'T')+dot(431,259,10,gold)+label(481,241,'Dot',gold,29)+
  label(303,321,key?key+' cm':'How far?',key?c:white,33)+(key?square(155,259):'')
 return {graphic,ok,feedback:key?key+' cm · '+hints[key]:''}
}
export function roadScene(step,key,previous){
 if(step===0)return {graphic:wheelThread()}
 if(step===1)return slideThread(key??'left',previous)
 if(step===2)return {graphic:closestRoute()}
 return mirrorTrial(key)
}

// The tyre mark rotates from six o'clock. Along the road, travel = radius × angle in radians.
function paintPrint(x){
 return `<g transform="translate(${x} 0)">
  <ellipse cy="207" rx="16" ry="6" fill="${gold}"/>
  ${dot(-19,203,3,gold)+dot(13,214,3,gold)}
 </g>`
}
function stampedTyre(){
 return road(269)+wheel(162,151,118)+line(44,151,280,151,mint,6,draw)+
  label(162,127,'70 cm',mint,32)+dot(162,269,11,gold)+
  show(.65,line(180,265,323,224,gold,3)+label(427,231,'Wet paint',gold,30))+
  label(460,92,'One turn',white,34)+label(460,147,'How far?',mint,34)
}
function rollFraction(key){
 const f={quarter:.25,half:.5,full:1}[key],name={quarter:'¼ turn',half:'½ turn',full:'1 turn'}[key]
 const trip=f*140*Math.PI,duration=1+2.8*f,length=70*f+'π cm'
 const detail=f===1?'Back on the road! The dot stamps a second time. The gap between prints is the whole length around the tyre, called the circumference. Your bike just became a tape measure.':
  'The dot is at the top, halfway through its trip around the wheel. Half the rim has touched the road. That covers half the distance of a full turn.'
 const motion=`<g style="--trip:${trip}px;--spin:${360*f}deg;--time:${duration}s;--part:${f}">
   <g class="rollTrail">${line(92,198,92+trip,198,mint,7,'data-track=""')}</g>
   <g class="rollAlong"><g class="rollWheel">
    ${wheel(92,128,70)}
   </g>
   <circle class="rolledArc" cx="92" cy="128" r="70" fill="none" transform="rotate(90 92 128)" pathLength="1" stroke="${mint}" stroke-width="7"/>
   <g class="rollWheel">
    ${line(92,128,92,198,gold,5)+dot(92,198,12,ink)}
    <circle data-paint="" cx="92" cy="198" r="9" fill="${gold}"/>
   </g></g>
  </g>`
 const scale=repeat(5,i=>line(92+35*Math.PI*i,241,92+35*Math.PI*i,259,muted,3))
 const graphic=road(198)+label(320,37,name,white,31)+paintPrint(92)+
  line(92,250,92+140*Math.PI,250,muted,3)+scale+motion+
  show(duration+.25,(f===1?paintPrint(92+trip):'')+line(92,250,92+trip,250,mint,6)+
   dot(92+trip,250,8,mint)+label(320,317,length+' ≈ '+Math.round(70*f*Math.PI)+' cm',mint,34))
 return {graphic,detail,feedback:name+' · '+length+' along the road'}
}
function measureRim(){
 // The comparison bars and the full rim share one scale.
 const d=166,end=55+Math.PI*d
 const bars=repeat(3,i=>{
  const x=55+i*d
  return show(.55+.6*i,line(x,190,x+d,190,mint,14)+line(x,171,x,209,white,3)+label(x+d/2,247,'70 cm',mint,30))
 })
 return label(320,55,'One whole rim',gold,34)+line(55,99,end,99,gold,10,draw)+
  line(55,99,55,190,muted,3,dash)+line(end,99,end,190,muted,3,dash)+bars+
  show(2.35,line(55+3*d,190,end,190,gold,14)+line(55+3*d,171,55+3*d,209,white,3)+
   line(end,171,end,209,white,3)+label(492,155,'A little more',gold,27))+
  show(2.9,label(320,323,'π × 70 cm ≈ 220 cm',white,33))
}
function robotTurns(key){
 const n=Number(key??0),ok=n===3,c=ok?mint:rose
 const name=n===1.5?'1½ turns':n+' turns'
 const hints={1.5:'That only covers half. The 20 cm is the whole diameter. Doubling it again makes each turn look too long.',
  3:'Yes! Three lengths of 20π cm land exactly on the target.',
  6:'Twice as far as needed. The radius is 10 cm, so a whole turn covers 2 × π × 10 cm.'}
 const ticks=(x,y,count)=>repeat(count+1,i=>line(x+i*90,y-12,x+i*90,y+12,white,3))
 const graphic=label(320,44,'Wheel diameter · 20 cm',white,30)+
  label(185,112,'Target · 60π cm',gold,30)+line(50,143,320,143,gold,10,draw)+
  line(320,131,320,264,gold,3,dash)+dot(320,143,8,gold)+
  line(50,143,50,247,muted,3,dash)+line(50,247,590,247,muted,3,dash)+
  (key?label(320,211,name,c,29)+line(50,247,50+n*90,247,c,10,'data-track=""')+
    ticks(50,247,Math.floor(n))+dot(50+n*90,247,7,c)+label(320,322,'Travel · '+20*n+'π cm',c,32):
    label(320,319,'Travel = ?',white,32))
 return {graphic,ok,feedback:key?name+' · '+hints[n]:''}
}
export function rollScene(step,key){
 if(step===0)return {graphic:stampedTyre()}
 if(step===1)return rollFraction(key??'quarter')
 if(step===2)return {graphic:measureRim()}
 return robotTurns(key)
}
