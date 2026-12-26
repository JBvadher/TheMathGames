// Optional investigations. Nothing here gates the worked solution.
const signed=x=>String(x).replace('-','−')
const wrap=x=>x<0?'('+signed(x)+')':String(x)
export function explore(c,p,s){
 if(c===2&&p===9&&s>=2)return `<details class="explore" id="pairTest"><summary>Try your own pair</summary><div>
  <p class="target"></p>
  <svg class="numberLine" viewBox="0 0 340 98" aria-hidden="true">
  <path d="M20 44H320" stroke="#cedfff" stroke-width="2"/>
  ${Array.from({length:11},(_,i)=>`<path d="M${20+i*30} 40v8" stroke="#cedfff" stroke-width="2"/><text x="${20+i*30}" y="67" fill="white" font-weight="600" text-anchor="middle" font-size="15">${signed(i-5)}</text>`).join('')}
  <path class="pin" d="M-8 22h16L0 37Z" fill="#ffce71"/><path class="pin" d="M-8 91h16L0 76Z" fill="#63ebbf"/></svg>
  ${['First','Second'].map((label,i)=>`<label>${label} <b></b><input type="range" aria-label="${label} number" min="-5" max="5" value="${i?1:-1}"></label>`).join('')}
  <output></output></div></details>`
 if(c===3&&(p===4||p===5)&&s===2)return `<details class="explore" id="scan"><summary>Move along both lines</summary><div>
  <input type="range" aria-label="${p===4?'Time in minutes':'Distance in kilometres'}" min="0" max="${p===4?5:6}" step=".5" value="${p===4?2.5:3}">
  <output></output></div></details>`
 return ''
}
export function activate(c,p,s){
 const test=document.querySelector('#pairTest')
 if(test){
  const [x,y]=test.querySelectorAll('input')
  const [sum,product]=s===2?[-3,-4]:[1,-6]
  test.querySelector('.target').textContent='Look for a sum of '+signed(sum)+' and a product of '+signed(product)+'.'
  function update(){
   const a=+x.value,b=+y.value
   test.querySelectorAll('.pin').forEach((mark,i)=>mark.setAttribute('transform','translate('+(170+30*(i?b:a))+' 0)'))
   test.querySelectorAll('b').forEach((label,i)=>label.textContent=signed(i?b:a))
   const advice=a+b===sum&&a*b===product?'Both clues fit. These are the two zeroes.':
    a*b===product?'The product fits. Try swapping both signs or using a different factor pair.':
    a+b===sum?'The sum fits. Look for a pair that also multiplies to '+signed(product)+'.':
    a*b>=0?'A negative product needs one positive and one negative number.':'Try a pair of factors of '+Math.abs(product)+', keeping one number negative.'
   test.querySelector('output').innerHTML=`<b>${signed(a)} + ${wrap(b)} = ${signed(a+b)} · ${wrap(a)} × ${wrap(b)} = ${signed(a*b)}</b>${advice}`
  }
  test.oninput=update
  update()
 }
 const scan=document.querySelector('#scan')
 if(!scan)return
 const time=p===4,input=scan.querySelector('input'),out=scan.querySelector('output')
 const layer=()=>{
  const svg=document.querySelector('#picture svg')
  let g=svg.querySelector('.probe')
  if(!g){
   svg.insertAdjacentHTML('beforeend','<g class="probe"><path stroke="white" stroke-dasharray="4 6" d="M0 65V256"/><circle fill="#ffce71" stroke="#101b31" stroke-width="2" r="12"/><circle fill="#63ebbf" stroke="#101b31" stroke-width="2" r="7"/></g>')
   g=svg.querySelector('.probe')
  }
  return g
 }
 function update(){
  if(!scan.isConnected)return
  const x=+input.value,a=(time?7:10)+2*x,b=time?2+4*x:15+2*x
  const g=layer()
  g.style.display=scan.open?'':'none'
  g.setAttribute('transform','translate('+(78+484*x/(time?5:6))+' 0)')
  g.querySelectorAll('circle').forEach((mark,i)=>mark.setAttribute('cy',256-190*(i?b:a)/(time?24:30)))
  const unit=x+(time?' min':' km')
  const caption=document.querySelector('#picture svg text[y="325"]')
  if(caption){
   caption.dataset.example??=caption.textContent
   caption.textContent=scan.open?unit+' · ₹'+a+' and ₹'+b:caption.dataset.example
  }
  input.setAttribute('aria-valuetext',unit)
  out.innerHTML=`<b>${unit} · Gold ₹${a} · Green ₹${b}</b>${a===b?'Both bills match at this point.':(a>b?'Gold':'Green')+' costs ₹'+Math.abs(a-b)+' more.'}`
 }
 input.oninput=scan.ontoggle=update
}
