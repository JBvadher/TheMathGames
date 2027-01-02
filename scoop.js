// 12.5. One centimetre projects to 24 stage units. Keep the jar fixed so
// students can compare the tall scoop, the new short scoop and the fill.
const mint='#6af2ce',gold='#ffd37a',berry='#ff938f',sky='#91d5ff',lilac='#ddbdff',paper='#f4f8ff',ink='#121f36'
const text=(x,y,s,c=paper,n=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${n}px">${s}</text>`
const path=(d,c,w=4,f='none',attrs='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${f}" ${attrs}/>`
const oval=(x,y,rx,ry,f,c='none',w=3,attrs='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="${w}" ${attrs}/>`
const trace=(d,c,t,w=5)=>path(d,c,w,'none',`class="draw" pathLength="1" style="--delay:${t}s"`)
const show=(t,g)=>`<g class="angleFade" style="--delay:${t}s">${g}</g>`
const at=(x,y,g)=>`<g transform="translate(${x} ${y})">${g}</g>`
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const end=(s,t,c=gold)=>show(t,text(320,336,s,c,31))
const dash='stroke-dasharray="6 9"'
const ticks=(x,y,h,c)=>path(`M${x-8} ${y}h16m-8 0v${h}m-8 0h16`,c,3)
const grain=(x,y,i)=>oval(x,y,6,2.7,i%2?'#bb7033':'#fff4cb','none',0,`transform="rotate(${i*49%150-75} ${x} ${y})"`)
const rice=many(24,i=>grain(52*Math.sqrt(i/24)*Math.cos(i*2.4),13*Math.sqrt(i/24)*Math.sin(i*2.4),i))
function rim(full){
 return oval(0,0,72,19,full?gold:'#102f42',mint,4)+(full?rice:'')
}
function cone(h,full=true,compress=false){
 const shell=path(`M-72 0L0 ${h}L72 0`,mint,4,'#1d6b72')+
  path(`M-70 0L0 ${h-4}L-44 0`,'none',0,'#339994')+
  path(`M70 0L0 ${h-4}L21 0`,'none',0,'#18505f')
 return (compress?'<g class="scoopShort">'+shell+'</g>':shell)+rim(full)
}
function jar(h=0,thirds=false){
 const background=path('M378 76V268a72 19 0 0 0 144 0V76',sky,4,'#184264bf')+oval(450,268,72,19,'#245875',sky,3)
 const liquid=h?`<g style="--rise:${h}px">`+oval(450,268,70,17,'#e59846')+
  `<rect data-scoop-fill="" x="380" width="140" y="${268-h}" height="${h}" fill="#e59846"/>`+
  oval(450,268-h,70,17,gold,'#ffe2a4',2,'data-scoop-surface=""')+
  at(450,268-h,'<g class="scoopGrains">'+rice+'</g>')+'</g>':''
 const marks=thirds?many(2,i=>path(`M378 ${140+i*64}a72 19 0 0 0 144 0`,paper,2.5,'none',dash)):''
 return background+liquid+marks+path('M392 106v144','#e1ffff52',9)+
  path('M505 112v116','#fff3',5)+oval(450,76,72,19,'none',sky,4)
}
function compare(){
 return text(160,36,'Cone scoop',mint)+text(450,36,'Round jar',sky)+
  at(160,76,cone(192))+jar()+
  show(.65,ticks(308,76,192,lilac)+text(252,187,'8 cm',lilac,28))+
  trace('M160 76h72',ink,1.6)+trace('M450 76h72',gold,1.6)+
  show(2.2,text(174,126,'3 cm',paper,27)+text(466,126,'3 cm',gold,27))+
  show(3.5,path('M171 268H369',lilac,2,'none',dash))+
  end('Same radius · same height',4.3)
}
function pour(n,short=false){
 const height=short?4:8,h=height*24,amount=n*3**2*height/3,depth=192*amount/72
 const label=amount+'π cm³',full=depth===192
 const feedback=short?{
  2:'Two short scoops fill one third. A cylinder would stay wide, but this scoop narrows.',
  3:'Halfway! Three worked with the tall scoop. How many more fill the other half?',
  6:'Full! Two short scoops replace one tall scoop. Three pairs make six.'
 }[n]:['','One third full','Two thirds full','Full! Three equal scoops'][n]
 const detail=n===2?'The jar stays just as wide all the way up. A second equal scoop raises the rice by the same amount. One third plus one third makes two thirds.':
  'Three level scoops fill the jar. Each adds 24π cubic centimetres. The same amount would look taller in a thinner jar.'
 const graphic=text(152,36,short?'Short scoop':'Tall scoop',mint)+text(450,36,'Jar · 8 cm',sky)+
  at(144,76,cone(h))+ticks(252,76,h,mint)+text(307,87+h/2,height+' cm',mint,28)+
  (short?path('M72 76L144 268L216 76',mint,2,'none',dash):'')+
  jar(depth,!short)+
  (n?show(.18,text(144,short?296:150,'× '+n,paper,32))+
    end(label+' of 72π cm³',3.3,full?mint:gold):
    end('Half as tall · same opening',1.5,mint))
 return {graphic,ok:full,feedback:n?label+' · '+feedback:'',detail,animateChoice:true}
}
function reason(){
 return jar(192,true)+text(450,36,'72π cm³',gold,31)+
  many(3,i=>show(1.2+i*1.05,text(452,256-64*i,'24π',ink,27)))+
  text(177,45,'Jar volume',mint)+
  show(.5,text(177,90,'9π × 8 = 72π',paper,31))+
  show(2.3,text(177,149,'One scoop',mint)+text(177,195,'72π ÷ 3 = 24π',gold,31))+
  show(4.1,text(177,258,'Jar ÷ scoop',mint))+
  end('72π ÷ 24π = 3 scoops',5.2)
}
export function scoopScene(step,key){
 if(step===1)return pour(Number(key??1))
 if(step===3)return pour(Number(key??0),true)
 return {graphic:step===0?compare():reason()}
}

function halfway(){
 return text(160,40,'Side view',paper)+text(472,40,'From above',paper)+
  path('M88 78H232V270H88Z',sky,4,'#1c3f60')+
  path('M88 78H232L160 270Z',mint,4,'#1d666d')+
  trace('M124 174h72',gold,1.2,7)+show(1.9,text(160,151,'½',gold,34)+text(305,149,'Halfway',gold,26))+
  show(2.3,oval(468,173,103,103,'#1e3e5f',sky,4))+
  show(3.1,oval(468,173,51.5,51.5,'#654828',gold,4)+text(468,184,'¼',gold,34))+
  show(4.45,path('M208 174H354',gold,3,'none',dash))+
  end('Half the width · ¼ of the area',5.5)
}
function stack(){
 const layer=i=>show(.4+i*.54,at(0,-24*i,
  path('M378 244v24a72 18 0 0 0 144 0v-24',mint,2,i%2?'#1e686c':'#164f58')+
  oval(450,244,72,18,'#24766f',mint,3)))
 return text(165,48,'Round base',mint)+text(450,42,'8 layers',mint)+
  oval(165,153,82,82,'#164f58',mint,4)+trace('M165 153h82',gold,.4)+
  show(1.1,text(179,138,'3 cm',gold,28))+
  show(1.9,text(165,282,'π × 3² = 9π cm²',paper,29))+
  many(8,layer)+show(4.65,ticks(555,76,192,sky)+text(598,165,'8',sky)+text(598,197,'cm',sky,27))+
  end('9π × 8 = 72π cm³',5.5)
}
function shortcut(){
 const ant=oval(-8,0,6,5,berry)+oval(1,0,5,4,berry)+oval(9,0,5,5,berry)+
  path('M-4 0l-5 -9M-4 0l-6 9M2 0l-2 9M2 0l-2 -9M12 0l8 -6M12 0l8 6',berry,2.5)
 return text(320,39,'Which way measures height?')+
  at(165,88,cone(192,false))+
  path('M237 88L165 280',berry,5)+
  '<g class="scoopAnt">'+at(237,88,'<g transform="rotate(110.556)">'+ant+'</g>')+'</g>'+
  text(450,105,'Sloping edge',berry)+show(.85,text(450,152,'Longer than 8 cm',berry,27))+
  trace('M165 88V280',gold,2.8)+trace('M165 88H237',gold,3.2)+
  show(4.1,path('M165 105h17V88',paper,3)+text(58,205,'8 cm',gold,28)+path('M97 193H158l-11 -8M158 193l-11 8',gold,3)+
   text(450,228,'Straight down',gold)+text(450,272,'8 cm',gold,32))+
  end('Height meets the base at 90°',5.3)
}
function pouring(){
 const row=i=>show(.3+2*i,text(155,94+i*78,['One · ⅓ full','Two · ⅔ full','Three · full'][i],i===2?gold:paper,31))
 // The rice stream passes behind the rising surface and stops between pours.
 const stream=many(17,i=>`<g class="scoopStream" style="--delay:${.3+i*.057}s">${grain(436+i*17%23,87,i)}</g>`)
 return '<g transform="translate(442 87) rotate(113) scale(.53) translate(-72 0)">'+cone(192,false)+'</g>'+
  stream+'<g class="scoopPours" transform="translate(0 38)">'+jar(192,true)+'</g>'+
  many(3,row)+show(5.85,text(155,321,'3 scoops',gold,34))
}
function jumps(){
 return text(320,52,'Volume in cubic centimetres',paper,31)+
  path('M62 197H578',sky,4)+
  many(4,i=>at(62+172*i,197,path('M0 -9v18',sky)+text(0,57,i?i*24+'π':0,paper,31)))+
  many(3,i=>at(62+172*i,197,trace('M0 0Q86 -134 172 0',gold,.4+i*1.6)+
    show(.83+i*1.6,text(86,-86,'+24π',gold))+
    show(1.75+i*1.6,oval(172,0,8,8,gold))))+
  end('3 equal jumps to fill the jar',5.8)
}
function halfFull(){
 const half=path('M108 172L144 268L180 172',gold,4,'#ae6541')+oval(144,172,36,9.5,gold)
 return at(144,76,cone(192,false))+half+
  path('M62 172H226',gold,2,'none',dash)+
  ticks(253,172,96,gold)+text(260,148,'4 cm',gold,27)+
  text(450,55,'Same scoop',mint)+show(.7,text(450,112,'Half the height'))+
  show(1.8,text(450,163,'Half the width'))+
  show(2.9,text(450,214,'Half the depth'))+
  show(4.1,text(450,275,'½ × ½ × ½ = ⅛',gold,33))+
  end('Halfway up · only ⅛ full',5.6)
}
function shorter(){
 return text(320,37,'Keep the opening the same',mint,31)+
  at(152,87,cone(192))+text(152,156,'8 cm',paper,29)+
  trace('M258 141H367l-22 -18M367 141l-22 18',gold,.38)+
  at(479,87,cone(192,true,true))+
  show(3.92,text(479,232,'4 cm',paper,30)+text(479,278,'12π cm³',gold,30))+
  show(.55,text(152,278+30,'24π cm³',gold,30))+
  show(5.12,text(394,339,'2 short scoops = 1 tall',mint,30))
}
export const scoopViews={1:compare,2:halfway,5:stack,6:shortcut,7:pouring,8:jumps,9:halfFull,10:shorter}
