import {mastScene} from './mast.js'
import {scoopScene} from './scoop.js'
import {tartScene} from './tart.js'
import {swapScene} from './swap.js'
import {scaleScene} from './scale.js'
import {seatingScene,wrapsScene} from './aisle.js'
import {signScene,cardScene} from './signsAndCards.js'
import {patioScene,sprayScene} from './patio.js'
import {cafeScene,jetScene} from './crossings.js'
import {clueScene,cinemaScene} from './priceClues.js'
import {rideScene,parcelScene,bindFareGraph} from './fares.js'
import {robotScene,mixerScene} from './signals.js'
import {proofScene,wireScene} from './waterline.js'
import {bowlScene,wallScene} from './wall.js'
import {primeScene,sheetScene} from './tiles.js'
import {bagScene,pulseScene} from './picnic.js'
import {roundsScene,tossScene,peakScene,ticketScene,modeScene,diceScene,queueScene,medianScene,groupScene,meanScene,cutScene,joinScene,fenceScene,tinScene,beamScene,tankScene,pizzaScene} from './measuresArt.js'
import {roadScene,rollScene} from './wheels.js'
import {bridgeScene,mapControls,bindMap,flightControls,bindFlight} from './maps.js'
import {budgetControls,bindBudget} from './budget.js'
import {pairControls,bindPairs} from './pairs.js'
import {savingControls,bindSavings} from './savings.js'
import {contactControls,bindContacts} from './contacts.js'
import {harbourScene,lookScene,pinScene,kiteScene,rimScene,fieldScene,climbScene,towerScene,muralScene,slopeScene,moonScene,sineScene,cosineScene,rampScene,shadowScene,logoScene,stickerScene,stickerEdges} from './geometryArt.js'
import {posterBoard,prizeScene} from './algebraArt.js'
// Optional investigations. Nothing here gates the worked solution.
const signed=x=>String(x).replace('-','−')
const wrap=x=>x<0?'('+signed(x)+')':String(x)
const bills={
 8:{
  prompt:'An extra roll sneaks onto the bigger bill. Now 3 rolls and 3 teas cost ₹195. Compare that with 2 rolls and 1 tea for ₹110. What does the extra ₹85 buy?',
  choices:['2 teas','1 roll and 2 teas'],
  responses:['Count the rolls too. The bigger order has 3 and the smaller has 2. The extra ₹85 pays for 1 roll and 2 teas.','Exactly. ₹195 − ₹110 = ₹85 pays for 1 roll and 2 teas. You can only cancel as many rolls as both orders share.']
 },
 9:{
  prompt:'Three friends each buy 1 print and 2 frames for ₹230. Which receipt covers all three friends?',
  choices:['3 prints, 6 frames, ₹230','3 prints, 6 frames, ₹690'],
  responses:['The 3 prints and 6 frames are right. But ₹230 pays for just one order. Three friends pay 3 × ₹230 = ₹690.','Yes. Three equal orders give 3 prints, 6 frames and a bill of ₹690. Every part triples together.']
 }
}
export function explore(c,p,s){
 const view=views[c+'/'+p+'/'+s]
 if(view)return viewControls(view,s)
 if(c===7&&p===9&&s>0)return flightControls(s)
 if(c===7&&(p===1&&(s===1||s===3)||p===8&&s>0))return mapControls(p,s)
 if(c===6&&p===10&&(s===1||s===3))return shadowControls(s)
 if(c===6&&p===3&&s>0)return stickerControls(s)
 if(c===5&&p===9&&s===1)return lab('reverse',`<label for="prizeCount">Envelopes <b>5</b></label>
  <div><button data-adjust="-1" aria-label="One fewer envelope">−</button>
  <input id="prizeCount" type="range" min="3" max="7" value="5">
  <button data-adjust="1" aria-label="One more envelope">+</button></div>`)
 if(c===5&&p===9&&s===3)return lab('reverse',`<p>How many seats altogether?</p>
  <div>${[119,105,210].map(n=>`<button data-seats="${n}" aria-pressed="false">${n}</button>`).join('')}</div>`)
 if(c===6&&p===1&&s===1)return lab('zoom',`<p>Keep the width at 8 cm</p>
  <div><button data-height="3" aria-pressed="false">3 cm tall</button>
  <button data-height="6" aria-pressed="true">6 cm tall</button></div>`)
 if(c===5&&p===10&&s>0)return budgetControls(s)
 if(c===4&&p===10&&(s===0||s===3))return pairControls(s)
 if(c===5&&p===3&&s>=2)return savingControls(s)
 if(c===4&&p===9&&s>=2)return contactControls(s)
 if(c===4&&(p===1||p===4)&&s===2)return `<details class="explore" id="posterLab"><summary>${p===1?'Resize the poster':'Test both roots'}</summary><div>
  <input type="range" min="${p===1?1:-8}" max="${p===1?8:6}" step="1" value="${p===1?4:-8}" aria-label="Try a value for x">
  <output aria-live="polite"></output></div></details>`
 if(c===3&&bills[p]&&s===0){
  const {prompt,choices}=bills[p]
  return `<details class="explore" id="billCheck"><summary>${p===8?'What if we add a roll?':'Try three orders'}</summary><div>
   <p>${prompt}</p>${(p===8?[0,1]:[1,0]).map(i=>`<button data-choice="${i}" aria-pressed="false">${choices[i]}</button>`).join('')}
   <output aria-live="polite"></output></div></details>`
 }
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
function tryWidths(lab){
 const input=lab.querySelector('input'),output=lab.querySelector('output')
 const min=+input.min,max=+input.max
 const picture=document.querySelector('#picture')
 // A range input can arrive before the browser dispatches the queued
 // details toggle. Always update this board, never the worked diagram.
 const svg=picture.querySelector('svg').cloneNode(false)
 svg.classList.add('widthBoard')
 svg.innerHTML=posterBoard(min,max)
 let original
 function update(){
  const x=+input.value,h=x+3,product=x*h
  const fits=x>0&&product===40
  const rule=wrap(x)+' × '+wrap(h)+' = '+signed(product)
  const why=x===-8?'The equation works, but both lengths are negative.':
   x<=0?'The width must be greater than zero.':fits?'Fits! A 5 cm by 8 cm poster covers 40 cm².':
   'The area is '+Math.abs(product-40)+' cm² too '+(product<40?'small.':'large.')
  const label='x = '+signed(x)
  input.setAttribute('aria-valuetext',label)
  output.textContent=label+' gives '+signed(product)+'. '+why
  svg.setAttribute('aria-label',label+'. '+rule+'. '+why)
  svg.querySelector('.heightValue').textContent='x + 3 = '+signed(h)
  svg.querySelector('.productValue').textContent=rule
  svg.querySelector('.sizeStatus').textContent=x<=0?'Invalid width':fits?'Fits':product<40?'Too small':'Too large'
  const size=Math.max(0,x)
  svg.style.setProperty('--size',size)
  svg.style.setProperty('--left',(148-size*8.5)+'px')
  svg.style.setProperty('--top',(254-size*17)+'px')
  svg.style.setProperty('--mark',(55+530*(x-min)/(max-min))+'px')
  svg.querySelector('.noPaper').style.display=size?'none':''
 }
 lab.ontoggle=()=>{
  if(!lab.isConnected)return
  if(lab.open){
   if(!original){
    original=picture.querySelector('svg')
    original.replaceWith(svg)
   }
   update()
  }else if(original){
   picture.replaceChildren(original)
   original=null
  }
 }
 input.oninput=update
}

export function activate(c,p,s){
 const view=views[c+'/'+p+'/'+s]
 if(view)return bindView(view,s)
 if(c===7&&p===9&&s>0)return bindFlight(s)
 if(c===7&&(p===1&&(s===1||s===3)||p===8&&s>0))return bindMap(p,s)
 if(c===6&&p===10&&(s===1||s===3))return bindShadow(s)
 if(c===6&&p===3&&s>0)return bindSticker(s)
 if(c===5&&p===9&&(s===1||s===3))return bindExample(s,false)
 if(c===6&&p===1&&s===1)return bindExample(s,true)
 if(c===5&&p===10&&s>0)return bindBudget(s)
 if(c===4&&p===10&&(s===0||s===3))return bindPairs(s)
 if(c===5&&p===3&&s>=2)return bindSavings(s)
 if(c===4&&p===9&&s>=2)return bindContacts(s)
 const lab=document.querySelector('#posterLab')
 if(lab)return tryWidths(lab)
 const bill=document.querySelector('#billCheck')
 if(bill){
  const buttons=bill.querySelectorAll('button')
  buttons.forEach(button=>button.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
   bill.querySelector('output').textContent=bills[p].responses[button.dataset.choice]
  })
  return
 }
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
 if(scan)bindFareGraph(scan,p===4)
}

const lab=(name,controls)=>`<section class="exampleLab" id="${name}Lab">${controls}<output aria-live="polite"></output></section>`
function bindExample(step,zoom){
 const panel=document.querySelector('.exampleLab')
 const slider=panel.querySelector('input')
 const buttons=panel.querySelectorAll('button')
 const copy=document.querySelector('.explain .copy'),original=copy.textContent
 function update(n,initial=false){
  let feedback
  const changed=zoom&&!panel.querySelector('[data-height="'+n+'"][aria-pressed=true]')
  if(slider){
   const last=2+3*(n-1),pair=2+last,both=n*pair,mid=pair/2
   const middle=n%2?'The middle ₹'+mid+' pairs with its copy.':'The middle two amounts swap places in the copy.'
   feedback='Two lists give ₹'+both+'. One list gives ₹'+both/2+'.'
   copy.textContent=n===5?original:'Reverse a copy of the '+n+' amounts. '+middle+' Read down the first column. ₹2 + ₹'+last+' makes ₹'+pair+'. Each time the top gains ₹3, the bottom loses ₹3. All '+n+' columns have the same total.'
   panel.querySelector('b').textContent=n
   for(const b of buttons)b.disabled=n===(b.dataset.adjust==='1'?+slider.max:+slider.min)
  }else{
   for(const b of buttons)b.setAttribute('aria-pressed',String(n===Number(zoom?b.dataset.height:b.dataset.seats)))
   panel.classList.toggle('retry',zoom?n!==6:n!==105)
   if(zoom){
    feedback=n===6?'6 cm tall. Both lengths double. The sun stays round.':'3 cm tall. Only the width doubles. Look how flat the sun gets.'
    copy.textContent=n===6?original:'The original and the print both climb 3 cm. Now the climb takes 8 cm across instead of 4 cm. That makes the slope flatter. Try doubling the height to keep the same steepness.'
   }else{
    feedback=n===119?'119 uses seven jumps. Row 1 starts with 3 seats. How many gaps take you to row 7?':
     n===210?'210 counts two cinemas. Each row appears twice. How many seats are in one copy?':
     '105 seats! Six jumps take us to 27. Seven pairs of 30 give 210, and half of that is 105.'
   }
  }
  const svg=document.querySelector('#picture svg')
  if(!initial){
   svg.innerHTML=zoom?logoScene(step,n):prizeScene(step,n)
   // Keep the width fixed while changing the height. A paused or
   // reduced-motion diagram always shows the final measurements.
   const moving=changed&&!svg.closest('.frozen')&&svg.getAnimations({subtree:true}).length
   for(const a of svg.getAnimations({subtree:true}))a.finish()
   if(moving){
    const print=svg.querySelector('.peakZoom,.peakStretch')
    print.classList.add(n===6?'restorePeak':'flattenPeak')
   }
  }
  svg.setAttribute('aria-label',copy.textContent+' '+feedback)
  panel.querySelector('output').textContent=feedback
 }
 if(slider){
  slider.oninput=()=>update(+slider.value)
  for(const b of buttons)b.onclick=()=>{
   slider.value=+slider.value+Number(b.dataset.adjust)
   update(+slider.value)
  }
  update(+slider.value,true)
 }else{
  for(const b of buttons)b.onclick=()=>update(Number(zoom?b.dataset.height:b.dataset.seats))
  if(zoom)update(6,true)
 }
}

const stickerOptions=[
 null,
 ['Print size','scale',[1,1.5,2],'×'],
 ['Trace a side','edge',Object.keys(stickerEdges),''],
 ['Ribbon for XY','length',[10,12,15],' cm']
]
function stickerControls(step){
 const [title,attr,choices,unit]=stickerOptions[step]
 return lab('sticker',`<p>${title}</p><div>${choices.map(n=>
  `<button data-${attr}="${n}" aria-pressed="false">${n}${unit}</button>`).join('')}</div>`)
}
function bindSticker(step){
 const panel=document.querySelector('#stickerLab')
 const buttons=panel.querySelectorAll('button')
 const copy=document.querySelector('.explain .copy')
 const [title,attr]=stickerOptions[step]
 panel.querySelector('div').setAttribute('role','group')
 panel.querySelector('div').setAttribute('aria-label',title)
 let previous=1
 function select(button,initial=false){
  const raw=button.dataset[attr],value=step===2?raw:Number(raw)
  let message
  if(step===1){
   message='4 cm × '+value+' = '+4*value+' cm. '+(value===1?'A flip keeps the length.':'PQ is longer than AB. The same corners still match.')
  }else if(step===2){
   const match=stickerEdges[value]
   message=`${value[0]} goes to ${match[0]} and ${value[1]} goes to ${match[1]}. So ${value} matches ${match}.`
  }else{
   message=value===10?'10 cm fits FD before enlargement. DE grew from 6 to 9. Multiply FD by the same factor.':
    value===12?'12 cm fits ZX, the partner of EF. Trace X and Y back to F and D. Which length should grow?':
    '15 cm fits XY. It matches FD, so the 10 cm edge grows by a factor of 9 ÷ 6 = 1.5.'
   panel.classList.toggle('retry',value!==15)
  }
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))
  panel.querySelector('output').textContent=message
  const svg=document.querySelector('#picture svg')
  if(!initial){
   svg.innerHTML=stickerScene(step,value,previous)
   // New answers and paused diagrams must reflect the choice immediately.
   if(step===3||svg.closest('.frozen'))for(const a of svg.getAnimations({subtree:true}))a.finish()
  }
  svg.setAttribute('aria-label',copy.textContent+' '+message)
  if(step===1)previous=value
 }
 for(const button of buttons)button.onclick=()=>select(button)
 if(step!==3)select(buttons[0],true)
}

function shadowControls(step){
 const sun=step===1
 const label=sun?'Change the sun’s position':'Flagpole shadow now?'
 const options=sun?[[4,'Lower'],[3,'Photo'],[1.5,'Higher']]:[[4.5,'4.5 m'],[8,'8 m'],[12,'12 m']]
 return lab('shadow',`<p>${label}</p><div role="group" aria-label="${label}">${options.map(([value,name])=>
  `<button data-${sun?'shadow':'length'}="${value}" aria-pressed="false">${name}</button>`).join('')}</div>`)
}
function bindShadow(step){
 const panel=document.querySelector('#shadowLab'),buttons=panel.querySelectorAll('button')
 const copy=document.querySelector('.explain .copy')
 const sun=step===1
 let previous=3
 function select(button,initial=false){
  const value=Number(sun?button.dataset.shadow:button.dataset.length)
  let feedback
  if(sun){
   const change=value===4?'Lower sun, longer shadows.':value===1.5?'Higher sun, shorter shadows.':'In the photo,'
   feedback=change+' '+value+' m and '+4*value+' m. The tower shadow is always four times as long.'
  }else{
   feedback=value===12?'12 m fits the morning. Which shadow does the stick cast now?':
    value===4.5?'4.5 m reverses the ratio. The stick’s shadow is longer than the stick. Look for a shadow longer than 6 m.':
    '8 m fits now. Four times the height means four times the current 2 m shadow.'
   panel.classList.toggle('retry',value!==8)
  }
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))
  const svg=document.querySelector('#picture svg')
  if(!initial){
   svg.innerHTML=shadowScene(step,value,previous)
   if(!sun||svg.closest('.frozen'))for(const a of svg.getAnimations({subtree:true}))a.finish()
  }
  previous=value
  svg.setAttribute('aria-label',copy.textContent+' '+feedback)
  panel.querySelector('output').textContent=feedback
 }
 for(const button of buttons)button.onclick=()=>select(button)
 if(sun)select(buttons[1],true)
}

const views={
 '12/5/1':['scoop','pours','Level scoops in the jar',[['1','1'],['2','2'],['3','3']],scoopScene],
 '12/5/3':['scoop','guess','How many short scoops?',[['2','2'],['3','3'],['6','6']],scoopScene],
 '11/8/1':['tart','measure','Compare the lengths',[['cut','Cut'],['height','Height'],['side','Side']],tartScene],
 '11/8/3':['tart','guess','Strip area in cm²',[['twice','7'],['four','13'],['all','75']],tartScene],
 '9/9/1':['mast','place','Where are the cameras?',[['apart','Either side'],['same','Both left']],mastScene],
 '9/9/3':['mast','guess','Camera gap in metres',[['sum','12 + 4√3'],['gap','12 − 4√3'],['near','4√3']],mastScene],
 '8/5/1':['swap','look','Which corner are you at?',[['A','Foot A'],['B','Top B']],swapScene],
 '8/5/3':['swap','guess','Cosine at the anchor Q',[['12/13','12/13'],['5/13','5/13'],['5/12','5/12']],swapScene],
 '6/2/1':['scale','tall','Keep the base at 8 cm',[['5','5 cm'],['6','6 cm'],['7','7 cm']],scaleScene],
 '6/2/3':['scale','guess','Length of the shorter leg',[['8','8 cm'],['9','9 cm'],['10','10 cm']],scaleScene],
 '5/4/1':['seating','row','Which row needs tickets?',[['1','Row 1'],['4','Row 4'],['6','Row 6']],seatingScene],
 '5/4/3':['seating','guess','Balance at the start of day 6',[['0','₹0'],['7','₹7'],['35','₹35']],seatingScene],
 '5/8/1':['wraps','duo','Choose two days to pair',[['1','1 and 6'],['2','2 and 5'],['3','3 and 4']],wrapsScene],
 '5/8/3':['wraps','guess','Most books on the top shelf',[['3','3'],['4','4'],['5','5']],wrapsScene],
 '4/5/1':['sign','width','Turn the corner tile',[['3','3 wide'],['1','1 wide']],signScene],
 '4/5/3':['sign','guess','Corner width × height',[['1','1 × 4'],['2','2 × 2'],['4','4 × 1']],signScene],
 '5/6/1':['card','gaps','Divide the ₹30 drop by how many gaps?',[['4','4'],['5','5'],['6','6']],cardScene],
 '5/6/3':['card','guess','Points after visit 1',[['3','3'],['7','7'],['31','31']],cardScene],
 '4/6/1':['patio','split','Strip widths in metres',[['1','1 + 5'],['2','2 + 4'],['3','3 + 3']],patioScene],
 '4/6/3':['patio','guess','Original side length',[['6','6 m'],['2','2 m'],['-10','−10 m']],patioScene],
 '4/8/1':['spray','level','Height of the gold line',[['0','0 m'],['4','4 m'],['8','8 m']],sprayScene],
 '4/8/3':['spray','guess','Full width of the arch',[['half','2√3 m'],['full','4√3 m'],['right','3 + 2√3 m']],sprayScene],
 '3/10/1':['cafe','order','Compare a second bill',[['copy','Bill A'],['error','Bill B'],['fewer','Bill C']],cafeScene],
 '3/10/3':['cafe','guess','Which gives no solution?',[['4','k = 4'],['6','k = 6'],['8','k = 8']],cafeScene],
 '4/7/1':['jet','branch','Choose a sign in ±',[['plus','Plus'],['minus','Minus'],['pair','Both']],jetScene],
 '4/7/3':['jet','guess','Width of the arch',[['2','2 m'],['3','3 m'],['4','4 m']],jetScene],
 '3/6/1':['clue','rate','Try a price per minute',[['1','₹1/min'],['2','₹2/min'],['3','₹3/min']],clueScene],
 '3/6/3':['clue','guess','Which gives one solution?',[['copy','Bill A'],['fresh','Bill B'],['clash','Bill C']],clueScene],
 '3/7/1':['cinema','ticket','Try a ticket price',[['50','₹50 each'],['60','₹60 each'],['70','₹70 each']],cinemaScene],
 '3/7/3':['cinema','guess','Fee per booking',[['50','₹50'],['80','₹80'],['40','₹40']],cinemaScene],
 '3/4/1':['ride','minute','Time on both meters',[['2','2 min'],['2.5','2.5 min'],['3','3 min']],rideScene],
 '3/4/3':['ride','guess','Green’s rate per minute',[['2','₹2/min'],['4','₹4/min'],['6','₹6/min']],rideScene],
 '3/5/1':['parcel','distance','Same distance for both',[['0','0 km'],['3','3 km'],['6','6 km']],parcelScene],
 '3/5/3':['parcel','guess','Which plan never ties?',[['once','Plan A'],['always','Plan B'],['never','Plan C']],parcelScene],
 '1/10/1':['robot','move','Move from √5',[['plus','+2'],['back','−2'],['cancel','−√5']],robotScene],
 '1/10/3':['robot','guess','Which is rational?',[['add','3 + √2'],['triple','3√2'],['undo','3 + √2 − √2']],robotScene],
 '2/6/1':['mixer','input','Set the dial',[['0','0'],['4','4'],['-1','−1']],mixerScene],
 '2/6/3':['mixer','guess','Which two settings give 6?',[['old','−1 and 4'],['both','−2 and 5'],['mixed','−2 and 4']],mixerScene],
 '1/9/1':['proof','ratio','Try a diagonal length in cm',[['7/5','7/5'],['10/7','10/7'],['17/12','17/12']],proofScene],
 '1/9/3':['proof','guess','What does b² equal?',[['nine','9k²'],['three','3k²'],['one','k²']],proofScene],
 '2/5/1':['wire','lift','Height of the lowest point',[['-1','−1'],['0','0'],['1','1']],wireScene],
 '2/5/3':['wire','guess','Lift from y = −4',[['2','2 units'],['4','4 units'],['5','5 units']],wireScene],
 '1/8/1':['wall','pack','Photos in a pack',[['3','3'],['4','4'],['9','9']],wallScene],
 '1/8/3':['wall','guess','Which number must divide n?',[['25','25'],['5','5'],['10','10']],wallScene],
 '2/4/1':['bowl','position','Horizontal position x',[['0','0'],['-2','−2'],['2','2']],bowlScene],
 '2/4/3':['bowl','guess','Which are the zeroes?',[['only','3 only'],['both','0 and 3'],['minus','0 and −3']],bowlScene],
 '1/6/1':['prime','first','Rows of 12 lights',[['8','8'],['6','6'],['5','5']],primeScene],
 '1/6/3':['prime','guess','Lights in each new row',[['6','6'],['72','72'],['432','432']],primeScene],
 '1/11/1':['sheet','side','Side of one square',[['10','10 cm'],['5','5 cm'],['15','15 cm']],sheetScene],
 '1/11/3':['sheet','guess','Number of stickers',[['18','18'],['6','6'],['5','5']],sheetScene],
 '1/4/1':['bag','bags','How many identical bags?',[['4','4'],['3','3'],['6','6']],bagScene],
 '1/4/3':['bag','guess','Greatest number of bags',[['4','4'],['8','8'],['12','12']],bagScene],
 '1/5/1':['pulse','delay','First gold flash',[['0','0 s'],['2','2 s'],['1','1 s']],pulseScene],
 '1/5/3':['pulse','guess','First match',[['8','8 s'],['18','18 s'],['24','24 s']],pulseScene],
 '11/4/1':['beam','angle','Turn the light',[['60','60°'],['90','90°'],['120','120°']],beamScene],
 '11/4/3':['beam','guess','Sprinkler turn',[['45','45°'],['90','90°'],['180','180°']],beamScene],
 '11/6/1':['fence','rails','How much fence?',[['0','Arc only'],['1','+ 1 side'],['2','+ 2 sides']],fenceScene],
 '11/6/3':['fence','guess','Trim length in cm',[['arc','5π'],['frame','5π + 10'],['full','10π + 10']],fenceScene],
 '12/3/1':['tin','ends','Which parts need paper?',[['0','Side'],['1','+ Base'],['2','+ Both ends']],tinScene],
 '12/3/3':['tin','guess','Paper area in cm²',[['42','42π'],['51','51π'],['60','60π']],tinScene],
 '11/7/1':['cut','piece','Find each piece',[['sector','Sector'],['triangle','Triangle'],['scrap','Scrap']],cutScene],
 '11/7/3':['cut','guess','Scrap area in cm²',[['18','18'],['10','10'],['28','28']],cutScene],
 '12/8/1':['join','build','When do we paint?',[['apart','Apart'],['joined','Joined'],['fixed','On board']],joinScene],
 '12/8/3':['join','guess','Painted area in cm²',[['32','32π'],['40','40π'],['48','48π']],joinScene],
 '13/2/1':['group','seconds','Time on the gold dot',[['10','10 s'],['9','9 s'],['20','20 s']],groupScene],
 '13/2/3':['group','guess','Class mark in minutes',[['25','25'],['35','35'],['30','30']],groupScene],
 '13/3/1':['mean','slow','Rounds in the 20–30 s group',[['3','3 rounds'],['1','1 round'],['5','5 rounds']],meanScene],
 '13/3/3':['mean','guess','Long rides needed',[['2','2'],['4','4'],['6','6']],meanScene],
 '13/6/1':['queue','cutoff','Waited less than (minutes)',[['10','10'],['20','20'],['30','30'],['40','40']],queueScene],
 '13/6/3':['queue','guess','Median class in minutes',[['0','0–5'],['5','5–10'],['10','10–15'],['15','15–20']],queueScene],
 '13/7/1':['median','before','Fans waiting under 10 min',[['2','2 fans'],['5','5 fans'],['7','7 fans']],medianScene],
 '13/7/3':['median','guess','Estimated median in minutes',[['17.5','17.5'],['16.25','16.25'],['18.75','18.75']],medianScene],
 '13/8/1':['mode','day','Compare days',[['mon','Mon'],['tue','Tue'],['wed','Wed']],modeScene],
 '13/8/3':['mode','guess','Modal class in minutes',[['30','30–40'],['10','10–20'],['20','20–30'],['0','0–10']],modeScene],
 '14/6/1':['dice','sum','Pick a total',[['7','7'],['12','12'],['5','5']],diceScene],
 '14/6/3':['dice','guess','Chance of at least 10',[['names','3/11'],['pairs','6/36'],['one','3/36']],diceScene],
 '13/10/1':['rounds','rounds','Rounds paying 25 tickets',[['1','1'],['3','3'],['5','5']],roundsScene],
 '13/10/3':['rounds','guess','Rounds paying 10 tickets',[['3','3'],['2','2'],['5','5']],roundsScene],
 '14/9/1':['toss','event','How many heads win?',[['least','At least 1'],['one','Exactly 1'],['none','None']],tossScene],
 '14/9/3':['toss','guess','Chance of at least one six',[['once','10/36'],['union','11/36'],['twice','12/36']],tossScene],
 '13/9/1':['peak','leftcount','Orders under 10 minutes',[['2','2'],['5','5'],['7','7']],peakScene],
 '13/9/3':['peak','guess','Estimated mode in minutes',[['33','33'],['32','32'],['34','34']],peakScene],
 '14/10/1':['ticket','rule','After the first draw',[['keep','Keep it out'],['return','Put it back']],ticketScene],
 '14/10/3':['ticket','guess','Chance of exactly one winner',[['half','6/20'],['either','12/20'],['back','12/25']],ticketScene],
 '12/1/1':['tank','depth','Water depth',[['1','1 dm'],['2','2 dm'],['3','3 dm']],tankScene],
 '12/1/3':['tank','guess','Glass area in dm²',[['30','30'],['47','47'],['62','62']],tankScene],
 '9/8/1':['harbour','layout','Where are the boats?',[['right','Both right'],['apart','One each'],['left','Both left']],harbourScene],
 '9/8/3':['harbour','guess','Gap between the marks',[['12','12 m'],['24','24 m'],['18','18 m']],harbourScene],
 '11/3/1':['pizza','radius','Pizza radius',[['3','3 cm'],['6','6 cm'],['9','9 cm']],pizzaScene],
 '11/3/3':['pizza','guess','Ribbon length',[['9','9π cm'],['18','18π cm'],['27','27π cm']],pizzaScene],
 '10/4/1':['road','side','Move the thread along the road',[['left','Left'],['touch','At T'],['right','Right']],roadScene],
 '10/4/3':['road','guess','Distance along the shelf',[['8','8 cm'],['12','12 cm'],['13','13 cm']],roadScene],
 '11/2/1':['roll','turn','How far should the wheel turn?',[['quarter','¼ turn'],['half','½ turn'],['full','1 turn']],rollScene],
 '11/2/3':['roll','guess','How many turns?',[['1.5','1½'],['3','3'],['6','6']],rollScene],
 '9/7/1':['look','down','Tilt below horizontal',[['30','30°'],['45','45°'],['60','60°']],lookScene],
 '9/7/3':['look','guess','Distance along the ground',[['short','2√3 m'],['across','6√3 m'],['long','12 m']],lookScene],
 '10/3/1':['pin','pin','Distance from O to the pin',[['2','2 cm'],['4','4 cm'],['8','8 cm']],pinScene],
 '10/3/3':['pin','guess','Move the pin to the right',[['1','1 cm'],['2','2 cm'],['3','3 cm']],pinScene],
 '9/6/1':['kite','reel','Reel height above ground',[['1.5','1.5 m'],['0','0 m'],['2','2 m']],kiteScene],
 '9/6/3':['kite','guess','How long is the line?',[['8','8 m'],['16','16 m'],['19','19 m']],kiteScene],
 '10/2/1':['rim','offset','Distance from centre to line',[['3','3 cm'],['4','4 cm'],['5','5 cm'],['6','6 cm']],rimScene],
 '10/2/2':['rim','pivot','Keep T fixed. Turn the edge.',[['flat','Level'],['left','Tilt left'],['right','Tilt right']],rimScene],
 '10/2/3':['rim','guess','How far should it move?',[['7','7 cm'],['1','1 cm'],['9','9 cm']],rimScene],
 '9/4/1':['field','sun','Sun angle above the horizon',[['30','30°'],['45','45°'],['60','60°']],fieldScene],
 '9/4/3':['field','guess','How long is the shadow?',[['short','2√3 m'],['long','6√3 m'],['same','6 m']],fieldScene],
 '9/5/1':['climb','camera','Lens height above ground',[['0','0 m'],['1.5','1.5 m'],['3','3 m']],climbScene],
 '9/5/3':['climb','guess','Camera gap in metres',[['near','4√3'],['gap','12 − 4√3'],['sum','12 + 4√3']],climbScene],
 '9/2/1':['tower','distance','Light to tower base',[['12','12 m'],['8','8 m'],['16','16 m']],towerScene],
 '9/2/3':['tower','guess','Height above the anchor?',[['half','5√2 m'],['ten','10 m'],['cord','10√2 m']],towerScene],
 '9/3/1':['mural','lens','Lens height above ground',[['1.5','1.5 m'],['0','0 m'],['3.5','3.5 m']],muralScene],
 '9/3/3':['mural','guess','How high is the lens?',[['0','0 m'],['2','2 m'],['16','16 m']],muralScene],
 '8/4/1':['slope','run','Keep the rise at 3 m. Change the run.',[['4','4 m'],['2','2 m'],['0','0 m']],slopeScene],
 '8/4/3':['slope','guess','Tangent of the flight angle?',[['3/5','3/5'],['3/4','3/4'],['4/3','4/3']],slopeScene],
 '9/1/1':['moon','vertical','Dial reading from straight up',[['60','60°'],['45','45°'],['30','30°']],moonScene],
 '9/1/3':['moon','guess','Which dial setting hits the ball?',[['60','60°'],['30','30°'],['90','90°']],moonScene],
 '8/2/1':['ratio','size','What if we change the cable?',[['base','Start'],['double','Double'],['low','Flatter']],sineScene],
 '8/2/3':['ratio','guess','How much height does the lift gain?',[['5','5 m'],['10','10 m'],['24','24 m']],sineScene],
 '8/3/1':['ratio','rise','Tip height above the pivot',[['3','3 m'],['4','4 m'],['0','Level']],cosineScene],
 '8/3/3':['ratio','guess','Length of the crane boom?',[['9.6','9.6 m'],['15','15 m'],['12','12 m']],cosineScene],
 '7/10/1':['bridge','route','Try a different direction',[['across','Slant'],['vertical','Up'],['flat','Right']],bridgeScene],
 '7/10/3':['bridge','end','Where does the pier end?',[['double','(4, 4)'],['finish','(2, −1)'],['move','(2, −3)']],bridgeScene],
 '8/1/1':['ramp','angle','Pick the angle to look from',[['A','Foot A'],['B','Top B']],rampScene],
 '8/1/3':['ramp','length','Opposite the angle at the kite?',[['5','5 m'],['12','12 m'],['13','13 m']],rampScene]
}
function viewControls([name,attr,title,choices]){
 return lab(name,`<p>${title}</p><div>${choices.map(([key,label])=>
  `<button data-${attr}="${key}" aria-pressed="false">${label}</button>`).join('')}</div>`)
}
function bindView([name,attr,,,scene],step){
 const panel=document.querySelector('#'+name+'Lab')
 const buttons=panel.querySelectorAll('button')
 const copy=document.querySelector('.explain .copy'),original=copy.textContent
 function select(button,initial=false){
  const previous=panel.querySelector('[aria-pressed=true]')?.dataset[attr]
  const {graphic,feedback,detail,ok,animateChoice,startAt}=scene(step,button.dataset[attr],previous)
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))
  panel.classList.toggle('retry',step===3&&!ok)
  panel.querySelector('output').textContent=feedback
  copy.textContent=step!==3&&button!==buttons[0]?detail:original
  const svg=document.querySelector('#picture svg')
  svg.setAttribute('aria-label',copy.textContent+' '+feedback)
  if(initial)return
  svg.innerHTML=graphic
  if((step===3&&!animateChoice)||svg.closest('.frozen')){
   for(const a of svg.getAnimations({subtree:true}))a.finish()
  }else if(startAt){
   // Keep completed pieces in place on a change. Replay still starts at zero.
   for(const a of svg.getAnimations({subtree:true}))a.currentTime=startAt
  }
 }
 for(const button of buttons)button.onclick=()=>select(button)
 if(step!==3)select(buttons[0],true)
}
