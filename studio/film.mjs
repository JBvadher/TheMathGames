// Render our miniature opening film in a browser, using only vector primitives.
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
const p=await browser.newPage()
const bytes=await p.evaluate(async()=>{
 const c=document.createElement('canvas');c.width=960;c.height=540
 const ctx=c.getContext('2d')
 const box=(x,y,w,h,color,r=0)=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
 const circle=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()}
 const poly=(color,...ps)=>{ctx.fillStyle=color;ctx.beginPath();ps.forEach(([x,y])=>ctx.lineTo(x,y));ctx.fill()}
 const line=(x,y,a,b,color,w)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
 const glow=(x,y,r,color)=>{const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');circle(x,y,r,g)}
 const night='#061631',gold='#ffbf49',cream='#ffedb5',red='#ef5333'
 const fade=t=>Math.min(1,Math.max(0,t))
 function frame(t){
  const sky=ctx.createLinearGradient(0,0,0,420)
  sky.addColorStop(0,'#030d30');sky.addColorStop(.7,'#12458c');sky.addColorStop(1,'#c56670')
  box(0,0,960,540,sky)
  for(let i=0;i<160;i++)circle((i*353)%960,12+(i*i*71)%310,1+Math.sin(i+t*3)*.65,cream)
  for(let i=0;i<4;i++){
   const x=860-i*210-t*14,y=58+i%2*103
   box(x-100,y,206,3,'#5789c04d',2);box(x-52,y-6,98,6,'#5789c04d',3)
  }
  const jump=fade((t-1.35)/1.65),x=556+238*jump,y=128+244*jump**2-58*Math.sin(jump*Math.PI)
  glow(x,y,224,'#ffda7890');circle(x,y,70,cream)
  for(const [dx,dy,r] of [[-42,-22,12],[30,38,17],[15,-42,9],[-31,41,8]]) circle(x+dx,y+dy,r,'#f7d696')
  for(const dx of [-10,17])box(x+dx,y-5,6,Math.sin(7*t)>.9?2:13,night,3)
  box(x-4,y+14,18,4,night,2)
  if(t>3.1){
   ctx.setLineDash([6,9]);ctx.beginPath();ctx.arc(556,128,70,0,Math.PI*2);ctx.strokeStyle='#87c8ff';ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([])
   ctx.font='bold 74px sans-serif';ctx.fillStyle=cream;ctx.fillText('?',535,154)
  }
  for(let i=0;i<9;i++){
   const a=i*143-80,h=205+98*Math.sin(i*7)
   poly('#18417a',[a-206,405],[a,h],[a+240,405])
   poly('#4886c1',[a-45,h+(405-h)*45/206],[a,h],[a+66,h+(405-h)*66/240],[a+19,h+18],[a+16,h+29],[a-6,h+13])
  }
  for(let i=0;i<12;i++){
   const a=i*109-30,h=268+42*Math.sin(i*17)
   poly('#0c2b58',[a-174,405],[a,h],[a+204,405])
  }
  box(0,391,960,149,'#0f3565')
  for(let i=0;i<90;i++)box((173*i+7*t)%960,398+67*Math.sin(i*57),10+i%25,2,'#709ccd55')
  for(let i=0;i<10;i++){box(120*i,406,31,134,night);poly(night,[120*i,480],[120*i+88,404],[120*i,404]);poly(night,[120*i,480],[120*i-56,404],[120*i,404])}
  box(0,396,960,24,night);box(0,393,960,4,'#6780a0')
  const front=1150-185*t
  ctx.save();ctx.translate(front,379)
  for(let i=1;i<8;i++){
   const a=i*171-24
   box(a-5,-7,182,9,night);box(a,-67,162,66,'#125057',8);box(a,-70,164,9,night,5)
   box(a,-18,162,3,gold)
   for(let j=0;j<6;j++){box(a+8+25*j,-54,19,27,gold,4);box(a+8+25*j,-48,19,3,'#ffedc6')}
   for(let j of [24,135])circle(a+j,2,12,night)
  }
  for(let i=0;i<17;i++){
   let d=(t*1.7+i/17)%1
   circle(23+279*d,-91-d*112-12*Math.cos(i*18),9+d*44,'#aecae935')
  }
  box(0,-61,127,56,'#06676d',18);box(80,-90,55,83,'#074b55',4)
  box(75,-93,66,10,red,5);box(89,-77,36,32,cream,5)
  poly('#e97726',[93,-45],[94,-71],[105,-63],[117,-71],[121,-45])
  circle(103,-56,2,night);circle(112,-56,2,night)
  box(16,-85,19,29,night);box(10,-91,31,11,gold,4)
  box(0,-59,81,4,gold);box(-6,-17,146,10,red,4)
  for(let j=0;j<4;j++){
   const a=14+j*33
   circle(a,-1,15,night);circle(a,-1,11,'#974238')
   line(a,-1,a+10*Math.cos(t*12),-1-10*Math.sin(t*12),gold,3)
  }
  poly('#fff0a340',[0,-41],[-370,39],[-370,-56]);glow(0,-38,91,'#ffbc32f5');circle(0,-38,9,cream)
  ctx.restore()
  for(let i=0;i<30;i++){const a=i*39-37,b=409+92*Math.sin(i*33);poly('#040f27',[a-43,540],[a,b],[a+43,540])}
 }
 const stream=c.captureStream(30),writer=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:1800000})
 const chunks=[];writer.ondataavailable=e=>chunks.push(e.data)
 const done=new Promise(ok=>writer.onstop=ok)
 frame(0);writer.start()
 const start=performance.now()
 await new Promise(ok=>{function tick(){const t=(performance.now()-start)/1000;frame(t);if(t<7)requestAnimationFrame(tick);else ok()}tick()})
 writer.stop();await done
 return Array.from(new Uint8Array(await new Blob(chunks).arrayBuffer()))
})
await writeFile('assets/departure.webm',Buffer.from(bytes))
await browser.close()
