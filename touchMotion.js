// 10.2 · The same five-centimetre radius in each drawing.
const mint='#71efc7',gold='#ffd276',violet='#d4baff',sky='#90d6ff',paper='#f4f8ff',ink='#10213a'
const text=(x,y,v,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${c}">${v}</text>`
const path=(d,c,w=4,extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`
const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${mint}" stroke-width="5" fill="#173441"/>`
const dot=(x,y,c=paper,cls='')=>`<circle class="${cls}" cx="${x}" cy="${y}" r="9" fill="${c}" stroke="${ink}" stroke-width="3"/>`
const show=(t,body)=>`<g class="angleFade" style="--delay:${t}s">${body}</g>`
const trace=(d,c,t,w=5)=>path(d,c,w,`class="draw" pathLength="1" style="--delay:${t}s"`)
const end=words=>show(6.25,text(320,337,words,gold,31))

function chord(){
 // In 22 drawing units per cm, the right triangle has legs 66 and 88.
 return text(320,37,'Chord · join the two rim points',paper,31)+
  ring(164,184,110)+path('M22 118H306',gold,3)+
  trace('M164 184V118',violet,.3)+show(.82,path('M164 133h15v-15',paper,3)+text(138,164,'3',violet))+
  trace('M164 184L252 118',mint,1.2)+show(1.7,text(229,178,'5',mint)+text(462,106,'Radius = 5 cm',mint,29))+
  trace('M164 118H252',gold,1.9,8)+
  show(2.1,text(462,156,'Half the chord',paper,30)+text(462,202,'√(5² − 3²) = √16',paper,30))+
  show(3.75,text(462,254,'= 4 cm',gold,35)+text(218,74,'4',gold,27))+
  trace('M164 118H76',gold,4.6,8)+show(5.36,text(110,74,'4',gold,27))+
  dot(76,118)+dot(252,118)+dot(164,184)+text(164,224,'O')+end('Whole chord = 4 + 4 = 8 cm')
}

function merge(){
 // Left is a reference. On the right the contact points move on a circle of radius 100.
 return text(320,39,'Watch the two points meet',paper,33)+
  ring(159,175,100)+path('M24 95H294',gold,5)+path('M159 175V95',violet,5)+
  dot(99,95)+dot(219,95)+dot(159,175)+text(121,155,'4 cm',violet,27)+
  show(.9,text(196,136,'3',gold,27)+text(159,224,'Each half',paper,27)+text(159,255,'3 cm',gold,27))+
  ring(481,175,100)+
  '<g class="touchMerge">'+
   path('M481 175V75',violet,5,'class="touchHeight"')+
   '<g class="touchRail">'+path('M346 75H616',gold,5)+
   dot(481,75,paper,'touchLeft')+dot(481,75,paper,'touchRight')+'</g></g>'+
  dot(481,175)+show(4.98,text(441,151,'5 cm',violet,27)+text(481,224,'Each half',paper,27)+text(481,255,'0 cm',gold,27))+
  end('At 5 cm, just one touch')
}

function shortest(){
 // Compare straight and sloping paths laid out against the same starting mark.
 const bar=(y,w,c,t)=>trace('M378 '+y+'h'+w,c,t,10)
 return text(374,40,'Which route is shortest?',paper,32)+
  ring(164,184,110)+path('M20 74H308',gold,6)+dot(54,74,sky)+dot(274,74,sky)+
  trace('M164 184L54 74',sky,.22,4)+trace('M164 184L274 74',sky,.95,4)+
  show(.67,text(476,95,'Sloping paths',sky,29))+
  bar(123,110*Math.SQRT2,sky,.88)+bar(154,110*Math.SQRT2,sky,1.58)+
  trace('M164 184V74',violet,2.7,6)+dot(164,184)+text(164,225,'O')+dot(164,74,gold)+text(141,62,'T',gold,27)+
  show(3.67,path('M164 93h19V74',paper,3)+text(478,214,'Straight to T',violet,29))+
  bar(245,110,violet,3.76)+show(4.96,text(543,255,'5 cm',violet,28)+path('M488 109V179M488 228V258',paper,2,'stroke-dasharray="6 8"'))+
  end('OT meets the tangent at 90°')
}

function diagonal(){
 // A shear through O keeps the free end of the diagonal on the horizontal tangent.
 return ring(164,187,120)+path('M18 67H309',gold,6)+path('M164 187V67',violet,6)+
  path('M164 86h19V67',paper,3)+text(117,142,'5 cm',violet,28)+
  text(146,45,'T',gold)+dot(164,67,gold)+text(143,220,'O')+
  '<g class="touchSlide">'+path('M164 187V67',sky,5,'class="touchDiagonal"')+
   dot(164,67,sky,'touchQ')+'</g>'+dot(164,187)+
  show(2.36,text(250,45,'Q',sky)+text(472,66,'TQ = 3 cm',gold,31))+
  show(3.22,text(472,133,'OQ² = 5² + 3²',paper,31))+
  show(4.25,text(472,188,'= 34 cm²',paper,31))+
  show(5.12,text(472,251,'OQ = √34 cm',sky,32))+
  show(6.25,text(365,342,'√34 cm ≈ 5.83 cm > 5 cm',gold,31))
}

export function touchMotion(i){
 return ({3:chord,4:merge,5:shortest,6:diagonal})[i]?.()??''
}
