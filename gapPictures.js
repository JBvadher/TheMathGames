// Six positions, with a separate mark for each of the five changes.
const ink='#10213a', paper='#f4f8ff', mint='#71efc7', gold='#ffd276', sky='#90d6ff', muted='#b6cfe7'
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
const label=(x,y,s,fill=paper,size=29)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${fill}">${s}</text>`
const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(d,c,w=3,attr='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attr}/>`
const wait=(time,body,cls='angleFade')=>`<g class="${cls}" style="--delay:${time}s">${body}</g>`
const value=i=>8+3*i
const end=(s)=>wait(6.2,label(320,341,s,mint,34))
const position=i=>65+102*i

function fence(){
 const rails=i=>{
  const x=position(i),start=.95+i
  return wait(start,rect(x,149,102,18,'#bb7d4d')+rect(x,149,102,5,'#ffe2a8')+
   rect(x,193,102,18,'#bb7d4d')+rect(x,193,102,5,'#ffe2a8'),'spanFence')+
   wait(start+.45,line(`M${x+6} 108v-9h90v9`,gold)+label(x+51,86,'3 m',gold,28))
 }
 const post=i=>{
  const x=position(i)
  return `<path d="M${x-14} 228V133l14 -15 14 15V228Z" fill="#ffe2b2"/>`+
   `<path d="M${x+6} 228V134l-6 -16 14 15V228Z" fill="#ce8957"/>`+
   dot(x,158,4,ink)+dot(x,202,4,ink)+
   wait(i?i+1:0,label(x,262,value(i)+' m',i===5?mint:i?paper:sky,28))
 }
 return label(320,39,'6 fence posts',paper,32)+
  line('M26 228H614',mint,4)+repeat(5,rails)+repeat(6,post)+
  wait(5.84,label(320,301,'5 gaps',gold,26))+end('8 m + 5 × 3 m = 23 m')
}

function numberLine(){
 const jump=i=>{
  const x=position(i),start=.85+i
  // The moving marker and the trace follow the same quadratic arch.
  return line(`M${x} 183q51 -136 102 0`,gold,4,
   `class="jumpArc" pathLength="1" style="--delay:${start}s"`)+
   wait(start+.38,label(x+51,94,'+3',gold,29))+
   wait(start,`<g>${dot(x,183,10,paper)}</g>`,'jumpBead')
 }
 return label(320,41,'Start on dot 1',paper,32)+
  line('M21 183H618l-11 -10M618 183l-11 10',muted)+
  repeat(16,i=>line(`M${65+i*34} 178v10`,muted,2))+
  repeat(6,i=>{
   const x=position(i)
   return dot(x,183,10,'#426584')+wait(i?i+.65:0,
    dot(x,183,12,i===5?mint:sky)+label(x,237,value(i),i===5?mint:paper,33))
  })+repeat(5,jump)+
  wait(5.86,line('M65 256v10H575v-10',sky)+label(320,301,'5 jumps',sky,28))+
  end('8 + 5 × 3 = 23')
}

function bars(){
 const bottom=286,stage=bottom-80
 return line('M15 288H625',muted)+repeat(6,i=>{
  const x=position(i),last=i===5,delay=last?.85:0
  return rect(x-36,stage,72,80,last?sky:'#355d83',4)+
   label(x,stage+50,'8',last?ink:paper,29)+
   repeat(i,j=>{
    const y=stage-(j+1)*30
    const segment=rect(x-36,y,72,30,last?gold:'#4b6886',3)+line(`M${x-35} ${y}h70`,ink,2)
    return last?wait(delay+j,segment+label(x,y+24,3,ink,26),'stackThree'):segment
   })+wait(last?5.76:0,label(x,stage-i*30-15,value(i),last?mint:muted,last?34:29))
 })+end('Last bar · 8 + 15 = 23')
}

function tower(){
 const ground=302,y=i=>ground-11*value(i)
 const building=rect(122,12,181,ground-12,'#224569',7)+
  rect(187,17,51,ground-17,ink,4)+
  line('M212 18V296',muted,2)+line('M128 220L180 296M180 220L128 296M245 220L296 296M296 220L245 296','#436486',5)
 const levels=repeat(6,i=>{
  const base=y(i),delay=i?i+.62:0
  return label(60,base+8,'Floor '+(i+1),i===5?mint:paper,26)+
   line(`M116 ${base}h70m53 0h70`,muted,4)+
   wait(delay,rect(134,base-24,37,16,gold,2)+rect(254,base-24,37,16,gold,2)+
    line(`M152 ${base-24}v16m120 -16v16`,ink,2)+
    label(361,base+8,value(i)+' m',i===5?mint:i?paper:sky,26))
 })
 const car='<g class="gapLift">'+rect(191,y(5)-27,43,27,mint,4)+
  line(`M212 ${y(5)-21}v18`,ink,3)+'</g>'
 const rides=repeat(5,i=>wait(i+.94,line(`M434 ${y(i)-2}v-27m-8 9l8 -9 8 9`,gold,4)))
 return building+levels+rides+car+
  label(534,91,'Each ride',muted,27)+label(534,139,'+3 m',gold,35)+
  wait(5.86,label(534,199,'5 rides',mint,30))+
  line('M25 302H616',sky,4)+label(436,286,'Ground · 0 m',muted,27)+
  end('8 m + 15 m = 23 m')
}

export function gapPicture(i){
 return ({1:fence,2:numberLine,5:bars,6:tower})[i]?.()??''
}
