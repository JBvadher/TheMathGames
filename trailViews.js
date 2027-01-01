// 7.8. Keep the length of each part fixed, even when the runner changes ends.
import {trailMotion} from './trailMotion.js'
const mint='#71efc7',lilac='#d4baff',gold='#ffd276',sky='#90d6ff',paper='#f4f8ff',ink='#10213a',dim='#294463',rose='#ffa194'
const text=(x,y,value,c=paper,size=30)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${value}</text>`
const line=(d,c,w=4,attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${attr}/>`
const rect=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,c,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="3"/>`
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const show=(time,body,cls='angleFade')=>`<g class="${cls}" style="--delay:${time}s">${body}</g>`
const trace=(d,c,time,w=5)=>line(d,c,w,`class="sectionTrace" pathLength="1" style="--delay:${time}s"`)
const finish=msg=>show(6.8,text(320,338,msg,gold,31))
const dash='stroke-dasharray="7 9"'

function water(){
 return text(320,45,'Water stop · AP : PB = 1 : 2',paper,31)+
  '<path d="M0 224L142 77L243 163L394 66L640 212V284H0Z" fill="#223f59"/>'+
  '<path d="M0 226Q205 141 390 225T640 222V284H0Z" fill="#16515b"/>'+
  line('M65 226H575',ink,24)+
  many(3,i=>trace(`M${65+170*i} 226h170`,i?lilac:mint,1.1+1.4*i,14)+
   show(1.75+i*1.4,text(150+i*170,272,'1 part',paper,27)))+
  many(4,i=>dot(65+170*i,226,[sky,gold,paper,lilac][i],12))+
  text(65,193,'A',sky,33)+text(575,193,'B',lilac,33)+
  show(2.3,rect(210,123,50,70,sky,13)+rect(220,110,30,16,gold,5)+rect(211,144,48,35,ink,3)+text(235,171,'P',gold,27),'angleArrive')+
  '<g class="waterWalker">'+dot(235,226,gold,16)+'</g>'+finish('Stop after 1 of 3 parts')
}
function ribbon(){
 return text(320,46,'How much of the whole trail?',paper,31)+
  line('M56 123V107H584V123',paper,3)+text(320,91,'1 + 2 = 3 parts',paper,29)+
  many(3,i=>{
   const x=56+176*i,c=i?lilac:mint
   return `<g class="trailRibbon" style="--pull:${(i-1)*23}px">`+
    rect(x,145,176,77,c,3)+many(2,j=>line(`M${x+6} ${153+j*61}h164`,ink,2,dash))+
    show(2+i*.9,text(x+88,194,'⅓',ink,34))+'</g>'
  })+
  show(5.1,text(121,272,'Before P',mint,28)+text(419,272,'After P',lilac,28))+
  finish('AP ÷ AB = 1 ÷ 3')
}
function halfway(){
 return text(320,41,'Would halfway work?',paper,33)+
  line('M74 273L566 27',dim,13)+line('M74 273L566 27',paper,3,dash)+
  dot(74,273,sky)+text(46,255,'A',sky)+dot(566,27,lilac)+text(599,44,'B',lilac)+
  dot(238,191,gold)+dot(320,150,rose)+dot(402,109,paper,7)+
  show(.85,line('M320 132V98H291',rose,3)+text(173,84,'Halfway · 1 : 1',rose,29)+text(174,128,'(0, −0.5)',rose,29))+
  show(3.4,line('M238 214V240H266',gold,3)+text(440,244,'Water · (−1, −1)',gold,31))+
  '<circle class="trailMiss" cx="238" cy="191" r="18" fill="none" stroke="#ffd276" stroke-width="4"/>'+
  finish('Halfway is past the water')
}
function move(){
 return text(320,44,'A move or a place?',paper,34)+
  text(110,104,'Start at A',sky,29)+text(323,104,'Move',mint,29)+text(533,104,'Stop at P',gold,29)+
  many(2,i=>{
   const y=132+84*i,c=i?lilac:mint
   return rect(30,y,159,63,dim)+text(110,y+43,i?'y = −2':'x = −3',sky,32)+
    show(.65+i*.6,rect(235,y,174,63,c)+text(322,y+42,i?'+1 up':'+2 right',ink,30),'angleArrive')+
    show(3.1+i*1.5,trace(`M191 ${y+31}h40m181 0h40`,c,3.1+i*1.5,3))+
    show(3.9+i*1.5,rect(455,y,155,63,gold)+text(532,y+43,'−1',ink,34))
  })+finish('P = (−1, −1)')
}
function votes(){
 return text(320,39,'One third towards B',paper,33)+
  many(3,i=>{
   const x=34+194*i,c=i===2?lilac:sky
   return show(.34+.75*i,rect(x,62,183,63,dim)+text(x+91,103,i===2?'B (3, 1)':'A (−3, −2)',c,27),'angleArrive')
  })+show(2.65,text(320,168,'Average each coordinate',paper,27))+
  show(3.5,text(320,219,'x = (−3 − 3 + 3) ÷ 3 = −1',mint,31))+
  show(5,text(320,272,'y = (−2 − 2 + 1) ÷ 3 = −1',lilac,31))+
  finish('P = (−1, −1) · closer to A')
}
function backwards(){
 const row=back=>{
  const y=back?237:94
  return line(`M80 ${y}H560`,dim,11)+
   trace(`M${back?560:80} ${y}h${back?-320:160}`,back?lilac:sky,back?3.6:.7,8)+
   many(4,i=>dot(80+160*i,y,[sky,gold,paper,lilac][i]))+
   text(45,y+10,'A',sky)+text(595,y+10,'B',lilac)+text(240,y-25,'P',gold,27)+
   show(back?4.6:1.65,text(320,y+51,back?'BP : PA = 2 : 1':'AP : PB = 1 : 2',paper,31))+
   `<g class="${back?'runFromB':'runFromA'}">`+dot(240,y,gold,15)+'</g>'
 }
 return text(434,47,'Start at A',sky,29)+row(false)+
  text(434,203,'Start at B',lilac,29)+row(true)+finish('Same stop · opposite directions')
}
export function trailPicture(i){
 const paint={1:water,2:ribbon,7:halfway,8:move,9:votes,10:backwards}[i]
 return paint?paint():trailMotion(i)
}
