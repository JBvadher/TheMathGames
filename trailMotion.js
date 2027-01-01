// 7.8 · project equal stretches of the same straight trail onto each axis.
// The diagonal views use identical scales for x and y.
const sky='#90d6ff',gold='#ffd276',mint='#71efc7',purple='#c2a3ff',lilac='#e0d3ff',white='#f4f8ff',muted='#94adc9'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,value,c=white,size=29)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${value}</text>`
const line=(d,c,w=3,attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${attr}/>`
const dot=(x,y,c,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#112338" stroke-width="3"/>`
const show=(d,body)=>`<g class="angleFade" style="--delay:${d}s">${body}</g>`
const trace=(d,c,start,w=5)=>line(d,c,w,`class="sectionTrace" pathLength="1" style="--delay:${start}s"`)
const ring=(x,y,cls)=>`<circle class="${cls}" cx="${x}" cy="${y}" r="17" fill="none" stroke="${gold}" stroke-width="4"/>`
const signed=n=>String(n).replace('-','−')
const finish=s=>show(6.5,text(320,340,s,gold,32))

function horizontal(){
 const x=i=>68+84*i
 return text(320,39,'Find x · how far right?',white,32)+
  show(.55,line('M68 113V97H572V113',mint,3)+text(320,84,'6 units',mint,28))+
  line('M36 184H608l-11 -9m11 9l-11 9',muted,4)+
  repeat(7,i=>line(`M${x(i)} 175v18`,muted,3)+text(x(i),236,signed(i-3),i===2?gold:white,30))+
  repeat(3,i=>{
   const delay=1.4+.9*i,left=x(i*2),c=i===0?mint:muted
   return trace(`M${left} 165Q${left+84} 99 ${left+168} 165`,c,delay,4)+
    show(delay+.65,line(`M${left+154} 165h14l-4 -13`,c,4)+text(left+84,168,'+2',c,26))
  })+
  dot(x(0),184,sky)+dot(x(6),184,lilac)+text(x(0),275,'A',sky)+text(x(6),275,'B',lilac)+
  show(5.3,dot(x(2),184,gold)+text(x(2),275,'P',gold))+
  ring(x(2),184,'trailRight')+finish('x = −3 + 2 = −1')
}

function vertical(){
 const y=i=>292-80*i
 return line('M127 305V20l-9 11m9 -11l9 11',muted,4)+
  repeat(4,i=>line(`M118 ${y(i)}h18`,muted)+text(79,y(i)+10,signed(i-2),i===1?gold:white,31))+
  repeat(3,i=>{
   const delay=1.45+i*.86,c=i===0?purple:muted
   return trace(`M164 ${y(i)-8}v-64`,c,delay,4)+
    show(delay+.66,line(`M155 ${y(i)-61}l9 -11 9 11`,c,4)+text(205,y(i)-30,'+1',c,27))
  })+
  dot(127,y(0),sky)+dot(127,y(3),lilac)+text(38,y(0)+10,'A',sky)+text(38,y(3)+10,'B',lilac)+
  show(5.3,dot(127,y(1),gold)+text(38,y(1)+10,'P',gold))+ring(127,y(1),'trailUp')+
  text(429,52,'Find y · how far up?',white,31)+
  show(.65,text(429,119,'From −2 to 1',lilac,30)+text(429,161,'3 units up',purple,32))+
  show(3.9,text(429,230,'3 equal parts',white,29)+text(429,278,'3 ÷ 3 = 1',purple,34))+
  finish('y = −2 + 1 = −1')
}

function steps(){
 const x=i=>98+144*i,y=i=>272-72*i
 return text(179,43,'Three equal climbs',white,31)+
  line('M98 272L530 56',muted,4,'stroke-dasharray="7 10"')+
  repeat(3,i=>{
   const d=.42+i*1.84
   return show(d,`<path d="M${x(i)} ${y(i)}h144v-72Z" fill="#244768"/>`)+
    trace(`M${x(i)} ${y(i)}h144`,mint,d)+show(d+.36,text(x(i)+72,y(i)+33,'+2',mint,28))+
    trace(`M${x(i+1)} ${y(i)}v-72`,purple,d+.68)+
    show(d+1,line(`M${x(i+1)-15} ${y(i)}v-15h15`,white,2)+text(x(i+1)+39,y(i)-24,'+1',purple,28))+
    trace(`M${x(i)} ${y(i)}l144 -72`,white,d+1.12,4)
  })+
  dot(x(0),y(0),sky)+text(62,282,'A',sky)+
  show(2.15,dot(x(1),y(1),gold)+text(223,169,'P',gold))+
  show(4,dot(x(2),y(2),white,7))+dot(x(3),y(3),lilac)+text(565,47,'B',lilac)+
  finish('A to P · 2 right, 1 up')
}

function reverse(){
 // The traveller starts at B, pauses at (1, 0), then reaches P.
 return line('M75 234L435 54','#345878',14)+
  line('M75 234L195 174',sky,5)+trace('M435 54L315 114',lilac,.8,6)+trace('M315 114L195 174',lilac,2.8,6)+
  dot(75,234,sky)+dot(435,54,lilac)+dot(315,114,white,8)+dot(195,174,gold)+
  text(112,281,'A (−3, −2)',sky,28)+text(532,63,'B (3, 1)',lilac,29)+
  show(1.9,text(391,149,'(1, 0)',white,28))+
  ring(195,174,'trailReturn')+
  show(3.94,text(230,220,'P',gold,28))+
  trace('M414 54H195',mint,4.05)+show(4.7,line('M207 44l-12 10 12 10',mint,4)+text(311,37,'4 left',mint,29))+
  trace('M195 54V151',purple,4.94)+show(5.63,line('M185 139l10 12 10 -12',purple,4)+text(112,115,'2 down',purple,28))+
  show(4.5,text(479,222,'3 − 4 = −1',mint,31))+show(5.65,text(479,271,'1 − 2 = −1',purple,31))+
  finish('Two steps back · P (−1, −1)')
}

export function trailMotion(i){
 return ({3:horizontal,4:vertical,5:steps,6:reverse})[i]?.()??''
}
