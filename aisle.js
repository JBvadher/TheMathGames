// Arithmetic progressions. Keep the index and the quantity it selects separate.
const mint='#66edc2',gold='#ffd071',ice='#edf6ff',muted='#b4cae6',ink='#10213a',slate='#243d5d',sky='#82d7ff',rose='#ffa191'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const t=(x,y,label,c=ice,s=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${s}px">${label}</text>`
const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const draw=(d,c,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`
const fade=(delay,body)=>`<g class="angleFade" style="--delay:${delay}s">${body}</g>`
const shift=(cls,delay,body)=>`<g class="${cls}" style="--wait:${delay}s">${body}</g>`

// 5.4. The row selector changes which seats count toward each of the two totals.
const tickets=n=>8+3*(n-1)
function seat(x,y,c){
 return `<g data-seat="" transform="translate(${x} ${y})">`+
  box(-7,-10,14,17,c,4)+draw('M-9 0v9h18V0',c,2.5)+draw('M-5 3H5',ink,2)+'</g>'
}
function auditorium(n,old){
 const preview=n===0,was=Number(old??n),moving=was!==n
 const total=n*(8+tickets(n))/2
 const rows=many(6,i=>{
  const row=i+1,count=tickets(row),y=75+i*39
  const hidden=preview&&i>1,active=row===n,colour=active?mint:row<n||preview?muted:'#526888'
  const seats=hidden?draw(`M${339-count*10} ${y}h${count*20}`,'#466282',3)+box(316,y-16,46,32,ink)+t(339,y+10,'?',muted,27):
   many(count,j=>seat(339+(j-(count-1)/2)*21,y,active&&j>=8?gold:colour))
  const line=t(40,y+10,row,active?mint:muted,27)+
   `<g data-cinema="${row}">${seats}</g>`+
   t(603,y+10,hidden?'?':count,active?mint:muted,27)
  return preview?fade(.22*i,line):line
 })
 const beam=preview?'':`<g transform="translate(0 ${75+(n-1)*39})"><rect class="rowBeam" style="--from-y:${39*(was-n)}px" x="13" y="-18" width="614" height="36" rx="14" stroke="${mint}" stroke-width="2" fill="#18465a"/></g>`
 const label='Row '+n+' · '+tickets(n)+' seats',sum='Total · '+total
 const graphic=t(40,34,'Row',muted,25)+t(603,34,'Seats',muted,25)+
  draw('M138 26Q339 49 540 26',sky,5)+t(339,26,'SCREEN',sky,22)+beam+rows+
  (preview?fade(1.42,t(320,339,'Row 6 alone · how many tickets?',gold,30)):
   fade(moving?1.15:.26,t(191,340,label,mint,31)+t(495,340,sum,ice,30)))
 return {graphic,feedback:label+' · '+sum,
  detail:'Start with 8 seats. '+(n-1)+' jumps of 3 add '+(n-1)*3+' more. Row '+n+' has '+tickets(n)+' seats. The total of '+total+' also includes the '+(total-tickets(n))+' seats in front. Which number would you pay for?'}
}
function buildRow(){
 const left=40,base=left+8*23+11
 return t(320,43,'One row · five jumps from row 1',ice,31)+
  box(26,80,187,122,slate,12)+t(120,125,'Start · 8',mint,29)+
  many(8,i=>seat(left+23*i,168,mint))+
  many(5,i=>{
   const x=base+76*i
   return shift('seatTrio',.4+i*.48,box(x-12,80,71,122,slate,12)+t(x+23,125,'+3',gold,29)+
    many(3,j=>seat(x+23*j,168,gold)))
  })+
  fade(2.95,t(320,260,'8 + 5 × 3 = 23 seats',mint,37))+
  fade(3.52,t(320,324,'All six rows together · 93',muted,29))
}
function balance(key){
 const title=key?'Pick · ₹'+key:'Start of day 6 · what’s left?'
 const answer={'0':'That’s the start of day 7. The sixth payment is still in your pocket on the morning of day 6.',
  '7':'Exactly. At the start of day 6, five payments have gone and one ₹7 token remains.',
  '35':'That’s how much you spent. Take it away from the original ₹42 to find what’s left.'}
 const graphic=t(320,40,title,ice,32)+t(320,92,'₹42 · six tokens worth ₹7 each',muted,29)+
  many(6,i=>{
   const x=69+100*i,c=i===5?mint:gold
   const coin=`<circle cx="${x}" cy="156" r="36" fill="${c}"/><circle cx="${x}" cy="156" r="30" fill="none" stroke="${ink}" stroke-width="2"/>`+t(x,166,'₹7',ink,28)
   return i===5?coin:
    shift('paidToken',.4+.38*i,coin)+t(x,236,'Day '+(i+1),gold,25)
  })+
  draw('M29 253v9h480v-9',gold)+fade(2.35,t(269,308,'Five payments',gold,28)+t(569,308,'Left',mint,27))
 return {graphic,feedback:key?title+' · '+answer[key]:'',ok:key==='7'}
}
export function seatingScene(step,key,previous){
 if(step===3)return balance(key)
 if(step===2)return {graphic:buildRow()}
 return auditorium(step===0?0:Number(key??1),previous)
}

// 5.8. A wrap is one unit. The seam moves two places as the pairs move inwards.
const sold=day=>4+(day-1)*2
function wrap(x,y,c){
 return `<g data-wrap="" transform="translate(${x} ${y})">`+
  draw('M-9 -8l-1 -6 6 2 4 -7 5 6 5 -2 -2 8',mint,2,mint)+
  draw('M-11 -9Q0 -14 11 -9L7 15Q0 19 -7 15Z',ink,1.7,c)+
  draw('M-9 -4L8 6M-8 6L-1 1',ink,1.8)+'</g>'
}
function tray(x,y,n,c){
 return many(n,i=>wrap(x+30*i,y,c))
}
function daily(){
 return t(320,37,'Wraps sold each day',ice,32)+
  many(6,i=>{
   const y=78+43*i
   return fade(.33*i,t(64,y+9,'Day '+(i+1),muted,25)+tray(149,y,sold(i+1),i===5?gold:sky)+
    t(594,y+10,sold(i+1),i===5?gold:ice,27))
  })+fade(2.02,t(320,346,'All six days · ?',gold,30))
}
function pair(day){
 const other=7-day,a=sold(day),b=sold(other)
 const tag='Days '+day+' and '+other,math=a+' + '+b+' = '+(a+b)
 const graphic=t(320,39,tag,ice,32)+many(6,i=>{
  const x=65+i*102,c=i+1===day?gold:i+1===other?sky:slate
  return t(x,89,'Day '+(i+1),muted,25)+box(x-40,105,80,52,c,10)+t(x,142,sold(i+1),c===slate?ice:ink,31)
 })+
  shift('wrapLeft',.14,tray(65,225,a,gold))+shift('wrapRight',.14,tray(65+30*a,225,b,sky))+
  fade(1.7,t(320,323,math,ice,40))
 return {graphic,feedback:tag+' · '+math,
  detail:day===2?'Day 2 sold 6 wraps. Day 5 sold 12. Compared with days 1 and 6, the gold side gains 2 and the blue side loses 2. The tray still holds 18. Can you predict the middle pair?':
   'Days 3 and 4 meet in the middle. Count 8 gold wraps and 10 blue ones. Same total of 18. Now every day has a partner.'}
}
function paired(){
 return t(320,38,'Six days make three pairs',ice,32)+
  many(3,i=>{
   const a=sold(i+1),b=sold(6-i),y=86+80*i
   return shift('wrapLeft',.55*i,tray(65,y,a,gold))+shift('wrapRight',.55*i,tray(65+30*a,y,b,sky))+
    fade(1.52+.55*i,t(320,y+43,a+' + '+b+' = 18',ice,26))
  })+fade(3.13,t(320,344,'3 × 18 = 54 wraps',mint,35))
}
function shelves(key){
 const first=Number(key??0),total=6*first+75
 const title=key?'Pick · '+first:'103 books · six shelves'
 const left=103-total
 const message=left<0?(-left)+' short':left+' spare'
 const rows=many(6,i=>{
  const n=first+5*i,y=83+40*i
  const spines=many(n,j=>{
   const x=102+15*j,h=22+(j%3)*3
   const c=j<first?mint:Math.floor((j-first)/5)%2?sky:gold
   return '<g data-book="">'+box(x,y-h,13,h,c,2)+box(x+2,y-h+4,9,3,ink,1)+'</g>'
  })
  return fade(.22*i,t(48,y,i+1,muted,25)+box(90,y,471,5,muted,2)+
   (key?'<g data-shelf="">'+spines+'</g>':t(320,y-5,i?'Top + '+5*i:'Top · ?',i?gold:mint,26))+
   (key?t(600,y,n,ice,28):''))
 })
 const graphic=t(320,37,title,ice,32)+rows+
  fade(1.5,t(320,339,key?total+' books · '+message:'Five more on each shelf',left<0?rose:mint,30))
 const hint={'3':'It fits! Ten spares can add one book to every shelf. Can you start higher?',
  '4':'Yes! Four left over. Adding one on top would mean adding one to each of six shelves.',
  '5':'Two books short. Take one off each shelf to keep the jumps equal.'}
 return {graphic,ok:key==='4',feedback:key?title+' · '+total+' books. '+hint[key]:''}
}
export function wrapsScene(step,key){
 if(step===1)return pair(Number(key??1))
 if(step===3)return shelves(key)
 return {graphic:step===0?daily():paired()}
}
