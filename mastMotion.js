// 9.9 · the ground stretches on either side of a vertical 18 m mast.
const gold='#ffd276',mint='#71efc7',sky='#90d6ff',paper='#f4f8ff',ink='#10213a',violet='#d4baff'
const text=(x,y,value,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${value}</text>`
const path=(d,c,w=4,extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`
const show=(time,body)=>`<g class="angleFade" style="--delay:${time}s">${body}</g>`
const trace=(d,c,time,w=4)=>path(d,c,w,`class="draw" pathLength="1" style="--delay:${time}s"`)
const end=(msg,c=paper)=>show(6.3,text(320,337,msg,c,32))

function square(){
 // Swing a copy of the height onto the ground around the mast foot.
 return text(320,42,'Left camera · half a square',paper,33)+
  '<path d="M50 265L248 67V265Z" fill="#203754"/>'+
  path('M50 265H248',gold,5)+path('M248 265V67',violet,7)+
  path('M228 265v-20h20',paper,3)+path('M50 265L248 67',sky)+
  text(298,176,'18 m',violet)+
  '<g class="mastAngles">'+path('M98 265A48 48 0 0 0 83.941 231.059',gold,4)+text(143,243,'45°',gold,29)+
  show(.85,path('M248 115A48 48 0 0 1 214.059 100.941',gold)+text(207,166,'45°',gold,28))+'</g>'+
  show(.9,text(482,106,'90° − 45° = 45°',gold,29))+
  trace('M50 265V67H248',sky,1.85,3)+
  show(2.1,text(482,174,'Equal angles')+text(482,218,'Equal legs'))+
  '<g class="mastFold">'+path('M248 265V67',gold,8)+'</g>'+
  show(5.55,text(149,297,'18 m',gold))+
  end('Ground distance = height = 18 m',gold)
}

function tangent(){
 // The 216 px height and 216 / √3 px run share one scale.
 const x=135+216/Math.sqrt(3)
 return text(320,42,'Right camera · find the run',paper,33)+
  path('M135 277V61',violet,7)+text(77,172,'18 m',violet)+
  path('M135 257h20v20',paper,3)+path(`M135 277H${x}`,mint,6)+
  text((135+x)/2,310,'run',mint)+
  `<g transform="translate(${x} 277)"><g class="mastTilt">`+path('M0 0H-75',sky,5)+'</g></g>'+
  trace(`M${x} 277L135 61`,sky,1.72,5)+
  show(1.8,path(`M${x-43} 277a43 43 0 0 1 21.5 ${-43*Math.sqrt(3)/2}`,mint,4)+text(179,232,'60°',mint,28))+
  show(.5,text(452,99,'tan 60° = √3',sky,32))+
  show(2.55,text(452,158,'Tangent = rise ÷ run',paper,27))+
  show(3.85,text(452,213,'√3 = 18 ÷ run',violet,32))+
  show(5.2,text(452,268,'√3 × run = 18',paper,30))+
  show(6.3,text(435,332,'Run = 18 ÷ √3 metres',mint,32))
}

function simplify(){
 // Multiplying by one leaves the length unchanged.
 const fraction=(x,num,den,w,c)=>text(x,136,num,c,34)+path(`M${x-w/2} 152h${w}`,paper,3)+text(x,193,den,c,34)
 return text(320,41,'Right run in metres',paper,33)+
  fraction(69,'18','√3',72,mint)+
  show(.7,text(135,163,'×')+fraction(199,'√3','√3',72,gold))+
  show(1.7,text(199,83,'Equals 1',gold,27))+
  show(2.75,text(272,163,'=')+text(364,136,'18√3',mint,33)+path('M301 152h126',paper,3))+
  show(3.55,text(364,193,'3',gold,34)+text(320,256,'√3 × √3 = 3',gold,31))+
  show(5.12,text(468,163,'=')+text(548,163,'6√3',mint,35))+
  end('18 ÷ 3 = 6, so the run is 6√3 m',mint)
}

function ruler(){
 // 18 drawing units per metre. The last tick leaves a fraction of a metre.
 const a=64,m=a+18*18,b=m+18*6*Math.sqrt(3)
 const strip=(x,length,c,name)=>`<g class="${name}"><rect x="${x}" y="127" width="${length}" height="69" fill="${c}"/>`+
  Array.from({length:Math.floor(length/18)},(_,i)=>path(`M${x+18*i} 196v-${i%5?10:19}`,ink,2)).join('')+'</g>'
 return text(320,41,'Camera to camera · from above',paper,32)+
  path(`M${a} 125H${b}V198H${a}Z`,'#536982',3)+
  text(a,102,'45°',gold)+text(m,102,'Mast',violet)+text(b,102,'60°',mint)+
  strip(a,m-a,gold,'mastLeftStrip')+strip(m,b-m,mint,'mastRightStrip')+
  path(`M${a} 113V206M${b} 113V206`,paper,4)+path(`M${m} 113V206`,violet,5)+
  show(1.7,text((a+m)/2,168,'18 m',ink,34))+
  show(3.6,text((m+b)/2,168,'6√3 m',ink,32))+
  trace(`M${a} 215v17H${b}v-17`,paper,4.05,3)+
  show(5.32,text(320,284,'18 m + 6√3 m',paper,33))+
  end('About 28.4 m apart',mint)
}

export function mastMotion(i){
 return ({3:square,4:tangent,5:simplify,6:ruler})[i]?.()??''
}
