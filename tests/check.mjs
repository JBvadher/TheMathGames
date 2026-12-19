import {testLineLab} from './lineLab.mjs'
import {testPolynomialFeedback} from './polynomials.mjs'
import {testRealFeedback} from './real-numbers.mjs'
import {testFeedback} from './feedback.mjs'
import {testPractice} from './practice.mjs'
import {testDialog} from './dialog.mjs'
import {testOptional} from './optional.mjs'
import {testInterlude} from './interlude.mjs'
import {bonuses} from './bonuses.mjs'
import {testComfort} from './comfort.mjs'
import './math.mjs'
import {serve} from './serve.mjs'
import {chromium,webkit} from 'playwright'
import assert from 'node:assert/strict'
import {blank,mark,due,next,count} from '../progress.js'
import {workshops} from '../workshop.js'
import {readFile} from 'node:fs/promises'
const roles=JSON.parse(await readFile(new URL('../studio/ROLES.json',import.meta.url)))
assert.equal(new Set(roles.map(r=>r.name)).size,300)
const p=blank()
mark(p,0,true,0)
assert.equal(next(p),1)
assert.deepEqual(due(p,600000),[0])
mark(p,0,false,600001)
assert.equal(p.pages[0].rank,1)
mark(p,0,false,600002)
assert.equal(p.pages[0].rank,1)
mark(p,0,false,p.pages[0].due)
assert.equal(p.pages[0].rank,2)
assert.equal(count(p,1),1)
const server=await serve()
let browser
try{
 const url='http://127.0.0.1:'+server.address().port+'/TheMathGames/'
 const apple=process.env.ENGINE==='webkit'
 browser=apple?await webkit.launch():await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
 await testDialog(browser,url)
 await testOptional(browser,url)
 await testComfort(browser,url)
 await testPolynomialFeedback(browser,url)
 await testRealFeedback(browser,url)
 await testFeedback(browser,url)
 await testPractice(browser,url)
 await testLineLab(browser,url)
 const page=await browser.newPage({viewport:{width:360,height:780},reducedMotion:'reduce',hasTouch:true})
 page.setDefaultTimeout(15000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
 page.on('request',r=>{
  const target=new URL(r.url())
  // WebKit reports local, in-memory blobs for some browser resources.
  if(target.protocol==='blob:'&&target.origin===new URL(url).origin)return
  if(!r.url().startsWith(url))errors.push('External request '+r.url())
 })
 const click=async(id)=>{
  await page.evaluate(op=>{
   const b=document.querySelector('dialog[open] [data-do="'+op+'"]')||document.querySelector('[data-do="'+op+'"]')
   if(!b||b.disabled)throw Error('Unavailable action '+op+' in '+document.body.dataset.view)
   b.click()
  },id)
  if(/^(extra|side|inspect|again|film6)/.test(id)){
   await page.waitForFunction(()=>!document.querySelector('#extra[aria-busy],#movie[aria-busy]'))
  }
 }
 const state=async view=>assert.equal(await page.getAttribute('body','data-view'),view)
 const fits=async context=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),context+' overflows')
 await page.goto(url)
 await page.waitForSelector('[data-do=play]')
 await page.locator('[data-do=play]').tap()
 await state('intro')
 await page.locator('video').evaluate(v=>v.play())
 await page.waitForFunction(()=>document.querySelector('video').currentTime>0)
 await page.locator('[data-do=board]').tap()
 await state('play')
 await click('check')
 assert.ok(await page.textContent('#feedback'))
 await page.locator('input[type=range]').first().press('ArrowRight')
 await click('check')
 await state('win')
 await page.locator('[data-seat=owl]').press('Enter')
 assert.match(await page.textContent('.cabReply'),/dim the stars/)
 assert.equal(await page.locator('.owlEyes').evaluate(e=>getComputedStyle(e).animationName),'none')
 await click('map');await click('journal')
 assert.equal(await page.locator('.entry').count(),0)
 assert.doesNotMatch(await page.textContent('main'),/silver ticket/i)
 await page.reload()
 await page.waitForSelector('[data-do=play]')
 await click('play')
 assert.match(await page.textContent('h1'),/Blink/i)
 for(let id=1;id<42;id++){
  await state('play')
  await fits('Puzzle '+id)
  assert.equal(await page.getAttribute('.voiceBox','data-clip'),'story-'+id)
  await click('guide')
  assert.equal(await page.getAttribute('.voiceBox','data-clip'),'guide-'+id)
  assert.ok(await page.locator('#voiceTip').isVisible())
  await fits('Guide '+id)
  await click('hint');await click('hint');await click('demo')
  await click('check');await state('win')
  assert.equal(await page.getAttribute('.voiceBox','data-clip'),'maths-'+id)
  assert.equal(await page.locator('.lesson li').count(),3)
  assert.ok(await page.locator('.lesson').isVisible())
  await fits('Maths '+id)
  if(id%3===2){
   assert.equal(await page.locator('.travel .passenger.owl').count(),1)
   assert.match(await page.textContent('.cabLine strong'),/^Golu$/)
   if(id===17)await testInterlude(page,click,state,fits)
   if(id===23)assert.match(await page.textContent('.cabLine'),/hoot was mine/)
  }
  await click('forward')
 }
 await state('end')
 assert.equal(await page.getAttribute('.voiceBox','data-clip'),'ending')
 assert.match(await page.textContent('main'),/14 stations cleared/)
 assert.match(await page.textContent('.cabLine'),/withdraw my complaint/)
 await click('map');await click('journal')
 assert.equal(await page.locator('.entry').count(),14)
 await page.locator('[data-seat=firefly]').tap()
 await page.setViewportSize({width:320,height:720})
 for(const entry of await page.locator('.entry').all()){
  await entry.locator('summary').first().evaluate(e=>e.click())
  assert.match(await entry.locator('.cabLine strong').textContent(),/^Chutki$/)
  assert.equal(await entry.locator('.reveal p').isVisible(),false)
  await entry.locator('.reveal summary').evaluate(e=>e.click())
  assert.equal(await entry.locator('.reveal p').isVisible(),true)
  assert.doesNotMatch(await entry.textContent(),/undefined/)
  await fits('Travel journal')
 }
 await page.locator('.entry [data-do=film6]').tap()
 assert.equal(await page.locator('#movie .br-film').getAttribute('data-format'),'stills')
 await page.keyboard.press('Escape')
 await state('journal')
 assert.match(await page.locator('.entry').last().locator('.reveal').textContent(),/probability 1/)
 assert.match(await page.locator('.entry').nth(13).locator('.cabLine').textContent(),/Nana/)
 assert.doesNotMatch(await page.textContent('main'),/undefined/)
 await page.reload();await page.waitForSelector('[data-do=play]')
 await click('play')
 assert.match(await page.textContent('.cabLine'),/light the aisle/)
 await click('map');await click('journal');await click('seatfirefly')
 assert.equal(await page.locator('.cabLine').count(),0)
 assert.equal(await page.locator('[data-seat][aria-pressed=true]').count(),0)
 await click('back')
 await page.reload();await page.waitForSelector('[data-do=play]')
 await click('play');await state('end')
 assert.equal(await page.locator('.cabLine').count(),0)
 await page.setViewportSize({width:360,height:780})
 await click('map')
 for(let c=1;c<=14;c++){
  await click('station'+c)
  await click('notes')
  assert.equal(await page.locator('.pocket details').count(),2)
  await click('leaveNotes')
  await click('workshop')
  await page.locator('#rough').evaluate(el=>{el.value='<img src="invalid">';el.dispatchEvent(new Event('input'))})
  for(const step of workshops[c-1].steps){
   await fits('Workshop '+c)
   await click('opt'+((step.answer+1)%3));await click('opt'+step.answer);await click('advance')
  }
  assert.equal(await page.inputValue('#rough'),'<img src="invalid">')
  assert.ok(!await page.evaluate(()=>JSON.stringify(localStorage).includes('invalid')))
  await click('back')
 }
 assert.match(await page.textContent('.mapstats'),/14 \/ 14 workshops/)
 await click('bonuses')
 await click('extra1')
 await state('arcade')
 await fits('Shunting yard')
 await page.evaluate(()=>{
  const go=()=>document.querySelector('[data-act=go]').click()
  for(const job of [[1,0,1,0,1],[1,1,1,0,0],[1,1,0,1,0,1]]){
   job.forEach((take,i)=>{
    const way=[-1,1,1,-1,1,-1][i]*(take?1:-1)
    document.querySelector('[data-way="'+way+'"]').click()
    go()
   })
   go()
  }
 })
 await state('badge')
 await click('return');await click('extra7')
 await fits('Star atlas')
 await page.evaluate(()=>{
  for(const chart of [[[0,4],[3,1],[0,-3],[-3,1]],[[-3,-2],[2,-2],[4,0],[-4,0],[0,3],[0,0]],[[-1,1],[1,1],[3,3],[3,0],[1,-2],[-1,-2],[-3,0],[-3,3]]]){
   for(const [x,y] of chart)document.querySelector('[data-sa="'+((4-y)*9+x+4)+'"]').click()
   document.querySelector('.sa-action').click()
  }
 })
 await state('badge')
 await click('return');await state('map')
 await bonuses(page,click,state,fits)
 await click('settings');await click('motion');await click('erase');await click('confirm')
 await state('home')
 assert.match(await page.textContent('main'),/Start adventure/)
 await page.evaluate(()=>localStorage.setItem('moonlight-express-v1',JSON.stringify({buddy:'constructor',intro:true})))
 await page.reload();await page.waitForSelector('[data-do=play]')
 await click('map');await click('journal')
 assert.equal(await page.locator('[data-seat][aria-pressed=true]').count(),0)
 assert.doesNotMatch(await page.textContent('main'),/undefined|constructor/)
 await page.evaluate(()=>localStorage.setItem('moonlight-express-v1','{broken'))
 await page.reload();await page.waitForSelector('[data-do=play]')
 await page.setViewportSize({width:320,height:690})
 const problems=await page.evaluate(async()=>{
  const modules=await Promise.all(['puzzles','sky'].map(n=>import('./'+n+'.js')))
  const bad=[]
  const div=document.createElement('div')
  div.style.width='278px';document.body.append(div)
  for(let c=1;c<=14;c++)for(let r=0;r<3;r++)for(let s=0;s<12;s++){
   const x=modules[Number(c>7)].make(c,r,s)
   const game=x.mount(div)
   const tag=[c,r,s].join('-')
   if(game.check().ok)bad.push('Initially solved '+tag)
   const next=modules[Number(c>7)].make(c,r,s+1)
   if(x.task===next.task||x.lesson===next.lesson)bad.push('Identical practice round '+tag)
   if(c===4&&r===1){
    const equation=x.task.match(/−\(x² − (\d+)x \+ (\d+)\)/)
    if(!equation)bad.push('Missing height sign '+tag)
    else{
     const knob=div.querySelector('input[type=range]')
     for(let t=0;t<=8;t++){
      knob.value=t
      knob.dispatchEvent(new Event('input'))
      const shown=div.querySelector('.mx-info span').textContent
      const expected=-(t*t-Number(equation[1])*t+Number(equation[2]))
      if(shown!=='Height at '+t+'s · '+expected)bad.push('Height mismatch '+tag+' at '+t)
     }
    }
   }
   if(c===6&&r===0&&!x.task.includes('without turning'))bad.push('Missing orientation '+tag)
   game.solve()
   if(!game.check().ok||div.innerHTML.match(/NaN|undefined|Infinity/))bad.push('Cannot solve '+tag)
   if(div.scrollWidth>div.clientWidth+1)bad.push('Overflows '+tag)
  }
  div.remove();return bad
 })
 assert.deepEqual(problems,[])
 assert.deepEqual(errors,[])
 console.log('Passed '+(apple?'WebKit':'Chrome')+' walkthrough, 42 puzzles, notebooks, all bonus games, all workshops, 504 playable variants including repeats, save recovery, review schedule, film and local assets.')
}finally{await browser?.close();server.close()}
