// Whole numbers on the platform represent either minutes or equal ten-minute steps.
const shifts=[
 {a:0,h:1,name:'Count the minutes',task:'Start each train at zero. Assign every platform its midpoint in minutes.',nameOfValue:'Midpoint'},
 {a:25,h:1,name:'Move the clock',task:'Assume every train is 25 minutes late. Record the difference between each midpoint and 25.',nameOfValue:'Difference'},
 {a:25,h:10,name:'Take bigger steps',task:'Keep 25 as the starting time. Express the differences in steps of 10 minutes.',nameOfValue:'Steps'},
 {a:35,h:10,name:'The inspector’s trick',task:'The inspector moved the starting time to 35. Rebuild the timetable in steps of 10 minutes. Does the estimated mean change?',nameOfValue:'Steps'}
]
const freq=[2,5,3], marks=[15,25,35]
const signed=n=>n>0?'+'+n:String(n)
export function mount(container,onComplete){
 let shift=0,table=[null,null,null],slot=0,done=false,status='',total=null
 function render(focus=false){
  const {a,h,name,task,nameOfValue}=shifts[shift]
  const correct=marks.map(x=>(x-a)/h)
  const sum=table.reduce((s,v,k)=>s+(v??0)*freq[k],0)
  const filled=table.every(v=>v!==null), exact=table.every((v,k)=>v===correct[k])
  const button=(id,label,cls='')=>`<button class="${cls}" data-ld="${id}">${label}</button>`
  const options=shift===0?[10,15,20,25,30,35,40]:h===1?[-20,-10,-5,0,5,10,20]:[-3,-2,-1,0,1,2,3]
  const equation=(a?a+' + '+(h===1?'':h+' × '):'')+'('+(filled?sum:'?')+' ÷ 10)'
  container.innerHTML=`<div class="ld"><div class="caps">Shift ${shift+1} of 4 · ${name}</div>
  <p>Ten trains were delayed. The clerk recorded intervals instead of exact times. Help Biscuit estimate the mean delay.</p>
  <strong>${task}</strong>
  <div class="ld-board"><span>Delay<br>in min</span><span>Trains</span><span>${nameOfValue}</span><span>Weighted<br>total</span>
  ${marks.map((x,k)=>`<b>${x-5}–${x+5}</b><span aria-label="${freq[k]} trains">${freq[k]}<span class="ld-cars" aria-hidden="true">${'<i></i>'.repeat(freq[k])}</span></span>
  ${done?'<b>'+table[k]+'</b>':button('slot'+k,table[k]===null?'?':table[k],slot===k?'ld-selected':'')}
  <span>${table[k]===null?'—':freq[k]*table[k]}</span>`).join('')}</div>
  <div class="ld-total">Estimated mean = ${equation}${done?' = 26 min':''}</div>
  <div class="ld-status" role="status" tabindex="-1">${status||'Choose a value for the gold box. Tap any box to edit it.'}</div>
  ${done?button('next',shift===3?'Close the ledger':'Next shift','ld-proceed'):`<div class="ld-controls">${options.map(n=>button('tile'+n,shift?signed(n):n)).join('')}</div>
  ${exact?`<label class="ld-answer">Estimated mean in minutes<input type="number" step="any" inputmode="decimal" aria-label="Estimated mean in minutes" value="${total??''}"></label>`:''}
  <div class="ld-controls">${button('hint','Clue')}${button('check','Check','ld-proceed')}</div>`}</div>`
  const input=container.querySelector('input')
  if(input){
   input.oninput=()=>{total=input.value===''?null:input.valueAsNumber}
   input.onkeydown=e=>{if(e.key==='Enter')container.querySelector('[data-ld=check]').click()}
  }
  if(focus)container.querySelector('.ld-status').focus({preventScroll:true})
  for(const b of container.querySelectorAll('[data-ld]'))b.onclick=()=>{
   const cmd=b.dataset.ld
   if(cmd==='next'){
    if(shift===3){onComplete();return}
    shift++;slot=0;done=false;table=[null,null,null];total=null;status=''
   }else if(cmd.startsWith('slot')){
    slot=Number(cmd.slice(4));status='Choose the '+nameOfValue.toLowerCase()+' for '+(marks[slot]-5)+'–'+(marks[slot]+5)+' minutes.'
   }else if(cmd.startsWith('tile')){
    const n=Number(cmd.slice(4));table[slot]=n;total=null
    status=freq[slot]+' trains × ('+n+') = '+freq[slot]*n+'. '
    const free=table.indexOf(null)
    if(free>=0)slot=free
    else status+=table.every((v,k)=>v===correct[k])?'Now work out the estimated mean.':'Check the three rows or tap a box to edit it.'
   }else if(cmd==='hint'){
    status=exact?'Divide the weighted total '+sum+' by 10'+(a?', multiply by '+h+' and add '+a:'')+'.':'The midpoint is halfway between the two endpoints. Here it is '+marks[slot]+(a?'. Subtract '+a+(h===10?' and divide by 10':''):'')+'. Use '+correct[slot]+' for this row.'
   }else if(cmd==='check'){
    if(!exact){
     slot=table.findIndex((v,k)=>v!==correct[k])
     status='Check the highlighted row. Its midpoint is '+marks[slot]+'. '+(a?'Use the midpoint minus '+a+(h===10?', then divide by 10.':'.'):'Use this value once for each train.')
    }else if(total!==26)status='Work out '+equation+'. '+(shift===3?'A negative total moves the estimate below 35.':'Divide by all ten trains, even when a row contributes zero.')
    else{
     done=true
     status=['260 minutes across 10 trains gives 26 minutes. This is the direct method.','The weighted differences add to 10 minutes. Add their mean of 1 minute to the assumed mean of 25.','The weighted total is one step. Multiply by 10 minutes per step and divide by 10 trains. This is step deviation.','Now the weighted total is −9 steps. That moves the estimate down 9 minutes from 35 to 26. Changing the origin changes the arithmetic, but the trains haven’t moved.'][shift]
    }
   }
   render(true)
  }
 }
 render()
 return ()=>container.replaceChildren()
}
