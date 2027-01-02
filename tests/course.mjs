import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {serve} from './serve.mjs'
import {algebra} from '../algebra.js'
import {geometry} from '../geometry.js'
import {measures} from '../measures.js'
import {focus} from '../focus.js'
import {coach} from '../coach.js'

const groups=[...algebra,...geometry,...measures]
assert.equal(groups.length,14)
for(const [i,lessons] of groups.entries()){
 assert.ok(lessons.length>=10)
 assert.equal(coach[i+1].length,lessons.length)
 assert.equal(focus[i].length,lessons.length)
 for(const fields of lessons){
  assert.equal(fields.length,7)
  assert.ok(fields.every(s=>typeof s==='string'&&s.trim().length>0))
 }
}
const total=groups.flat().length
const live=process.argv.includes('--live'),server=live?null:await serve()
const url=live?'https://jbvadher.github.io/TheMathGames/':'http://127.0.0.1:'+server.address().port+'/TheMathGames/'
const mobile={viewport:{width:320,height:568},hasTouch:true,reducedMotion:'no-preference'}

async function journey(p){
 const tap=s=>p.locator(s).first().tap()
 const action=op=>tap('[data-action="'+op+'"]')
 const close=()=>tap('dialog [data-action=close]')
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mathgames-visual-v1')))
 const fits=async name=>assert.ok(await p.evaluate(()=>{
  const modal=document.querySelector('dialog[open]')
  return document.documentElement.scrollWidth<=innerWidth+1&&(!modal||modal.scrollWidth<=modal.clientWidth+1)
 }),name+' overflows')
 const visible=s=>p.locator(s).first().waitFor({state:'visible'})
 const legacy=JSON.stringify({badges:[2,3],pages:{0:{plays:2}},sound:true})
 await p.addInitScript(value=>{if(!localStorage.getItem('moonlight-express-v1'))localStorage.setItem('moonlight-express-v1',value)},legacy)
 await p.goto(url)
 await visible('.chapterCard')
 assert.equal(await p.locator('.chapterCard').count(),14)
 await fits('home')
 await p.fill('#search','probability')
 assert.ok(await p.locator('#chapters a[href="#chapter/14"]').count())
 await p.fill('#search','no-such-part-9988')
 assert.equal(await p.locator('.chapterCard').count(),0)
 await p.fill('#search',groups[0][0][0])
 assert.ok(await p.locator('#chapters a[href="#lesson/1/1/0"]').count())
 await p.fill('#search','')
 await tap('a[href="#chapter/1"]')
 await visible('.parts a')
 assert.equal(await p.locator('.parts a').count(),groups[0].length)
 await fits('chapter')
 await tap('.parts a')
 await visible('#picture svg')
 await action('outline')
 assert.equal(await p.locator('dialog .parts a').count(),groups[0].length)
 await fits('outline')
 await close()
 await action('all')
 assert.equal(await p.locator('dialog .diagram').count(),3)
 await fits('read all')
 await close()
 await action('expand')
 await visible('dialog .diagram')
 // The larger diagram is intentionally pannable in its dialog.
 assert.ok(await p.locator('dialog').evaluate(modal=>{
  const svg=modal.querySelector('.diagram')
  const main=document.querySelector('#picture svg')
  if(svg.clientWidth<=main.clientWidth||document.documentElement.scrollWidth>innerWidth+1)return false
  modal.scrollLeft=modal.scrollWidth
  const close=modal.querySelector('[data-action=close]').getBoundingClientRect()
  return close.left>=0&&close.right<=innerWidth+1
 }),'Enlarged diagram must keep the close button on screen')
 await close()
 await action('replay')
 await action('hold')
 assert.ok(await p.locator('.frozen').count())
 await action('hold')
 assert.equal(await p.locator('.frozen').count(),0)
 await action('settings')
 await tap('#still')
 await close()
 assert.equal((await saved()).still,true)
 await p.keyboard.press('ArrowRight')
 await visible('.stageBottom a.on[href="#lesson/1/1/1"]')
 await p.keyboard.press('ArrowLeft')
 await visible('.stageBottom a.on[href="#lesson/1/1/0"]')
 for(const s of [1,2,3]){
  await tap('.stepNav .primary')
  await visible('.stageBottom a.on[href="#lesson/1/1/'+s+'"]')
  assert.equal(await p.textContent('.copy'),groups[0][0][s===3?5:s+1])
  await fits('step '+s)
 }
 await tap('#answer summary')
 assert.equal(await p.innerText('#answer p'),groups[0][0][6])
 await action('finish')
 await visible('.stageBottom a.on[href="#lesson/1/2/0"]')
 assert.deepEqual((await saved()).done,['1/1'])
 await p.reload()
 await visible('#picture svg')
 assert.equal((await saved()).last,'1/2')
 assert.ok(await p.locator('html.still').count())
 assert.equal(await p.locator('#picture').evaluate(el=>el.getAnimations({subtree:true}).length),0)
 // Reviewing a completed explanation must preserve this exact step.
 await p.goto(url+'#lesson/1/1/2')
 await visible('.takeaway')
 await tap('.brand')
 await tap('.hero a[href="#lesson/1/1/2"]')
 await visible('.takeaway')
 await action('progress')
 assert.ok((await p.innerText('dialog')).includes('1 of '+total))
 await fits('progress')
 await action('clear')
 await action('erase')
 await visible('.chapterCard')
 await p.reload()
 await visible('.hero a[href="#lesson/1/1/0"]')
 const cleared=await saved()
 assert.deepEqual(cleared.done,[])
 assert.equal(cleared.last,'','Reset from inside a lesson must not re-save that lesson')
 assert.equal(cleared.still,true)
 assert.equal(await p.evaluate(()=>localStorage.getItem('moonlight-express-v1')),legacy)
}

// Limit the number of history changes per document for browsers with a
// history API rate limit. Use the actual router, including direct entry.
async function explore(p){
 const visit=async part=>{
  await p.goto(url+'#lesson/'+part)
  await p.waitForFunction(hash=>location.hash==='#lesson/'+hash&&document.querySelector('.explore summary')!==null,part)
  await p.locator('.explore summary').tap()
 }
 for(const s of [2,3]){
  await visit('2/9/'+s)
  const x=p.locator('#pairTest input').first(),y=p.locator('#pairTest input').last()
  await p.locator('#pairTest').evaluate((box,step)=>{
   const [x,y]=box.querySelectorAll('input')
   const output=box.querySelector('output')
   for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){
    x.value=a
    y.value=b
    y.dispatchEvent(new Event('input',{bubbles:true}))
    const text=output.textContent.replaceAll('−','-')
    const correct=step===2?a+b===-3&&a*b===-4:a+b===1&&a*b===-6
    if(!text.includes('= '+(a+b)+' · ')||!output.querySelector('b').textContent.replaceAll('−','-').endsWith('= '+a*b)||text.includes('Both clues fit')!==correct)throw Error('Stale clue '+[step,a,b,text])
   }
  },s)
  for(const [a,b] of [[-2,2],[-4,1],[1,-4],[0,-3],[3,-2],[-2,3],[0,0]]){
   await x.fill(String(a));await y.fill(String(b))
   const text=await p.innerText('#pairTest output')
   assert.ok(text.replaceAll('−','-').includes('= '+(a+b)+' · '),text)
   assert.equal(text.includes('Both clues fit'),s===2?a+b===-3&&a*b===-4:a+b===1&&a*b===-6)
  }
 }
 for(const part of [4,5]){
  await visit('3/'+part+'/2')
  for(let i=0;i<=(part===4?10:12);i++){
   const t=i/2,a=(part===4?7:10)+2*t,b=part===4?2+4*t:15+2*t
   await p.locator('#scan input').fill(String(t))
   assert.ok((await p.innerText('#scan output')).includes('Gold ₹'+a+' · Green ₹'+b))
   assert.ok((await p.textContent('#picture')).includes('₹'+a+' and ₹'+b))
  }
 }
}

async function receipts(p){
 const check=p.locator('details#billCheck')
 const selected=check.locator('button[aria-pressed="true"]')
 const feedback=check.locator('output[aria-live="polite"]')
 for(const [part,clues,amounts] of [[8,['₹85','1 roll','2 teas'],['₹40','₹20']],[9,['₹690','6 frames'],['₹690','₹90']]]){
  const path='#lesson/3/'+part+'/'
  const at=step=>p.locator('.stageBottom a.on[href="'+path+step+'"]').waitFor()
  await p.goto(url+path+'0')
  await at(0)
  assert.equal(await selected.count(),0)
  await check.locator('summary').tap()
  const initial=await feedback.textContent()
  let previous=initial
  for(const choice of ['0','1','0']){
   await check.locator('button[data-choice="'+choice+'"]').tap()
   assert.equal(await selected.getAttribute('data-choice'),choice)
   const response=await feedback.innerText()
   assert.notEqual(response,previous,'Feedback must follow the latest choice')
   previous=response
   for(const clue of clues)assert.ok(response.includes(clue),response)
   assert.ok(await check.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1),'Receipt feedback overflows')
  }
  for(const [i,amount] of amounts.entries()){
   await p.locator('.stepNav .primary').tap()
   await at(i+1)
   assert.ok((await p.textContent('#picture svg')).includes(amount),path+(i+1)+' missing '+amount)
  }
  for(const step of [1,0]){
   await p.locator('.stepNav a.quiet').tap()
   await at(step)
  }
  assert.equal(await selected.count(),0)
  assert.equal(await feedback.textContent(),initial)
 }
}

async function posters(p){
 const lab=p.locator('details#posterLab')
 const slider=lab.locator('input[type=range]')
 const diagram=p.locator('#picture svg')
 const numbers=text=>text.replaceAll('−','-').match(/-?\d+/g)||[]
 for(const [part,min,max] of [[1,1,8],[4,-8,6]]){
  const hash='#lesson/4/'+part+'/2'
  await p.goto(url+hash)
  await p.locator('.stageBottom a.on[href="'+hash+'"]').waitFor()
  const original=await diagram.textContent()
  const description=await diagram.getAttribute('aria-label')
  // Input and the opening tap can share a task before the toggle event.
  await lab.evaluate(el=>{
   el.open=true
   el.querySelector('input').dispatchEvent(new Event('input',{bubbles:true}))
  })
  await p.locator('#picture .widthBoard').waitFor()
  await lab.locator('summary').tap()
  await p.waitForFunction(text=>document.querySelector('#picture svg').textContent===text,original)
  assert.equal(await diagram.getAttribute('aria-label'),description)
  await lab.locator('summary').tap()
  await p.locator('#picture .widthBoard').waitFor()
  for(let x=min;x<=max;x++){
   await slider.fill(String(x))
   const product=String(x*(x+3))
   const feedback=await lab.locator('output').innerText()
   const labels=await diagram.locator('.productValue').textContent()
   assert.ok(numbers(feedback).includes(String(x))&&numbers(feedback).includes(product),hash+' x='+x+' '+feedback)
   assert.equal(numbers(labels).at(-1),product,hash+' x='+x+' '+labels)
   assert.equal(feedback.includes('Fits'),x===5,feedback)
   if(x===5)assert.match(feedback,/x = 5/)
   if(x===-8)assert.match(feedback,/negative/i)
   assert.ok(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1),'Poster overflows at '+x)
   if(x===min){
    await p.locator('[data-action=expand]').tap()
    assert.equal(await p.locator('dialog .diagram').textContent(),await diagram.textContent())
    await p.locator('dialog [data-action=close]').first().tap()
   }
  }
  await lab.locator('summary').tap()
  await p.waitForFunction(text=>document.querySelector('#picture svg').textContent===text,original)
 }
 await p.locator('.stepNav .primary').tap()
 await p.locator('.stageBottom a.on[href="#lesson/4/4/3"]').waitFor()
 for(const length of ['6 cm','10 cm'])assert.ok((await diagram.textContent()).includes(length))
 await p.locator('#answer summary').tap()
 const answer=await p.innerText('#answer p')
 assert.ok(answer.includes('−9')&&answer.includes('96'),answer)
}

async function contacts(p){
 const lab=p.locator('#contactLab')
 const selected=lab.locator('button[aria-pressed="true"]')
 const feedback=lab.locator('output[aria-live="polite"]')
 const diagram=p.locator('#picture svg')
 const at=step=>p.locator('.stageBottom a.on[href="#lesson/4/9/'+step+'"]').waitFor()
 const choose=n=>lab.locator('button[data-level="'+n+'"]').tap()
 await p.goto(url+'#lesson/4/9/2')
 await at(2)
 for(const middle of [4,9]){
  if(middle===4)assert.equal(await selected.getAttribute('data-level'),'4')
  else assert.equal(await selected.count(),0)
  // Both curves give D = 4, 0, −4 one unit below, at and above the touch.
  for(const delta of [-1,0,1,0]){
   const n=middle+delta,hits=1-delta
   await choose(n)
   assert.equal(await selected.count(),1)
   assert.equal(await selected.getAttribute('data-level'),String(n))
   const text=await feedback.innerText()
   assert.ok(text.includes(hits+(hits===1?' contact':' contacts')),text)
   assert.ok(text.includes('D = '+['4','0','−4'][delta+1]),text)
   assert.equal(await diagram.locator('circle.hit').count(),hits,text)
   const xs=await diagram.locator('circle.hit').evaluateAll(dots=>dots.map(dot=>+dot.getAttribute('cx')))
   const origin=middle===4?108:92,unit=middle===4?106:76
   const solutions=xs.map(cx=>(cx-origin)/unit)
   const midpoint=middle===4?2:3
   assert.deepEqual(solutions,delta===0?[midpoint]:delta===1?[]:[midpoint-1,midpoint+1])
   for(const x of solutions)assert.equal(x*x-2*midpoint*x+n,0)
   assert.ok(text.includes((4*middle)+' − 4 × '+n+' = '+['4','0','−4'][delta+1]),text)
   assert.equal(await diagram.evaluate(svg=>svg.getAnimations({subtree:true}).length),0)
   assert.ok(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1),'Contact feedback overflows at '+n)
   if(delta===-1){
    await p.locator('[data-action=expand]').tap()
    const clone=p.locator('dialog .diagram')
    assert.equal(await clone.textContent(),await diagram.textContent())
    assert.equal(await clone.locator('circle.hit').count(),hits)
    await p.locator('dialog [data-action=close]').first().tap()
   }
  }
  if(middle===4){
   await choose(5)
   await p.locator('.stepNav .primary').tap()
   await at(3)
  }
 }
 await p.locator('#answer summary').tap()
 assert.match(await p.innerText('#answer p'),/9\s*m/)
 await p.locator('.stepNav a.quiet').tap()
 await at(2)
 assert.equal(await selected.getAttribute('data-level'),'4')
 assert.equal(await diagram.locator('circle.hit').count(),1)
 await p.locator('.stepNav .primary').tap()
 await at(3)
 assert.equal(await selected.count(),0)
 assert.equal(await diagram.locator('circle.hit').count(),0)
 assert.equal(await p.locator('#answer').getAttribute('open'),null)
}

function countTools(p){
 const diagram=p.locator('#picture svg')
 const scene=async path=>{
  await p.goto(url+'#lesson/'+path)
  await p.locator('.stageBottom a.on[href="#lesson/'+path+'"]').waitFor()
 }
 const verify=async()=>{
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  assert.equal(await diagram.evaluate(svg=>svg.getAnimations({subtree:true}).length),0)
 }
 const expand=async()=>{
  await p.locator('[data-action=expand]').tap()
  const clone=p.locator('dialog .diagram')
  assert.equal(await clone.textContent(),await diagram.textContent())
  assert.equal(await clone.getAttribute('aria-label'),await diagram.getAttribute('aria-label'))
  await p.locator('dialog [data-action=close]').first().tap()
 }
 const choose=async(id,attr,n,retry)=>{
  const panel=p.locator('#'+id)
  await panel.locator('button[data-'+attr+'="'+n+'"]').tap()
  assert.equal(await panel.locator('[aria-pressed=true]').getAttribute('data-'+attr),String(n))
  assert.equal(await panel.evaluate(el=>el.classList.contains('retry')),retry)
  await verify()
  return panel.locator('output[aria-live=polite]').innerText()
 }
 return {scene,diagram,verify,expand,choose}
}

async function counts(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 await scene('4/10/0')
 for(const n of [12,6,12])assert.match(await choose('pairLab','guess',n,n!==6),/6 handshakes/)
 await scene('4/10/1')
 assert.equal(await diagram.locator('.samePair').count(),6)
 await scene('4/10/2')
 assert.equal(await diagram.locator('.pairDot').count(),28)
 await scene('4/10/3')
 assert.equal(await diagram.locator('.snapshot').count(),45)
 for(const n of [9,10,11,10]){
  let pairs=0
  for(let i=1;i<n;i++)pairs+=i
  assert.ok((await choose('pairLab','guess',n,pairs!==45)).includes(pairs+' photos'))
  assert.equal(await diagram.locator('.snapshot').count(),pairs)
  if(n===11)await expand()
 }
 await p.locator('#answer summary').tap()
 assert.match(await p.innerText('#answer p'),/10 × 9 ÷ 2 = 45/)
 await scene('5/3/2')
 const lab=p.locator('#savingLab'),slider=lab.locator('input')
 for(const start of [1,0,1]){
  await choose('savingLab','start',start,false)
  for(let last=start;last<=5;last++){
   await slider.fill(String(last))
   const balances=[10]
   for(let day=start;day<last;day++)balances.push(balances.at(-1)+5)
   const message=await lab.locator('output').innerText()
   assert.ok(message.includes('Day '+last+' is term '+balances.length+'.'),message)
   assert.ok(message.includes('Balance ₹'+balances.at(-1)+'.'),message)
   assert.equal(await diagram.locator('.deposit').count(),balances.length-1)
   assert.deepEqual(await diagram.locator('.balanceIn text').allTextContents(),balances.slice(1).map(n=>'₹'+n))
   await verify()
   if(last===5&&start===0)await expand()
  }
 }
 await slider.press('ArrowLeft')
 assert.equal(await slider.inputValue(),'4')
 await p.locator('.stepNav .primary').tap()
 await p.locator('.stageBottom .on[href="#lesson/5/3/3"]').waitFor()
 for(const n of [30,33,36,33]){
  assert.ok((await choose('savingLab','amount',n,n!==33)).includes('₹33'))
  assert.equal(await diagram.locator('.deposit').count(),7)
  assert.ok((await diagram.textContent()).includes('₹12 + 7 × ₹3 = ₹33'))
 }
 await p.reload()
 await lab.waitFor()
 assert.equal(await lab.locator('[aria-pressed=true]').count(),0)
 assert.ok(!(await diagram.textContent()).includes('₹33'))
 await p.locator('#answer summary').tap()
 assert.match(await p.innerText('#answer p'),/7 × ₹3 = ₹33/)
}

async function copies(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 const lab=p.locator('#reverseLab'),slider=lab.locator('input[type=range]')
 const labels=async()=>(await diagram.locator('text').allTextContents()).join(' ')
 await scene('5/9/1')
 const check=async n=>{
  assert.equal(await slider.inputValue(),String(n))
  const amounts=[2,5,8,11,14,17,20].slice(0,n)
  const sum=amounts.reduce((a,b)=>a+b)
  const reversed=await diagram.locator('.reverseTile text').evaluateAll(labels=>
   labels.sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left).map(el=>Number(el.textContent)))
  assert.deepEqual(reversed,amounts.slice().reverse())
  for(const text of [await labels(),await lab.locator('output[aria-live=polite]').innerText()]){
   for(const value of [sum,2*sum])assert.ok(text.match(/\d+/g)?.includes(String(value)),text)
  }
  await verify()
 }
 await check(5)
 await slider.press('ArrowLeft')
 await check(4)
 await lab.locator('[data-adjust="-1"]').tap()
 await check(3)
 await slider.fill('6')
 await check(6)
 await lab.locator('[data-adjust="1"]').tap()
 await check(7)
 await expand()
 await slider.fill('5')
 await check(5)
 await scene('5/9/3')
 assert.equal(await lab.locator('[aria-pressed=true]').count(),0)
 const seats=3+7+11+15+19+23+27
 let previous=await lab.locator('output').innerText()
 for(const n of [119,seats,2*seats,seats]){
  const msg=await choose('reverseLab','seats',n,n!==seats)
  assert.notEqual(msg,previous)
  for(const text of [msg,await labels()])assert.ok(text.includes(String(n)),text)
  previous=msg
 }
 await p.locator('#answer summary').tap()
 assert.ok((await p.innerText('#answer p')).includes(String(seats)))
 await scene('6/1/1')
 assert.equal(await p.locator('#zoomLab [aria-pressed=true]').getAttribute('data-height'),'6')
 previous=await p.innerText('#zoomLab output')
 for(const height of [3,6,3]){
  const msg=await choose('zoomLab','height',height,height!==6)
  const sun=await diagram.locator('circle').last().boundingBox()
  assert.ok(Math.abs(sun.width/sun.height-6/height)<.02,'The sun should only flatten on a width-only stretch')
  assert.notEqual(msg,previous)
  for(const text of [msg,await labels()])assert.ok(text.includes(height+' cm'),text)
  previous=msg
 }
 await expand()
 await scene('6/1/3')
 const [sketch,sail]=await diagram.locator('path[fill^="#63ebbf"]').evaluateAll(nodes=>nodes.map(n=>n.getBBox().width))
 assert.equal(sail,4*sketch)
 await p.locator('#answer summary').tap()
 assert.match(await p.innerText('#answer p'),/8 cm/)
}

async function stickers(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 const lab=p.locator('#stickerLab'),selected=lab.locator('[aria-pressed=true]')
 const feedback=lab.locator('output[aria-live=polite]')
 // Check the drawn slices, since a mirrored label alone can hide
 // a sticker facing the wrong way or extending past its endpoints.
 const slices=async k=>{
  const [left,right]=await diagram.locator('.slice').evaluateAll(nodes=>nodes.map(node=>{
   const m=node.getCTM(),box=node.getBoundingClientRect()
   return {x:m.a,y:m.d,width:box.width,right:box.right,left:box.left}
  }))
  assert.ok(left.x>0&&right.x<0&&left.right<right.left)
  assert.ok(Math.abs(right.width/left.width-k)<.01&&Math.abs(right.y/left.y-k)<.01)
 }
 const scale=async k=>{
  await slices(k)
  assert.equal(await selected.getAttribute('data-scale'),String(k))
  assert.ok((await diagram.textContent()).includes('PQ = '+4*k+' cm'))
  assert.ok((await feedback.innerText()).includes('= '+4*k+' cm'))
  await verify()
 }
 await scene('6/3/0')
 await slices(1)
 await scene('6/3/1')
 await scale(1)
 await lab.locator('[data-scale="1.5"]').press('Enter')
 await scale(1.5)
 await expand()
 for(const k of [2,1.5,1]){
  await choose('stickerLab','scale',k,false)
  await scale(k)
 }
 await scene('6/3/2')
 for(const [side,match] of [['BC','QR'],['AC','PR'],['AB','PQ']]){
  const msg=await choose('stickerLab','edge',side,false)
  const pair=side+' matches '+match
  assert.ok(msg.includes(pair)&&(await diagram.textContent()).includes(pair))
 }
 await scene('6/3/3')
 assert.equal(await selected.count(),0)
 const initial=await feedback.innerText()
 let previous=initial
 for(const n of [10,15,12,15]){
  const msg=await choose('stickerLab','length',n,n!==15)
  assert.notEqual(msg,previous)
  for(const text of [msg,await diagram.textContent()])assert.ok(text.includes(n+' cm'),text)
  previous=msg
 }
 await expand()
 await p.locator('#answer summary').tap()
 assert.match(await p.innerText('#answer p'),/15 cm/)
 await scene('6/3/1')
 await scale(1)
 await scene('6/3/3')
 assert.equal(await selected.count(),0)
 assert.equal(await feedback.innerText(),initial)
 assert.equal(await p.locator('#answer').getAttribute('open'),null)
}

async function shadows(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 const lab=p.locator('#shadowLab'),selected=lab.locator('[aria-pressed=true]')
 const feedback=lab.locator('output[aria-live=polite]')
 const check=async n=>{
  assert.equal(await selected.getAttribute('data-shadow'),String(n))
  for(const text of [await feedback.innerText(),await diagram.textContent()]){
   for(const metres of [n,4*n])assert.ok(text.includes(metres+' m'),text)
  }
  // Moving the sun must change both rays together, including in the still view.
  const slopes=await diagram.locator('path.shadowRay').evaluateAll(rays=>rays.map(ray=>{
   const point=d=>ray.getPointAtLength(d).matrixTransform(ray.getCTM())
   const a=point(0),b=point(ray.getTotalLength())
   return (b.y-a.y)/(b.x-a.x)
  }))
  assert.equal(slopes.length,2)
  assert.ok(Math.abs(slopes[0]-slopes[1])<.01)
  assert.ok(Math.abs(slopes[0]-2/n)<.01)
  assert.ok(await diagram.locator('.skySun circle').evaluateAll(discs=>discs.length>0&&discs.every(c=>c.r.baseVal.value>0)))
  await verify()
  return Math.abs(slopes[0])
 }
 await scene('6/10/1')
 const original=await check(3)
 await lab.locator('[data-shadow="1.5"]').press('Enter')
 assert.ok(await check(1.5)>original)
 await expand()
 await choose('shadowLab','shadow',4,false)
 assert.ok(await check(4)<original)
 await choose('shadowLab','shadow',3,false)
 assert.equal(await check(3),original)
 await scene('6/10/3')
 assert.equal(await selected.count(),0)
 const initial=await feedback.innerText()
 for(const n of [4.5,8,12,8]){
  const msg=await choose('shadowLab','length',n,n!==8)
  const ray=diagram.locator('[data-flag-ray]')
  assert.equal(await ray.count(),n===4.5?0:1)
  if(n!==4.5){
   const ratio=await ray.evaluate(r=>r.getBBox().height/r.getBBox().width)
   assert.equal(ratio,n===8?1.5/2:1.5/3)
  }
  for(const text of [msg,await diagram.textContent()])assert.ok(text.includes(n+' m'),text)
 }
 await expand()
 await p.locator('#answer summary').tap()
 assert.match(await p.innerText('#answer p'),/8 m/)
 await scene('6/10/1')
 await check(3)
 await scene('6/10/3')
 assert.equal(await selected.count(),0)
 assert.equal(await feedback.innerText(),initial)
 assert.equal(await p.locator('#answer').getAttribute('open'),null)
}

async function maps(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 const lab=p.locator('#mapLab'),selected=lab.locator('[aria-pressed=true]')
 const feedback=lab.locator('output[aria-live=polite]')
 const pair=key=>'('+key[0]+', '+key[1]+')'
 const check=async(attr,key,point)=>{
  assert.equal(await selected.getAttribute('data-'+attr),key)
  for(const text of [await feedback.innerText(),await diagram.textContent()])assert.ok(text.includes(point),text)
  if(attr==='ratio'){
   const f={1:1/3,2:1/2,3:2/3}[key]
   const [x,y]=await diagram.locator('.mapPin').evaluate(g=>{
    const {e,f}=g.transform.baseVal.getItem(0).matrix
    return [e,f]
   })
   assert.equal(x,80+480*f)
   assert.equal(y,276-240*f)
   assert.ok((await p.innerText('.coachHeading')).includes('1 : 2'))
  }else if(await diagram.locator('.mapPin').count()){
   const pin=await diagram.locator('.mapPin').evaluate(g=>{
    const {e,f}=g.transform.baseVal.getItem(0).matrix
    return [(e-55)/60,(301-f)/60]
   })
   assert.deepEqual(pin,[...key].map(Number))
  }
  await verify()
 }
 for(const [part,attr,examples,answers] of [
  [1,'pin',[['32','(3, 2)'],['23','(2, 3)']],['32','34','43']],
  [8,'ratio',[['1','(−1, −1)'],['2','(0, −0.5)'],['3','(1, 0)']],['02','23','44']]
 ]){
  const example='7/'+part+'/1',practice='7/'+part+'/3'
  await scene(example)
  await check(attr,...examples[0])
  for(const [key,point] of examples.slice(1)){
   await lab.locator('[data-'+attr+'="'+key+'"]').press('Enter')
   await check(attr,key,point)
   assert.ok(!await lab.evaluate(el=>el.classList.contains('retry')))
  }
  await expand()
  await scene(practice)
  assert.equal(await selected.count(),0)
  const initial=await feedback.innerText(),[first,second,correct]=answers
  let previous=initial
  for(const key of [first,correct,second,correct]){
   const msg=await choose('mapLab','answer',key,key!==correct)
   assert.notEqual(msg,previous)
   await check('answer',key,pair(key))
   previous=msg
  }
  await expand()
  await p.locator('#answer summary').tap()
  assert.ok((await p.innerText('#answer p')).includes(pair(correct)))
  await scene(example)
  await check(attr,...examples[0])
  await scene(practice)
  assert.equal(await selected.count(),0)
  assert.equal(await feedback.innerText(),initial)
  assert.equal(await p.locator('#answer').getAttribute('open'),null)
 }
 await scene('7/8/2')
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mathgames-visual-v1')))
 const before=await saved()
 assert.equal(before.at,2)
 assert.equal(before.last,'7/8')
 for(const key of ['A','B','A','B']){
  const back=key==='B',ratio=back?'BP : PA = 2 : 1':'AP : PB = 1 : 2'
  await choose('mapLab','start',key,false)
  await check('start',key,'(−1, −1)')
  assert.ok((await feedback.innerText()).includes(ratio))
  assert.ok((await diagram.getAttribute('aria-label')).includes(ratio))
  assert.ok((await diagram.textContent()).includes((back?'(3 − 4, 1 − 2)':'(−3 + 2, −2 + 1)')+' = (−1, −1)'))
  const stop=diagram.locator('.trailRun'+key)
  assert.deepEqual(await stop.evaluate(c=>[c.cx.baseVal.value,c.cy.baseVal.value]),[158,196])
 }
 await expand()
 await p.reload()
 await check('start','A','(−1, −1)')
 assert.deepEqual(await saved(),before)
}

// Project marked points through actual animated transforms.
function samplePoints(diagram,times,points){
 return diagram.evaluate(async(svg,{times,points})=>{
  const frames=[],anims=svg.getAnimations({subtree:true})
  for(const a of anims)a.pause()
  for(const time of times){
   for(const a of anims)a.currentTime=time
   await new Promise(requestAnimationFrame)
   frames.push(points.map(([selector,x,y])=>{
    const m=svg.getCTM().inverse().multiply(svg.querySelector(selector).getCTM())
    const q=new DOMPoint(x,y).matrixTransform(m)
    return [q.x,q.y]
   }))
  }
  return frames
 },{times,points})
}

async function scoopChecks(p){
 const {scene,diagram}=countTools(p)
 await scene('12/5/1')
 await p.locator('#scoopLab [data-pours="3"]').tap()
 const frames=await samplePoints(diagram,[300,1800,3300],[['[data-scoop-surface]',450,76]])
 for(const [i,[[x,y]]] of frames.entries()){
  assert.ok(Math.abs(x-450)<.15&&Math.abs(y-(268-96*i))<.15,JSON.stringify({i,x,y}))
 }
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.15,a+' vs '+b)
 await p.locator('[data-action=angles]').tap()
 const picture=p.locator('#anglePic svg')
 const sample=async(view,times,points)=>{
  await p.selectOption('#viewAngle',String(view))
  return samplePoints(picture,times,points)
 }
 const tips=await sample(3,[900,2600,4300],[1,2,3].map(n=>['.scoopJoin:nth-child('+n+')',0,0]))
 for(const [i,points] of tips.entries()){
  for(const [k,[x,y]] of points.entries()){
   close(x,414+[ -78,-78,78 ][k]*(1-i/2))
   close(y,119+[ -20,20,0 ][k]*(1-i/2))
  }
 }
 const slices=await sample(4,[450,2806,4250],[['.scoopLevel path',112,150],['.scoopLevel ellipse',0,150]])
 for(const [i,[a,b]] of slices.entries()){
  close(a[1],b[1])
  close(a[1],[216,84,141][i])
 }
 const sections=await picture.locator('.scoopLevel > *').evaluateAll(nodes=>nodes.map(n=>{
  const {width,height}=n.getBBox()
  return width*height*(n.tagName==='ellipse'?Math.PI/4:.5)
 }))
 close(sections[0],sections[1])
 const pours=await sample(7,[510,1900,3900,5900],[['[data-scoop-surface]',450,76],['[data-scoop-fill]',450,76]])
 for(const [i,[rim,fill]] of pours.entries()){
  close(rim[1],306-64*i)
  close(rim[1],fill[1])
 }
 const short=await sample(10,[1200,2450,3700],[['.scoopShort',0,192],['.scoopShort',-72,0],['.scoopShort',72,0]])
 for(const [i,[tip,a,b]] of short.entries()){
  close(b[0]-a[0],144)
  close(tip[1]-a[1],192-48*i)
 }
}

async function tartChecks(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.15,a+' vs '+b)
 await scene('11/8/2')
 const h=119*Math.sqrt(3)
 const frames=await samplePoints(diagram,[1700,2700,3700],[['.tartTriangle',119,h],['.tartStrip',119,h]])
 for(const [i,[a,b]] of frames.entries()){
  close(a[0],283)
  close(b[0],283)
  close(b[1]-a[1],i*18.5)
 }
 await p.locator('[data-action=angles]').tap()
 const sample=async(view,times,points)=>{
  await p.selectOption('#viewAngle',String(view))
  return samplePoints(p.locator('#anglePic svg'),times,points)
 }
 const y=58+117*Math.sqrt(3)
 const ends=await sample(4,[650,2650,4650],[['.tartFlap',59,y]])
 for(const [i,[[x,height]]] of ends.entries()){
  close(x,i===1?293:59)
  close(height,y)
 }
 const tip=244-88*Math.sqrt(3)
 const turns=await sample(6,[350,1012.5,1675,2337.5,3000],[['.tartCopy',124,tip],['.tartCopy',36,244],['.tartCopy',212,244]])
 for(const vertices of turns){
  for(const [i,[x,y]] of vertices.entries()){
   const [u,v]=vertices[(i+1)%3]
   close(Math.hypot(x-u,y-v),176)
  }
 }
 close(turns.at(-1)[1][0],300)
 close(turns.at(-1)[1][1],tip)
 const sizes=await sample(10,[740,2090,3440],[['.tartGrow',-107,107*Math.sqrt(3)],['.tartGrow',107,107*Math.sqrt(3)]])
 for(const [i,[a,b]] of sizes.entries())close(b[0]-a[0],107+i*53.5)
}

async function mastChecks(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.1,a+' versus '+b)
 const root=Math.sqrt(3),r=216/root
 await scene('9/9/1')
 for(const key of ['same','apart']){
  await p.locator('#mastLab [data-place='+key+']').tap()
  const arc=await samplePoints(diagram,[320,945,1570,2195,2820],[['.mastOrbit',r,0]])
  for(const [[x,y]] of arc)close(Math.hypot(x-370,y-153),r)
  close(arc[0][0][0],370+(key==='same'?r:-r))
  close(arc[2][0][1],153+r)
  close(arc[4][0][0],370+(key==='same'?-r:r))
 }
 await p.locator('[data-action=angles]').tap()
 const sample=async(view,times,points)=>{
  await p.selectOption('#viewAngle',String(view))
  return samplePoints(p.locator('#anglePic svg'),times,points)
 }
 const steps=await sample(1,[380,2500,4380],[['.mastWalk',360,253]])
 for(const [i,[[x,y]]] of steps.entries()){
  close(x,[144,360,360+r][i])
  close(y,253)
 }
 const fold=await sample(3,[3180,4305,5430],[['.mastFold',248,67]])
 for(const [[x,y]] of fold)close(Math.hypot(x-248,y-265),198)
 close(fold.at(-1)[0][0],50)
 close(fold.at(-1)[0][1],265)
 const tilt=await sample(4,[250,975,1700],[['.mastTilt',-75,0]])
 for(const [i,[[x,y]]] of tilt.entries()){
  close(x,135+r-75*Math.cos(i*Math.PI/6))
  close(y,277-75*Math.sin(i*Math.PI/6))
 }
 const ruler=await sample(6,[220,1770,2815,3590],[['.mastLeftStrip',388,127],['.mastRightStrip',388+108*root,127]])
 for(const [i,[[a],[b]]] of ruler.entries()){
  close(a,i===0?64:388)
  close(b,388+[0,0,.5,1][i]*108*root)
 }
}

async function swapChecks(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.1,a+' versus '+b)
 await scene('8/5/1')
 for(const key of ['A','B','A']){
  await p.locator('#swapLab [data-look='+key+']').tap()
  const pos=await diagram.locator('.swapSpot').evaluate(c=>[c.cx.baseVal.value,c.cy.baseVal.value])
  assert.deepEqual(pos,key==='A'?[56,256]:[328,52])
  assert.equal(await diagram.locator('.swapTorch').count(),Number(key==='A'))
  assert.ok((await diagram.getAttribute('aria-label')).includes(key==='A'?'sin A = 3 ÷ 5 = 3/5':'cos B = 3 ÷ 5 = 3/5'))
 }
 await p.locator('[data-action=angles]').tap()
 const sample=async(view,times,points)=>{
  await p.selectOption('#viewAngle',String(view))
  return samplePoints(p.locator('#anglePic svg'),times,points)
 }
 const fit=await sample(4,[0,5000],[['.swapPieceA',0,0],['.swapPieceB',0,0],['.swapPieceA',80,-60],['.swapPieceB',-80,60]])
 assert.deepEqual(fit.map(frame=>frame.map(pt=>pt.map(Math.round))),[
  [[50,261],[290,81],[130,201],[210,141]],[[425,261],[425,261],[537,177],[537,177]]])
 const length=([x,y],[u,v])=>Math.hypot(x-u,y-v)
 const sizes=await sample(6,[1550,2750,3950],[['.swapDouble',0,0],['.swapDouble',256,-192],['.swapDouble',256,0]])
 for(const [i,[a,b,c]] of sizes.entries()){
  close(length(a,b),160+80*i)
  close(length(b,c)/length(a,b),3/5)
  close(a[0],45)
  close(a[1],259)
 }
 const spin=await sample(7,[1280,2030,2780,3530,4280],[['.swapSpin',-100,75],['.swapSpin',100,-75],['.swapSpin',100,75]])
 for(const [a,b,c] of spin){
  close(length(a,b),250)
  close(length(b,c),150)
  close(length(a,c),200)
  close((a[0]+b[0])/2,188)
  close((a[1]+b[1])/2,173)
 }
 assert.deepEqual(spin.at(-1).map(pt=>pt.map(Math.round)),[[113,73],[263,273],[113,273]])
}

async function trailChecks(p){
 const {scene,diagram}=countTools(p)
 async function track(svg,selector,times,expected){
  const actual=await svg.evaluate(async(svg,{selector,times})=>{
   const anims=svg.getAnimations({subtree:true}),c=svg.querySelector(selector),out=[]
   for(const a of anims)a.pause()
   for(const time of times){
    for(const a of anims)a.currentTime=time
    await new Promise(requestAnimationFrame)
    const relative=svg.getCTM().inverse().multiply(c.getCTM())
    const q=new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(relative)
    out.push([Math.round(q.x),Math.round(q.y)])
   }
   return out
  },{selector,times})
  assert.deepEqual(actual,expected,selector+' '+JSON.stringify(actual))
 }
 await scene('7/8/2')
 await track(diagram,'.trailRunA',[380,1380,2380],[[54,248],[106,222],[158,196]])
 await p.locator('#mapLab [data-start=B]').tap()
 await track(diagram,'.trailRunB',[380,2380,4380],[[366,92],[262,144],[158,196]])
 await p.locator('[data-action=angles]').tap()
 for(const [id,selector,times,expected] of [
  [3,'.trailRight',[3850,4600,5350],[[68,184],[152,184],[236,184]]],
  [4,'.trailUp',[3850,4600,5350],[[127,292],[127,252],[127,212]]],
  [6,'.trailReturn',[800,2400,4000],[[435,54],[315,114],[195,174]]],
  [7,'.trailMiss',[0,3100,6200],[[74,273],[320,150],[238,191]]],
  [10,'.runFromB circle',[3500,4825,6150],[[560,237],[400,237],[240,237]]]
 ]){
  await p.selectOption('#viewAngle',String(id))
  await track(p.locator('#anglePic svg'),selector,times,expected)
 }
}

async function flight(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 const lab=p.locator('#flightLab'),selected=lab.locator('[aria-pressed=true]')
 const feedback=lab.locator('output[aria-live=polite]')
 const points=['(−1, 2/5)','(0, −1/5)','(1, −4/5)','(2, −7/5)']
 const check=async step=>{
  assert.equal(await selected.getAttribute('data-step'),String(step))
  for(const text of [await feedback.innerText(),await diagram.textContent()])assert.ok(text.includes(points[step-1]),text)
  assert.ok(!await lab.evaluate(el=>el.classList.contains('retry')))
  const [x,y,tick]=await diagram.evaluate(svg=>{
   const dot=svg.querySelector('.flightPoint circle')
   return [dot.cx.baseVal.value,dot.cy.baseVal.value,svg.querySelector('.flightTick path').getPointAtLength(0).y]
  })
  assert.equal((x-179)/60,step-2)
  assert.equal((125-y)/60,(129-tick)/80)
  assert.equal((125-y)/60,(5-3*step)/5)
  await verify()
 }
 await scene('7/9/1')
 await check(2)
 await lab.locator('[data-step="1"]').press('Enter')
 await check(1)
 for(const step of [4,2,3]){
  await choose('flightLab','step',step,false)
  await check(step)
 }
 await expand()
 await scene('7/9/2')
 for(const end of ['B','A']){
  const message=await choose('flightLab','start',end,false)
  assert.match(message,end==='A'?/Two steps from A/:/Three steps back from B/)
  assert.ok((await diagram.textContent()).includes('P = (3A + 2B) ÷ 5'))
  assert.equal(await diagram.locator('.voteSwitch').count(),end==='A'?2:3)
  assert.ok((await p.innerText('.takeaway')).includes('P = (0, −1/5)'))
 }
 await expand()
 await scene('7/9/3')
 assert.equal(await selected.count(),0)
 const initial=await feedback.innerText()
 let previous=initial
 for(const ratio of ['2:3','3:2','3:5','3:2']){
  const msg=await choose('flightLab','split',ratio,ratio!=='3:2')
  const [m,n]=ratio.split(':').map(Number)
  const x=await diagram.locator('.lightGuess').evaluate(t=>t.getPointAtLength(0).x)
  assert.equal(x,93+440*m/(m+n))
  assert.notEqual(msg,previous)
  for(const text of [msg,await diagram.textContent()])assert.ok(text.includes(ratio.replace(':',' : ')),text)
  previous=msg
 }
 await expand()
 await p.locator('#answer summary').tap()
 assert.match(await p.innerText('#answer p'),/3\s*:\s*2/)
 await scene('7/9/1')
 await check(2)
 await scene('7/9/3')
 assert.equal(await selected.count(),0)
 assert.equal(await feedback.innerText(),initial)
 assert.equal(await p.locator('#answer').getAttribute('open'),null)
}

// Check the animated direction as well as the final degree labels.
async function dialMotion(p){
 const {scene,diagram}=countTools(p)
 for(const [step,attr,ray,angles] of [
  [1,'vertical','sight',[60,45,30,60]],
  [3,'guess','beam',[0,60,30,90,30]]
 ]){
  await scene('9/1/'+step)
  let previous=angles[0]
  for(const angle of angles.slice(1)){
   await p.locator('#moonLab [data-'+attr+'="'+angle+'"]').tap()
   const measured=await diagram.locator('[data-'+ray+']').evaluate(async node=>{
    const move=node.parentNode.getAnimations()[0],values=[]
    move.pause()
    for(const t of [0,.5,1]){
     move.currentTime=t*move.effect.getTiming().duration
     await new Promise(requestAnimationFrame)
     const point=d=>node.getPointAtLength(d).matrixTransform(node.getCTM())
     const a=point(0),b=point(node.getTotalLength())
     values.push(Math.atan2(b.x-a.x,a.y-b.y)*180/Math.PI)
    }
    return values
   })
   const expected=[previous,(previous+angle)/2,angle]
   assert.ok(measured.every((v,i)=>Math.abs(v-expected[i])<.15),JSON.stringify({ray,expected,measured}))
   previous=angle
  }
 }
}

// While the Sun moves, the shadow must end on the same ray as the pole top.
async function fieldMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('9/4/1')
 for(const angle of [60,30]){
  await p.locator('#fieldLab [data-sun="'+angle+'"]').tap()
  const samples=await diagram.locator('.fieldAngle').evaluate(async field=>{
   const move=field.getAnimations()[0],samples=[]
   move.pause()
   for(const t of [0,.5,1]){
    move.currentTime=t*move.effect.getTiming().duration
    await new Promise(requestAnimationFrame)
    function bearing(selector){
     const el=field.querySelector(selector)
     const point=d=>el.getPointAtLength(d).matrixTransform(el.getCTM())
     const a=point(0),b=point(el.getTotalLength())
     return Math.atan2(a.y-b.y,b.x-a.x)*180/Math.PI
    }
    samples.push([bearing('[data-field]'),bearing('.sunOrbit path')])
   }
   return samples
  })
  for(const [ray,sun] of samples)assert.ok(Math.abs(ray-sun)<.1,JSON.stringify(samples))
  assert.ok(Math.abs(samples[0][0]+angle-90)<.1)
  assert.ok(samples[1][0]>30.1&&samples[1][0]<59.9)
  assert.ok(Math.abs(samples[2][0]-angle)<.1)
 }
}

async function rimMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('10/2/1')
 for(const d of [5,6]){
  await p.locator('#rimLab [data-offset="'+d+'"]').tap()
  const samples=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   for(const t of [525,1050]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const hits=[...svg.querySelectorAll('.movingTouch')].map(c=>{
     const pt=svg.createSVGPoint()
     pt.x=c.cx.baseVal.value
     pt.y=c.cy.baseVal.value
     const v=pt.matrixTransform(c.getCTM()).matrixTransform(svg.getCTM().inverse())
     return [v.x,v.y,+getComputedStyle(c).opacity]
    })
    const opacity=cls=>+getComputedStyle(svg.querySelector(cls)).opacity
    frames.push({hits,travel:opacity('.rimTravel'),final:opacity('.rimFinal')})
   }
   return frames
  })
  const [middle,end]=samples
  assert.deepEqual([middle.travel,middle.final,end.travel,end.final],[1,0,0,1])
  // Halfway to tangency the perpendicular is 4 cm and each half chord is 3 cm.
  if(d===5)middle.hits.forEach(([x,y,visible],i)=>{
   assert.ok(Math.abs(x-(i?272:128))<.1&&Math.abs(y-97)<.1&&visible===1,JSON.stringify(middle))
  })
  else assert.deepEqual(middle.hits.map(h=>h[2]),[0,0])
 }
 await scene('10/2/2')
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.15,a+' versus '+b)
 const pointAt=(x,y)=>[x-186,y-100]
 for(const key of ['left','right','flat']){
  await p.locator('#rimLab [data-pivot='+key+']').tap()
  const frames=await samplePoints(diagram,[250,612.5,975,1337.5,1700],[
   ['.coasterPivot',186,100],['.coasterPivot',352,100],['.coasterOther',186,100]])
  for(const [[tx,ty],end,[sx,sy]] of frames){
   // T stays pinned, and the other dot must lie on both the circle and the moving line.
   close(tx,186)
   close(ty,100)
   close(Math.hypot(sx-186,sy-210),110)
   const [u,v]=pointAt(...end),[x,y]=pointAt(sx,sy)
   close((x*v-y*u)/166,0)
  }
  close(frames.at(-1)[2][0],186+{flat:0,left:-1,right:1}[key]*55*Math.sqrt(3))
  if(key==='right')close(frames[2][2][1],100)
 }
 await p.locator('[data-action=angles]').tap()
 const sample=async(view,times,points)=>{
  await p.selectOption('#viewAngle',String(view))
  return samplePoints(p.locator('#anglePic svg'),times,points)
 }
 const sweep=await sample(1,[0,2340,3600,6000],[['.touchWest',178,54],['.touchEast',178,54]])
 for(const [i,pair] of sweep.entries())for(const [j,[x,y]] of pair.entries()){
  close(x,178+(j?1:-1)*[88,66,0,0][i])
  close(y,186-[3,4,5,6][i]*22)
 }
 assert.equal(await p.locator('.touchWest').evaluate(c=>+getComputedStyle(c).opacity),0)
 const half=await sample(4,[2200,3550,4900],[['.touchLeft',481,75],['.touchRight',481,75]])
 for(const [i,pair] of half.entries())for(const [j,[x,y]] of pair.entries()){
  close(x,481+(j?1:-1)*(60-30*i))
  close(Math.hypot(x-481,y-175),100)
 }
 const slide=await sample(6,[450,1375,2300],[['.touchDiagonal',164,187],['.touchDiagonal',164,67],['.touchQ',164,67]])
 for(const [i,[base,end,q]] of slide.entries()){
  close(base[0],164)
  close(base[1],187)
  close(q[0],164+36*i)
  close(q[1],67)
  close(end[0],q[0])
  close(end[1],q[1])
 }
 const spin=await sample(7,[1000,1900,2800,3700,4600],[['.touchTurn',185,72],['.touchTurn',312,72]])
 for(const [[x,y],[u,v]] of spin){
  close(Math.hypot(x-185,y-172),100)
  close(((x-185)*(u-x)+(y-172)*(v-y))/127,0)
 }
}

async function rimChecks(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 await scene('10/2/2')
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('mathgames-visual-v1')))
 const before=await saved()
 assert.equal(before.last,'10/2')
 assert.equal(before.at,2)
 for(const key of ['left','right','flat','right']){
  const msg=await choose('rimLab','pivot',key,false)
  assert.ok(msg.includes(key==='flat'?'1 point':'2 crossings'))
  assert.ok((await diagram.getAttribute('aria-label')).includes(msg))
  const labels=await diagram.textContent()
  assert.equal(labels.includes('OQ = √34 cm'),key==='flat')
  assert.equal(labels.includes('OT = OS'),key!=='flat')
  await expand()
 }
 await p.reload()
 await verify()
 assert.equal(await p.locator('#rimLab [aria-pressed=true]').getAttribute('data-pivot'),'flat')
 assert.deepEqual(await saved(),before)
}

async function pinMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('9/7/1')
 // A wrong final camera angle can be invisible at 45 degrees.
 await p.locator('#lookLab [data-down="60"]').tap()
 const alignment=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),out=[]
  for(const a of animations)a.pause()
  for(const t of [0,550,1100]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const lens=svg.querySelector('.tiltLens').getCTM()
   const line=svg.querySelector('[data-look]')
   const pt=d=>line.getPointAtLength(d).matrixTransform(line.getCTM())
   const a=pt(0),b=pt(line.getTotalLength())
   out.push([Math.atan2(lens.b,lens.a),Math.atan2(b.y-a.y,b.x-a.x)])
  }
  return out
 })
 for(const [lens,ray] of alignment)assert.ok(Math.abs(lens-ray)<.001,JSON.stringify(alignment))
 assert.ok(Math.abs(alignment[2][0]-Math.PI/3)<.001)

 await scene('10/3/2')
 // Both moving contacts must stay on the visible segment as well as on the rim.
 const errors=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),out=[]
  for(const a of animations)a.pause()
  for(const t of [550,1350,2150,3600,4400]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   for(const hit of svg.querySelectorAll('.sweepHit')){
    const point=svg.createSVGPoint()
    point.x=hit.cx.baseVal.value
    point.y=hit.cy.baseVal.value
    const p=point.matrixTransform(hit.getCTM()).matrixTransform(svg.getCTM().inverse())
    const q=point.matrixTransform(hit.getCTM()).matrixTransform(hit.parentElement.getCTM().inverse())
    if(Math.abs(Math.hypot(p.x-150,p.y-180)-106)>.1||q.x<30||q.x>429||Math.abs(q.y-180)>.1)out.push([t,p.x,p.y,q.x,q.y])
   }
  }
  return out
 })
 assert.deepEqual(errors,[])
}

async function wheelMotion(p){
 const {scene,diagram}=countTools(p)
 // Compare positions after SVG transforms, including the middle of each movement.
 const samples=async selector=>diagram.evaluate(async(svg,selector)=>{
  const all=svg.getAnimations({subtree:true})
  for(const a of all)a.pause()
  const timing=svg.querySelector(selector).getAnimations()[0].effect.getTiming(),frames=[]
  for(const f of [0,.25,.5,.75,1]){
   for(const a of all)a.currentTime=timing.delay+timing.duration*f
   await new Promise(requestAnimationFrame)
   function point(sel){
    const el=svg.querySelector(sel),q=svg.createSVGPoint()
    q.x=(el.cx??el.x2).baseVal.value
    q.y=(el.cy??el.y2).baseVal.value
    const v=q.matrixTransform(el.getCTM()).matrixTransform(svg.getCTM().inverse())
    return [v.x,v.y]
   }
   frames.push(selector==='.slideThread'?
    [f,...point('[data-spoke]'),...point('.threadTip circle'),...point('.threadGauge line')]:
    [f,...point('[data-tyre]'),...point('[data-paint]'),...point('[data-track]'),
     parseFloat(getComputedStyle(svg.querySelector('.rolledArc')).strokeDasharray)])
  }
  return frames
 },selector)
 const close=(a,b)=>assert.ok(a.every((v,i)=>Math.abs(v-b[i])<.15),JSON.stringify([a,b]))
 await scene('10/4/1')
 for(const side of ['right','touch','left']){
  await p.locator('#roadLab [data-side="'+side+'"]').tap()
  const frames=await samples('.slideThread')
  for(const [f,x,y,u,v,g] of frames){
   close([u,v,y],[x,y,253])
   close([g],[376+45*Math.hypot(x-180,y-149)/26])
   if(f===.5&&side==='right')close([x],[180])
  }
 }
 await scene('11/2/1')
 for(const [key,turns] of [['quarter',.25],['half',.5],['full',1]]){
  await p.locator('#rollLab [data-turn="'+key+'"]').tap()
  for(const [f,x,y,u,v,a,b,arc] of await samples('.rollAlong')){
   const angle=2*Math.PI*turns*f
   close([x,y,u,v,a,b,arc*2*Math.PI*70],[92+70*angle,128,x-70*Math.sin(angle),y+70*Math.cos(angle),x,198,x-92])
  }
 }
}

async function sliceMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('11/3/2')
 const frames=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,1120,1530,1945,2360,2770,3450,4650]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll('[data-slice]')].map(slice=>{
    // The same sector must move intact from the circle into the strip.
    const matrix=svg.getCTM().inverse().multiply(slice.getCTM())
    const tip=slice.getPointAtLength(slice.getTotalLength()-122).matrixTransform(matrix)
    return [tip.x,tip.y,Math.abs(matrix.a*matrix.d-matrix.b*matrix.c)]
   }))
  }
  return frames
 })
 const w=122*Math.sin(Math.PI/16),h=122*Math.cos(Math.PI/16)
 for(const [i,frame] of frames.entries()){
  assert.equal(frame.length,16)
  for(const [j,[x,y,scale]] of frame.entries()){
   assert.ok(Math.abs(scale-1)<.001)
   if(i===0)assert.ok(Math.hypot(x-320,y-174)<.15)
   // Before the two rows interlock their tips must stay on their own sides.
   if(i>0&&i<frames.length-1)assert.ok(j<8?y<174:y>174,JSON.stringify({i,j,x,y}))
  }
 }
 const tips=frames.at(-1).sort(([x],[u])=>x-u)
 tips.forEach(([x,y],i)=>{
  assert.ok(Math.abs(x-(320+(i-7.5)*w))<.15)
  assert.ok(Math.abs(y-(174+(i%2?-1:1)*h/2))<.15)
 })
 await scene('11/3/1')
 for(const r of [6,9,3]){
  await p.locator('#pizzaLab [data-radius="'+r+'"]').tap()
  const [radius,edge,area]=await diagram.evaluate(async svg=>{
   for(const a of svg.getAnimations({subtree:true})){a.pause();a.currentTime=625}
   await new Promise(requestAnimationFrame)
   const width=s=>svg.querySelector(s).getBoundingClientRect().width*640/svg.getBoundingClientRect().width
   return [width('[data-pizza]')/90,width('.pizzaRim rect')/29,width('.pizzaTop rect')/29]
  })
  assert.ok(Math.abs(radius-edge)<.01&&Math.abs(radius**2-area)<.01,JSON.stringify({radius,edge,area}))
 }
}

async function longerChapter(p){
 // A completed ten-part chapter should retain its ticks and point to the
 // added lesson. A saved lesson in another chapter keeps its original URL.
 const done=Array.from({length:10},(_,i)=>'1/'+(i+1))
 const storage='mathgames-visual-v1'
 await p.goto(url)
 await p.evaluate(({storage,done})=>localStorage.setItem(storage,JSON.stringify({
  last:'2/2',at:2,done,still:true,muted:true,speed:.8
 })),{storage,done})
 await p.reload()
 await p.locator('.hero a[href="#lesson/2/2/2"]').waitFor()
 await p.locator('a[href="#chapter/1"].chapterCard').tap()
 const next=p.locator('.intro a[href="#lesson/1/11/0"]')
 await next.waitFor()
 assert.equal(await p.locator('.parts .complete').count(),10)
 await next.tap()
 await p.locator('.stageBottom a[href="#lesson/1/11/3"]').tap()
 await p.reload()
 await p.locator('#sheetLab').waitFor()
 const saved=()=>p.evaluate(s=>JSON.parse(localStorage.getItem(s)),storage)
 assert.deepEqual(await saved(),{last:'1/11',at:3,done,still:true,muted:true,speed:.8})
 assert.ok(await p.locator('#listen').isHidden())
 await p.locator('[data-action=finish]').tap()
 await p.locator('.parts').waitFor()
 assert.equal(await p.locator('.parts .complete').count(),11)
 assert.deepEqual((await saved()).done,[...done,'1/11'])
 assert.equal((await saved()).last,'2/1')
 await p.goto(url+'#lesson/1/10/3')
 await p.locator('.stageBottom a.on[href="#lesson/1/10/3"]').waitFor()
 await p.locator('[data-action=finish]').tap()
 await p.locator('.stageBottom a.on[href="#lesson/1/11/0"]').waitFor()
 assert.equal((await saved()).done.length,11)
}

async function scaleChecks(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.15,JSON.stringify({a,b}))
 // Check points in the actual SVG coordinate system, including CSS transforms.
 async function samples(svg,selector,times){
  return svg.evaluate(async (svg,{selector,times})=>{
   const frames=[],anims=svg.getAnimations({subtree:true})
   for(const a of anims)a.pause()
   for(const time of times){
    for(const a of anims)a.currentTime=time
    await new Promise(requestAnimationFrame)
    frames.push([...svg.querySelectorAll(selector)].map(path=>{
     const matrix=svg.getCTM().inverse().multiply(path.getCTM())
     const point=t=>path.getPointAtLength(t).matrixTransform(matrix)
     const a=point(0),b=point(path.getTotalLength())
     return [a.x,a.y,b.x,b.y,Math.hypot(b.x-a.x,b.y-a.y)]
    }))
   }
   return frames
  },{selector,times})
 }
 const legs=group=>group+' > path:nth-child(2),'+group+' > path:nth-child(3)'
 await scene('6/2/1')
 let old=5
 for(const n of [6,7,5,7,6,5]){
  await p.locator('#scaleLab [data-tall="'+n+'"]').tap()
  const frames=await samples(diagram,legs('.printHeight'),[120,845,1570])
  for(const [i,[base,rise]] of frames.entries()){
   close(base[4],256)
   close(rise[4],32*(old+(n-old)*i/2))
   close(rise[1],280)
  }
  old=n
 }
 await scene('6/2/2')
 const frames=await samples(diagram,legs('.logoZoom'),[850,2650,4450])
 frames.forEach(([base,rise],i)=>{
  close(base[4],136+68*i)
  close(rise[4]/base[4],.75)
 })
 await p.locator('[data-action=angles]').tap()
 const viewer=p.locator('#anglePic svg')
 await p.selectOption('#viewAngle','5')
 const turn=await samples(viewer,'.scaleQuarter > path:nth-child(3),.scaleQuarter > path:nth-child(4)',[1250,1950,2650,3350,4050])
 for(const [long,short] of turn){
  close(long[4],224)
  close(short[4],168)
  close(long[2],short[0])
  close(long[3],short[1])
  close(((long[2]-long[0])*(short[2]-short[0])+(long[3]-long[1])*(short[3]-short[1]))/(224*168),0)
 }
 close(turn[0][0][2]-turn[0][0][0],224)
 close(turn.at(-1)[0][3]-turn.at(-1)[0][1],224)
 await p.selectOption('#viewAngle','9')
 assert.deepEqual(await viewer.locator('[data-product]').evaluateAll(gs=>gs.map(g=>g.querySelectorAll('rect').length)),[24,20])
 await p.keyboard.press('Escape')
}

async function aisleMotion(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.15,JSON.stringify({a,b}))
 await scene('5/4/1')
 const rows=await diagram.locator('[data-cinema]').evaluateAll(rows=>rows.map(row=>row.querySelectorAll('[data-seat]').length))
 assert.deepEqual(rows,[8,11,14,17,20,23])
 let prev=1
 for(const next of [4,6,1,6,4,1]){
  await p.locator('#seatingLab [data-row="'+next+'"]').tap()
  const centres=await diagram.evaluate(async svg=>{
   const frames=[],animations=svg.getAnimations({subtree:true})
   for(const a of animations)a.pause()
   for(const time of [0,550,1100]){
    for(const a of animations)a.currentTime=time
    await new Promise(requestAnimationFrame)
    frames.push(svg.getCTM().inverse().multiply(svg.querySelector('.rowBeam').getCTM()).f)
   }
   return frames
  })
  ;[prev,(prev+next)/2,next].forEach((n,i)=>close(centres[i],75+39*(n-1)))
  prev=next
 }
 await scene('5/4/2')
 assert.equal(await diagram.locator('[data-seat]').count(),23)
 assert.deepEqual(await diagram.locator('.seatTrio').evaluateAll(gs=>gs.map(g=>g.querySelectorAll('[data-seat]').length)),[3,3,3,3,3])
 await scene('5/4/3')
 assert.equal(await diagram.locator('.paidToken').count(),5)
 assert.equal((await diagram.locator('text').allTextContents()).filter(t=>t==='₹7').length,6)
 await scene('5/8/0')
 assert.equal(await diagram.locator('[data-wrap]').count(),54)
 await scene('5/8/1')
 for(const day of [1,2,3]){
  await p.locator('#wrapsLab [data-duo="'+day+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const frames=[],animations=svg.getAnimations({subtree:true})
   for(const a of animations)a.pause()
   for(const time of [140,865,1590]){
    for(const a of animations)a.currentTime=time
    await new Promise(requestAnimationFrame)
    frames.push([...svg.querySelectorAll('[data-wrap]')].map(w=>svg.getCTM().inverse().multiply(w.getCTM()).e))
   }
   return frames
  })
  for(const [i,xs] of frames.entries()){
   assert.equal(xs.length,18)
   const split=[4,6,8][day-1]
   xs.forEach((x,j)=>close(x,65+j*30+(j<split?-1:1)*(2-i)*21))
  }
 }
 await scene('5/8/2')
 assert.deepEqual(await diagram.locator('.wrapLeft,.wrapRight').evaluateAll(gs=>gs.map(g=>g.querySelectorAll('[data-wrap]').length)),[4,14,6,12,8,10])
 await scene('5/8/3')
 for(const n of [3,4,5,4]){
  await p.locator('#wrapsLab [data-guess="'+n+'"]').tap()
  const counts=await diagram.locator('[data-shelf]').evaluateAll(gs=>gs.map(g=>g.querySelectorAll('[data-book]').length))
  assert.deepEqual(counts,[0,5,10,15,20,25].map(delta=>n+delta))
  const total=counts.reduce((a,b)=>a+b,0)
  assert.ok((await diagram.textContent()).includes(total<=103?(103-total)+' spare':(total-103)+' short'))
 }
}

async function signAndCardMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('4/5/1')
 for(const width of [1,3]){
  await p.locator('#signLab [data-width="'+width+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const frames=[],animations=svg.getAnimations({subtree:true})
   for(const a of animations)a.pause()
   for(const time of [260,610,960,1310,1660]){
    for(const a of animations)a.currentTime=time
    await new Promise(requestAnimationFrame)
    frames.push([...svg.querySelectorAll('.signStrip,.signTile rect')].map(r=>{
     const m=svg.getCTM().inverse().multiply(r.getCTM())
     const w=r.width.baseVal.value,h=r.height.baseVal.value
     const pt=new DOMPoint(r.x.baseVal.value+w/2,r.y.baseVal.value+h/2).matrixTransform(m)
     return [pt.x,pt.y,w*m.a,h*m.d,(m.a*m.d-m.b*m.c)*w*h/36**2]
    }))
   }
   return frames
  })
  for(const [i,[right,bottom,tile]] of frames.entries()){
   assert.ok(Math.abs(tile[4]-3)<.01,'turning the tile preserves its area')
   if(i===2)assert.ok(Math.abs(tile[2]/(36*width)-Math.SQRT1_2)<.01)
   if(i!==0&&i!==4)continue
   const w=i===4?width:3/width,h=3/w
   const expected=[[272+18*w,146,w*36,108,3*w],[164,200+18*h,216,36*h,6*h],[272+18*w,200+18*h,w*36,h*36,3]]
   for(const [j,r] of [right,bottom,tile].entries()){
    // The tile starts rotated, so its matrix diagonal is zero at the first frame.
    for(const n of i===0&&j===2?[0,1,4]:[0,1,4,2,3]){
     const goal=expected[j][n]
     assert.ok(Math.abs(r[n]-goal)<.1,JSON.stringify({i,j,r,n,goal}))
    }
   }
  }
 }
 await scene('5/6/1')
 for(const gaps of [4,5,6]){
  await p.locator('#cardLab [data-gaps="'+gaps+'"]').tap()
  const {arrows,balances}=await diagram.evaluate(svg=>({
   arrows:[...svg.querySelectorAll('.feeArrow>path')].map(a=>[a.getPointAtLength(0).x,a.getPointAtLength(a.getTotalLength()).x]),
   balances:[...svg.querySelectorAll('text[y="235"]')].map(t=>Number(t.textContent.slice(1)))
  }))
  assert.deepEqual(arrows,Array.from({length:5},(_,i)=>[90+i*104,134+i*104]))
  assert.deepEqual(balances,Array.from({length:6},(_,i)=>50-30/gaps*i))
  assert.equal(balances.at(-1)===20,gaps===5)
 }
 await scene('5/6/2')
 const undo=await diagram.evaluate(svg=>[...svg.querySelectorAll('.feeArrow>path')].map(a=>a.getPointAtLength(0).x>a.getPointAtLength(a.getTotalLength()).x))
 assert.deepEqual(undo,[true,true])
 assert.deepEqual(await diagram.locator('text[y="204"]').allTextContents(),['₹50','₹56','₹62'])
}

async function cornerMotion(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b,delta=.1)=>assert.ok(Math.abs(a-b)<delta,JSON.stringify({a,b}))
 await scene('4/6/1')
 let previous=1
 for(const key of [2,3,1,3,2,1]){
  await p.locator('#patioLab [data-split="'+key+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const frames=[],animations=svg.getAnimations({subtree:true})
   for(const a of animations)a.pause()
   for(const t of [300,1075,1850]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    frames.push([...svg.querySelectorAll('[data-strip]')].map(r=>{
     const m=svg.getCTM().inverse().multiply(r.getCTM())
     const pt=new DOMPoint(r.x.baseVal.value,r.y.baseVal.value).matrixTransform(m)
     return [pt.x,pt.y,r.width.baseVal.value*m.a,r.height.baseVal.value*m.d]
    }))
   }
   return frames
  })
  for(const [i,[right,below,gap]] of frames.entries()){
   const width=34*(previous+(key-previous)*i/2),height=204-width
   for(const [rect,expected] of [[right,[154,57,width,102]],[below,[52,159,102,height]],[gap,[154,159,width,height]]]){
    rect.forEach((n,j)=>close(n,expected[j]))
   }
   close((102**2+right[2]*right[3]+below[2]*below[3])/34**2,27)
  }
  previous=key
 }
 await scene('4/8/1')
 const measure=selector=>diagram.locator(selector).evaluate(path=>{
  const m=path.ownerSVGElement.getCTM().inverse().multiply(path.getCTM())
  return Array.from({length:33},(_,i)=>{
   const pt=path.getPointAtLength(path.getTotalLength()*i/32).matrixTransform(m)
   return [pt.x,pt.y]
  })
 })
 for(const segment of ['[data-stream]','[data-back]']){
  for(const [px,py] of await measure(segment)){
   const x=(px-150)/86
   close((268-py)/24,4+4*x-x*x,.012)
  }
 }
 previous=0
 for(const level of [4,8,0,8,4,0]){
  await p.locator('#sprayLab [data-level="'+level+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const frames=[],animations=svg.getAnimations({subtree:true})
   for(const a of animations)a.pause()
   for(const t of [300,775,1250,1725,2200]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const matrix=el=>svg.getCTM().inverse().multiply(el.getCTM())
    const beam=svg.querySelector('[data-beam]')
    const y=beam.getPointAtLength(0).matrixTransform(matrix(beam)).y
    // CSS color-mix and RGB can encode the same colour differently.
    const ctx=document.createElement('canvas').getContext('2d')
    const dots=[...svg.querySelectorAll('.levelBeam circle')].filter(c=>Number(getComputedStyle(c).opacity)>.5).map(c=>{
     const pt=new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(matrix(c))
     ctx.fillStyle=getComputedStyle(c).fill
     ctx.fillRect(0,0,1,1)
     return [pt.x,pt.y,ctx.getImageData(0,0,1,1).data.join(',')]
    })
    frames.push([y,dots])
   }
   return frames
  })
  for(const [i,[y,dots]] of frames.entries()){
   const h=i%2?(268-y)/24:previous+(level-previous)*i/4
   close(y,268-24*h)
   const d=Math.sqrt(8-h),xs=h===8?[2]:[2-d,2+d]
   assert.equal(dots.length,xs.length,JSON.stringify({level,previous,h,dots}))
   for(const [j,[cx,cy,fill]] of dots.entries()){
    close(cx,150+86*xs[j],.2);close(cy,y)
    // Hollow contact behind the nozzle. At x = 0 the nozzle itself counts.
    if(j===0&&h<8)assert.equal(fill===dots[1][2],h>=4,JSON.stringify({h,dots}))
   }
  }
  previous=level
 }
 await scene('4/8/3')
 for(const [px,py] of await measure('[data-stone]')){
  const x=(px-104)/72
  close((267-py)/16,12-(x-3)**2,.012)
 }
 for(const [key,span] of [['half',Math.sqrt(12)],['full',2*Math.sqrt(12)],['right',3+Math.sqrt(12)]]){
  await p.locator('#sprayLab [data-guess="'+key+'"]').tap()
  close(await diagram.locator('[data-width]').evaluate(path=>path.getBBox().width/72),span,.001)
 }
}

async function crossingMotion(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b,tolerance=.12)=>assert.ok(Math.abs(a-b)<tolerance,JSON.stringify({a,b}))
 const sample=selector=>diagram.locator(selector).evaluate(line=>{
  const m=line.ownerSVGElement.getCTM().inverse().multiply(line.getCTM())
  return Array.from({length:33},(_,i)=>{
   const pt=line.getPointAtLength(line.getTotalLength()*i/32).matrixTransform(m)
   return [pt.x,pt.y]
  })
 })
 await scene('3/10/1')
 const cuts={copy:[100,50],error:[105,52.5],fewer:[90,60]}
 let before=cuts.copy
 for(const key of ['error','fewer','copy','fewer','error','copy']){
  await p.locator('#cafeLab [data-order="'+key+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const frames=[],animations=svg.getAnimations({subtree:true})
   for(const a of animations)a.pause()
   const line=svg.querySelector('[data-cost="second"]')
   for(const t of [180,955,1730]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const m=svg.getCTM().inverse().multiply(line.getCTM())
    const left=line.getPointAtLength(0).matrixTransform(m)
    const right=line.getPointAtLength(line.getTotalLength()).matrixTransform(m)
    frames.push([left.x,left.y,right.x,right.y])
   }
   return frames
  })
  for(const [i,[x,y,u,v]] of frames.entries()){
   const [a,b]=before.map((value,j)=>value+(cuts[key][j]-value)*i/2)
   close(x,80);close(y,262-3.05*b);close(u,80+4.55*a);close(v,262)
  }
  before=cuts[key]
 }
 await scene('3/10/3')
 for(const k of [4,6,8]){
  await p.locator('#cafeLab [data-guess="'+k+'"]').tap()
  for(const [x,y] of await sample('[data-rule="second"]'))close(3*(x-76)/29+k*(224-y)/18,36)
 }
 await scene('4/7/1')
 await p.locator('#jetLab [data-branch="pair"]').tap()
 for(const selector of ['[data-water]','[data-extension]']){
  for(const [px,py] of await sample(selector)){
   const x=(px-201)/170
   close((267-py)/59,2+3*x-2*x*x,.012)
  }
 }
 const drops=await diagram.evaluate(async svg=>{
  const frames=[],animations=svg.getAnimations({subtree:true})
  for(const a of animations)a.pause()
  const drop=svg.querySelector('.streamY')
  for(let i=0;i<=8;i++){
   for(const a of animations)a.currentTime=450+375*i
   await new Promise(requestAnimationFrame)
   const m=svg.getCTM().inverse().multiply(drop.getCTM())
   const pt=new DOMPoint(drop.cx.baseVal.value,drop.cy.baseVal.value).matrixTransform(m)
   frames.push([pt.x,pt.y])
  }
  return frames
 })
 // At x = 3/4 the drop is at its crest, height 25/8.
 for(const [i,[px,py]] of drops.entries()){
  const x=i/4
  close(px,201+170*x)
  close(py,267-59*(2+3*x-2*x*x),.25)
 }
 await scene('4/7/3')
 for(const [px,py] of await sample('[data-arch]')){
  const x=(px-202)/122
  close((263-py)/45,3+2*x-x*x,.012)
 }
}

async function priceMotion(p){
 const {scene,diagram}=countTools(p)
 for(const cinema of [false,true]){
  await scene(cinema?'3/7/1':'3/6/1')
  const rates=cinema?[50,60,70]:[1,2,3],base=cinema?170:11,scale=cinema?1.24:40
  if(cinema)assert.equal(Number(await diagram.locator('[data-target]').evaluate(line=>line.getPointAtLength(0).x)),114+350*scale)
  let previous=rates[0]
  for(const index of [1,2,0,2,1,0]){
   const price=rates[index]
   await p.locator((cinema?'#cinemaLab [data-ticket="':'#clueLab [data-rate="')+price+'"]').tap()
   const frames=await diagram.evaluate(async svg=>{
    const animations=svg.getAnimations({subtree:true}),frames=[]
    for(const a of animations)a.pause()
    for(const t of [300,1050,1800]){
     for(const a of animations)a.currentTime=t
     await new Promise(requestAnimationFrame)
     frames.push([...svg.querySelectorAll('[data-piece]')].map(r=>{
      const m=svg.getCTM().inverse().multiply(r.getCTM())
      return [r.x.baseVal.value*m.a+m.e,r.width.baseVal.value*m.a]
     }))
    }
    return frames
   })
   // A fee and two units must cover the same amount even halfway through a change.
   for(const [i,frame] of frames.entries()){
    const rate=previous+(price-previous)*i/2
    const fee=base-2*rate
    assert.equal(frame.length,cinema?9:6)
    for(const row of [frame.slice(0,3),frame.slice(3)]){
     let left=114
     for(const [j,[x,w]] of row.entries()){
      const width=scale*(j?rate:fee)
      assert.ok(Math.abs(x-left)<.1&&Math.abs(w-width)<.1,JSON.stringify({price,previous,i,j,x,left,w,width}))
      left+=width
     }
    }
   }
   previous=price
  }
 }
 await scene('3/6/2')
 const points=await diagram.evaluate(svg=>{
  const lines=[...svg.querySelectorAll('[data-rule]')]
  return lines.map(line=>Array.from({length:12},(_,i)=>{
   const pt=line.getPointAtLength(line.getTotalLength()*i/11)
   return [(pt.x-116)/80,(273-pt.y)/16]
  }))
 })
 assert.equal(points.length,2)
 assert.deepEqual(points[0],points[1])
 points[0].forEach(([rate,fee],i)=>{
  assert.ok(Math.abs(rate-i/2)<.001&&Math.abs(fee+2*rate-11)<.001)
 })
 await scene('3/7/2')
 const tile=await diagram.evaluate(async svg=>{
  const g=svg.querySelector('.feeSwap')
  const animation=g.getAnimations()[0],positions=[]
  animation.pause()
  for(const t of [1250,2100,2900]){
   animation.currentTime=t
   await new Promise(requestAnimationFrame)
   const m=svg.getCTM().inverse().multiply(g.getCTM())
   positions.push(m.f)
  }
  return positions
 })
 assert.ok(Math.abs(tile[0]+114)<.1&&tile[0]<tile[1]&&tile[1]<tile[2]&&Math.abs(tile[2])<.1)
}

async function fareMotion(p){
 const {scene,diagram}=countTools(p)
 for(const part of [4,5]){
  const ride=part===4,end=ride?5:6
  const costs=x=>ride?[7+2*x,2+4*x]:[10+2*x,15+2*x]
  await scene('3/'+part+'/1')
  let last=0
  const stops=ride?[2,2.5,3,2,3,2.5,2]:[0,3,6,0,6,3,0]
  for(const [index,x] of stops.entries()){
   if(index)await p.locator(ride?'[data-minute="'+x+'"]':'#parcelLab [data-distance="'+x+'"]').tap()
   const frames=await diagram.evaluate(async svg=>{
    const animations=svg.getAnimations({subtree:true}),frames=[]
    for(const a of animations)a.pause()
    for(const t of [350,1325,2300]){
     for(const a of animations)a.currentTime=t
     await new Promise(requestAnimationFrame)
     frames.push([...svg.querySelectorAll('[data-fare]')].map(r=>{
      const m=svg.getCTM().inverse().multiply(r.getCTM())
      return [r.x.baseVal.value*m.a+m.e,r.width.baseVal.value*m.a/16]
     }))
    }
    return frames
   })
   for(const [i,frame] of frames.entries()){
    const fees=costs(last+(x-last)*i/2)
    assert.equal(frame.length,2)
    frame.forEach(([left,value],j)=>{
     assert.ok(Math.abs(left-126)<.1&&Math.abs(value-fees[j])<.01,JSON.stringify({part,last,x,i,frame,fees}))
    })
   }
   last=x
  }
  await scene('3/'+part+'/2')
  const summary=p.locator('#scan summary'),slider=p.locator('#scan input')
  const original=await diagram.getAttribute('aria-label')
  await summary.tap()
  for(let i=0;i<=2*end;i++){
   const x=i/2
   await slider.fill(String(x))
   const [a,b]=costs(x)
   assert.ok((await diagram.getAttribute('aria-label')).includes('Gold ₹'+a+' · Green ₹'+b))
   const marks=await diagram.evaluate(svg=>[...svg.querySelectorAll('.probe circle')].map(c=>{
    const m=svg.getCTM().inverse().multiply(c.getCTM())
    const pos=new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(m)
    return [pos.x,pos.y]
   }))
   assert.equal(marks.length,2)
   marks.forEach(([cx,cy],j)=>{
    assert.ok(Math.abs(cx-132-456*x/end)<.05)
    assert.ok(Math.abs(cy-261+7*costs(x)[j])<.05)
   })
  }
  await p.locator('[data-action=replay]').tap()
  await slider.press('ArrowLeft')
  const [a,b]=costs(end-.5)
  assert.ok((await diagram.textContent()).includes('₹'+a+' and ₹'+b))
  await summary.tap()
  await p.waitForFunction(label=>document.querySelector('#picture svg').getAttribute('aria-label')===label,original)
  assert.ok((await diagram.textContent()).includes(ride?'2.5 min · ₹12 and ₹12':'3 km · ₹16 and ₹21'))
 }
}

async function signalMotion(p){
 const {scene,diagram}=countTools(p)
 const root=Math.sqrt(5)
 for(const [move,from,to] of [['plus',root,root+2],['back',root,root-2],['cancel',root,0],['undo',root+2,root]]){
  if(move==='undo')await scene('1/10/2')
  else{
   if(move==='plus')await scene('1/10/1')
   await p.locator('#robotLab [data-move="'+move+'"]').tap()
  }
  const frames=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   const dot=svg.querySelector('[data-landing]')
   const arrow=svg.querySelector('path')
   const label=svg.querySelectorAll('text')[1].getBBox()
   const box=arrow.getBBox()
   // In the undo direction the move caption used to sit on the arrow.
   if(label.x+label.width>=box.x&&label.x<=box.x+box.width)throw Error('Arrow crosses label')
   for(const a of animations)a.pause()
   for(const t of [450,1425,2400]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const m=svg.getCTM().inverse().multiply(dot.getCTM())
    const pt=new DOMPoint(dot.cx.baseVal.value,dot.cy.baseVal.value).matrixTransform(m)
    frames.push([pt.x,pt.y])
   }
   return frames
  })
  for(const [i,[x,y]] of frames.entries()){
   const value=from+(to-from)*i/2
   assert.ok(Math.abs(x-190-90*value)<.12&&Math.abs(y-203)<.1,JSON.stringify({move,i,x,y}))
  }
 }
 await scene('2/6/1')
 for(const input of [0,4,-1]){
  await p.locator('#mixerLab [data-input="'+input+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   for(const t of [0,900,2200]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const levels=[[],[]]
    for(const bar of svg.querySelectorAll('[data-level]')){
     if(Number(getComputedStyle(bar.parentNode).opacity)<.99)continue
     const y=bar.y.baseVal.value+bar.height.baseVal.value/2
     levels[bar.dataset.channel].push((173-y)/16)
    }
    frames.push(levels)
   }
   return frames
  })
  for(const [i,limit] of [0,2,5].entries()){
   for(const [j,v] of [input-4,input+1].entries()){
    const expected=Array.from({length:Math.min(limit,Math.abs(v))},(_,k)=>(k+1)*Math.sign(v))
    assert.deepEqual(frames[i][j].sort((a,b)=>Math.abs(a)-Math.abs(b)),expected)
   }
  }
 }
}

async function wireMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('1/9/1')
 for(const ratio of ['7/5','10/7','17/12']){
  await p.locator('#proofLab [data-ratio="'+ratio+'"]').tap()
  const [a,b]=ratio.split('/').map(Number)
  const grids=await diagram.locator('[data-area]').evaluateAll(rs=>rs.map(r=>[Number(r.dataset.area),r.width.baseVal.value,r.height.baseVal.value]))
  assert.deepEqual(grids.map(g=>g[0]),[a,b,b])
  for(const [side,w,h] of grids){
   assert.equal(w,h)
   assert.ok(Math.abs(w/side-128/b)<.001)
  }
 }
 // Measure the moving path itself. Two dots merge at tangency and
 // disappear above the water, even when we skip the middle button.
 for(const practise of [false,true]){
  await scene(practise?'2/5/3':'2/5/1')
  const transitions=practise?[[-4,-2],[-4,0],[-4,1]]:[[-1,0],[0,1],[1,-1],[-1,1],[1,0],[0,-1]]
  for(const [from,to] of transitions){
   await p.locator('#wireLab [data-'+(practise?'guess':'lift')+'="'+(practise?to+4:to)+'"]').tap()
   const frames=await diagram.evaluate(async svg=>{
    const animations=svg.getAnimations({subtree:true}),frames=[]
    for(const a of animations)a.pause()
    for(const t of [400,900,1400,1900,2400]){
     for(const a of animations)a.currentTime=t
     await new Promise(requestAnimationFrame)
     const m=el=>svg.getCTM().inverse().multiply(el.getCTM())
     const arc=svg.querySelector('[data-wire]')
     const low=arc.getPointAtLength(arc.getTotalLength()/2).matrixTransform(m(arc))
     const dots=[...svg.querySelectorAll('.waterDot')].filter(c=>Number(getComputedStyle(c).opacity)>.5).map(c=>{
      const pos=new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(m(c))
      return [pos.x,pos.y]
     })
     frames.push([(177-low.y)/30,dots])
    }
    return frames
   })
   for(const [i,[height,dots]] of frames.entries()){
    const h=i%2?height:from+(to-from)*i/4
    assert.ok(Math.abs(height-h)<.002,JSON.stringify({from,to,i,height,h}))
    assert.equal(dots.length,h<0?2:h===0?1:0,JSON.stringify({from,to,i,height,dots}))
    for(const [j,[x,y]] of dots.entries()){
     assert.ok(Math.abs(x-(254+(j?67:-67)*Math.sqrt(-h)))<.2)
     assert.ok(Math.abs(y-177)<.1)
    }
   }
  }
 }
}

async function wallAndRampMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('1/8/1')
 // A pack outline must surround just the photos of that group.
 for(const size of [3,4,9]){
  await p.locator('#wallLab [data-pack="'+size+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   const packs=[...svg.querySelectorAll('[data-frame]')]
   const photos=[...svg.querySelectorAll('[data-photo]')]
   for(const t of [0,650,1800,3100]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    frames.push(packs.map(frame=>{
     const box=frame.getBoundingClientRect()
     const inside=photos.filter(p=>{
      const r=p.getBoundingClientRect()
      return r.left>=box.left&&r.top>=box.top&&r.right<=box.right&&r.bottom<=box.bottom
     })
     return [Number(getComputedStyle(frame.parentNode).opacity),inside.length,inside.every(p=>p.dataset.pack===frame.dataset.frame)]
    }))
   }
   return frames
  })
  frames.forEach((frame,i)=>{
   assert.equal(frame.length,36/size)
   frame.forEach(([opacity,count,aligned],j)=>{
    assert.ok(aligned&&count===size)
    if(i)assert.ok(opacity>=frames[i-1][j][0])
    if(j)assert.ok(opacity<=frame[j-1][0])
    if(i===0||i===3)assert.equal(opacity,i===0?0:1)
   })
  })
 }
 await scene('1/8/2')
 const factors=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [1200,1965,2275,2585,3200]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll('[data-factor]')].map(g=>{
    const {x,y,width,height}=g.querySelector('rect').getBoundingClientRect()
    return [Number(g.dataset.factor),x,y,width,height]
   }))
  }
  return frames
 })
 for(const [i,frame] of factors.entries()){
  assert.equal(frame.length,4)
  for(const [j,[,x,y,w,h]] of frame.entries()){
   for(const [,a,b] of frame.slice(j+1))assert.ok(Math.abs(x-a)>=w-.1||Math.abs(y-b)>=h-.1)
  }
  if(i===0||i===4)assert.deepEqual(frame.slice().sort((a,b)=>a[1]-b[1]).map(f=>f[0]),i===0?[2,3,2,3]:[2,2,3,3])
 }
 await scene('2/4/1')
 for(const [start,end] of [[-2,0],[0,-2],[-2,2],[2,0]]){
  if(start!==-2||end!==0)await p.locator('#bowlLab [data-position="'+end+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   const dot=svg.querySelector('[data-point]')
   for(const t of [120,570,1020,1470,1920]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const m=svg.getCTM().inverse().multiply(dot.getCTM())
    const pt=new DOMPoint(dot.cx.baseVal.value,dot.cy.baseVal.value).matrixTransform(m)
    frames.push([(pt.x-244)/54,(145-pt.y)/32])
   }
   return frames
  })
  frames.forEach(([x,y],i)=>{
   assert.ok(Math.abs(y-(x*x-4))<.01,JSON.stringify(frames))
   if(i%2===0)assert.ok(Math.abs(x-(start+(end-start)*i/4))<.01,JSON.stringify(frames))
   if(i)assert.ok((x-frames[i-1][0])*(end-start)>0)
  })
 }
}

async function tileMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('1/6/1')
 const heights=await diagram.evaluate(async svg=>{
  const frames=[],animations=svg.getAnimations({subtree:true})
  for(const a of animations)a.pause()
  for(const t of [0,2000,2480,2960,3600]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll('[data-prime]')].map(el=>{
    const m=svg.getCTM().inverse().multiply(el.getCTM())
    const rect=el.querySelector('rect')
    return [el.dataset.row,el.dataset.team,rect.y.baseVal.value+m.f]
   }))
  }
  return frames
 })
 for(const [i,frame] of heights.entries()){
  assert.equal(frame.length,6)
  for(const [row,team,y] of frame){
   const expected=team==='hcf'?75:row==='b'?188:[75,75,131.5,188,188][i]
   assert.ok(Math.abs(expected-y)<.2)
  }
 }
 await scene('1/6/2')
 const boards=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),boards=[]
  for(const a of animations)a.pause()
  for(const t of [0,1050,1770,2210,2650]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   boards.push([...svg.querySelectorAll('[data-bulb]')].map(bulb=>{
    const m=svg.getCTM().inverse().multiply(bulb.getCTM())
    return [bulb.cx.baseVal.value+m.e,bulb.cy.baseVal.value+m.f]
   }))
  }
  return boards
 })
 for(const [i,board] of boards.entries()){
  assert.equal(board.length,96)
  for(const [j,[x,y]] of board.entries()){
   const [x0,y0]=boards[0][j]
   // The two blocks cannot pass through each other during rearrangement.
   if(j<48)assert.ok(Math.abs(x-x0)<.2&&Math.abs(y-y0)<.2)
   else if(i<=2)assert.ok(Math.abs(y-y0)<.2)
   else assert.ok(Math.abs(x-x0-264)<.2)
   if(i===4)assert.ok(Math.abs(y-(y0-(j<48?0:88)))<.2)
  }
 }
 assert.ok(boards[1][48][0]>67&&boards[1][48][0]<331)
 assert.ok(boards[3][48][1]>100&&boards[3][48][1]<188)
 await scene('1/6/3')
 const bands=await diagram.locator('.angleFade:has([data-practice-bulb])').evaluateAll(groups=>
  groups.map(g=>g.querySelectorAll('[data-practice-bulb]').length))
 assert.deepEqual(bands,Array(6).fill(72))
 await scene('1/11/1')
 const counts=await diagram.evaluate(async svg=>{
  const tiles=[...svg.querySelectorAll('[data-square]')]
  const animations=svg.getAnimations({subtree:true}),counts=[]
  for(const a of animations)a.pause()
  for(const t of [0,1150,2900]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   counts.push(tiles.filter(tile=>Number(getComputedStyle(tile.parentNode).opacity)>0).length)
  }
  return counts
 })
 assert.deepEqual(counts,[0,12,24])
}

async function picnicMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('1/4/1')
 const passes=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,350,1120,2650,3150]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const bags=[...svg.querySelectorAll('[data-bag]')]
   const visible=node=>Number(getComputedStyle(node).opacity)>.99
   const count=(g,s)=>[...g.querySelectorAll(s+' .shareSnack')].filter(visible).length
   frames.push([bags.map(g=>[count(g,'[data-juice]'),count(g,'[data-wrap]')]),
    [...svg.querySelectorAll('.shareSnack')].filter(n=>!n.closest('[data-bag]')&&visible(n)).length])
  }
  return frames
 })
 // Complete a pass for every bag before showing the two spare wraps.
 const expected=[[0,0],[1,0],[3,0],[3,4],[3,4]]
 passes.forEach(([bags,extra],i)=>{
  assert.deepEqual(bags,Array(4).fill(expected[i]))
  assert.equal(extra,i===4?2:0)
 })
 await scene('1/5/1')
 for(const delay of [0,2,1]){
  await p.locator('#pulseLab [data-delay="'+delay+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   const sweep=svg.querySelector('.clockSweep')
   const lights=[...svg.querySelectorAll('circle[data-blue],circle[data-gold]')]
   for(const t of [200,1100,2000,2900,3800,4600]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const matrix=svg.getCTM().inverse().multiply(sweep.getCTM())
    const cursor=sweep.getPointAtLength(0).matrixTransform(matrix).x
    const opacity=el=>Number(getComputedStyle(el.parentNode).opacity)
    frames.push({cursor,dots:lights.map(el=>[el.cx.baseVal.value,opacity(el)]),
     matches:[...svg.querySelectorAll('[data-meet]')].filter(el=>opacity(el)===1).map(el=>Number(el.dataset.meet))})
   }
   return frames
  })
  frames.forEach(({cursor,dots,matches},i)=>{
   if(i<5)assert.ok(Math.abs(cursor-89-518*i/4)<.2)
   dots.forEach(([x,alpha],j)=>{
    if(x>cursor+.2)assert.equal(alpha,0)
    if(i)assert.ok(alpha>=frames[i-1].dots[j][1])
    if(i===5)assert.equal(alpha,1)
   })
   if(i===5)assert.deepEqual(matches,delay===0?[12,24]:delay===2?[8,20]:[])
  })
 }
}

async function roundsAndTossMotion(p){
 const {scene,diagram}=countTools(p)
 // Sample in SVG coordinates so the checks survive scaling on a small phone.
 const sample=(selector,times)=>diagram.evaluate(async (svg,{selector,times})=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of times){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll(selector)].map(el=>{
    const m=svg.getCTM().inverse().multiply(el.getCTM())
    const box=el.getBBox(),top=box.y*m.d+m.f
    return {x:box.x*m.a+m.e,top,bottom:top+box.height*m.d,opacity:Number(getComputedStyle(el).opacity)}
   }))
  }
  return frames
 },{selector,times})
 await scene('13/10/1')
 await p.locator('#roundsLab [data-rounds="5"]').tap()
 const bars=await sample('[data-payout]',[0,300,700,1400,2000])
 bars.forEach((frame,i)=>{
  assert.equal(frame.length,12)
  frame.forEach(({bottom,top},j)=>{
   assert.ok(Math.abs(bottom-221)<.2)
   const h=bottom-top
   if(j<7)assert.ok(Math.abs(h-(j<2?30:90))<.2)
   else{
    if(i)assert.ok(top<=bars[i-1][j].top+.2)
    if(j>7)assert.ok(top>=frame[j-1].top-.2)
    if(!i||i===4)assert.ok(Math.abs(h-(i?150:0))<.2)
   }
  })
 })
 await scene('13/10/2')
 const transfers=await sample('.ticketSpare rect',[0,1300,1800,2250,2750,3200,3700])
 transfers.forEach((frame,i)=>{
  assert.equal(frame.length,3)
  frame.forEach(({x,top},j)=>{
   const stage=(2-j)*2
   if(i<=stage)assert.ok(Math.abs(top-211)<.2&&Math.abs(x-146-192*j)<.2)
   else if(i===stage+1)assert.ok(top>68&&top<211)
   else assert.ok(Math.abs(top-68)<.2&&Math.abs(x-465-45*j)<.2)
  })
 })
 await scene('14/9/1')
 let positions
 for(const event of ['least','one','none']){
  await p.locator('#tossLab [data-event="'+event+'"]').tap()
  const cards=await sample('[data-toss] .angleFade',[0,500,1500])
  assert.equal(cards[0].length,8)
  assert.ok(cards[0].every(c=>c.opacity===0))
  assert.ok(cards[1][0].opacity===1&&cards[1][7].opacity===0)
  assert.ok(cards[2].every(c=>c.opacity===1))
  const now=await diagram.locator('[data-toss]').evaluateAll(nodes=>nodes.map(g=>[g.dataset.toss,g.getAttribute('transform')]))
  if(positions)assert.deepEqual(now,positions)
  positions=now
 }
 await scene('14/9/2')
 const misses=await sample('[data-toss] .angleFade',[500,2200])
 assert.deepEqual(misses[0].map(c=>c.opacity),[0,0,0,0,0,0,0,1])
 assert.ok(misses[1].every(c=>c.opacity===1))
}

async function peakAndTicketMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('13/9/1')
 // Read the actual bar height at each frame. The marker should stay at
 // the crossing even though its position is nonlinear in that height.
 for(const [from,to] of [[2,7],[7,5],[5,2]]){
  await p.locator('#peakLab [data-leftcount="'+to+'"]').tap()
  const frames=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   const bar=svg.querySelector('.leftBar'),dot=svg.querySelector('[data-cross]')
   const rise=svg.querySelector('.peakRise'),guide=svg.querySelector('.peakGuide path')
   const matrix=el=>svg.getCTM().inverse().multiply(el.getCTM())
   for(const t of [0,360,725,1090,1450]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const height=bar.height.baseVal.value*matrix(bar).d/22
    const {x,y}=new DOMPoint(dot.cx.baseVal.value,dot.cy.baseVal.value).matrixTransform(matrix(dot))
    const start=guide.getPointAtLength(0).matrixTransform(matrix(guide))
    const corner=new DOMPoint(163,rise.y1.baseVal.value).matrixTransform(matrix(rise))
    frames.push([height,x,y,start.x,start.y,corner.y])
   }
   return frames
  })
  frames.forEach(([h,x,y,gx,gy,top],i)=>{
   const fraction=(8-h)/(11-h)
   if(i%2===0)assert.ok(Math.abs(h-(from+(to-from)*i/4))<.02,JSON.stringify(frames))
   assert.ok(Math.abs(x-163-140*fraction)<.2&&Math.abs(y-77-66*fraction)<.2)
   assert.ok(Math.abs(gx-x)<.2&&Math.abs(gy-y)<.2&&Math.abs(top-253+22*h)<.2)
  })
 }
 await scene('13/9/3')
 for(const guess of [33,32,34]){
  await p.locator('#peakLab [data-guess="'+guess+'"]').tap()
  // A previous guess is a delivery time, never a bar height.
  assert.equal(await diagram.locator('.movingPeak').count(),0)
  const [x,y]=await diagram.locator('[data-cross]').evaluate(c=>[c.cx.baseVal.value,c.cy.baseVal.value])
  assert.ok(Math.abs(x-163-140/3)<.01&&y===99)
 }
 await scene('14/10/0')
 const offsets=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),values=[]
  for(const a of animations)a.pause()
  for(const t of [200,900,1600]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   values.push(svg.getCTM().inverse().multiply(svg.querySelector('.firstPick').getCTM()).f)
  }
  return values
 })
 offsets.forEach((y,i)=>assert.ok(Math.abs(y+32.5*i)<.2,JSON.stringify(offsets)))
 await scene('14/10/1')
 for(const rule of ['return','keep']){
  await p.locator('#ticketLab [data-rule="'+rule+'"]').tap()
  const highlights=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   for(const t of [0,1450,3000]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    frames.push([...svg.querySelectorAll('[data-cover]')].filter(g=>Number(getComputedStyle(g).opacity)>0).map(g=>g.dataset.cover))
   }
   return frames
  })
  assert.deepEqual(highlights[0],[])
  if(rule==='keep')assert.deepEqual(highlights[1],['AA','BB','CC','DD'])
  assert.deepEqual(highlights[2],rule==='keep'?['AA','AB','BA','BB','CC','DD']:['AA','AB','BA','BB'])
 }
}

async function pilesAndPairsMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('13/8/1')
 await p.locator('#modeLab [data-day="tue"]').tap()
 const frames=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,420,900,1380,2400]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll('[data-order]')].map(ticket=>{
    const m=svg.getCTM().inverse().multiply(ticket.getCTM())
    return [m.e,m.f,Number(getComputedStyle(ticket.parentNode).opacity)]
   }))
  }
  return frames
 })
 frames.forEach((frame,i)=>{
  assert.equal(frame.length,16)
  frame.forEach(([x,y,opacity],j)=>{
   if(i)assert.ok(y>=frames[i-1][j][1]-.1&&opacity>=frames[i-1][j][2])
   if(j){
    const [prevX,prevY,prevOpacity]=frame[j-1]
    assert.ok(prevOpacity>=opacity)
    if(Math.abs(x-prevX)<1)assert.ok(prevY-y>=29.9)
   }
   if(i===0||i===frames.length-1)assert.equal(opacity,i===0?0:1)
  })
 })
 await scene('14/6/1')
 // Every highlighted square must appear with its own matching equation.
 for(const sum of [7,12,5]){
  await p.locator('#diceLab [data-sum="'+sum+'"]').tap()
  const checks=await diagram.evaluate(async svg=>{
   const pairs=[...svg.querySelectorAll('[data-hit]')]
   const animations=svg.getAnimations({subtree:true}),frames=[]
   for(const a of animations)a.pause()
   for(const t of [0,240,930,1630,2700]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    frames.push(pairs.map((pair,i)=>{
     const cell=svg.querySelector('[data-reveal="'+(i+1)+'"]')
     const equation=svg.querySelector('[data-match="'+(i+1)+'"]')
     const [gold,plus,purple]=[...equation.querySelectorAll('text')].map(n=>n.textContent)
     const rect=cell.querySelector('rect')
     return [rect.x.baseVal.value===pair.x.baseVal.value&&rect.y.baseVal.value===pair.y.baseVal.value,
      gold===pair.dataset.gold&&purple===pair.dataset.purple&&plus==='+',
      Number(cell.textContent),Number(getComputedStyle(cell).opacity),Number(getComputedStyle(equation).opacity)]
    }))
   }
   return frames
  })
  for(const [i,frame] of checks.entries()){
   assert.equal(frame.length,6-Math.abs(7-sum))
   frame.forEach(([placed,match,value,a,b],j)=>{
    assert.ok(placed&&match&&value===sum)
    assert.ok(Math.abs(a-b)<.01)
    if(j)assert.ok(a<=frame[j-1][3])
    if(i===0||i===checks.length-1)assert.equal(a,i===0?0:1)
   })
  }
 }
}

async function medianMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('13/6/1')
 await p.locator('#queueLab [data-cutoff="40"]').tap()
 const counts=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,560,1190,2100,2600]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll('[data-band]')].map(row=>
    [...row.querySelectorAll('ellipse')].filter(fill=>Number(getComputedStyle(fill.parentNode).opacity)>.1).length))
  }
  return frames
 })
 assert.deepEqual(counts[0],[2,0,0,0])
 assert.deepEqual(counts.at(-1),[2,8,5,3])
 for(const [i,frame] of counts.entries()){
  const sizes=[2,8,5,3]
  frame.forEach((value,j)=>{
   if(i)assert.ok(value>=counts[i-1][j])
   if(j&&value)assert.equal(frame[j-1],sizes[j-1])
  })
 }
 await scene('13/7/1')
 const check=async(from,to)=>{
  const frames=await diagram.evaluate(async svg=>{
   const animations=svg.getAnimations({subtree:true}),samples=[]
   for(const a of animations)a.pause()
   for(const t of [120,1020,1920]){
    for(const a of animations)a.currentTime=t
    await new Promise(requestAnimationFrame)
    const at=sel=>svg.getCTM().inverse().multiply(svg.querySelector(sel).getCTM())
    const fill=at('.bandTravel'),pointer=at('.bandPointer')
    samples.push([fill.a,pointer.e-at('[data-part]').e])
   }
   return samples
  })
  for(const [i,values] of frames.entries()){
   const expected=64*(from+i*(to-from)/2)
   assert.ok(values.every(v=>Math.abs(v-expected)<.1),JSON.stringify({from,to,frames}))
  }
 }
 await check(0,7)
 for(const [before,from,to] of [[7,7,2],[5,2,4],[2,4,7]]){
  await p.locator('#medianLab [data-before="'+before+'"]').tap()
  await check(from,to)
 }
}

async function groupedTimeMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('13/2/1')
 await p.locator('#groupLab [data-seconds="20"]').tap()
 const dots=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,575,1150]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll('[data-round]')].map(dot=>{
    const m=svg.getCTM().inverse().multiply(dot.getCTM())
    return [m.e+dot.cx.baseVal.value,m.f+dot.cy.baseVal.value]
   }))
  }
  return frames
 })
 for(const [i,points] of dots.entries()){
  assert.equal(points.length,10)
  const [x,y]=points.at(-1)
  assert.ok(Math.abs(x-435)<.1&&Math.abs(y-(171+i*39))<.1,JSON.stringify(points))
  assert.deepEqual(points.slice(0,-1),dots[0].slice(0,-1))
 }
 await scene('13/3/1')
 // Numerals are legible only after the tags have separated.
 const widths=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [800,1325,2100]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const row=svg.querySelector('[data-mark="15"]')
   const xs=[...row.querySelectorAll('[data-vote]')].map(r=>svg.getCTM().inverse().multiply(r.getCTM()).e)
   const visible=[...row.querySelectorAll('.spreadTag text')].filter(el=>Number(getComputedStyle(el).opacity)>.1).length
   frames.push([xs.at(-1)-xs[0],visible])
  }
  return frames
 })
 widths.forEach(([w,n],i)=>{
  assert.ok(Math.abs(w-i*118)<.15,JSON.stringify(widths))
  assert.equal(n,i===2?5:0)
 })
 await scene('13/3/2')
 const bars=await diagram.evaluate(async svg=>{
  const frames=[],animations=svg.getAnimations({subtree:true})
  for(const a of animations)a.pause()
  for(const t of [0,1150,1600,2050,2500]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push([...svg.querySelectorAll('.sharedTime rect')].map(r=>
    svg.getCTM().inverse().multiply(r.getCTM()).d*r.height.baseVal.value/7))
  }
  return frames
 })
 const original=[5,5,15,15,15,15,15,25,25,25]
 for(const [i,values] of bars.entries()){
  assert.equal(values.length,10)
  assert.ok(Math.abs(values.reduce((a,b)=>a+b)-160)<.1,JSON.stringify(values))
  if(i%2===0)values.forEach((v,j)=>assert.ok(Math.abs(v-(original[j]+(16-original[j])*i/4))<.1,JSON.stringify(values)))
 }
}

async function stickerAndRoofMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('11/7/2')
 const cut=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,1560,2175,2750]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const y=selector=>svg.getCTM().inverse().multiply(svg.querySelector(selector).getCTM()).f
   frames.push([y('.stickerBase')-y('.stickerCap'),parseFloat(getComputedStyle(svg.querySelector('[data-chord]')).strokeDashoffset)])
  }
  return frames
 })
 cut.forEach(([gap,offset],i)=>{
  assert.ok(Math.abs(gap-[0,0,30,60][i])<.1,JSON.stringify(cut))
  assert.ok(Math.abs(offset-(i?0:1))<.01,JSON.stringify(cut))
 })
 await scene('12/8/1')
 await p.locator('#joinLab [data-build="fixed"]').tap()
 const roof=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,1050,1801,2400,3001]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const y=selector=>svg.getCTM().inverse().multiply(svg.querySelector(selector).getCTM()).f
   const faces=[...svg.querySelectorAll('.glueFace,.boardFace')].filter(face=>Number(getComputedStyle(face).opacity)>0)
   frames.push([y('.roofCap'),y('.mountBoard'),faces.length])
  }
  return frames
 })
 roof.forEach(([top,board,count],i)=>{
  assert.ok(Math.abs(top-[75,110,145,145,145][i])<.1,JSON.stringify(roof))
  assert.ok(Math.abs(board-[235,235,235,190,145][i])<.1,JSON.stringify(roof))
  assert.equal(count,[3,3,1,1,0][i])
 })
}


async function fenceAndLabelMotion(p){
 const {scene,diagram}=countTools(p)
 await scene('11/6/1')
 await p.locator('#fenceLab [data-rails="2"]').tap()
 const walk=await diagram.evaluate(async svg=>{
  const strokes=[...svg.querySelectorAll('[data-arc],[data-rail]')]
  const animations=svg.getAnimations({subtree:true}),samples=[]
  for(const a of animations)a.pause()
  for(const t of [675,2075,3475,4200]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   samples.push(strokes.map(line=>Math.round(2*(1-parseFloat(getComputedStyle(line).strokeDashoffset)))))
  }
  const gaps=strokes.map((line,i)=>{
   const a=line.getPointAtLength(line.getTotalLength()),b=strokes[(i+1)%3].getPointAtLength(0)
   return Math.hypot(a.x-b.x,a.y-b.y)
  })
  return {samples,gaps}
 })
 assert.deepEqual(walk.samples,[[1,0,0],[2,1,0],[2,2,1],[2,2,2]])
 assert.ok(walk.gaps.every(d=>d<.1))
 await scene('12/3/1')
 await p.locator('#tinLab [data-ends="2"]').tap()
 const width=()=>diagram.locator('[data-wrap]').evaluate(r=>r.getBoundingClientRect().width)
 const complete=await width()
 assert.ok(complete>100)
 await p.locator('[data-action=replay]').tap()
 const wrap=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),samples=[]
  for(const a of animations)a.pause()
  for(const t of [200,800,1400,2000,2600]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const transform=sel=>svg.getCTM().inverse().multiply(svg.querySelector(sel).getCTM())
   const rim=transform('.tinRim'),paper=transform('[data-wrap]')
   const roll=rim.e-paper.e
   const turn=Math.atan2(rim.b,rim.a)
   const angle=turn<-.001?turn+2*Math.PI:turn
   samples.push([roll,paper.a*svg.querySelector('[data-wrap]').width.baseVal.value,angle*48,rim.f+48-paper.f])
  }
  return samples
 })
 for(const [i,[travel,width,arc,dy]] of wrap.entries()){
  assert.ok(Math.abs(travel-width)<.1&&Math.abs(dy)<.1,JSON.stringify(wrap))
  if(i<4)assert.ok(Math.abs(travel-arc)<.1,JSON.stringify(wrap))
  if(i%2===0)assert.ok(Math.abs(travel-i*24*Math.PI)<.1,JSON.stringify(wrap))
 }
}

async function stageAndTankMotion(p){
 const {scene,diagram}=countTools(p)
 const close=(a,b)=>assert.ok(a.every((v,i)=>Math.abs(v-b[i])<.15),JSON.stringify([a,b]))
 await scene('11/4/0')
 const sweep=await diagram.evaluate(async svg=>{
  const frames=[],animations=svg.getAnimations({subtree:true})
  for(const a of animations)a.pause()
  for(const t of [0,775,1550]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const arm=svg.querySelector('.beamArm').getCTM()
   frames.push([Math.atan2(arm.b,arm.a)*180/Math.PI,...[...svg.querySelectorAll('.sweepStroke')].map(stroke=>
    (1-parseFloat(getComputedStyle(stroke).strokeDashoffset))*120)])
  }
  return frames
 })
 sweep.forEach((v,i)=>close(v,[60*i,60*i,60*i]))
 await scene('12/1/1')
 await p.locator('#tankLab [data-depth="3"]').tap()
 const levels=await diagram.evaluate(async svg=>{
  const frames=[],animations=svg.getAnimations({subtree:true})
  for(const a of animations)a.pause()
  for(const t of [665,1545,2425,3000]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   const layer=svg.querySelectorAll('[data-water-layer]')[Math.min(2,frames.length)]
   const matrix=s=>svg.getCTM().inverse().multiply(layer.querySelector(s).getCTM())
   const side=matrix('.waterFace')
   frames.push([matrix('.waterSurface').f,side.f-38*side.d])
  }
  return frames
 })
 levels.forEach((v,i)=>close(v,Array(2).fill(261-38*Math.min(3,i+.5))))
 await scene('12/1/2')
 // The four walls stay attached to their edges throughout the unfolding.
 const net=await diagram.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true}),frames=[]
  for(const a of animations)a.pause()
  for(const t of [0,1350,2300,2850,3350]){
   for(const a of animations)a.currentTime=t
   await new Promise(requestAnimationFrame)
   frames.push(Object.fromEntries([...svg.querySelectorAll('[data-panel]')].map(panel=>{
    const r=panel.querySelector('rect'),w=r.width.baseVal.value,h=r.height.baseVal.value
    const m=svg.getCTM().inverse().multiply(panel.getCTM())
    const point=(x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]
    return [panel.dataset.panel,[point(0,0),point(w,0),point(0,h),point(w,h),Math.abs(m.a*m.d-m.b*m.c)*w*h/29**2]]
   })))
  }
  return frames
 })
 for(const {Back,Base,Left,Right,Front} of net){
  close(Front[0],Base[0]);close(Front[1],Base[1])
  close(Left[0],Base[0]);close(Left[1],Base[2])
  close(Right[0],Base[1]);close(Right[1],Base[3])
  close(Back[0],Base[2]);close(Back[1],Base[3])
 }
 close(net[0].Front[2],[104,148])
 close(net.at(-1).Front[2],[104,322])
 close(['Base','Front','Back','Left','Right'].map(k=>net.at(-1)[k][4]),[24,18,18,12,12])
}

async function geometryExamples(p){
 const {scene,diagram,verify,expand,choose}=countTools(p)
 const checkScoop=async(key,label,coneHeight)=>{
  // Compare the level to the poured fraction of the jar, in multiples of π.
  const poured=Number(key)*3**2*coneHeight/3,capacity=3**2*8
  assert.equal(label,poured+'π cm³')
  const height=192*poured/capacity
  const levels=await diagram.evaluate(svg=>{
   const fill=svg.querySelector('rect[data-scoop-fill]')
   const surface=svg.querySelector('ellipse[data-scoop-surface]')
   return [fill.height.baseVal.value,fill.y.baseVal.value,surface.cy.baseVal.value]
  })
  assert.deepEqual(levels,[height,268-height,268-height])
  return poured===capacity
 }
 const checkWire=async (centre,height)=>{
  // Measure the transformed wire independently of its contact markers.
  const {curve,contacts}=await diagram.evaluate(svg=>{
   const path=svg.querySelector('path[data-wire]')
   const matrix=el=>svg.getCTM().inverse().multiply(el.getCTM())
   const m=matrix(path)
   const curve=Array.from({length:25},(_,i)=>{
    const pt=path.getPointAtLength(path.getTotalLength()*i/24).matrixTransform(m)
    return [pt.x,pt.y]
   })
   const contacts=[...svg.querySelectorAll('circle[data-contact]')].map(c=>{
    const pt=new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(matrix(c))
    return [pt.x,pt.y]
   }).sort((a,b)=>a[0]-b[0])
   return {curve,contacts}
  })
  const xs=curve.map(([x])=>x)
  const offset=Math.sqrt(Math.max(0,-height))
  const roots=height>0?[]:height===0?[centre]:[centre-offset,centre+offset]
  assert.ok(Math.min(...xs)<254-67*offset&&Math.max(...xs)>254+67*offset)
  for(const [x,y] of curve){
   const t=(x-254)/67
   assert.ok(Math.abs(y-(177-30*(t*t+height)))<.6,JSON.stringify({height,x,y}))
  }
  assert.equal(contacts.length,roots.length)
  contacts.forEach(([x,y],i)=>{
   assert.ok(Math.abs(x-254-67*(roots[i]-centre))<.3&&Math.abs(y-177)<.3)
  })
  return roots.length
 }
 const legLengths=name=>diagram.locator('line[data-'+name+']').evaluate(l=>[
  l.x2.baseVal.value-l.x1.baseVal.value,l.y1.baseVal.value-l.y2.baseVal.value
 ])
 const checkArc=async (angle,expectedRadius)=>{
  const [length,chord]=await diagram.locator('path[data-arc]').evaluate(path=>{
   const length=path.getTotalLength(),a=path.getPointAtLength(0),b=path.getPointAtLength(length)
   return [length,Math.hypot(b.x-a.x,b.y-a.y)]
  })
  const radians=angle*Math.PI/180
  // The garden can scale independently of the stage. Its chord fixes the radius.
  const radius=expectedRadius??chord/(2*Math.sin(radians/2))
  assert.ok(radius>0&&Math.abs(length-radius*radians)<.3,JSON.stringify({angle,length}))
  if(expectedRadius!==undefined)assert.ok(Math.abs(chord-2*radius*Math.sin(radians/2))<.15,JSON.stringify({angle,chord}))
  return radius
 }
 const checkTangents=async(radius,op)=>{
  const [cx,cy,r]=await diagram.locator('circle[data-logo]').evaluate(c=>
   [c.cx.baseVal.value,c.cy.baseVal.value,c.r.baseVal.value])
  const [px,py]=await diagram.locator('circle[data-pinpoint]').evaluate(c=>
   [c.cx.baseVal.value,c.cy.baseVal.value])
  assert.ok(r>0&&Math.abs(px-cx-r*op/radius)<.1&&Math.abs(py-cy)<.1,JSON.stringify({radius,op,cx,cy,r,px,py}))
  const lines=await diagram.locator('line[data-graze]').evaluateAll(nodes=>nodes.map(l=>
   [l.x1.baseVal.value,l.y1.baseVal.value,l.x2.baseVal.value,l.y2.baseVal.value]))
  assert.equal(lines.length,op<radius?0:op===radius?1:2)
  // Each full line passes through P and stays exactly one radius away from O.
  const slopes=lines.map(([x,y,u,v])=>{
   const dx=u-x,dy=v-y,length=Math.hypot(dx,dy)
   const distance=(a,b)=>Math.abs(dx*(b-y)-dy*(a-x))/length
   assert.ok(distance(px,py)<.1&&Math.abs(distance(cx,cy)-r)<.1,JSON.stringify({radius,op,lines}))
   return Math.sign(dx*dy)
  })
  if(lines.length===2)assert.deepEqual(slopes.sort(),[-1,1]) // Detect a duplicate in either direction.
 }
 const checkDice=async matches=>{
  const cells=await diagram.locator('rect[data-gold][data-purple]').evaluateAll(nodes=>nodes.map(cell=>{
   const {x,y,width,height}=cell.getBoundingClientRect()
   return [Number(cell.dataset.gold),Number(cell.dataset.purple),cell.hasAttribute('data-hit'),x,y,width,height]
  }))
  assert.equal(cells.length,36)
  const pairs=new Set(),positions=new Set()
  let hits=0
  for(const [gold,purple,hit,x,y,w,h] of cells){
   assert.ok([gold,purple].every(v=>Number.isInteger(v)&&v>=1&&v<=6))
   assert.ok(w>0&&h>0)
   pairs.add(gold+','+purple)
   positions.add(x+','+y)
   assert.equal(hit,matches(gold+purple),JSON.stringify({gold,purple}))
   if(hit)hits++
  }
  assert.equal(pairs.size,36)
  assert.equal(positions.size,36)
  return hits+'/36'
 }
 const checkTickets=async (letters,replace,winning)=>{
  const cells=await diagram.locator('rect[data-pair]').evaluateAll(nodes=>nodes.map(cell=>{
   const {x,y,width,height}=cell.getBoundingClientRect()
   return [cell.dataset.pair,cell.hasAttribute('data-blocked'),cell.hasAttribute('data-win'),x,y,width,height]
  }))
  const remaining=new Set([...letters].flatMap(a=>[...letters].map(b=>a+b)))
  const positions=new Set()
  let possible=0,wins=0
  for(const [pair,blocked,win,x,y,w,h] of cells){
   assert.ok(remaining.delete(pair),'Unexpected or duplicate pair '+pair)
   assert.ok(w>0&&h>0)
   positions.add(x+','+y)
   const [a,b]=pair,forbidden=!replace&&a===b
   assert.equal(blocked,forbidden,pair)
   assert.equal(win,!forbidden&&winning(a,b),pair)
   if(!blocked)possible++
   if(win)wins++
  }
  assert.equal(remaining.size,0)
  assert.equal(positions.size,letters.length**2)
  return wins+'/'+possible
 }
 const separateCells=async (selector,field)=>{
  const cells=await diagram.locator(selector).evaluateAll((nodes,field)=>nodes.map(cell=>{
   const {x,y,width,height}=cell.getBoundingClientRect()
   return [cell.dataset[field],cell.hasAttribute('data-win'),x,y,width,height]
  }),field)
  const positions=new Set()
  for(const [,,x,y,width,height] of cells){
   assert.ok(width>0&&height>0,selector)
   positions.add(x+','+y)
  }
  assert.equal(positions.size,cells.length,selector)
  return cells
 }
 const checkRounds=async expected=>{
  const cells=await separateCells('rect[data-payout]','payout')
  const payouts=cells.map(([value])=>Number(value)).sort((a,b)=>a-b)
  assert.deepEqual(payouts,expected)
  return [payouts.reduce((sum,n)=>sum+n,0),payouts.length]
 }
 const checkPrimes=async (a,b)=>{
  const tiles=await diagram.locator('g[data-prime]').evaluateAll(nodes=>nodes.map(el=>({
   prime:Number(el.dataset.prime),row:el.dataset.row,team:el.dataset.team
  })))
  const products={a:1,b:1,hcf:1,lcm:1}
  for(const {prime,row,team} of tiles){
   assert.ok([2,3,5].includes(prime))
   assert.ok(['a','b'].includes(row)&&['hcf','lcm'].includes(team))
   products[row]*=prime
   products[team]*=prime
  }
  // Enumerate divisors and multiples independently, including the coprime case.
  let hcf=Math.min(a,b),lcm=a
  while(a%hcf||b%hcf)hcf--
  while(lcm%b)lcm+=a
  assert.deepEqual(products,{a,b,hcf,lcm})
  return products
 }
 const checkSheet=async (width,height,side)=>{
  const [sheet,...tiles]=await diagram.evaluate(svg=>{
   const board=svg.querySelector('rect[data-sheet]')
   return [board,...svg.querySelectorAll('rect[data-square]')].map(el=>{
    const {x,y,width,height}=el.getBoundingClientRect()
    return {x,y,width,height}
   })
  })
  const unit=sheet.width/width,edge=side*unit
  const cols=Math.floor(width/side),rows=Math.floor(height/side)
  assert.ok(unit>0&&Math.abs(sheet.height-height*unit)<.1)
  assert.equal(tiles.length,cols*rows)
  // A candidate can leave a strip. Count only complete, distinct squares.
  const cells=new Set()
  for(const tile of tiles){
   const dx=tile.x-sheet.x,dy=tile.y-sheet.y
   const col=Math.round(dx/edge),row=Math.round(dy/edge)
   assert.ok(Math.abs(tile.width-edge)<.1&&Math.abs(tile.height-edge)<.1)
   assert.ok(Math.abs(dx-col*edge)<.1&&Math.abs(dy-row*edge)<.1)
   assert.ok(col>=0&&col<cols&&row>=0&&row<rows)
   cells.add(row*cols+col)
  }
  assert.equal(cells.size,cols*rows)
  return cells.size
 }
 const checkWall=async (n,pack)=>{
  const cells=await separateCells('rect[data-photo]','pack')
  assert.equal(cells.length,n*n)
  // Read the grid in visual order. Each pack must form a single rectangle.
  cells.sort((a,b)=>a[3]-b[3]||a[2]-b[2])
  const w=pack===4?2:3,h=pack/w
  for(const [i,[index,,x,y]] of cells.entries()){
   const r=Math.floor(i/n),c=i%n
   assert.ok(Math.abs(x-cells[c][2])<.5&&Math.abs(y-cells[r*n][3])<.5)
   if(pack)assert.equal(Number(index),Math.floor(r/h)*(n/w)+Math.floor(c/w))
  }
  if(pack)assert.equal(new Set(cells.map(c=>c[0])).size,n*n/pack)
 }
 const checkBowl=async (selector,points)=>{
  const actual=await diagram.locator(selector).evaluateAll(nodes=>nodes.map(c=>{
   const m=c.ownerSVGElement.getCTM().inverse().multiply(c.getCTM())
   const p=new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(m)
   return [p.x,p.y]
  }))
  assert.equal(actual.length,points.length)
  actual.sort((a,b)=>a[0]-b[0]).forEach(([x,y],i)=>{
   const [input,output]=points[i]
   assert.ok(Math.abs(x-244-54*input)<.2&&Math.abs(y-145+32*output)<.2)
  })
 }
 const checkBags=async (count,juices,wraps)=>{
  const {bags,loose}=await diagram.evaluate(svg=>{
   const items=['g[data-juice]','g[data-wrap]']
   return {
    bags:[...svg.querySelectorAll('g[data-bag]')].map(bag=>items.map(s=>bag.querySelectorAll(s).length)),
    loose:items.map(s=>[...svg.querySelectorAll(s)].filter(item=>!item.closest('g[data-bag]')).length)
   }
  })
  assert.equal(bags.length,count)
  for(const bag of bags)assert.deepEqual(bag,[Math.floor(juices/count),Math.floor(wraps/count)])
  assert.deepEqual(loose,[juices%count,wraps%count])
  // A smaller common factor also leaves nothing over. Ask for the largest.
  let largest=0
  for(let n=1;n<=Math.min(juices,wraps);n++)if(juices%n===0&&wraps%n===0)largest=n
  return largest
 }
 const checkPulses=async (blue,gold,delay,end)=>{
  const row=async field=>{
   const cells=await separateCells('circle[data-'+field+']',field)
   return cells.map(([time,,x,y,w,h])=>[Number(time),x+w/2,y+h/2]).sort((a,b)=>a[0]-b[0])
  }
  const a=await row('blue'),b=await row('gold')
  const times=Array.from({length:end+1},(_,i)=>i)
  assert.deepEqual(a.map(([t])=>t),times.filter(t=>t%blue===0))
  assert.deepEqual(b.map(([t])=>t),times.filter(t=>t>=delay&&(t-delay)%gold===0))
  // Both rows must use the same clock, including the offset of the first gold pulse.
  const origin=a[0][1],scale=(a.at(-1)[1]-origin)/end
  assert.ok(scale>0&&Math.abs(a[0][2]-b[0][2])>1)
  for(const [t,x] of [...a,...b])assert.ok(Math.abs(x-origin-scale*t)<.5,'Misaligned pulse at '+t+' s')
  return times.find(t=>t>0&&t%blue===0&&t>=delay&&(t-delay)%gold===0)
 }
 const checkOutcomes=async (selector,field,pattern,size,winning)=>{
  const cells=await separateCells(selector,field)
  assert.equal(cells.length,size)
  assert.equal(new Set(cells.map(([value])=>value)).size,size)
  let wins=0
  for(const [value,hit] of cells){
   assert.match(value,pattern)
   assert.equal(hit,winning(value),value)
   if(hit)wins++
  }
  return wins+'/'+size
 }
 for(const [part,id,mode,examples,attr,options] of [
  ['1/4','bagLab','bags',[['4','4 bags'],['3','3 bags'],['6','6 bags']],
   'guess',[['4','4 bags'],['8','8 bags'],['12','12 bags']]],
  ['1/5','pulseLab','delay',[['0','12 s'],['2','8 s'],['1','Never']],
   'guess',[['8','8 s'],['18','18 s'],['24','24 s']]],
  ['1/6','primeLab','first',[['8','4 × 24'],['6','6 × 12'],['5','1 × 60']],
   'guess',[['6','6'],['72','72'],['432','432']]],
  ['1/8','wallLab','pack',[['3','12 packs'],['4','9 packs'],['9','4 packs']],
   'guess',[['25','Pick · 25'],['5','Pick · 5'],['10','Pick · 10']]],
  ['1/9','proofLab','ratio',[['7/5','7/5'],['10/7','10/7'],['17/12','17/12']],
   'guess',[['nine','9k²'],['three','3k²'],['one','k²']]],
  ['1/10','robotLab','move',[['plus','√5 + 2'],['back','√5 − 2'],['cancel','√5 − √5']],
   'guess',[['add','3 + √2'],['undo','3 + √2 − √2'],['triple','3√2']]],
  ['1/11','sheetLab','side',[['10','10 cm'],['5','5 cm'],['15','15 cm']],
   'guess',[['18','18 stickers'],['6','6 stickers'],['5','5 stickers']]],
  ['2/4','bowlLab','position',[['0','(0, −4)'],['-2','(−2, 0)'],['2','(2, 0)']],
   'guess',[['only','3 only'],['both','0 and 3'],['minus','0 and −3']]],
  ['2/5','wireLab','lift',[['-1','2 zeroes'],['0','1 zero'],['1','0 zeroes']],
   'guess',[['2','2 units'],['4','4 units'],['5','5 units']]],
  ['2/6','mixerLab','input',[['0','x = 0'],['4','x = 4'],['-1','x = −1']],
   'guess',[['old','−1 and 4'],['both','−2 and 5'],['mixed','−2 and 4']]],
  ['3/4','rideLab','minute',[['2','2 min'],['2.5','2.5 min'],['3','3 min']],
   'guess',[['2','₹2/min'],['4','₹4/min'],['6','₹6/min']]],
  ['3/5','parcelLab','distance',[['0','0 km'],['3','3 km'],['6','6 km']],
   'guess',[['once','Plan A'],['never','Plan C'],['always','Plan B']]],
  ['3/6','clueLab','rate',[['1','₹1/min'],['2','₹2/min'],['3','₹3/min']],
   'guess',[['copy','Bill A'],['fresh','Bill B'],['clash','Bill C']]],
  ['3/7','cinemaLab','ticket',[['50','₹50 each'],['60','₹60 each'],['70','₹70 each']],
   'guess',[['50','₹50'],['80','₹80'],['40','₹40']]],
  ['3/10','cafeLab','order',[['copy','Bill A'],['error','Bill B'],['fewer','Bill C']],
   'guess',[['4','k = 4'],['6','k = 6'],['8','k = 8']]],
  ['4/5','signLab','width',[['3','3 wide'],['1','1 wide']],
   'guess',[['1','1 × 4'],['2','2 × 2'],['4','4 × 1']]],
  ['4/6','patioLab','split',[['1','1 + 5'],['2','2 + 4'],['3','3 + 3']],
   'guess',[['6','6 m'],['2','2 m'],['-10','−10 m']]],
  ['4/7','jetLab','branch',[['plus','Plus'],['minus','Minus'],['pair','Both']],
   'guess',[['2','2 m'],['4','4 m'],['3','3 m']]],
  ['4/8','sprayLab','level',[['0','0 m'],['4','4 m'],['8','8 m']],
   'guess',[['half','2√3 m'],['full','4√3 m'],['right','3 + 2√3 m']]],
  ['6/2','scaleLab','tall',[['5','5 cm'],['6','6 cm'],['7','7 cm']],
   'guess',[['8','8 cm'],['9','9 cm'],['10','10 cm']]],
  ['5/4','seatingLab','row',[['1','Row 1'],['4','Row 4'],['6','Row 6']],
   'guess',[['0','₹0'],['7','₹7'],['35','₹35']]],
  ['5/6','cardLab','gaps',[['4','4'],['5','5'],['6','6']],
   'guess',[['3','3'],['7','7'],['31','31']]],
  ['5/8','wrapsLab','duo',[['1','1 and 6'],['2','2 and 5'],['3','3 and 4']],
   'guess',[['3','3'],['4','4'],['5','5']]],
  ['7/10','bridgeLab','route',[['across','(3, 3)'],['vertical','(−3, 3)'],['flat','(3, −1)']],
   'end',[['double','(4, 4)'],['finish','(2, −1)'],['move','(2, −3)']]],
  ['8/1','rampLab','angle',[['A','Opposite 3'],['B','Opposite 4']],
   'length',[['5','5 m'],['12','12 m'],['13','13 m']]],
  ['8/2','ratioLab','size',[['base','3/5'],['double','6/10'],['low','3/10']],
   'guess',[['5','5 m'],['10','10 m'],['24','24 m']]],
  ['8/3','ratioLab','rise',[['3','4/5'],['4','3/5'],['0','5/5']],
   'guess',[['9.6','9.6 m'],['15','15 m'],['12','12 m']]],
  ['8/5','swapLab','look',[['A','sin A = 3 ÷ 5 = 3/5'],['B','cos B = 3 ÷ 5 = 3/5']],
   'guess',[['12/13','12/13'],['5/13','5/13'],['5/12','5/12']]],
  ['8/4','slopeLab','run',[['4','3/4'],['2','3/2'],['0','undefined']],
   'guess',[['3/5','3/5'],['3/4','3/4'],['4/3','4/3']]],
  ['9/1','moonLab','vertical',[['60','30° up'],['45','45° up'],['30','60° up']],
   'guess',[['60','60°'],['30','30°'],['90','90°']]],
  ['9/2','towerLab','distance',[['12','12 m up'],['8','8 m up'],['16','16 m up']],
   'guess',[['half','5√2 m'],['ten','10 m'],['cord','10√2 m']]],
  ['9/3','muralLab','lens',[['1.5','10 m rise'],['0','11.5 m rise'],['3.5','8 m rise']],
   'guess',[['0','0 m'],['2','2 m'],['16','16 m']]],
  ['9/4','fieldLab','sun',[['30','9 m'],['45','3√3 m'],['60','3 m']],
   'guess',[['short','2√3 m'],['long','6√3 m'],['same','6 m']]],
  ['9/5','climbLab','camera',[['0','4√3 m'],['1.5','3.5√3 m'],['3','3√3 m']],
   'guess',[['near','4√3 m'],['gap','12 − 4√3 m'],['sum','12 + 4√3 m']]],
  ['9/6','kiteLab','reel',[['1.5','11.5 m'],['0','10 m'],['2','12 m']],
   'guess',[['8','8 m'],['16','16 m'],['19','19 m']]],
  ['9/7','lookLab','down',[['30','15√3 m'],['45','15 m'],['60','5√3 m']],
   'guess',[['short','2√3 m'],['across','6√3 m'],['long','12 m']]],
  ['9/9','mastLab','place',[['apart','Long + short'],['same','Long − short']],
   'guess',[['sum','(12 + 4√3) m'],['gap','(12 − 4√3) m'],['near','4√3 m']]],
  ['9/8','harbourLab','layout',[['right','7.32 m'],['apart','27.32 m'],['left','7.32 m']],
   'guess',[['12','12 m'],['24','24 m'],['18','18 m']]],
  ['10/2','rimLab','offset',[['3','2 points'],['4','2 points'],['5','1 point'],['6','0 points']],
   'guess',[['7','7 cm'],['1','1 cm'],['9','9 cm']]],
  ['10/3','pinLab','pin',[['2','0 tangents'],['4','1 tangent'],['8','2 tangents']],
   'guess',[['1','1 cm'],['3','3 cm'],['2','2 cm']]],
  ['10/4','roadLab','side',[['left','5 cm'],['touch','4 cm'],['right','5 cm']],
   'guess',[['8','8 cm'],['12','12 cm'],['13','13 cm']]],
  ['11/2','rollLab','turn',[['quarter','17.5π cm'],['half','35π cm'],['full','70π cm']],
   'guess',[['1.5','1½ turns'],['3','3 turns'],['6','6 turns']]],
  ['11/3','pizzaLab','radius',[['3','9π cm²'],['6','36π cm²'],['9','81π cm²']],
   'guess',[['9','9π cm'],['18','18π cm'],['27','27π cm']]],
  ['11/4','beamLab','angle',[['60','6π m²'],['90','9π m²'],['120','12π m²']],
   'guess',[['45','45°'],['90','90°'],['180','180°']]],
  ['11/6','fenceLab','rails',[['0','4π m'],['1','(4π + 8) m'],['2','(4π + 16) m']],
   'guess',[['arc','5π cm'],['frame','(5π + 10) cm'],['full','(10π + 10) cm']]],
  ['11/8','tartLab','measure',[['cut','6 cm cut'],['height','3√3 cm'],['side','6 cm side']],
   'guess',[['twice','7 cm²'],['four','13 cm²'],['all','75 cm²']]],
  ['11/7','cutLab','piece',[['sector','25π cm²'],['triangle','50 cm²'],['scrap','(25π − 50) cm²']],
   'guess',[['18','18 cm²'],['10','10 cm²'],['28','28 cm²']]],
  ['12/1','tankLab','depth',[['1','24 L'],['2','48 L'],['3','72 L']],
   'guess',[['30','30 dm²'],['47','47 dm²'],['62','62 dm²']]],
  ['12/3','tinLab','ends',[['0','96π cm²'],['1','112π cm²'],['2','128π cm²']],
   'guess',[['42','42π cm²'],['51','51π cm²'],['60','60π cm²']]],
  ['12/5','scoopLab','pours',[['1','24π cm³'],['2','48π cm³'],['3','72π cm³']],
   'guess',[['2','24π cm³'],['6','72π cm³'],['3','36π cm³']]],
  ['12/8','joinLab','build',[['apart','93π cm²'],['joined','75π cm²'],['fixed','66π cm²']],
   'guess',[['32','32π cm²'],['40','40π cm²'],['48','48π cm²']]],
  ['13/2','groupLab','seconds',[['10','Mark 15 s'],['9','Mark 5 s'],['20','Mark 25 s']],
   'guess',[['25','25 min'],['35','35 min'],['30','30 min']]],
  ['13/3','meanLab','slow',[['3','16 s'],['1','13.75 s'],['5','17.5 s']],
   'guess',[['2','2 rides'],['4','4 rides'],['6','6 rides']]],
  ['13/6','queueLab','cutoff',[['10','2 fans'],['20','10 fans'],['30','15 fans'],['40','18 fans']],
   'guess',[['0','0–5 min'],['5','5–10 min'],['10','10–15 min'],['15','15–20 min']]],
  ['13/7','medianLab','before',[['2','18.75 min'],['5','15 min'],['7','12.5 min']],
   'guess',[['17.5','17.5 min'],['16.25','16.25 min'],['18.75','18.75 min']]],
  ['13/8','modeLab','day',[['mon','0–5 min'],['tue','5–10 min'],['wed','15–20 min']],
   'guess',[['30','30–40 min'],['10','10–20 min'],['20','20–30 min'],['0','0–10 min']]],
  ['13/9','peakLab','leftcount',[['2','16.67 min'],['5','15 min'],['7','12.5 min']],
   'guess',[['33','33 min'],['32','32 min'],['34','34 min']]],
  ['13/10','roundsLab','rounds',[['1','110 ÷ 8'],['3','160 ÷ 10'],['5','210 ÷ 12']],
   'guess',[['3','3 rounds'],['2','2 rounds'],['5','5 rounds']]],
  ['14/6','diceLab','sum',[['7','6/36'],['12','1/36'],['5','4/36']],
   'guess',[['names','3/11'],['pairs','6/36'],['one','3/36']]],
  ['14/9','tossLab','event',[['least','7/8'],['one','3/8'],['none','1/8']],
   'guess',[['once','10/36'],['union','11/36'],['twice','12/36']]],
  ['14/10','ticketLab','rule',[['keep','2/12'],['return','4/16']],
   'guess',[['half','6/20'],['either','12/20'],['back','12/25']]]
 ]){
  const lab=p.locator('#'+id),selected=lab.locator('[aria-pressed=true]')
  const feedback=lab.locator('output[aria-live=polite]')
  const check=async ([key,label])=>{
   assert.equal(await selected.getAttribute('data-'+mode),key)
   assert.ok(!await lab.evaluate(el=>el.classList.contains('retry')))
   for(const text of [await feedback.innerText(),await diagram.textContent()])assert.ok(text.includes(label),text)
   if(mode==='bags'){
    assert.equal(await checkBags(Number(key),12,18),6)
    assert.equal(label,key+' bags')
   }else if(mode==='delay'){
    const next=await checkPulses(4,6,Number(key),24)
    if(next===undefined)assert.equal(Number(key)%2,1) // A gold pulse at an odd time cannot meet a blue one.
    assert.equal(label,next===undefined?'Never':next+' s')
   }else if(id==='primeLab'){
    const {hcf,lcm}=await checkPrimes(Number(key),12)
    assert.equal(hcf+' × '+lcm,label)
   }else if(id==='sheetLab'){
    assert.equal(await checkSheet(60,45,Number(key)),{10:24,5:108,15:12}[key])
    assert.equal(label,key+' cm')
   }else if(id==='wallLab'){
    await checkWall(6,Number(key))
    assert.equal(label,(36/Number(key))+' packs')
   }else if(id==='proofLab'){
    const [a,b]=key.split('/').map(Number)
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [await feedback.innerText(),labels]){
     for(const n of [a*a,2*b*b])assert.match(text,new RegExp('\\b'+n+'\\b'))
    }
   }else if(id==='robotLab'){
    const delta={plus:2,back:-2,cancel:-Math.sqrt(5)}[key]
    const x=await diagram.locator('circle[data-landing]').evaluate(c=>{
     const m=c.ownerSVGElement.getCTM().inverse().multiply(c.getCTM())
     return new DOMPoint(c.cx.baseVal.value,c.cy.baseVal.value).matrixTransform(m).x
    })
    assert.ok(Math.abs(x-(190+90*(Math.sqrt(5)+delta)))<.1,JSON.stringify({key,x}))
    for(const text of [await feedback.innerText(),await diagram.textContent()]){
     for(const [move,expression] of examples)assert.equal(text.includes(expression),key===move,text)
    }
   }else if(id==='mixerLab'){
    // A zero input and a zero output are different conditions.
    const x=Number(key),output=x*x-3*x-4
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [await feedback.innerText(),labels]){
     assert.deepEqual(text.match(/Output · −?\d+/g),['Output · '+String(output).replace('-','−')])
     for(const [input,expression] of examples)assert.equal(text.includes(expression),key===input,text)
    }
   }else if(id==='rideLab'||id==='parcelLab'){
    const x=Number(key),ride=id==='rideLab'
    const fares=ride?[7+2*x,2+4*x]:[10+2*x,15+2*x]
    const widths=await diagram.locator('rect[data-fare]').evaluateAll(bars=>bars.map(bar=>{
     const m=bar.ownerSVGElement.getCTM().inverse().multiply(bar.getCTM())
     return bar.width.baseVal.value*m.a
    }))
    assert.equal(widths.length,2)
    fares.forEach((fare,i)=>assert.ok(Math.abs(widths[i]-16*fare)<.1,JSON.stringify({label,fares,widths})))
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [await feedback.innerText(),labels]){
     assert.ok(text.includes(label),text)
     const prices=text.match(/₹\d+/g)||[]
     for(const fare of fares)assert.ok(prices.includes('₹'+fare),text)
    }
   }else if(id==='clueLab'||id==='cinemaLab'){
    const clue=id==='clueLab',price=Number(key)
    const fee=(clue?11:170)-2*price
    // Two rides pay the fixed charge twice. Five cinema tickets share one booking fee.
    const total=clue?2*fee+4*price:fee+5*price
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [await feedback.innerText(),labels]){
     if(!clue)assert.ok(text.includes('Target · ₹350'),text)
     assert.deepEqual(text.match(/Fee · ₹\d+/g),['Fee · ₹'+fee])
     assert.deepEqual(text.match(/Total · ₹\d+/g),['Total · ₹'+total])
     assert.ok(text.includes(label),text)
    }
   }else if(id==='cafeLab'){
    // Subtract two copies of x + 2y = 100 from each candidate.
    const [drinks,total]={copy:[4,200],error:[4,210],fewer:[3,180]}[key]
    const relation=drinks!==4?'One crossing':total===200?'Same line':'Parallel'
    if(drinks!==4){
     const y=(total-200)/(drinks-4)
     assert.deepEqual([100-2*y,y],[60,20])
    }
    for(const text of [await feedback.innerText(),await diagram.textContent()]){
     assert.deepEqual(text.match(/Same line|Parallel|One crossing/g),[relation])
    }
   }else if(id==='signLab'){
    const width=Number(key),height=3/width
    // The corner keeps its area. Turning it changes both strips.
    const middle=2*height+width
    const result=await feedback.innerText()
    assert.ok((await diagram.getAttribute('aria-label')).includes(result))
    assert.ok((result.match(/\d+x\b/g)||[]).includes(middle+'x'),result)
   }else if(id==='scaleLab'){
    const height=Number(key),delta=8*3/4-height
    const verdict=delta===0?'Edges match':delta>0?'1 cm short':'1 cm too tall'
    const result=await feedback.innerText()
    assert.equal(result,height+' cm · '+verdict)
    assert.ok((await diagram.textContent()).includes(verdict))
    assert.ok((await diagram.getAttribute('aria-label')).includes(result))
   }else if(id==='seatingLab'||id==='wrapsLab'){
    const result=await feedback.innerText()
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    assert.ok((await diagram.getAttribute('aria-label')).includes(result))
    const n=Number(key)
    if(id==='seatingLab'){
     // Count one row and all rows separately. These coincide only at row 1.
     const rows=Array.from({length:n},(_,i)=>8+3*i)
     const total=rows.reduce((a,b)=>a+b,0)
     for(const text of [result,labels]){
      assert.ok(text.includes(rows.at(-1)+' seats'),text)
      assert.deepEqual(text.match(/Total · \d+/g),['Total · '+total])
     }
    }else{
     const sales=[4,6,8,10,12,14]
     const a=sales[n-1],b=sales[sales.length-n]
     assert.equal(label,n+' and '+(7-n))
     assert.equal(a+b,18)
     for(const text of [result,labels])assert.ok(text.includes(a+' + '+b+' = 18'),text)
    }
   }else if(id==='cardLab'){
    const fee=(50-20)/Number(key)
    const expected='₹'+(Number.isInteger(fee)?fee:fee.toFixed(2))
    const result=await feedback.innerText()
    assert.ok((await diagram.getAttribute('aria-label')).includes(result))
    assert.ok((result.match(/₹\d+(?:\.\d+)?/g)||[]).includes(expected),result)
    assert.equal(50-(8-3)*fee===20,key==='5')
   }else if(id==='patioLab'){
    const a=Number(key),b=6-a
    assert.equal(label,a+' + '+b)
    for(const text of [await feedback.innerText(),await diagram.textContent()]){
     assert.deepEqual(text.match(/Gap · \d+ m²/g),['Gap · '+a*b+' m²'])
    }
    // The completed rectangle includes exactly the original patio and the gap.
    assert.equal((3+a)*(3+b),27+a*b)
    assert.equal(Math.sqrt(27+a*b)===3+a,a===b)
   }else if(id==='sprayLab'){
    const level=Number(key),offset=Math.sqrt(8-level)
    // Keep the nozzle (x = 0), reject the extension and count the crest once.
    const expected=[...new Set([2-offset,2+offset])].filter(x=>x>=0)
    const hits=await diagram.locator('circle[data-hit]').evaluateAll(nodes=>nodes.map(c=>Number(c.dataset.hit.trim()||NaN)).sort((a,b)=>a-b))
    assert.equal(hits.length,expected.length)
    for(const [i,x] of hits.entries()){
     assert.ok(Math.abs(x-expected[i])<1e-5)
     assert.ok(Math.abs(4+4*x-x*x-level)<1e-4)
    }
   }else if(id==='jetLab'){
    const roots=await diagram.locator('circle[data-root]').evaluateAll(nodes=>nodes.map(c=>Number(c.dataset.root)).sort((a,b)=>a-b))
    const signs={plus:[1],minus:[-1],pair:[-1,1]}[key]
    assert.deepEqual(roots,signs.map(sign=>(3+sign*5)/4))
    for(const x of roots)assert.equal(2+3*x-2*x*x,0)
    assert.deepEqual(roots.filter(x=>x>=0),key==='minus'?[]:[2])
   }else if(id==='wireLab'){
    const count=await checkWire(0,Number(key))
    assert.equal(label,count+(count===1?' zero':' zeroes'))
   }else if(id==='bowlLab'){
    const x=Number(key)
    await checkBowl('circle[data-point]',[[x,x*x-4]])
    // A moving marker on a wrongly shaped track is still a wrong example.
    const arc=await diagram.locator('path[data-track]').evaluate(path=>{
     const m=path.ownerSVGElement.getCTM().inverse().multiply(path.getCTM())
     return Array.from({length:17},(_,i)=>{
      const p=path.getPointAtLength(path.getTotalLength()*i/16).matrixTransform(m)
      return [(p.x-244)/54,p.y]
     })
    })
    for(const [t,y] of arc)assert.ok(Math.abs(y-(145-32*(t*t-4)))<.6)
    assert.ok(Math.min(...arc.map(p=>p[0]))<=-1.99&&Math.max(...arc.map(p=>p[0]))>=1.99)
   }else if(id==='beamLab'){
    await checkArc(Number(key),126)
    // A length such as 2π m must not match the end of the area 12π m².
    const arc=new RegExp('(?:^|[^0-9])'+(Number(key)/30)+'π m(?!²)')
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [await feedback.innerText(),labels])assert.match(text,arc)
   }else if(mode==='rails'){
    const radius=await checkArc(90)
    const lengths=await diagram.locator('path[data-rail]').evaluateAll(paths=>paths.map(path=>path.getTotalLength()))
    assert.equal(lengths.length,Number(key))
    for(const length of lengths)assert.ok(Math.abs(length-radius)<.15,JSON.stringify({key,length,radius}))
   }else if(mode==='piece'){
    const radius=await checkArc(90)
    if(key!=='sector'){
     // The chord runs straight between the arc endpoints, in either direction.
     const [length,error]=await diagram.evaluate(svg=>{
      const arc=svg.querySelector('path[data-arc]'),cut=svg.querySelector('path[data-chord]')
      const ends=p=>[p.getPointAtLength(0),p.getPointAtLength(p.getTotalLength())]
      const [a,b]=ends(arc),[c,d]=ends(cut)
      const gap=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y)
      return [cut.getTotalLength(),Math.min(gap(a,c)+gap(b,d),gap(a,d)+gap(b,c))]
     })
     assert.ok(error<.3&&Math.abs(length-radius*Math.SQRT2)<.3,JSON.stringify({key,length,error,radius}))
    }
   }else if(mode==='build'){
    const faces=await diagram.locator('ellipse[data-disc]').count()
    assert.equal(faces,{apart:3,joined:1,fixed:0}[key])
    const wall=2*3*8,dome=2*3**2
    assert.equal((wall+dome+faces*3**2)+'π cm²',label)
   }else if(mode==='seconds'){
    // A boundary round must change groups exactly once, leaving the other nine alone.
    const bins=await diagram.locator('g[data-bin]').evaluateAll(nodes=>nodes.map(bin=>[
     bin.querySelectorAll('circle[data-round]').length,
     bin.querySelectorAll('circle[data-round][data-timed]').length
    ]))
    const index=Math.floor(Number(key)/10)
    assert.deepEqual(bins,[2,4,3].map((n,i)=>i===index?[n+1,1]:[n,0]))
    assert.equal(await diagram.locator('circle[data-timed]').count(),1)
    assert.equal('Mark '+(index*10+5)+' s',label)
   }else if(mode==='slow'){
    const votes=await diagram.locator('g[data-mark]').evaluateAll(nodes=>nodes.map(group=>[
     Number(group.dataset.mark),group.querySelectorAll('rect[data-vote]').length
    ]))
    assert.deepEqual(votes,[[5,2],[15,5],[25,Number(key)]])
    const total=votes.reduce((sum,[mark,count])=>sum+mark*count,0)
    const rounds=votes.reduce((sum,[,count])=>sum+count,0)
    assert.equal(total/rounds+' s',label)
   }else if(mode==='cutoff'){
    const bands=await diagram.locator('g[data-band]').evaluateAll(nodes=>nodes.map(row=>[
     row.querySelectorAll('circle[data-fan]').length,
     row.querySelectorAll('circle[data-fan][data-counted]').length
    ]))
    const counts=[2,8,5,3],stop=Number(key)/10
    assert.deepEqual(bands,counts.map((n,i)=>[n,i<stop?n:0]))
    const total=counts.slice(0,stop).reduce((sum,n)=>sum+n,0)
    assert.equal(await diagram.locator('circle[data-counted]').count(),total)
    assert.equal(total+' fans',label)
   }else if(mode==='before'){
    const widths=await diagram.locator('rect[data-part]').evaluateAll(nodes=>nodes.map(r=>r.width.baseVal.value))
    assert.equal(widths.length,8)
    assert.ok(widths.every(w=>w>0&&Math.abs(w-widths[0])<.01),JSON.stringify(widths))
    const used=await diagram.locator('rect[data-part][data-used]').count()
    assert.equal(used,18/2-Number(key))
    assert.equal(10+used/widths.length*10+' min',label)
   }else if(mode==='day'){
    const groups=await diagram.locator('g[data-shift]').evaluateAll(nodes=>nodes.map(group=>[
     group.querySelectorAll('rect[data-order]').length,
     group.querySelectorAll('rect[data-order][data-middle]').length
    ]))
    const counts={mon:[6,4,3,3],tue:[3,7,3,3],wed:[3,3,4,6]}[key]
    const middle=counts.flatMap((n,i)=>Array(n).fill(i)).slice(7,9)
    assert.deepEqual(groups,counts.map((n,i)=>[n,middle.filter(j=>j===i).length]))
    const start=5*counts.indexOf(Math.max(...counts))
    assert.equal(label,start+'–'+(start+5)+' min')
   }else if(mode==='sum'){
    assert.equal(await checkDice(sum=>sum===Number(key)),label)
   }else if(mode==='rounds'){
    const [total,count]=await checkRounds([5,5,15,15,15,15,15,...Array(Number(key)).fill(25)])
    assert.equal(total+' ÷ '+count,label)
    assert.equal(total/count===16,key==='3')
   }else if(mode==='event'){
    const winning=toss=>{
     const heads=[...toss].filter(face=>face==='H').length
     return {least:heads>=1,one:heads===1,none:heads===0}[key]
    }
    assert.equal(await checkOutcomes('g[data-toss]','toss',/^[HT]{3}$/,8,winning),label)
   }else if(mode==='rule'){
    assert.equal(await checkTickets('ABCD',key==='return',(a,b)=>'AB'.includes(a)&&'AB'.includes(b)),label)
   }else if(mode==='leftcount'){
    const bars=await diagram.locator('rect[data-frequency]').evaluateAll(nodes=>nodes.map(bar=>{
     const {x,width,height}=bar.getBoundingClientRect()
     return {x,width,height}
    }))
    const cross=await diagram.locator('circle[data-cross]').evaluate(dot=>{
     const {x,width}=dot.getBoundingClientRect()
     return x+width/2
    })
    assert.equal(bars.length,3)
    const counts=[Number(key),8,5],peak=bars[1]
    assert.ok(peak.height>0&&peak.width>0)
    bars.forEach((bar,i)=>assert.ok(Math.abs(bar.height/peak.height-counts[i]/8)<.01))
    const fraction=(8-counts[0])/(2*8-counts[0]-5)
    assert.ok(Math.abs((cross-peak.x)/peak.width-fraction)<.01,JSON.stringify({cross,bars}))
    assert.equal(Math.round((10+10*fraction)*100)/100+' min',label)
   }else if(mode==='ends'){
    const [w,h]=await diagram.locator('rect[data-wrap]').evaluate(r=>[r.width.baseVal.value,r.height.baseVal.value])
    const diameters=await diagram.locator('circle[data-end]').evaluateAll(nodes=>nodes.map(c=>2*c.r.baseVal.value))
    assert.equal(diameters.length,Number(key))
    assert.ok(h>0&&Math.abs(w-h*8*Math.PI/12)<.15,JSON.stringify({key,w,h}))
    for(const d of diameters)assert.ok(Math.abs(d-h*8/12)<.15,JSON.stringify({key,d,h}))
    assert.equal((8*12+diameters.length*4**2)+'π cm²',label)
   }else if(mode==='depth'){
    const layers=await diagram.locator('g[data-water-layer]').count()
    assert.equal(layers,Number(key))
    assert.equal(6*4*layers+' L',label)
   }else if(id==='scoopLab'){
    await checkScoop(key,label,8)
   }else if(id==='tartLab'){
    const lengths=await diagram.locator('.draw').evaluateAll(nodes=>nodes.map(path=>path.getTotalLength()/40))
    assert.ok(Math.abs(lengths[0]-6)<.01)
    if(key!=='cut')assert.ok(Math.abs(lengths[1]-(key==='height'?3*Math.sqrt(3):6))<.01)
   }else if(id==='mastLab'){
    const width=await diagram.locator('.draw').evaluate(el=>el.getBBox().width)
    const gap=18+(key==='apart'?1:-1)*18/Math.sqrt(3)
    assert.ok(Math.abs(width/12-gap)<.001)
    assert.ok((await diagram.getAttribute('aria-label')).includes(label))
   }else if(id==='swapLab'){
    const [floor,rise,ramp]=await diagram.locator('path').evaluateAll(paths=>paths.slice(2,5).map(path=>path.getTotalLength()/68))
    assert.deepEqual([floor,rise,ramp],[4,3,5])
    assert.equal(label,(key==='A'?'sin A':'cos B')+' = '+rise+' ÷ '+ramp+' = '+rise+'/'+ramp)
   }else if(mode==='angle'){
    const opposite=diagram.locator('[data-opposite]')
    assert.equal(await opposite.getAttribute('d'),key==='A'?'M318 272L318 71':'M318 272L50 272')
   }else if(mode==='route'){
    const points=await diagram.locator('circle').evaluateAll(nodes=>nodes.map(n=>[n.cx.baseVal.value,n.cy.baseVal.value]))
    const [a,m,b]=points
    assert.deepEqual(b,m.map((v,i)=>2*v-a[i]))
    assert.deepEqual(b,{across:[384,59],vertical:[72,59],flat:[384,267]}[key])
   }else if(mode==='run'){
    assert.deepEqual(await legLengths('plank'),[64*Number(key),192])
    assert.doesNotMatch(await diagram.innerHTML(),/NaN|Infinity|="undefined"/)
   }else if(mode==='vertical'){
    const [dx,dy]=await legLengths('sight')
    assert.ok(dx>0&&dy>0)
    const elevation=Math.atan2(dy,dx)*180/Math.PI
    assert.ok(Math.abs(elevation+Number(key)-90)<.1,part+' '+key+' elevation '+elevation)
   }else if(mode==='distance'||mode==='lens'){
    // At 45° the rise above the lens equals the horizontal run.
    const tower=mode==='distance'
    const run=tower?16*Number(key):20*(11.5-Number(key))
    const top=tower?292-run:50
    const ray=await diagram.locator('line[data-ray]').evaluate(l=>
     [l.x1.baseVal.value,l.y1.baseVal.value,l.x2.baseVal.value,l.y2.baseVal.value])
    assert.deepEqual(ray,[338-run,top+run,338,top],part+' '+key)
   }else if(mode==='sun'||mode==='camera'){
    // The pole and wall stay fixed. Only the ray's starting point moves.
    const sun=mode==='sun'
    const ray=await diagram.locator(sun?'line[data-field]':'line[data-wall]').evaluate(l=>
     [l.x1.baseVal.value,l.y1.baseVal.value,l.x2.baseVal.value,l.y2.baseVal.value])
    const topX=sun?380:315,topY=sun?274-108*Math.sqrt(3):40
    const startY=sun?274:280-20*Number(key)
    const angle=sun?Number(key):60
    const run=(startY-topY)/Math.tan(angle*Math.PI/180)
    const expected=[topX-run,startY,topX,topY]
    assert.ok(ray.every((v,i)=>Math.abs(v-expected[i])<.1),JSON.stringify({part,key,expected,ray}))
   }else if(mode==='reel'){
    const [dx,dy]=await legLengths('string')
    const y=await diagram.locator('line[data-string]').evaluate(l=>l.y1.baseVal.value)
    assert.equal(y,293-17*Number(key))
    assert.ok(Math.abs(Math.hypot(dx,dy)-340)<.1)
    assert.ok(Math.abs(Math.atan2(dy,dx)*180/Math.PI-30)<.1)
    assert.ok(Math.abs((293-y+dy)/17-parseFloat(label))<.01)
   }else if(mode==='down'){
    // SVG y increases downwards. Measure the drop from the camera and the angle from horizontal.
    const [dx,dy]=await legLengths('look')
    const run={30:15*Math.sqrt(3),45:15,60:5*Math.sqrt(3)}[key]
    assert.ok(Math.abs(dy+210)<.1&&Math.abs(Math.abs(dx)/14-run)<.01,JSON.stringify({key,dx,dy}))
    assert.ok(Math.abs(Math.atan2(-dy,Math.abs(dx))*180/Math.PI-Number(key))<.1)
   }else if(mode==='layout'){
    const ray=name=>diagram.locator('line[data-'+name+']').evaluate(l=>
     [l.x1.baseVal.value,l.y1.baseVal.value,l.x2.baseVal.value,l.y2.baseVal.value])
    const [x,y,nearX,nearY]=await ray('near'),[u,v,farX,farY]=await ray('far')
    assert.deepEqual([u,v,nearY,farY],[x,y,y+150,y+150])
    // A reflection preserves the gap but must reverse both signed distances.
    assert.ok(Math.abs(nearX-x-(key==='right'?150:-150))<.1)
    assert.ok(Math.abs(farX-x-(key==='left'?-150:150)*Math.sqrt(3))<.1)
    assert.equal((Math.abs(farX-nearX)/15).toFixed(2)+' m',label)
    // The smaller gap is a substring of the larger one.
    for(const text of [await feedback.innerText(),await diagram.textContent()])
     assert.equal(text.includes('27.32 m'),key==='apart',text)
   }else if(mode==='offset'){
    const rim=await diagram.locator('circle[data-coaster]').evaluate(c=>
     [c.cx.baseVal.value,c.cy.baseVal.value,c.r.baseVal.value])
    assert.deepEqual(rim,[200,193,120])
    const [cx,cy,r]=rim,dist=24*Number(key)
    const edge=await diagram.locator('line[data-edge]').evaluate(l=>[l.y1.baseVal.value,l.y2.baseVal.value])
    assert.deepEqual(edge,[cy-dist,cy-dist])
    const points=await diagram.locator('circle[data-contact]').evaluateAll(nodes=>
     nodes.map(c=>[c.cx.baseVal.value,c.cy.baseVal.value]).sort((a,b)=>a[0]-b[0]))
    // Check both roots separately so duplicate markers cannot pass as a secant.
    const xs=dist>r?[]:dist===r?[cx]:[-1,1].map(sign=>cx+sign*Math.sqrt(r*r-dist*dist))
    assert.equal(points.length,xs.length)
    points.forEach(([x,y],i)=>assert.ok(Math.abs(x-xs[i])<.1&&Math.abs(y-edge[0])<.1,JSON.stringify({key,x,y,xs})))
   }else if(mode==='pin'){
    await checkTangents(4,Number(key))
   }else if(mode==='side'){
    // Left and right have the same length. Check which way the line actually points.
    const [dx,dy]=await legLengths('spoke')
    const offset={left:-3,touch:0,right:3}[key]
    assert.deepEqual([dx,dy],[26*offset,-4*26])
    assert.equal(Math.hypot(dx,dy)/26,parseFloat(label))
   }else if(mode==='turn'){
    const radius=await diagram.locator('circle[data-tyre]').evaluate(c=>c.r.baseVal.value)
    const [dx,dy]=await legLengths('track')
    const fraction={quarter:.25,half:.5,full:1}[key]
    assert.equal(radius,70)
    assert.equal(dy,0)
    assert.ok(Math.abs(dx-2*Math.PI*radius*fraction)<.1,JSON.stringify({key,dx,radius}))
   }else if(mode==='radius'){
    const r=await diagram.locator('circle[data-pizza]').evaluate(c=>c.r.baseVal.value)
    assert.equal(r/15,Number(key))
    assert.equal((r/15)**2+'π cm²',label)
   }else{
    // Measure the actual legs from the sloping arm, independent of its labels.
    const [dx,dy]=await legLengths('arm')
    const sine=mode==='size',scale=sine?38:60
    const rise=sine?(key==='double'?6:3):Number(key)
    const length=sine&&key!=='base'?10:5
    const run=Math.sqrt(length**2-rise**2)
    assert.ok(Math.abs(dx-scale*run)<.1,part+' '+key+' horizontal reach '+dx)
    assert.ok(Math.abs(dy-scale*rise)<.1,part+' '+key+' vertical gain '+dy)
   }
   await verify()
  }
  await scene(part+'/1')
  const checkDefault=['scoopLab','tartLab','mastLab','swapLab','scaleLab','signLab','cardLab','seatingLab','wrapsLab'].includes(id)
  const initialExample=checkDefault?await feedback.innerText():null
  await check(examples[0])
  await lab.locator('[data-'+mode+'="'+examples[1][0]+'"]').press('Enter')
  await check(examples[1])
  await expand()
  if(checkDefault||id==='beamLab'||['run','vertical','distance','lens','sun','camera','reel','down','layout','offset','pin','side','turn','radius','depth','rails','ends','piece','build','seconds','slow','cutoff','before','day','sum','leftcount','rule','rounds','event','bags','delay','first','pack','position','ratio','lift','move','input','minute','rate','ticket','order','branch','split','level'].includes(mode)){
   await p.reload()
   await check(examples[0])
   if(checkDefault)assert.equal(await feedback.innerText(),initialExample)
   const state=await p.evaluate(()=>JSON.parse(localStorage.getItem('mathgames-visual-v1')))
   assert.equal(state.last,part)
   assert.equal(state.at,1)
  }
  // Revisit the middle position on the way back.
  const revisit=checkDefault||id==='beamLab'||id==='parcelLab'||['offset','pin','side','layout','radius','depth','rails','ends','piece','build','seconds','slow','cutoff','before','day','sum','leftcount','rule','rounds','event','bags','delay','first','pack','position','ratio','lift','move','input','minute','rate','ticket','order','branch','split','level'].includes(mode)?[...examples].reverse():[...examples.slice(2),examples[0]]
  for(const example of revisit){
   await choose(id,mode,example[0],false)
   await check(example)
  }
  if(checkDefault)assert.equal(await feedback.innerText(),initialExample)
  await scene(part+'/3')
  assert.equal(await selected.count(),0)
  const initial=await feedback.innerText(),[first,correct,other]=options
  let previous=initial,correctMessage
  for(const [key,label] of [first,correct,other,...options.slice(3),correct]){
   const msg=await choose(id,attr,key,key!==correct[0])
   assert.notEqual(msg,previous)
   if(key===correct[0]){
    if(correctMessage!==undefined)assert.equal(msg,correctMessage)
    correctMessage=msg
   }
   if(id==='scoopLab'){
    assert.equal(await checkScoop(key,label,4),key===correct[0])
    const hint={2:'one third',3:'Halfway',6:'Full!'}[key]
    assert.ok(msg.includes(hint),msg)
    assert.ok((await diagram.getAttribute('aria-label')).includes(hint))
   }else if(id==='tartLab'){
    const segment=r=>r*r*(Math.PI/6-Math.sqrt(3)/4)
    const n=Math.round({twice:2*segment(6),four:segment(12),all:24*Math.PI}[key])
    assert.equal(label,n+' cm²')
    assert.equal(key===correct[0],n===Math.round(segment(12)))
    const hint={twice:'width and height',four:'Four times',all:'whole sector'}[key]
    assert.ok(msg.includes(hint),msg)
    assert.ok((await diagram.getAttribute('aria-label')).includes(hint))
   }else if(id==='mastLab'){
    const [far,near]=await diagram.locator('path').evaluateAll(paths=>paths.slice(2,4).map(path=>path.getBBox().width/23))
    assert.ok(Math.abs(far-12)<.001&&Math.abs(near-4*Math.sqrt(3))<.001)
    const distance={sum:far+near,gap:far-near,near}[key]
    assert.equal(Math.abs(distance-(12-4*Math.sqrt(3)))<.001,key===correct[0])
    const hint={sum:'passed the second',gap:'Together',near:'nearer camera'}[key]
    assert.ok(msg.includes(hint),msg)
    assert.ok((await diagram.getAttribute('aria-label')).includes(hint))
   }else if(id==='swapLab'){
    const [height,base,string]=await diagram.locator('path').evaluateAll(paths=>paths.slice(0,3).map(path=>path.getTotalLength()/20))
    assert.deepEqual([height,base,string],[12,5,13])
    const [top,bottom]=key.split('/').map(Number)
    assert.equal(top*string===base*bottom,key===correct[0])
    const hint={'12/13':'across from Q','5/12':'That’s the string','5/13':'beside Q'}[key]
    assert.ok(msg.includes(hint),msg)
    assert.ok((await diagram.getAttribute('aria-label')).includes(hint))
   }else if(mode==='bags'){
    const largest=await checkBags(Number(key),24,40)
    assert.equal(Number(key)===largest,key===correct[0])
    assert.equal(label,key+' bags')
   }else if(mode==='delay'){
    const next=await checkPulses(6,8,2,48)
    assert.equal(Number(key)===next,key===correct[0])
    assert.equal(label,key+' s')
   }else if(id==='primeLab'){
    const {lcm}=await checkPrimes(18,24)
    assert.equal(Number(key)===lcm,key===correct[0])
    // The given HCF is itself an option. Check the selected number explicitly.
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(/Pick · \d+/g),['Pick · '+key])
   }else if(id==='sheetLab'){
    const count=await checkSheet(54,36,18)
    assert.equal(Number(key)===count,key===correct[0])
    assert.equal(label,key+' stickers')
   }else if(id==='wallLab'){
    await checkWall(5,0)
    assert.equal(5%Number(key)===0,key===correct[0])
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(/Pick · \d+/g),[label])
   }else if(id==='proofLab'){
    // k² by itself is also a substring of both larger choices.
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(/Pick · \d*k²/g),['Pick · '+label])
    const coefficient={nine:9,three:3,one:1}[key]
    assert.equal(3*coefficient===3**2,key===correct[0])
   }else if(id==='robotLab'||id==='mixerLab'){
    // One robot option is a prefix of the other. Match the entire pick on retries.
    const robot=id==='robotLab'
    const pick=robot?/Pick · (?:3√2|3 \+ √2(?: − √2)?)/g:/Pick · −?\d+ and −?\d+/g
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(pick),['Pick · '+label])
    if(robot){
     // A rational constant plus an integer multiple of √2 is rational iff that coefficient vanishes.
     const coefficient={add:1,triple:3,undo:1-1}[key]
     assert.equal(coefficient===0,key===correct[0])
    }else{
     const pair=label.replaceAll('−','-').split(' and ').map(Number)
     const hits=pair.filter(x=>(x-4)*(x+1)===6)
     assert.equal(hits.length,{old:0,both:2,mixed:1}[key])
     assert.equal(new Set(hits).size===2,key===correct[0])
    }
   }else if(id==='rideLab'||id==='parcelLab'){
    const ride=id==='rideLab'
    const pick=ride?/Pick · ₹\d+\/min/g:/Pick · Plan [A-C]/g
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(pick),['Pick · '+label])
    if(ride){
     const minutes=90/60
     assert.ok(labels.includes('Gold ₹6 +1 +1 +1 = ₹9'))
     assert.ok(labels.includes('Green ₹3'+(' +'+Number(key)/2).repeat(3)+' = ₹'+(3+Number(key)*minutes)))
     assert.equal(6+2*minutes===3+Number(key)*minutes,key===correct[0])
     assert.equal(label,'₹'+key+'/min')
    }else{
     // A meets at 6 km, B matches everywhere and C stays ₹6 higher.
     const [fee,rate]={'Plan A':[14,2],'Plan B':[8,3],'Plan C':[14,3]}[label]
     const sameRate=rate===3
     assert.equal(sameRate&&fee!==8,key===correct[0])
     assert.equal(sameRate&&fee===8,key==='always')
     if(!sameRate)assert.equal((fee-8)/(3-rate),6)
     assert.ok(labels.includes('Gold ₹8 ₹3 ₹26 A ₹14 ₹2 ₹26 B ₹8 ₹3 ₹26 C ₹14 ₹3 ₹32'))
    }
   }else if(id==='clueLab'||id==='cinemaLab'){
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(/Pick · (?:Bill [A-C]|₹\d+)/g),['Pick · '+label])
    if(id==='clueLab'){
     // Subtract one original bill per unlock. Only a nonzero time difference fixes the rate.
     const [rides,minutes,cost]={copy:[2,4,22],fresh:[1,5,17],clash:[2,4,24]}[key]
     const extraTime=minutes-2*rides,extraCost=cost-11*rides
     assert.equal(extraTime!==0,key===correct[0])
     if(extraTime){
      const rate=extraCost/extraTime
      assert.deepEqual([11-2*rate,rate],[7,2])
     }else assert.equal(extraCost===0,key==='copy')
    }else{
     // Two small orders include one more fee than a single six-ticket order.
     const fee=Number(key)
     assert.equal(2*230-380===fee,key===correct[0])
     assert.equal(2*(230-fee)===380-fee,key===correct[0])
    }
   }else if(id==='scaleLab'){
    assert.equal(Number(key)*8===12*6,key===correct[0])
    assert.ok((await diagram.getAttribute('aria-label')).includes(msg))
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(/Pick · [0-9]+ cm/g),['Pick · '+label])
    assert.match(msg,{'8':/old long leg/,'9':/1\.5 times/,'10':/adding 4/}[key])
   }else if(id==='seatingLab'||id==='wrapsLab'){
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    assert.ok((await diagram.getAttribute('aria-label')).includes(msg))
    const choice=id==='seatingLab'?/Pick · ₹\d+/g:/Pick · \d+/g
    for(const text of [msg,labels])assert.deepEqual(text.match(choice),['Pick · '+label])
    const pick=Number(key)
    if(id==='seatingLab'){
     const spent=(6-1)*7
     assert.equal(pick===42-spent,key===correct[0])
     if(pick===spent)assert.match(msg,/spent/i)
     else assert.match(msg,pick===0?/day 7\b/i:/day 6\b/i)
    }else{
     // A smaller starting count fits too. Add all six shelves to test maximality.
     const books=first=>[0,1,2,3,4,5].reduce((sum,i)=>sum+first+5*i,0)
     assert.equal(books(pick)<=103&&books(pick+1)>103,key===correct[0])
     for(const text of [msg,labels])assert.ok((text.match(/\d+ books/g)||[]).includes(books(pick)+' books'),text)
    }
   }else if(id==='signLab'||id==='cardLab'){
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    assert.ok((await diagram.getAttribute('aria-label')).includes(msg))
    // A selection of 31 also contains the digit 3. Check the full pick on every retry.
    const pick=id==='signLab'?/Pick · \d+ × \d+/g:/Pick · \d+/g
    for(const text of [msg,labels])assert.deepEqual(text.match(pick),['Pick · '+label])
    if(id==='signLab'){
     const [width,height]=label.split(' × ').map(Number)
     assert.equal(width*height,4)
     const middle=3*height+width
     assert.ok((msg.match(/\d+x\b/g)||[]).includes(middle+'x'),msg)
     assert.equal(middle===8,key===correct[0])
    }else{
     const step=(31-19)/(7-4)
     assert.equal(Number(key)+3*step===19,key===correct[0])
     assert.match(msg,key==='31'?/visit 7\b/i:/visit 1\b/i)
    }
   }else if(id==='patioLab'||id==='sprayLab'){
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    // The right-foot label ends in the half-width label. Match the whole choice.
    const pick=id==='patioLab'?/Pick · −?\d+ m/g:/Pick · (?:3 \+ )?\d+√3 m/g
    for(const text of [msg,labels])assert.deepEqual(text.match(pick),['Pick · '+label])
    if(id==='patioLab'){
     const x=Number(key)
     assert.equal(x*x+8*x===20,key!=='6')
     assert.equal(x>0&&x*x+8*x===20,key===correct[0])
     assert.equal(label,key.replace('-','−')+' m')
    }else{
     const left=3-Math.sqrt(12),right=3+Math.sqrt(12)
     const choice={half:2*Math.sqrt(3),full:4*Math.sqrt(3),right:3+2*Math.sqrt(3)}[key]
     assert.ok(left<0&&right>0)
     assert.equal(Math.abs(right-left-choice)<1e-9,key===correct[0])
    }
   }else if(id==='cafeLab'||id==='jetLab'){
    const labels=await diagram.locator('text').evaluateAll(nodes=>nodes.map(t=>t.textContent).join(' '))
    for(const text of [msg,labels])assert.deepEqual(text.match(/Pick · (?:k = \d+|\d+ m)/g),['Pick · '+label])
    if(id==='cafeLab'){
     // Elimination gives (k − 6)y = 6. Negative y is allowed in this abstract pair.
     const k=Number(key)
     assert.equal(k===6,key===correct[0])
     if(k!==6){
      const y=6/(k-6),x=10-2*y
      assert.equal(3*x+k*y,36)
      assert.deepEqual([x,y],k===4?[16,-3]:[4,3])
     }
    }else{
     const [left,right]=[-1,3]
     for(const x of [left,right])assert.equal(3+2*x-x*x,0)
     assert.equal(right-left===Number(key),key===correct[0])
     assert.equal(label,key+' m')
    }
   }else if(id==='wireLab'){
    const count=await checkWire(3,Number(key)-4)
    assert.equal(count===1,key===correct[0])
    assert.equal(label,key+' units')
   }else if(id==='bowlLab'){
    // Zero is a root at the origin, even on a retry that omitted it.
    const xs={only:[3],both:[0,3],minus:[0,-3]}[key]
    assert.equal(xs.length===2&&xs.every(x=>x*(x-3)===0),key===correct[0])
    await checkBowl('circle[data-root]',[[0,0],[3,0]])
   }else if(attr==='length'){
    const edge=diagram.locator('[data-choice]')
    assert.equal(await edge.getAttribute('d'),{5:'M507 97L507 277',12:'M75 277L507 277',13:'M75 277L507 97'}[key])
   }else if(mode==='lens'){
    const pin=diagram.locator('circle[data-lens-pin]')
    assert.equal(await pin.evaluate(n=>n.cy.baseVal.value),292-8*Number(key))
   }else if(mode==='pin'){
    await checkTangents(6,4+Number(key))
   }else if(mode==='side'){
    const [dx,dy]=await legLengths('spoke')
    assert.deepEqual([dx,dy],[23*Number(key),-5*23])
    assert.equal(Math.hypot(dx,dy)/23===13,key==='12')
   }else if(mode==='turn'){
    // Each 20π cm turn fills 90 pixels of the 60π cm target.
    const [dx,dy]=await legLengths('track')
    assert.deepEqual([dx,dy],[90*Number(key),0])
    assert.equal(dx===270,key==='3')
   }else if(mode==='down'){
    const [dx,dy]=await legLengths('look')
    const run={short:2*Math.sqrt(3),across:6*Math.sqrt(3),long:12}[key]
    assert.ok(Math.abs(dy+180)<.1&&Math.abs(Math.abs(dx)/30-run)<.01,JSON.stringify({key,dx,dy}))
    // The practice angle is measured from the vertical wall.
    const fromWall=Math.atan2(Math.abs(dx),-dy)*180/Math.PI
    assert.equal(Math.abs(fromWall-60)<.1,key==='across')
   }else if(mode==='layout'){
    const [dx,dy]=await legLengths('gap')
    assert.deepEqual([Math.abs(dx),dy],[21*Number(key),0])
    const gap=[30,60].reduce((sum,angle)=>sum+6*Math.sqrt(3)/Math.tan(angle*Math.PI/180),0)
    assert.equal(Math.abs(Math.abs(dx)/21-gap)<.01,key==='24')
   }else if(mode==='radius'){
    const r=await diagram.locator('circle[data-trim]').evaluate(c=>c.r.baseVal.value)
    assert.equal(2*r/8,Number(key))
    assert.equal((r/8)**2===81,key==='18')
   }else if(id==='beamLab'){
    await checkArc(Number(key),126)
    assert.equal(8**2*Number(key)/360===16,key===correct[0])
   }else if(mode==='depth'){
    const glass=5*3+2*(5*2+3*2)
    assert.equal(Number(key)===glass,key===correct[0])
   }else if(mode==='rails'){
    const frame=10*Math.PI/2+10
    const length={arc:5*Math.PI,frame:5*Math.PI+10,full:10*Math.PI+10}[key]
    assert.equal(length===frame,key===correct[0])
   }else if(mode==='ends'){
    const wallAndBase=6*7+(6/2)**2
    assert.equal(Number(key)===wallAndBase,key===correct[0])
   }else if(mode==='piece'){
    const r=12/2,sector=3.14*r*r/4,triangle=r*r/2
    assert.equal(Number(key)===Math.round(sector-triangle),key===correct[0])
   }else if(mode==='build'){
    const r=2,h=3+5
    assert.equal(Number(key)===2*r*h+2*r*r,key===correct[0])
   }else if(mode==='seconds'){
    const [lower,upper]=[[20,30],[30,40]].find(([lo,hi])=>lo<=30&&30<hi)
    assert.equal(Number(key)===(lower+upper)/2,key===correct[0])
   }else if(mode==='slow'){
    const x=Number(key),mean=(4*10+2*30+x*50)/(4+2+x)
    assert.equal(mean===30,key===correct[0])
   }else if(mode==='cutoff'){
    // The busiest band is first, but both middle orders are in the second.
    const orders=[6,4,3,3].flatMap((n,i)=>Array(n).fill(5*i))
    const middle=orders.slice(orders.length/2-1,orders.length/2+1)
    assert.equal(middle.every(start=>start===Number(key)),key===correct[0])
    assert.equal(label,key+'–'+(Number(key)+5)+' min')
   }else if(mode==='before'){
    const estimate=15+(20/2-8)/8*5
    assert.equal(Number(key)===estimate,key===correct[0])
    assert.equal(label,key+' min')
   }else if(mode==='day'){
    const running=[3,10,16,21]
    const counts=running.map((n,i)=>n-(i?running[i-1]:0))
    assert.equal(Number(key)===10*counts.indexOf(Math.max(...counts)),key===correct[0])
    assert.equal(label,key+'–'+(Number(key)+10)+' min')
   }else if(mode==='sum'){
    // Feedback must highlight all six winning pairs even after an incorrect guess.
    const probability=await checkDice(sum=>sum>=10)
    assert.equal(probability,'6/36')
    assert.equal(label===probability,key===correct[0])
   }else if(mode==='leftcount'){
    const estimate=30+(9-6)/(2*9-6-3)*6
    assert.equal(Number(key)===estimate,key===correct[0])
    assert.equal(label,key+' min')
   }else if(mode==='rounds'){
    const [total,count]=await checkRounds([...Array(Number(key)).fill(10),20,20,20])
    assert.equal(total/count===16,key===correct[0])
    assert.equal(label,key+' rounds')
   }else if(mode==='event'){
    // The double six is a win, and must appear exactly once on every attempt.
    const probability=await checkOutcomes('rect[data-roll]','roll',/^[1-6]{2}$/,36,pair=>pair.includes('6'))
    assert.equal(probability,'11/36')
    assert.equal(label===probability,key===correct[0])
   }else if(mode==='rule'){
    // Keep both orders of a mixed pair, even when the chosen fraction is wrong.
    const probability=await checkTickets('ABCDE',false,(a,b)=>'ABC'.includes(a)!=='ABC'.includes(b))
    assert.equal(probability,'12/20')
    assert.equal(label===probability,key===correct[0])
   }
   for(const text of [msg,await diagram.textContent()])assert.ok(text.includes(label),text)
   previous=msg
  }
  await expand()
  await p.locator('#answer summary').tap()
  assert.ok((await p.innerText('#answer p')).includes(id==='wallLab'?correct[0]:correct[1]))
  await scene(part+'/1')
  await check(examples[0])
  await scene(part+'/3')
  assert.equal(await selected.count(),0)
  assert.equal(await feedback.innerText(),initial)
  assert.equal(await p.locator('#answer').getAttribute('open'),null)
  if(checkDefault){
   // A learner returning to the exercise can read the solution before trying.
   await p.locator('#answer summary').tap()
   assert.ok((await p.innerText('#answer p')).includes(correct[1]))
   assert.equal(await selected.count(),0)
  }
 }
}

async function budget(p){
 const {scene,verify,expand,choose}=countTools(p)
 const lab=p.locator('#budgetLab'),slider=lab.locator('input[type=range]')
 const feedback=lab.locator('output[aria-live=polite]')
 const shows=(text,n)=>assert.match(text,new RegExp('₹'+n+'(?![0-9])'))
 await scene('5/10/1')
 assert.equal(await slider.inputValue(),'5')
 // Build the receipts by direct addition, independently of the AP formula.
 const totals=[0]
 for(let day=1;day<=8;day++){
  const cost=10+5*(day-1)
  totals.push(totals.at(-1)+cost)
  await slider.fill(String(day))
  const msg=await feedback.innerText()
  assert.ok(msg.includes('Day '+day),msg)
  shows(msg,cost)
  shows(msg,totals[day])
  shows(await p.innerText('.explain .copy'),totals[day])
  await verify()
  if(day===5)await expand()
 }
 await scene('5/10/2')
 assert.equal(await slider.inputValue(),'200')
 // Check both sides of each exact boundary and move back after overshooting.
 const checkCap=async cap=>{
  const days=totals.filter(total=>total<=cap).length-1
  const msg=await feedback.innerText()
  assert.ok(msg.includes(days+' full day'+(days===1?'':'s')),msg)
  assert.ok(msg.includes('₹'+(cap-totals[days])+' left'),msg)
  shows(msg,10+5*days)
  const takeaway=await p.innerText('.explain .takeaway')
  shows(takeaway,cap)
  assert.ok(takeaway.includes('₹'+(cap-totals[days])+' left'),takeaway)
  const pic=await p.locator('#picture svg').textContent()
  assert.ok(pic.includes('₹'+totals[days]+' + ₹'+(10+5*days)+' = ₹'+(totals[days]+10+5*days)),pic)
  await verify()
 }
 await checkCap(200)
 for(const cap of [0,...totals.slice(1).flatMap(t=>[t-1,t,t+1]),250,174]){
  await slider.fill(String(cap))
  await checkCap(cap)
 }
 await slider.press('ArrowRight')
 assert.equal(await slider.inputValue(),'175')
 await checkCap(175)
 await lab.locator('[data-adjust="-1"]').tap()
 await checkCap(174)
 await lab.locator('[data-adjust="1"]').tap()
 await checkCap(175)
 await expand()
 await scene('5/10/3')
 const selected=lab.locator('[aria-pressed=true]')
 assert.equal(await selected.count(),0)
 const fresh=await feedback.textContent()
 for(const rise of [5,4,3,4]){
  const msg=await choose('budgetLab','rise',rise,rise!==4)
  assert.equal(await selected.count(),1)
  shows(msg,30+6*10+(0+1+2+3+4+5)*rise)
  if(rise===3)await expand()
 }
 await scene('5/10/2')
 await scene('5/10/3')
 assert.equal(await selected.count(),0)
 assert.equal(await feedback.textContent(),fresh)
 assert.equal(await lab.evaluate(el=>el.classList.contains('retry')),false)
}

async function audit(p,start,chapters){
 await p.goto(url+'#chapter/'+start)
 await p.locator('.parts').waitFor()
 return p.evaluate(({start,chapters})=>{
  const problems=[]
  const get=s=>document.querySelector(s)
  function check(ok,why){
   if(!ok)problems.push([location.hash,why])
  }
  function route(hash){
   history.replaceState(null,'','#'+hash)
   dispatchEvent(new Event('hashchange'))
   check(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
  }
  for(const [i,parts] of chapters.entries()){
   const chapter=start+i
   route('chapter/'+chapter)
   check(document.querySelectorAll('.parts a').length===parts.length,'part count')
   for(const [j,lesson] of parts.entries()){
    const scenes=new Set()
    for(let step=0;step<4;step++){
     route('lesson/'+chapter+'/'+(j+1)+'/'+step)
     const svg=get('#picture svg')
     check(get('h1')?.textContent===lesson[0],'title')
     check(get('.copy')?.textContent===lesson[step===3?5:step+1],'step content')
     check(svg&&svg.getAttribute('aria-label')&&svg.querySelector('path,rect,circle,ellipse,polygon,line'),'missing diagram')
     if(!svg)continue
     const bounds=svg.getBoundingClientRect()
     check(bounds.width>0&&bounds.height>0&&bounds.left>=-1&&bounds.right<=innerWidth+1,'diagram outside screen')
     check(!/NaN|Infinity|="undefined"/.test(svg.innerHTML),'invalid diagram')
     if(step<3){
      scenes.add(svg.innerHTML)
      for(const label of svg.querySelectorAll('text')){
       const box=label.getBoundingClientRect()
       check(box.left>=bounds.left-1&&box.right<=bounds.right+1&&box.top>=bounds.top-1&&box.bottom<=bounds.bottom+1,'clipped label '+label.textContent)
      }
     }
     if(step===2)check(get('.takeaway')?.textContent===lesson[4],'takeaway')
     if(step===3){
      get('#tip').open=true
      get('#answer').open=true
      check(get('#answer p')?.textContent===lesson[6],'answer')
      check(document.documentElement.scrollWidth<=innerWidth+1,'expanded answer overflow')
     }
    }
    check(scenes.size===3,'repeated diagram')
   }
  }
  return problems
 },{start,chapters})
}

try{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
  try{
   const issues=[]
   async function run(fn,reducedMotion){
    const p=await browser.newPage({...mobile,reducedMotion})
    p.setDefaultTimeout(15000)
    p.on('pageerror',err=>issues.push(err.stack||err.message))
    p.on('response',r=>{if(r.status()>=400)issues.push(r.url()+' '+r.status())})
    try{await fn(p)}finally{await p.close()}
   }
   await run(journey,'no-preference')
   await run(explore,'reduce')
   await run(receipts,'reduce')
   await run(posters,'reduce')
   await run(contacts,'reduce')
   await run(counts,'reduce')
   await run(copies,'reduce')
   await run(budget,'reduce')
   await run(stickers,'reduce')
   await run(shadows,'reduce')
   await run(maps,'reduce')
   await run(flight,'reduce')
   await run(geometryExamples,'reduce')
   await run(dialMotion,'no-preference')
   await run(fieldMotion,'no-preference')
   await run(rimMotion,'no-preference')
   await run(rimChecks,'reduce')
   await run(pinMotion,'no-preference')
   await run(wheelMotion,'no-preference')
   await run(sliceMotion,'no-preference')
   await run(stageAndTankMotion,'no-preference')
   await run(fenceAndLabelMotion,'no-preference')
   await run(stickerAndRoofMotion,'no-preference')
   await run(groupedTimeMotion,'no-preference')
   await run(medianMotion,'no-preference')
   await run(pilesAndPairsMotion,'no-preference')
   await run(peakAndTicketMotion,'no-preference')
   await run(roundsAndTossMotion,'no-preference')
   await run(picnicMotion,'no-preference')
   await run(longerChapter,'reduce')
   await run(tileMotion,'no-preference')
   await run(wallAndRampMotion,'no-preference')
   await run(wireMotion,'no-preference')
   await run(signalMotion,'no-preference')
   await run(fareMotion,'no-preference')
   await run(priceMotion,'no-preference')
   await run(crossingMotion,'no-preference')
   await run(scaleChecks,'no-preference')
   await run(trailChecks,'no-preference')
   await run(swapChecks,'no-preference')
   await run(scoopChecks,'no-preference')
   await run(tartChecks,'no-preference')
   await run(mastChecks,'no-preference')
   await run(aisleMotion,'no-preference')
   await run(signAndCardMotion,'no-preference')
   await run(cornerMotion,'no-preference')
   for(let i=0;i<groups.length;i+=2){
    await run(async p=>issues.push(...await audit(p,i+1,groups.slice(i,i+2))),'reduce')
   }
   assert.deepEqual(issues.slice(0,25),[],issues.length+' issues in '+engine.name()+': '+JSON.stringify(issues.slice(0,25)))
   console.log(engine.name(),url,total+' lessons, '+3*total+' visual stages, touch navigation, settings and progress passed at 320 px.')
  }finally{await browser.close()}
 }
}finally{server?.close()}
