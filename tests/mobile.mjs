import {chromium,webkit,devices} from 'playwright'
import assert from 'node:assert/strict'
import {serve} from './serve.mjs'
import {tracks} from '../narration.js'
const live=process.argv.includes('--live')
const full=process.argv.includes('--full')
const server=live?null:await serve()
const url=live?'https://jbvadher.github.io/TheMathGames/':'http://127.0.0.1:'+server.address().port+'/TheMathGames/'
assert.equal(tracks.length,42)
for(const row of tracks)assert.ok(row.length===4&&row.every(line=>line.length>5))
async function mobile(engine,model){
 const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
 try{
  const p=await browser.newPage({...devices[model],reducedMotion:'reduce'})
  p.setDefaultTimeout(20000)
  const errors=[],audio=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
  p.on('request',r=>{if(r.url().endsWith('.mp3'))audio.push(r.url())})
  await p.addInitScript(()=>{
   const AudioClass=window.Audio
   window.Audio=class extends AudioClass{
    constructor(...args){super(...args);window.narration=this}
   }
  })
  const tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap()
  const fits=async label=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflows')
  const playing=async file=>{
   await p.waitForFunction(name=>{
    const player=window.narration
    return player?.currentSrc.endsWith('/'+name+'.mp3')&&player.currentTime>0&&!player.paused&&document.querySelector('[data-state="playing"]')
   },file)
  }
  const paused=()=>p.evaluate(()=>window.narration.paused)
  const snap=async name=>{
   if(!live&&process.env.SHOTS)await p.screenshot({path:'.tmp/'+engine.name()+'-'+name+'.jpg',quality:85,fullPage:true,scale:'css'})
  }
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000})
  await tap('play');await fits('Intro');await snap('intro')
  assert.deepEqual(audio,[])
  await p.locator('video').evaluate(v=>v.play())
  await p.waitForFunction(()=>document.querySelector('video').currentTime>0)
  await tap('listen');await playing('intro')
  await tap('listen');assert.ok(await paused())
  await tap('listen');await playing('intro')
  await tap('board');await playing('story-0')
  await fits('First puzzle');await snap('story')
  await tap('guide');await playing('guide-0')
  assert.match(await p.innerText('#voiceTip'),/Tap plus/)
  await snap('guide')
  await tap('settings');assert.ok(await paused())
  await tap('speed');await tap('close')
  await tap('listen');await playing('guide-0')
  assert.ok(Math.abs(await p.evaluate(()=>window.narration.playbackRate)-0.82)<0.01)
  await tap('guide');await playing('story-0')
  await tap('understand');await playing('basics-0')
  await p.getByRole('button',{name:'Remove one monkey'}).tap()
  assert.match(await p.innerText('.labNote'),/No scraps/)
  await snap('picnic')
  await p.locator('.tutor nav [data-step="1"]').tap();await playing('guide-0')
  assert.match(await p.innerText('#pop .lesson'),/HCF\(8, 12\) = 4/)
  await p.locator('.tutor nav [data-step="2"]').tap();await playing('deeper-0')
  await snap('deeper')
  await p.locator('#pop .answers button').getByText('4 bags',{exact:true}).tap()
  await tap('close')
  await p.waitForFunction(()=>window.narration.paused)
  await tap('listen');await playing('story-0')
  await p.getByRole('button',{name:/increase carriages/i}).tap()
  await tap('check');await playing('maths-0')
  assert.match(await p.innerText('main'),/Solved with help/i)
  assert.ok(await p.locator('.lesson').isVisible())
  assert.equal(await p.locator('.lesson li').count(),3)
  assert.match(await p.innerText('.lesson'),/HCF/)
  await fits('Worked answer');await snap('maths')
  await tap('practice');await playing('practice-duck-0-0')
  await tap('sound');assert.ok(await paused())
  const before=audio.length
  assert.match(await p.innerText('.problem'),/6 laddus and 9 milk bottles/)
  await tap('previous')
  assert.match(await p.innerText('dialog .lesson'),/HCF\(8, 12\) = 4/)
  await tap('close')
  await p.getByRole('button',{name:/increase carriages/i}).tap()
  await tap('check')
  assert.match(await p.innerText('main .lesson'),/HCF\(6, 9\) = 3/)
  await p.locator('main .answers button').getByText('72 s',{exact:true}).tap()
  assert.match(await p.innerText('main .reason'),/One more go/)
  await p.locator('main .answers button').getByText('6 s',{exact:true}).tap()
  assert.match(await p.innerText('main [data-do=practice]'),/Level 3/)
  await snap('practice')
  await tap('forward');await fits('Second puzzle')
  assert.equal(audio.length,before)
  await tap('map');await tap('station14');await tap('round2')
  await fits('Dice');await snap('dice')
  if(full){
   await tap('listen');await playing('story-41')
   await tap('hint');assert.ok(await paused())
   await tap('hint');await tap('demo');await tap('check');await playing('maths-41')
   await tap('map');assert.ok(await paused())
   await tap('bonuses')
   for(let i=1;i<=20;i++){
    await tap('extra'+i)
    await p.locator('#extra button').first().waitFor()
    assert.equal(await p.locator('[data-do=retryExtra]').count(),0)
    await fits('Bonus '+i)
    if(i===17){
     const dj=id=>p.locator('[data-dj="'+id+'"]').tap()
     await playing('disco-0')
     await snap('disco-start')
     await dj('cover')
     assert.match(await p.innerText('.djNote'),/uncovered/)
     await dj('less')
     assert.equal(await p.innerText('.djNote'),'')
     await dj('cover');await playing('disco-1');await dj('count18')
     await snap('stickers')
     await dj('count6');await playing('disco-2')
     await dj('next0');await dj('next1');await dj('next1')
     await snap('turntables')
     await dj('sync');await playing('disco-3')
     await snap('reveal')
     await dj('finish')
     assert.match(await p.innerText('main'),/Disco director/)
    }
    if(i===18){
     const jam=id=>p.locator('[data-jam="'+id+'"]').tap()
     await playing('encore-0')
     await jam(24)
     assert.match(await p.innerText('.jamAnswer'),/gap between duets/)
     await snap('solo')
     await jam(18);await jam('next');await playing('encore-1')
     await jam(42);await jam('next');await playing('encore-2')
     await snap('remix')
     await jam(24);await jam('next');await playing('encore-3')
     await jam('yes');await jam('no');await jam('next');await playing('encore-4')
     await snap('duet')
     await jam('finish');await paused()
    }
    if(i===20){
     const shot=id=>p.locator('[data-jp="'+id+'"]').tap()
     await playing('jump-0');await snap('roof')
     await shot(-2);await shot(3);await shot('snap');await playing('jump-1')
     assert.match(await p.innerText('.jpNote'),/Street photo/)
     await snap('roof-miss')
     await shot(-2);await shot(-1)
     assert.equal(await p.innerText('.jpNote'),'')
     await shot('snap');await playing('jump-2')
     await snap('poster')
     const prank=engine===webkit
     await shot(prank?'prank':'star');await playing(prank?'jump-4':'jump-3')
     await shot('roll')
     assert.match(await p.innerText('.jpNote'),/2 shots/)
     for(let i=0;i<(prank?5:4);i++)await shot('raise')
     assert.equal(await p.innerText('.jpNote'),'')
     await shot('roll');await snap('frame')
     await shot('next');await playing('jump-5')
     assert.equal(await p.locator('.jumpArt').count(),0)
     await shot('help');await playing('jump-8')
     await shot(-2);await shot(0)
     await shot('snap');await playing(prank?'jump-7':'jump-6')
     await snap('roof-end')
     await shot('again');await shot('finish')
     assert.match(await p.innerText('main'),/Stunt photographer/)
    }
    if(i===19){
     const sk=id=>p.locator('[data-sk="'+id+'"]').tap()
     await playing('skate-0')
     await snap('park')
     await sk('tag')
     assert.match(await p.innerText('.skNote'),/below/)
     await sk('xLess')
     assert.equal(await p.innerText('.skNote'),'')
     await sk('xLess');await sk('tag')
     assert.match(await p.innerText('.skNote'),/both axes/)
     await p.locator('.skSlider').fill('4')
     await sk('tag');await sk('next');await playing('skate-1')
     await sk('pick2');await playing('skate-5')
     await snap('touch')
     await sk('next');await playing('skate-2')
     await sk('pick1');await playing('skate-6')
     await sk('next');await playing('skate-3')
     await sk('check')
     await snap('rebuild')
     await sk('hint');await sk('hint')
     await sk('check');await playing('skate-4')
     await snap('park-end')
     await sk('finish')
     assert.match(await p.innerText('main'),/Laser rider/)
    }
    await tap('return')
   }
  }
  if(full){
   await tap('stations')
   for(const r of [0,1,2]){
    await tap('station3');await tap('round'+r)
    await tap('understand');await p.locator('.tutor nav [data-step="1"]').tap()
    await playing('lab-'+(6+r))
    const step=id=>p.locator('[data-line="'+id+'"]').tap()
    for(let j=0;j<[3,4,1][r];j++)await step('plus')
    assert.match(await p.innerText('.lineNote'),[/Truce!/,/Delivered!/,/Different bills/][r])
    if(r===2){
     await step('none');assert.match(await p.innerText('.lineNote'),/no solution/)
     await step('all');assert.match(await p.innerText('.lineNote'),/infinitely many/)
    }
    await snap('linear'+r)
    await tap('close');await tap('map')
   }
   for(const r of [0,1,2]){
    await tap('station2');await tap('round'+r)
    await tap('understand');await playing('basics-'+(3+r))
    await p.locator('.tutor nav [data-step="1"]').tap()
    await playing('lab-'+(3+r))
    if(r===0){
     assert.match(await p.innerText('.polyNote'),/y-intercept/)
     await p.locator('[data-poly=plus]').tap()
     await p.locator('.polyControls input').fill('5')
     assert.match(await p.innerText('.polyNote'),/Both landings/)
    }else if(r===1){
     await p.getByRole('button',{name:'Previous factor pair'}).tap()
     assert.match(await p.innerText('.labNote'),/Both clues match/)
    }else{
     await p.locator('[data-poly=double]').tap()
     assert.match(await p.innerText('.polyNote'),/twice zero/)
    }
    await snap('poly'+r)
    await tap('close')
    await tap('map')
   }
  }
  if(!live){
   await tap(full?'stations':'map')
   await p.route('**/story-1.mp3',r=>r.abort())
   await tap('station1');await tap('round1')
   if(!full)await tap('listen')
   await p.locator('.voiceBox[data-state=error]').waitFor()
   await p.unroute('**/story-1.mp3')
   await tap('listen');await playing('story-1')
   await tap('map');assert.ok(await paused())
   await tap('sound')
   await p.setViewportSize({width:320,height:568})
   for(let ch=1;ch<=14;ch++){
    await tap('station'+ch);await tap('round0')
    await fits('Station '+ch)
    await tap('guide');await fits('Guide '+ch)
    await tap('map')
   }
  }
  assert.deepEqual(errors,[])
  console.log(model,engine.name(),'passed',url)
 }finally{await browser.close()}
}
try{
 await mobile(chromium,'Pixel 7')
 await mobile(webkit,'iPhone 13')
}finally{server?.close()}
