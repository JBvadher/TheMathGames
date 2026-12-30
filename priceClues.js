// Every order has one fee, even if the ticket count changes.
const mint='#66edc2',gold='#ffd071',ice='#edf6ff',muted='#adc4de',ink='#10213a',slate='#243d5d'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const text=(x,y,t,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${t}</text>`
const box=(x,y,w,h,c,r=8,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
const path=(d,c,w=3,fill='none',attr='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const dot=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`
const appear=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`

function seat(x,y,c=mint){
 return box(x-15,y-20,30,35,c,8)+box(x-20,y+1,40,16,c,6)+
  path(`M${x-12} ${y+1}h24`,ink,3)+path(`M${x-13} ${y+16}v6m26 0v-6`,c,5)
}
function lock(x,y){
 return path(`M${x-13} ${y}v-10a13 13 0 0 1 26 0v10`,gold,6)+
  box(x-22,y-4,44,32,gold,6)+dot(x,y+11,5,ink)
}
function clock(x,y){
 return dot(x,y,26,ink,'stroke="'+mint+'" stroke-width="4"')+
  path(`M${x} ${y-16}v16l12 6`,mint,4)
}
function opening(cinema){
 const heading=cinema?'One fee per booking':'One unlock per ride'
 return text(320,44,heading,ice,35)+many(2,i=>{
  const y=121+113*i
  const items=cinema?many(i?5:2,j=>seat(198+j*53,y)):
   many(i+1,j=>lock(88+j*204,y)+text(176+j*204,y+11,'2 min',mint,29))
  return appear(.2+i*.95,box(24,y-46,592,92,slate,13)+
   (cinema?text(92,y+10,'Fee',gold,30):'')+items+
   path(`M471 ${y-33}v66`,muted,2)+
   text(542,y+12,'₹'+(cinema?[170,350]:[11,22])[i],ice,35))
 })+appear(1.95,text(320,340,cinema?'How much for one seat?':'Can we price the unlock?',muted,30))
}

// Illustrate the same split on both rows, preserving the first total.
// Positions and widths interpolate together so adjacent pieces stay joined.
function splitBill(cinema,key,previous){
 const price=Number(key??(cinema?50:1)),before=Number(previous??price)
 const base=cinema?170:11,fee=base-2*price,oldFee=base-2*before
 const scale=cinema?1.24:40,total=cinema?fee+5*price:2*base
 const unit='₹'+price+(cinema?' each':'/min')
 const feeLabel='Fee · ₹'+fee,totalLabel='Total · ₹'+total
 const rows=many(2,i=>{
  const count=cinema&&i?5:2,y=113+i*110
  const name=cinema?count+' tickets':'Ride '+(i+1)
  const cost=fee+count*price
  const pieces=many(count+1,j=>{
   const start=114+(j?fee+(j-1)*price:0)*scale,amount=j?price:fee
   const old=114+(j?oldFee+(j-1)*before:0)*scale
   const ratio=(j?before:oldFee)/amount
   const attr=`data-piece="${j}" class="costSlice" style="--slide:${old-start}px;--ratio:${ratio}"`
   const width=amount*scale
   return box(start,y,width,52,j?mint:gold,3,attr)+
    appear(before===price?.55:.2+1.65,text(start+width/2,y+36,amount,ink,28))
  })
  const target=cinema&&i?path('M548 213v15M548 270v15',ice,4,'none','data-target="350"'):''
  return text(204,y-14,name,ice,29)+appear(before===price?.55:1.85,text(485,y-14,'₹'+cost,ice,31))+
   box(114,y,474,52,slate,4)+pieces+target
 })
 const graphic=text(168,42,feeLabel,gold,33)+text(471,42,unit,mint,33)+rows+
  appear(before===price?1.1:1.85,cinema?
   text(167,338,totalLabel,ice,31)+text(466,338,'Target · ₹350',muted,31):text(320,338,totalLabel,ice,36))
 let detail
 if(cinema){
  detail=price===60?'Two seats use ₹120. That leaves a ₹50 fee. The bigger order costs ₹50 + 5 × ₹60 = ₹350. Both bills fit the very same prices!':
   'Two ₹70 tickets leave a ₹30 fee. Five tickets plus that fee cost ₹380. That’s ₹30 over the real bill. Try a lower ticket price.'
 }else{
  detail=price===2?'Two minutes use ₹4, leaving a ₹7 unlock. Both short rides still cost ₹11 each. It’s a perfectly good split. Is it the only one?':
   'Two minutes now use ₹6. That leaves ₹5 for the unlock. Two rides still cost ₹22. The price split changed again and both bills still fit!'
 }
 const feedback=unit+' · '+feeLabel+' · '+totalLabel+(cinema?' · Target · ₹350':'')
 return {graphic,feedback,detail}
}

function coincident(){
 // Horizontal coordinate r in ₹/min. Vertical coordinate f in ₹.
 const line='M116 97L556 273'
 return text(161,41,'f + 2r = 11',gold,32)+text(466,41,'2f + 4r = 22',mint,32)+
  path('M116 71V273H596',muted,3)+text(60,90,'Fee',ice,27)+text(60,126,'₹11',gold,27)+
  path('M91 115L116 97',gold,2)+text(116,310,'0',muted,27)+text(556,310,'5.5',muted,27)+
  text(328,346,'Rate in ₹ per minute',ice,27)+
  path(line,gold,13,'none','class="draw" pathLength="1" data-rule="one"')+
  appear(1.55,path(line,mint,7,'none','stroke-dasharray="15 17" data-rule="two"'))+
  many(3,i=>{
   const r=i+1,f=11-2*r,x=116+80*r,y=273-16*f
   return appear(2.25+i*.45,path(`M${x} 273V${y}`,muted,2,'none','stroke-dasharray="4 6"')+
    dot(x,y,9,ice,'stroke="'+ink+'" stroke-width="3" data-pair="'+r+'"')+
    text(x,y-25,'₹'+f,ice,28)+text(x,310,r,muted,27))
  })
}

function extraBill(key){
 const clues={copy:['A','2 × 2 min',22,'Both rides cost ₹11 each. We already knew that! Which bill changes the ride length?'],
  fresh:['B','1 × 5 min',17,'Yes! One unlock each. Three extra minutes cost ₹6. That fixes the rate at ₹2 per minute.'],
  clash:['C','2 × 2 min',24,'Two ₹11 rides must cost ₹22. This bill contradicts the first one. No pair fits both.']}
 const title=key?'Pick · Bill '+clues[key][0]:'Which adds a new clue?'
 const graphic=text(320,41,title,ice,32)+text(320,92,'Known · 1 × 2 min → ₹11',gold,31)+
  Object.entries(clues).map(([id,[letter,rides,cost]],i)=>{
   const active=key===id,y=115+i*79
   return appear(.36*i,box(44,y,552,67,active?'#295673':slate,11,active?'stroke="#9ce1ff" stroke-width="3"':'')+
    text(119,y+45,'Bill '+letter,ice,29)+text(320,y+45,rides,mint,30)+text(513,y+45,'₹'+cost,ice,32))
  }).join('')
 return {graphic,ok:key==='fresh',feedback:key?title+' · '+clues[key][3]:''}
}

function substitution(){
 // The replacement is exactly the width of the fee slot.
 const slot=box(54,183,230,72,slate,10)
 const tile=box(54,183,230,72,gold,10)+text(169,230,'170 − 2p',ink,36)
 return text(320,39,'First order · f + 2p = 170',ice,30)+
  text(169,116,'170 − 2p',gold,36)+text(358,116,'= f',gold,36)+
  slot+text(169,230,'f',gold,37)+text(437,230,'+ 5p = 350',ice,36)+
  `<g class="feeSwap">${tile}</g>`+
  appear(3.1,text(320,327,'170 + 3p = 350',mint,36))
}

function bookingFee(key){
 const title=key?'Pick · ₹'+key:'Two ways to book six seats'
 const hint={50:'₹50 is the price of one ticket. Compare the same six seats. How much extra did two bookings cost?',
  80:'Yes! The same six seats cost ₹80 more when you book twice. That’s one extra fee.',
  40:'You divided the difference by two. One fee is already on both sides. How many extra fees does the top row have?'}
 const graphic=text(320,43,title,ice,32)+many(2,i=>{
  const y=110+107*i
  return box(15,y-43,610,86,slate,12)+
   many(6,j=>seat(50+j*45+(!i&&j>=3?15:0),y))+
   (i?'':path('M170 78v64',muted,2,'none','stroke-dasharray="6 6"'))+
   box(327,y-27,72,54,gold,7)+text(363,y+10,'Fee',ink,26)+
   (i?'':appear(1.25,box(408,y-27,72,54,gold,7)+text(444,y+10,'Fee',ink,26)))+
   text(555,y+11,i?'₹380':'₹460',ice,33)
 })+appear(1.9,text(320,328,'₹230 + ₹230 = ₹460',muted,32))
 return {graphic,ok:key==='80',feedback:key?title+' · '+hint[key]:''}
}
export function clueScene(step,key,previous){
 if(step===0)return {graphic:opening(false)}
 if(step===1)return splitBill(false,key,previous)
 if(step===2)return {graphic:coincident()}
 return extraBill(key)
}
export function cinemaScene(step,key,previous){
 if(step===0)return {graphic:opening(true)}
 if(step===1)return splitBill(true,key,previous)
 if(step===2)return {graphic:substitution()}
 return bookingFee(key)
}
