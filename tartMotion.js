// 11.8 · The two radii and the chord form an equilateral triangle.
const mint='#71efc7',gold='#ffd276',violet='#d4baff',sky='#90d6ff',paper='#f4f8ff'
const text=(x,y,v,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${c}">${v}</text>`
const path=(d,c,w=4,extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`
const show=(t,body)=>`<g class="angleFade" style="--delay:${t}s">${body}</g>`
const trace=(d,c,t,w=5)=>path(d,c,w,`class="draw" pathLength="1" style="--delay:${t}s"`)
const end=words=>show(6.25,text(320,337,words,gold,31))
const cx=176,top=58,r=234,half=r/2,y=top+half*Math.sqrt(3),left=cx-half,right=cx+half
const apex=`${cx} ${top}`,a=`${left} ${y}`,b=`${right} ${y}`,mid=`${cx} ${y}`
const base=`M${a}H${right}`,height=`M${apex}V${y}`
const square=()=>path(`M${cx} ${y-19}h19v19`,paper,3)

function chord(){
 const arc=`M${cx-22} ${top+22*Math.sqrt(3)}a44 44 0 0 0 44 0`
 const turn=16*Math.sqrt(3)
 return text(320,37,'What makes the cut 6 cm?',paper,32)+
  fill(`M${apex}L${a}H${right}Z`,'#173e48')+path(base,gold,4)+
  trace(`M${apex}L${a}`,mint,.12)+trace(`M${apex}L${b}`,mint,.12)+
  path(arc,sky,4)+text(cx,134,'60°',sky,29)+
  show(.93,text(76,155,'6 cm',mint,28)+text(276,155,'6 cm',mint,28))+
  show(1.45,text(467,93,'Equal radii',mint,30)+text(467,136,'Equal base angles',paper,28))+
  show(2.4,path(`M${left+32} ${y}a32 32 0 0 0 -16 ${-turn}M${right-32} ${y}a32 32 0 0 1 16 ${-turn}`,gold,4))+
  show(2.98,text(467,198,'180° − 60° = 120°',sky,30))+
  show(4.2,text(467,248,'120° ÷ 2 = 60°',gold,30))+
  show(4.76,text(123,242,'60°',gold,27)+text(229,242,'60°',gold,27))+
  trace(base,gold,4.9,7)+show(5.82,text(cx,295,'6 cm',gold))+
  end('Three equal angles · three equal sides')
}

function fold(){
 return text(320,38,'Fold the two halves together',paper,32)+
  fill(`M${apex}L${b}H${cx}Z`,'#183e46')+path(`M${apex}L${b}`,mint,5)+path(`M${mid}H${right}`,gold,6)+
  '<g class="tartFlap">'+fill(`M${apex}L${a}H${cx}Z`,'#315663')+
   path(`M${apex}L${a}`,mint,5)+path(`M${mid}H${left}`,gold,6)+'</g>'+
  path(height,violet,4,'stroke-dasharray="7 9"')+
  show(.25,text(467,103,'Line up the ends',mint,29))+
  show(2.5,text(467,157,'6 ÷ 2 = 3 cm',gold,32))+
  show(4.7,text(117,295,'3 cm',gold,28)+text(235,295,'3 cm',gold,28))+
  trace(height,violet,4.25)+show(5.55,square()+text(224,239,'90°',paper,27)+
   text(467,227,'Height',violet,32)+text(467,268,'along the fold',violet,28))+
  end('Height meets the base at 90°')
}

function pythagoras(){
 return text(320,37,'Find the height h',paper,33)+
  path(`M${apex}L${a}H${cx}`,'#69829c',3,'stroke-dasharray="6 10"')+
  fill(`M${apex}L${b}H${cx}Z`,'#183e46')+square()+
  trace(`M${apex}L${b}`,mint,.15)+show(.75,text(275,149,'6 cm',mint,28))+
  trace(`M${mid}H${right}`,gold,.9)+show(1.4,text(235,295,'3 cm',gold,28))+
  trace(height,violet,1.4)+show(1.8,text(148,185,'h',violet,35))+
  show(2.18,text(469,95,'h² + 3² = 6²',paper,32))+
  show(3.37,text(469,151,'h² = 36 − 9',paper,32))+
  show(4.4,text(469,208,'h² = 27',violet,32))+
  show(5.2,text(469,264,'√27 = √9 × √3',violet,30))+
  end('Height = 3√3 cm')
}

function double(){
 // Rotate a copy about the midpoint of its right side. Both pieces
 // share that side when the half turn ends.
 const x=124,bottom=244,side=176,tip=bottom-side*Math.sqrt(3)/2
 const shape=`M${x} ${tip}L${x-side/2} ${bottom}h${side}Z`
 return text(320,38,'Two copies make a parallelogram',paper,31)+
  fill(shape,'#173e48')+path(shape,mint,4)+
  `<g class="tartCopy" style="transform-origin:${x+side/4}px ${(tip+bottom)/2}px">`+
   fill(shape,'#294263')+path(shape,sky,4)+path(`M36 244H212`,gold,6)+'</g>'+
  path('M36 244H212',gold,6)+
  show(3.22,text(x,283,'6 cm',gold,30))+
  trace(`M${x} ${tip}V244`,violet,2.88,5)+show(4.15,path('M124 225h19v19',paper,3)+text(45,154,'3√3',violet,28)+
   path('M77 145L119 165M113 153L119 165L106 167',violet,3))+
  show(3.12,text(467,99,'Area of both',sky,29))+
  show(3.85,text(467,152,'6 × 3√3 = 18√3',paper,30))+
  show(4.82,text(467,215,'One triangle',mint,29))+
  show(5.57,text(467,266,'18√3 ÷ 2 = 9√3',paper,30))+
  end('Triangle area = 9√3 cm²')
}

export function tartMotion(i){
 return ({3:chord,4:fold,5:pythagoras,6:double})[i]?.()??''
}
