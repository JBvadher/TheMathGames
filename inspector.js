// Every pair shares its data. Different stories require different operations.
// The partners travel apart, separated by problems from other chapters.
const gcd=(x,y)=>y?gcd(y,x%y):x
const duo=(id,chapter,methods,describe,one,two)=>[one,two].map((q,index)=>({
 id:id+index,chapter,methods,method:index,describe,...q
}))
export function bundle(seed=0){
 const v=seed%4
 const [a,b]=[[12,18],[15,20],[16,24],[18,30]][v]
 const divisor=gcd(a,b),multiple=a/divisor*b
 const first=[18,26,25,30][v],step=[2,3,2,4][v],count=[6,5,7,6][v]
 const last=first-step*(count-1),sum=(first+last)*count/2
 const r=7*(v+1),arc=11*(v+1)
 const tickets=[20,25,40,50][v],red=[7,8,9,18][v],chance=red*100/tickets
 const factors=duo('cargo',1,['Shared divisor','Shared multiple'],[a,b],
  {title:'Biscuit’s tailor',question:`Two rolls of scarf fabric are ${a} m and ${b} m long. Cut both into identical pieces with no waste. How long can each piece be at most?`,
   unit:'m',answer:divisor,hint:'The length must fit exactly into both rolls. Start with the smaller roll and test its factors.',
   why:`${a} ÷ ${divisor} = ${a/divisor} and ${b} ÷ ${divisor} = ${b/divisor}. The two counts share no factor above 1, so ${divisor} m is the longest cut. That’s the HCF.`,
   gag:'Biscuit orders one scarf for each of his nine lives.'},
  {title:'Midnight orchestra',question:`A tabla plays a flourish every ${a} beats. A bell rings every ${b} beats. They sound together on beat zero. On which beat will they next coincide?`,
   unit:'beats',answer:multiple,hint:'Count forward in jumps of the two sizes until both land on the same positive number.',
   why:`${a} × ${multiple/a} = ${b} × ${multiple/b} = ${multiple}. This first positive meeting is the LCM. You can also divide ${a} × ${b} by their HCF of ${divisor}.`,
   gag:'The owl on percussion has filed a noise complaint against himself.'})
 const lamps=duo('lamps',5,['One term','Sum of terms'],[first,step,count],
  {title:'The last arch',question:`The first arch has ${first} lights. Each new arch has ${step} fewer. How many are on arch number ${count} alone?`,
   answer:last,unit:'lights',hint:'Count the gaps from the first arch to the last. Each gap removes the same number of lights.',
   why:`From arch 1 to arch ${count} there are ${count-1} gaps. The last term is ${first} − ${count-1} × ${step} = ${last}.`,
   gag:'“A short string,” says Biscuit. His pupils double in size.'},
  {title:'The lighting bill',question:`The first arch uses ${first} lights and each new one uses ${step} fewer. How many lights should the electrician bring for all ${count} arches?`,
   answer:sum,unit:'lights',hint:'Write the numbers on each arch and add them. Or multiply the average of the first and last by the number of arches.',
   why:`The last arch has ${first} − ${count-1} × ${step} = ${last} lights. The sum is ${count} × (${first} + ${last}) ÷ 2 = ${sum}.`,
   gag:'The electrician hands the strings to Biscuit. This was a mistake.'})
 const trim=duo('trim',11,['Arc length','Full perimeter'],[r],
  {title:'Window seat',question:`A quarter-circle window has radius ${r} cm. Line only its curved edge with gold thread. How much thread do you need? Use π = 22/7.`,
   answer:arc,unit:'cm',hint:'A quarter turn covers a quarter of the circumference. Ignore the straight edges.',
   why:`The curve is ¼ × 2 × 22/7 × ${r} = ${arc} cm. Neither radius needs thread.`,
   gag:'Biscuit insists that all windows are technically cat seats.'},
  {title:'Keep the rain out',question:`A quarter-circle window has radius ${r} cm. Seal every edge, including the two straight ones. How much sealant strip do you need? Use π = 22/7.`,
   answer:arc+2*r,unit:'cm',hint:'Trace the full boundary with your finger. You pass the arc once and a radius twice.',
   why:`The arc measures ¼ × 2 × 22/7 × ${r} = ${arc} cm. Add two radii. ${arc} + ${r} + ${r} = ${arc+2*r} cm.`,
   gag:'The duck asks if the carriage could still have a small puddle.'})
 const raffle=duo('raffle',14,['Red tickets','All except red'],[red,tickets],
  {title:'The red raffle',question:`The duck hides ${red} red tickets among ${tickets} tickets in total. Every ticket is equally likely. What is the percentage chance of drawing red on one try?`,
   answer:chance,unit:'%',hint:'The red tickets are favourable. Divide their count by the total count and multiply by 100.',
   why:`${red} of ${tickets} tickets are red. The chance is ${red} ÷ ${tickets} × 100 = ${chance}%.`,
   gag:'“I’d like the red one,” says Biscuit to the laws of chance.'},
  {title:'The scarf clause',question:`Of ${tickets} equally likely tickets, ${red} are red. Any colour except red wins a scarf. What is the percentage chance of winning on one draw?`,
   answer:100-chance,unit:'%',hint:'Remove the red tickets from the favourable count, leaving the total number of possible tickets unchanged.',
   why:`${tickets} − ${red} = ${tickets-red} tickets win. The chance is ${tickets-red} ÷ ${tickets} × 100 = ${100-chance}%. That is 100% minus the red chance.`,
   gag:'The tailor has gone home. The scarves have not.'})
 const pairs=[factors,lamps,trim,raffle]
 const order=[0,1,2,3].map(k=>(k+v)%4)
 const flip=[[0,1,1,0],[1,1,0,0],[0,0,1,1],[1,0,0,1]][v]
 const firsts=order.map((k,i)=>pairs[k][flip[i]])
 const seconds=order.map((k,i)=>pairs[k][1-flip[i]])
 return [...firsts,seconds[1],seconds[0],seconds[3],seconds[2]]
}
function picture(q){
 if(q.chapter===11){
  const all=q.method===1
  return `<svg viewBox="0 0 200 100" aria-label="Quarter circle. ${all?'All three edges':'Only the curve'} in gold." role="img">
  <path d="M55 10V88H133A78 78 0 0 0 55 10" fill="#1b5373" stroke="${all?'#ffcc60':'#5687b7'}" stroke-width="5"/>
  <path d="M55 10A78 78 0 0 1 133 88" fill="none" stroke="#ffcc60" stroke-width="5"/>
  <path d="M55 74h14v14" stroke="#fff8dd" fill="none" stroke-width="2"/>
  <text x="92" y="59" fill="#fff8dd" text-anchor="middle" font-size="15">${q.describe[0]} cm</text></svg>`
 }
 return ''
}
export function mount(container,onComplete,visit=0){
 const cards=bundle(visit)
 let i=0,selected=false,helped=false,retried=false,passed=false,solo=0
 const button=(action,text,cls='glass')=>`<button type="button" data-tk="${action}" class="${cls}">${text}</button>`
 const find=id=>container.querySelector('[data-tk="'+id+'"]')
 function paint(){
  const q=cards[i]
  const punched=cards.map((_,k)=>`<i class="${k<i||k===i&&passed?'tk-done':k===i?'tk-now':''}"></i>`).join('')
  container.innerHTML=`<section class="tk">
   <div class="tk-row"><div class="caps">Inspection ${i+1} of 8</div><div class="tk-holes" aria-hidden="true">${punched}</div></div>
   <div class="tk-paper"><div class="tk-print">Moonlight Express <span>№ ${String(visit%4+1)+String(i+1).padStart(2,'0')}</span></div>
   <h2>${q.title}</h2><p>${q.question}</p>
   ${passed?'<span class="tk-mark">Checked ✓</span>':''}</div>
   ${passed?`<div class="tk-solution">${picture(q)}<p>${q.why}</p></div><p class="tk-gag">${q.gag}</p>
   ${i===7?`<p>You solved ${solo} of 8 on your first try without help. Play again for different numbers.</p>`:''}
   ${button('next',i===7?'Finish inspection':'Next ticket','gold')}`:
   `<p class="tk-instruction">${selected?'You chose '+q.methods[q.method]+'. Enter your answer.':'Which idea fits this ticket?'}</p>
    ${selected?`<form class="tk-row"><input id="tk-value" aria-label="Answer in ${q.unit}" inputmode="decimal" autocomplete="off" maxlength="12" placeholder="?"><label for="tk-value">${q.unit}</label><button class="gold">Check</button></form>`:
    `<div class="tk-choices">${[0,1].map(n=>button(n,q.methods[n])).join('')}</div>`}
    <div class="tk-help">${button('hint','Clue','textbtn')}${selected?button('example','Show working','textbtn'):''}</div>
    <div class="tk-message" role="status"></div>`}</section>`
  const tell=s=>{
   const message=container.querySelector('.tk-message')
   message.textContent=s
   if(message.getBoundingClientRect().bottom>innerHeight)message.scrollIntoView({block:'nearest'})
  }
  if(passed){
   find('next').focus({preventScroll:true})
   find('next').onclick=()=>{
    if(++i===cards.length){onComplete({solo});return}
    selected=passed=helped=retried=false
    paint();container.scrollIntoView({block:'nearest'})
   }
   return
  }
  find('hint').onclick=()=>{helped=true;tell(q.hint)}
  if(!selected){
   for(let m=0;m<2;m++)find(m).onclick=()=>{
    if(q.method!==m){retried=true;tell(q.hint);return}
    selected=true;paint()
   }
   return
  }
  const field=container.querySelector('input')
  field.focus({preventScroll:true})
  find('example').onclick=()=>{helped=true;tell(q.why)}
  container.querySelector('form').onsubmit=e=>{
   e.preventDefault()
   const value=field.value.trim()
   if(!/^\d+(\.\d+)?$/.test(value)){tell('Enter a number without the unit.');field.focus();return}
   if(Number(value)!==q.answer){
    retried=true
    const partner=cards.find(c=>c.chapter===q.chapter&&c!==q)
    const contrast={
     cargo0:'You found when two cycles meet. This job cuts pieces from both rolls.',
     cargo1:'That number divides both intervals. We need a beat that each interval divides.',
     lamps0:'That counts all the lights. Only the last arch matters here.',
     lamps1:'That counts one arch. Include the earlier arches too.',
     trim0:'That includes both straight edges. Only the curve gets thread.',
     trim1:'That seals the curve. Rain can still get in along the two straight edges.',
     raffle0:'That counts all the other colours. Red is the winner here.',
     raffle1:'That is the chance of red. Red is the only colour that loses.'
    }
    const cross=Number(value)===partner.answer?contrast[q.id]+' ':''
    tell(cross+q.hint);field.select();return
   }
   if(!retried&&!helped)solo++
   passed=true;paint()
  }
 }
 paint()
 return ()=>container.replaceChildren()
}
