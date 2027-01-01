import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {anglesVoice} from '../anglesVoice.js'
import {serve} from './serve.mjs'

assert.equal(anglesVoice.length,10)
assert.equal(new Set(anglesVoice).size,10)
const ids=anglesVoice.map((_,i)=>String(i+1))
const server=process.argv.includes('--live')?null:await serve()
const url=server?'http://127.0.0.1:'+server.address().port+'/TheMathGames/':'https://jbvadher.github.io/TheMathGames/'
const file=id=>new URL('./assets/angles/5-4-'+id+'.mp3',url).href

async function check(browser,decode){
 const context=await browser.newContext({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'no-preference'})
 try{
  const p=await context.newPage()
  const errors=[],requests=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(r.url().includes('.mp3'))requests.push(r.url())})
  p.setDefaultTimeout(20000)
  // Inspect detached players too. Keep actual decoding and playback, with no speaker output.
  await p.addInitScript(()=>{
   window.players=[]
   window.plays=0
   window.Audio=class extends window.Audio{
    constructor(...args){super(...args);this.muted=true;window.players.push(this)}
    play(){window.plays++;return super.play()}
   }
  })
  const tap=selector=>p.locator(selector).tap()
  const modal=p.locator('dialog[open]')
  const choose=p.locator('#viewAngle')
  const svg=p.locator('#anglePic svg')
  const select=id=>choose.selectOption(String(id))
  const open=async()=>{
   await tap('[data-action=angles]')
   await choose.waitFor()
   assert.deepEqual(await choose.locator('option').evaluateAll(options=>options.map(o=>o.value)),ids)
  }
  const close=async()=>{
   await modal.locator('[data-action=close]').first().tap()
   await modal.waitFor({state:'hidden'})
  }
  const view=async(id,quiet=false)=>{
   assert.equal(await choose.inputValue(),String(id))
   assert.equal(await p.locator('#angleBack').isDisabled(),id===1)
   assert.equal(await p.locator('#angleNext').isDisabled(),id===10)
   await p.locator('#angleScript').waitFor()
   assert.equal(await p.locator('#angleScript').innerText(),anglesVoice[id-1])
   await svg.waitFor()
   assert.ok((await svg.getAttribute('aria-label'))?.trim(),'Describe view '+id)
   assert.ok(await svg.evaluate(el=>{
    const d=el.closest('dialog'),b=el.getBoundingClientRect()
    return b.width>0&&b.height>0&&b.left>=-1&&b.right<=innerWidth+1&&
     d.scrollWidth<=d.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1
   }),'View '+id+' must fit the narrow screen')
   if(quiet){
    assert.ok(await p.locator('#angleListen').isHidden()||await p.locator('#angleListen').isDisabled())
    assert.equal(await svg.evaluate(el=>el.getAnimations({subtree:true}).length),0,'Still illustration '+id)
   }
  }
  let plays=0
  const play=async()=>{
   const src=file(await choose.inputValue())
   assert.equal(await p.evaluate(()=>window.plays),plays,'No unrequested play')
   await tap('#angleListen')
   await p.waitForFunction(src=>{
    const a=window.players.at(-1)
    return a?.currentSrc===src&&!a.paused&&a.currentTime>.1&&document.querySelector('#angleListen').dataset.status==='playing'
   },src)
   assert.equal(await p.evaluate(()=>window.plays),++plays)
   assert.equal(await p.evaluate(()=>window.players.filter(a=>!a.paused).length),1)
  }
  const released=async why=>{
   await p.waitForFunction(()=>window.players.every(a=>a.paused&&!a.hasAttribute('src')),null,{timeout:4000})
   assert.equal(await p.evaluate(()=>window.plays),plays,why)
   assert.ok(await p.locator('#angleStop').isHidden()||await p.locator('#angleStop').isDisabled(),why)
  }
  const start='#lesson/5/4/0'
  await p.goto(url+start,{timeout:60000})
  await tap('[data-action=settings]')
  await p.check('#mute')
  await p.check('#still')
  await close()
  await p.reload({timeout:60000})
  await open()
  await view(1,true)
  const pictures=new Set()
  for(const n of [1,10,3,6,9,2,5,7,4,8]){
   await select(n)
   await view(n,true)
   pictures.add(await svg.innerHTML())
  }
  assert.equal(pictures.size,10,'Each explanation has its own visual')
  await close()
  await tap('[data-action=settings]')
  await p.uncheck('#mute')
  await p.uncheck('#still')
  await close()
  await p.reload({timeout:60000})
  await open()
  await select(1)
  await view(1)
  await tap('#angleReplay')
  await p.waitForFunction(()=>document.querySelector('#anglePic svg').getAnimations({subtree:true}).some(a=>a.playState==='running'))
  await tap('#anglePause')
  await p.waitForFunction(()=>{
   const list=document.querySelector('#anglePic svg').getAnimations({subtree:true})
   return document.querySelector('#anglePic').classList.contains('frozen')&&
    list.some(a=>a.playState==='paused')&&list.every(a=>a.playState!=='running')
  })
  await tap('#angleReplay')
  await p.waitForFunction(()=>document.querySelector('#anglePic svg').getAnimations({subtree:true}).some(a=>a.playState==='running'))
  assert.deepEqual(requests,[],'Opening, selecting and replaying visuals must stay silent')
  await play()
  await tap('#anglePause')
  assert.ok(await p.evaluate(()=>document.querySelector('#anglePic').classList.contains('frozen')&&!window.players.at(-1).paused),
   'Pausing the visual leaves narration alone')
  await tap('#angleListen')
  await p.waitForFunction(()=>window.players.at(-1).paused&&document.querySelector('#angleListen').dataset.status==='paused')
  const pausedAt=await p.evaluate(()=>window.players.at(-1).currentTime)
  await play()
  await p.waitForFunction(t=>window.players.at(-1).currentTime>t+.05,pausedAt)
  assert.equal(await p.evaluate(()=>window.players.length),1,'Resume the same clip')
  await tap('#angleReplay')
  await released('Replay visual')
  for(let n=1;n<=10;n++){
   await view(n)
   await play()
   await tap(n===10?'#angleBack':'#angleNext')
   await released('Moving between explanations')
  }
  await view(9)
  await play()
  await select(3)
  await view(3)
  await released('Direct selection')
  await play()
  await tap('#angleStop')
  await released('Explicit stop')
  await play()
  await p.evaluate(()=>{const a=window.players.at(-1);a.currentTime=a.duration-.2})
  await released('Natural end')
  await view(3)
  for(const event of ['blur','visibilitychange','pagehide']){
   await play()
   await p.evaluate(event=>{
    if(event==='visibilitychange'){
     Object.defineProperty(document,'hidden',{value:true,configurable:true})
     document.dispatchEvent(new Event(event))
     delete document.hidden
     document.dispatchEvent(new Event(event))
    }else{
     window.dispatchEvent(new Event(event))
     window.dispatchEvent(new Event(event==='blur'?'focus':'pageshow'))
    }
   },event)
   await released(event)
  }
  await play()
  await p.keyboard.press('Escape')
  await modal.waitFor({state:'hidden'})
  await released('Escape')
  await open()
  await play()
  await close()
  await released('Close button')
  assert.equal(new URL(p.url()).hash,start)
  await open()
  await play()
  await p.evaluate(()=>location.hash='lesson/5/4/1')
  await p.locator('.stageBottom .on[href="#lesson/5/4/1"]').waitFor()
  await modal.waitFor({state:'hidden'})
  await released('Leaving the visual')
  await tap('[data-action=settings]')
  await p.selectOption('#pace','0.5')
  assert.equal(await p.inputValue('#speed'),'1','Picture and sound speed are independent')
  await close()
  await p.reload({timeout:60000})
  await p.locator('#picture svg').waitFor()
  const rates=await p.evaluate(async()=>{
   const result=[]
   for(let chapter=1;chapter<=14;chapter++){
    const speeds=[]
    for(let step=0;step<3;step++){
     history.replaceState(null,'','#lesson/'+chapter+'/1/'+step)
     dispatchEvent(new Event('hashchange'))
     await new Promise(requestAnimationFrame)
     const svg=document.querySelector('#picture svg')
     speeds.push(...svg.getAnimations({subtree:true}).map(a=>a.playbackRate))
    }
    result.push(speeds)
   }
   return result
  })
  for(const [i,speeds] of rates.entries()){
   assert.ok(speeds.length&&speeds.every(rate=>rate===.5),'Check chapter '+(i+1)+' speeds '+speeds)
  }
  await p.goto(url+start)
  await open()
  await select(8)
  assert.ok(await svg.evaluate(el=>el.getAnimations({subtree:true}).every(a=>a.playbackRate===.5)))
  await close()
  await tap('[data-action=settings]')
  await p.selectOption('#pace','1')
  await close()
  assert.ok(await p.locator('#picture svg').evaluate(el=>el.getAnimations({subtree:true}).every(a=>a.playbackRate===1)))
  assert.deepEqual(errors,[])
  if(decode){
   const lengths=await p.evaluate(async urls=>{
    const ctx=new OfflineAudioContext(1,1,24000)
    const seconds=[]
    for(const src of urls){
     const response=await fetch(src)
     if(!response.ok)throw Error(src+' returned '+response.status)
     const clip=await ctx.decodeAudioData(await response.arrayBuffer())
     if(clip.duration<2||!clip.getChannelData(0).some(x=>Math.abs(x)>.1))throw Error('Check '+src)
     seconds.push(clip.duration)
    }
    return seconds
   },ids.map(file))
   assert.equal(lengths.length,10)
   console.log('Decoded 10 optional explanations with audible signal.')
  }
 }finally{await context.close()}
}

try{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:process.env.BROWSER_CHANNEL||'chrome'}:{})
  try{
   await check(browser,engine===chromium)
   console.log(engine.name(),url,'10 explanations, transcripts, silence, animation controls, navigation and audio release passed at 320 px.')
  }finally{await browser.close()}
 }
}finally{server?.close()}
