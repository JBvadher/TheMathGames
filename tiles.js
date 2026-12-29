// Chapter 1. The stage is 640 by 360. Keep one object for each bulb,
// occurrence of a prime, or whole sticker throughout its demonstration.
const mint='#66edc2',gold='#ffd071',ice='#edf6ff',rose='#ff9990',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`

function lightBoard(move){
 const section=(y,c)=>box(56,y,264,88,slate,6)+many(48,i=>{
  const x=67+(i%12)*22,cy=y+11+22*Math.floor(i/12)
  return `<circle data-bulb="" cx="${x}" cy="${cy}" r="8" fill="${c}"/>`
 })
 const sign=section(89,mint)+`<g ${move?'class="slideLights" transform="translate(264 -88)"':''}>${section(177,gold)}</g>`
 if(move)return text(320,43,'Start · 8 rows of 12',ice,33)+sign+
  appear(2.75,text(320,254,'4 rows of 24',mint,41)+text(320,321,'8 × 12 = 4 × 24 = 96',ice,34))
 return text(320,44,'One concert sign',ice,34)+sign+
  appear(.2,text(465,132,'8 rows',mint,35)+text(465,186,'12 in each',gold,33))+
  appear(1,text(465,247,'96 lights',ice,37)+text(320,329,'Can it get wider?',ice,32))
}

function factors(n){
 const parts=[]
 for(let d=2;d<=n;d++)while(n%d===0){parts.push(d);n/=d}
 return parts
}
function primeBoard(a,b,pick){
 // Place matching pairs in the first columns. Unpaired tiles on the top
 // row move down into empty cells, so no factor is invented or discarded.
 const right=factors(b),pairs=[],top=[]
 for(const p of factors(a)){
  const i=right.indexOf(p)
  if(i===-1)top.push(p)
  else{pairs.push(p);right.splice(i,1)}
 }
 const product=xs=>xs.reduce((acc,n)=>acc*n,1)
 const common=product(pairs),bottom=[...pairs,...top,...right],multiple=product(bottom)
 const equation=common+' × '+multiple
 function tile(prime,i,row,team){
  const y=team==='hcf'?105:218,x=158+80*i
  const drop=row==='a'&&team==='lcm'
  return `<g data-prime="${prime}" data-row="${row}" data-team="${team}" ${drop?'class="dropPrime"':''}>
   ${box(x-27,y-30,54,60,y===105?mint:gold,10)+text(x,y+12,prime,ink,36)}</g>`
 }
 const tiles=pairs.map((p,i)=>tile(p,i,'a','hcf')).join('')+
  bottom.map((p,i)=>tile(p,i,i>=pairs.length&&i<pairs.length+top.length?'a':'b','lcm')).join('')
 const joins=(slots,y)=>slots.slice(1).map((j,i)=>text(158+40*(slots[i]+j),y,'×',ice,24)).join('')
 const start=`<g class="beforeSort" opacity="0">${text(66,117,a+' =',ice,32)+text(66,230,b+' =',ice,32)+
  joins([...pairs,...top].map((_,i)=>i),115)+joins(bottom.map((_,i)=>i).filter(i=>i<pairs.length||i>=pairs.length+top.length),228)+
  many(pairs.length,i=>path(`M${158+i*80} 142v39`,mint,4))+
  text(320,325,'Pair matching prime factors',ice,31)}</g>`
 const finish=text(66,116,'HCF',mint,32)+text(66,229,'LCM',gold,32)+
  (pairs.length?many(pairs.length-1,i=>text(198+80*i,115,'×',ice,23)):text(228,116,'No pairs',muted,29))+
  many(bottom.length-1,i=>text(198+80*i,228,'×',ice,23))+
  text(568,116,'= '+common,mint,32)+text(568,229,'= '+multiple,gold,32)+
  (pick?text(320,326,'Pick · '+pick,Number(pick)===multiple?mint:rose,35):
   text(320,326,equation+' = '+a*b,ice,36))
 return {graphic:text(320,39,a+' × '+b+' = '+a*b,ice,33)+start+tiles+appear(3,finish),equation,multiple}
}
function sixBands(){
 // Each stripe contains three full rows. Keep all 432 lights visible while
 // the separators reveal how the original rows can be grouped into six.
 const rows=many(6,i=>{
  const y=60+i*49
  return appear(.22*i,box(10,y,326,44,slate,5)+many(72,j=>
   `<circle data-practice-bulb="" cx="${24+13*(j%24)}" cy="${y+9+13*Math.floor(j/24)}" r="4.9" fill="${i%2?gold:mint}"/>`))
 })
 return text(320,36,'18 rows of 24 lights',ice,33)+rows+
  appear(.3,text(485,112,'18 × 24 = 432',ice,33))+
  appear(1.6,text(485,176,'6 equal groups',muted,31)+text(485,233,'6 × ? = 432',mint,36)+
   text(485,310,'Lights per group?',ice,29))
}
export function primeScene(step,key){
 if(step===0||step===2)return {graphic:lightBoard(step===2)}
 if(step===3){
  if(!key)return {graphic:sixBands()}
  const {graphic,multiple}=primeBoard(18,24,key)
  const hints={6:'Six is the number of rows. Six lights in each would use only 36. Share all 432 among those rows.',
   72:'Yes! Six rows of 72 use all 432 lights. The gold tiles multiply to 72.',
   432:'That counts the whole display. Split those lights equally between six rows.'}
  return {graphic,ok:Number(key)===multiple,feedback:'Pick · '+key+' · '+hints[key]}
 }
 const n=Number(key??8),{graphic,equation}=primeBoard(n,12)
 const detail=n===6?'Every tile of 6 has a partner in 12. Six already divides twelve, so the HCF is 6 and the LCM is 12. The sign can stay as it is.':
  'Five has no matching prime in 12. Their only shared factor is 1. All the tiles go to the LCM. That would make a very long sign with just one row!'
 return {graphic,feedback:equation+' = '+n*12+' lights',detail}
}

// The same unit scale applies on both axes of each sheet.
function stickerSheet(step,side,key){
 const practice=step===3,reason=step===2
 const w=practice?54:60,h=practice?36:45
 const scale=360/w,x=66,y=60,width=360,height=h*scale
 const sheet=box(x,y,width,height,'#365475',0,'data-sheet=""')
 const sizes=text(x+width/2,39,w+' cm',ice,31)+
  `<g transform="translate(39 ${y+height/2}) rotate(-90)">${text(0,0,h+' cm',ice,30)}</g>`
 const heading=text(533,87,'Largest',gold,32)+text(533,131,'square?',gold,32)
 if(!side){
  const sample=box(486,163,94,94,mint,3)+
   path('M533 171Q538 204 572 210Q538 216 533 249Q528 216 494 210Q528 204 533 171Z','none',0,ink)
  return sizes+sheet+heading+appear(.4,sample)+appear(1,text(532,307,practice?'How many?':'No scraps',ice,29))
 }
 const cols=Math.floor(w/side),rows=Math.floor(h/side),unit=scale*side
 const tiles=many(rows*cols,i=>{
  const r=Math.floor(i/cols),c=i%cols,left=x+c*unit,top=y+r*unit
  const shade=reason?(c===cols-1?gold:mint):[mint,'#9bceff'][(c+r)%2]
  const square=box(left,top,unit,unit,shade,0,'data-square="" stroke="#10213a" stroke-width="2.5"')
  const center=`<g transform="translate(${left+unit/2} ${top+unit/2}) scale(${unit/100})">
   ${path('M0 -35Q4 -5 35 0Q4 5 0 35Q-4 5 -35 0Q-4 -5 0 -35Z','none',0,ink)}</g>`
  const label=text(left+unit/2,top+unit/2+14,i+1,ink,43)
  return appear((r*cols+c)*2.3/(rows*cols),square+(practice?label:center))
 })
 const spare=h-rows*side
 const strip=spare?showScrap(x,y+rows*unit,width,spare*scale):''
 const bracket=(left,right)=>path(`M${left} 54V40H${right}V54`,gold,4)
 if(reason){
  const split=x+scale*h
  const compare=text(x+scale*h/2,41,'45 cm',mint,30)+text(split+unit/2,41,'15',gold,30)
  return sheet+tiles+compare+path(`M${split} 50V330`,ice,4)+`<g transform="translate(39 195) rotate(-90)">${text(0,0,'45 cm',mint,28)}</g>`+
   text(532,89,'60 − 45',ice,33)+text(532,138,'= 15 cm',gold,35)+
   appear(2.45,text(531,222,'4 × 3',ice,34)+text(531,275,'12 stickers',mint,31))
 }
 if(practice){
  const pick=key+' stickers'
  return sheet+tiles+bracket(x,x+unit)+text(x+unit/2,31,'18 cm',gold,28)+
   `<g transform="translate(39 180) rotate(-90)">${text(0,0,'36 cm',ice,28)}</g>`+text(x+width/2,341,'54 cm',ice,30)+text(532,88,'Side',muted,29)+
   text(532,134,'18 cm',gold,34)+appear(2.25,text(532,205,'3 × 2',mint,39))+
   text(532,266,'Your pick',muted,27)+text(532,310,pick,Number(key)===cols*rows?mint:rose,29)
 }
 return sizes+sheet+tiles+strip+text(531,76,'Side',muted,28)+text(531,119,side+' cm',gold,36)+
  text(531,184,cols+' across',ice,29)+text(531,224,rows+' rows',ice,29)+
  appear(2.35,text(531,307,spare?spare+' cm left':'Exact fit',spare?rose:mint,31))
}
function showScrap(x,y,width,height){
 return appear(2.35,box(x,y,width,height,rose,0)+many(14,i=>
  path(`M${x+7+i*25} ${y+height-4}l17 -22`,'#863f4e',4)))
}
export function sheetScene(step,key){
 const side=step===1?Number(key??10):step===2?15:step===3&&key?18:0
 const graphic=stickerSheet(step,side,key)
 if(step===3&&key){
  const hints={18:'That’s the side length in centimetres. Count the numbered squares. How many are in two rows of three?',
   6:'Yes! An 18 cm side fits three across and two down. That gives six stickers.',
   5:'Three across plus two down counts one corner twice and skips other squares. Count three in each of two rows.'}
  return {graphic,feedback:key+' stickers · '+hints[key],ok:key==='6'}
 }
 if(step!==1)return {graphic}
 const detail=side===5?'Five fits both ways. That makes 108 tiny stickers! Could you combine three across and three down to make one bigger square?':
  'Fifteen fits both ways. Four across and three down use the full sheet. How can we be sure a larger size won’t work?'
 return {graphic,detail,feedback:side+' cm · '+(45%side?'A strip is left over':(60/side)*(45/side)+' stickers · no scraps')}
}
