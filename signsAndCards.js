// Chapter 4.5 · the two strips share the dimensions of the opposite corners.
// Chapter 5.6 · each arrow is a transaction, each vertex a reading.
const mint='#66edc2',gold='#ffd071',ice='#edf6ff',muted='#b4cae6',ink='#10213a',slate='#243d5d',sky='#82d7ff',rose='#ffa191'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const t=(x,y,text,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${text}</text>`
const box=(x,y,w,h,c,r=6,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,attr='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const fade=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`
const term=n=>(n===1?'':n)+'x'
const seam='stroke="#10213a" stroke-width="3"'

// Dimensions use one scale within each drawing, with a sample x for the picture.
function panel(k,w,h,turn=false,unknown=false){
 const u=k===2?36:30,x=k===2?3:2.5
 const left=56,top=92,b=k*x*u,a=x*u,right=left+b,base=top+a
 const unitW=w*u,unitH=h*u
 const strip=(x,y,width,height,sx,sy)=>box(x,y,width,height,gold,2,seam+
  ` class="signStrip" style="--sx:${sx};--sy:${sy}"`)
 const tile=box(-unitW/2,-unitH/2,unitW,unitH,mint,3,seam)+
  many(w-1,i=>path(`M${-unitW/2+u*(i+1)} ${-unitH/2}v${unitH}`,ink,2))+
  many(h-1,i=>path(`M${-unitW/2} ${-unitH/2+u*(i+1)}h${unitW}`,ink,2))
 const offset=(unitH-unitW)/2
 const paint=`<g transform="translate(${right+unitW/2} ${base+unitH/2})"><g class="signTile" style="--dx:${offset}px;--dy:${-offset}px;--angle:${w===1?-90:90}deg">${tile}</g></g>`
 const delay=turn?1.72:.42
 return box(left,top,b,a,sky,2,seam)+t(left+b/2,top+a/2+11,k+'x²',ink,34)+
  t(left+b/2,top-10,k+'x',sky,28)+t(31,top+a/2+9,'x',sky,28)+
  strip(right,top,unitW,a,turn?h/w:1,1)+strip(left,base,b,unitH,1,turn?w/h:1)+
  (turn?paint:fade(.12,`<g transform="translate(${right+unitW/2} ${base+unitH/2})">${tile}</g>`))+
  fade(delay,t(right+unitW/2,top-10,w,mint,28)+t(31,base+unitH/2+10,h,mint,28)+
   t(right+unitW/2,top+a/2+10,unknown?'?':term(w),ink,27)+
   t(left+b/2,base+unitH/2+10,unknown?'?':term(k*h),ink,28))
}
function signTrial(key,previous){
 const w=Number(key??3),h=3/w,turn=!!previous&&previous!==key
 const sum=2*h+w,delay=turn?1.74:.52
 const title=w+' wide · '+h+' tall'
 const graphic=t(320,37,'Target · 2x² + 7x + 3',ice,33)+panel(2,w,h,turn)+
  t(507,100,'Corner · 3',mint,30)+t(507,155,'Two strips',gold,29)+
  fade(delay,t(507,207,term(w)+' + '+term(2*h),gold,34)+t(507,263,'= '+sum+'x',sum===7?mint:rose,37))+
  t(320,345,title,ice,29)
 return {graphic,feedback:title+' · '+term(w)+' + '+term(2*h)+' = '+sum+'x',
  detail:'Now the right strip is 1 wide, so its area is x. The bottom strip is 3 tall and 2x wide. That’s 6x. Together they give 7x. Same little tile, much bigger sign!'}
}
function freshSign(key){
 const w=Number(key),h=4/w,mid=3*h+w,ok=mid===8
 const title=key?'Pick · '+w+' × '+h:'Target · 3x² + 8x + 4'
 const graphic=t(320,38,title,ice,32)+(key?panel(3,w,h):
  box(64,105,225,75,sky)+t(176,154,'3x²',ink,33)+t(176,91,'3x',sky)+t(36,151,'x',sky)+
  fade(.48,box(289,105,92,75,gold)+box(64,180,225,64,gold)+t(335,154,'?',ink,34)+t(176,223,'?',ink,34)+
  box(289,180,92,64,slate,3,'stroke="#66edc2" stroke-width="3" stroke-dasharray="7 6"')+t(335,223,'4',mint,34)))+
  t(523,103,'Corner · 4',mint,28)+t(523,161,'Need 8x',gold,30)+
  (key?t(523,218,term(w)+' + '+term(3*h),ice,30)+t(523,270,'= '+mid+'x',ok?mint:rose,34):
   fade(1.1,t(523,230,'? + ?',ice,35)))+
  t(320,336,key?'Width '+w+' · Height '+h:'Sketch · not to scale',muted,27)
 const feedback=key?title+' · '+term(w)+' + '+term(3*h)+' = '+mid+'x. '+(ok?'Yes! Read the outer edges, 3x + 2 and x + 2.':
  w===1?'The bottom strip alone gives 12x. Try a shorter tile.':'Almost. One more x is needed. Try making the tile taller.'):''
 return {graphic,ok,feedback}
}
export function signScene(step,key,previous){
 if(step===1)return signTrial(key,previous)
 if(step===3)return freshSign(key)
 if(step===0)return {graphic:t(320,38,'Shop sign · 2x² + 7x + 3',ice,32)+panel(2,3,1,false,true)+
  t(509,117,'Panel · 2x²',sky,30)+fade(.8,t(509,176,'Tile · 3',mint,30))+
  fade(1.45,t(509,235,'Strips · 7x?',gold,30))+t(320,320,'Does the tile need a turn?',ice,32)}
 return {graphic:t(320,38,'Both rows share one width',ice,32)+panel(2,1,3)+
  fade(.95,t(466,99,'Top row',sky,27)+t(466,145,'x(2x + 1)',ice,34))+
  fade(1.82,t(466,208,'Bottom row',gold,27)+t(466,255,'3(2x + 1)',ice,34))+
  fade(2.68,t(320,345,'(x + 3)(2x + 1)',mint,34))}
}

const money=n=>'₹'+(Number.isInteger(n)?n:n.toFixed(2))
function arrow(x,to,y,delay,c){
 const d=to>x?1:-1
 return `<g class="feeArrow" style="--wait:${delay}s">`+
  path(`M${x} ${y}H${to}`,c,5,'pathLength="1"')+
  fade(delay+.28,path(`M${to-10*d} ${y-10}l${10*d} 10 -${10*d} 10`,c,5))+'</g>'
}
function receipt(num,amount,x,delay,c){
 return fade(delay,box(x-84,77,168,168,slate,15)+
  many(7,i=>`<circle cx="${x-69+i*23}" cy="244" r="6" fill="#101b31"/>`)+
  t(x,114,'Play '+num,muted,27)+path(`M${x-65} 134h130`,muted,2,'stroke-dasharray="5 6"')+
  t(x,204,amount,c,43))
}
function chargeTrial(key){
 const gaps=Number(key??4),fee=30/gaps,finish=50-5*fee,ok=finish===20
 const total='₹30 ÷ '+gaps+' = '+money(fee)
 const graphic=t(320,39,'Test · '+total+' per play',ice,31)+t(320,89,'Predicted balance before play',muted,27)+
  many(6,i=>{
   const x=60+104*i,y=156,delay=i*.56
   const c=i===5?(ok?mint:rose):i===0?mint:ice
   return (i?arrow(x-74,x-30,y,delay-.5,gold):'')+
    box(x-24,y-25,48,50,slate,13)+t(x,y+10,i+3,ice,30)+
    fade(delay,t(x,235,money(50-i*fee),c,fee===7.5?26:30))
  })+
  fade(2.96,t(320,296,'Before play 8 · '+money(finish),ok?mint:rose,31)+
   t(320,341,ok?'Matches the ₹20 receipt':'Receipt says ₹20',muted,27))
 const detail=gaps===5?'Five arrows, five charges. Each one spends ₹6. Start at ₹50 and follow the arrows. You arrive at exactly ₹20 before play 8.':
  'Six readings include the first and last. There’s no fee just for looking at a balance! At ₹5 per play we’d still have ₹25 before play 8. Count the spaces between the readings.'
 return {graphic,detail,feedback:total+' · '+money(finish)+' left '+(ok?'✓':'instead of ₹20')}
}
function points(key){
 const title=key?'Pick · '+key:'Café points after each visit'
 const first=Number(key),ok=first===7
 const graphic=t(320,41,title,ice,32)+t(320,91,'Visit number',muted,27)+
  many(7,i=>{
   const x=56+i*88,recorded=({3:19,6:31})[i]
   const num=key?first+4*i:(recorded??'?')
   const colour=recorded?(num===recorded?mint:rose):slate
   return t(x,143,i+1,ice,28)+fade(.18*i,
    box(x-36,165,72,67,colour,9)+
    t(x,209,num,recorded?ink:ice,30))
  })+
  t(320,285,'Receipts · 19 at visit 4, 31 at visit 7',mint,27)+
  fade(1.38,t(320,337,key?'12 points ÷ 3 gaps = 4 per visit':'How many points per gap?',gold,28))
 const hint={'3':'After visit 1, three more visits would give only 15. Three was the bonus before visiting.',
  '7':'Yes! From 7 after visit 1, add 4 three times to get 19. Three more jumps give 31.',
  '31':'That’s the receipt from visit 7. Go backwards six gaps, taking away 4 each time.'}
 return {graphic,ok,feedback:key?title+' · '+hint[key]:''}
}
export function cardScene(step,key){
 if(step===1)return chargeTrial(key)
 if(step===3)return points(key)
 if(step===0)return {graphic:t(320,43,'Balance just before each play',ice,31)+
  receipt(1,'?',108,0,ice)+receipt(3,'₹50',320,.51,sky)+receipt(8,'₹20',532,1.1,sky)+
  fade(1.84,t(320,314,'₹30 spent · How many plays?',gold,32))}
 return {graphic:t(320,43,'Rewind · undo two charges',ice,31)+
  receipt(3,'₹50',532,0,sky)+arrow(444,413,166,.42,gold)+receipt(2,'₹56',320,.91,ice)+
  arrow(232,201,166,1.52,gold)+receipt(1,'₹62',108,2.04,mint)+
  fade(.82,t(426,290,'+₹6',gold,30))+fade(1.92,t(214,290,'+₹6',gold,30))+
  t(320,340,'Balances before each play',muted,27)}
}
