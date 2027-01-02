import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {coach} from '../coach.js'
import {serve} from './serve.mjs'

const live=process.argv.includes('--live')
const server=live?null:await serve()
const url=live?'https://jbvadher.github.io/TheMathGames/':'http://127.0.0.1:'+server.address().port+'/TheMathGames/'

async function playback(browser){
 const context=await browser.newContext({viewport:{width:320,height:568},hasTouch:true})
 const p=await context.newPage()
 const errors=[],requests=[]
 p.setDefaultTimeout(20000)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(r.url().includes('.mp3'))requests.push(r.url())})
 // Keep references to actual media elements, including detached ones. A
 // replaced player can still make noise even if the new UI reads "Listen".
 await p.addInitScript(()=>{
  window.players=[]
  window.Audio=class extends window.Audio{
   constructor(...args){super(...args);this.muted=true;window.players.push(this)}
  }
 })
 const tap=action=>p.locator('[data-action="'+action+'"]:visible').last().tap()
 const play=async(file='1-1')=>{
  await tap('listen')
  await p.waitForFunction(file=>{
   const a=window.players.at(-1)
   return a?.currentSrc.endsWith('/'+file+'.mp3')&&!a.paused&&a.currentTime>.12&&document.querySelector('#listen')?.dataset.status==='playing'
  },file)
  assert.equal(await p.evaluate(()=>window.players.filter(a=>!a.paused).length),1)
 }
 const released=async reason=>{
  await p.waitForFunction(()=>window.players.every(a=>a.paused&&!a.hasAttribute('src')))
  assert.ok(await p.locator('#stopAudio').isHidden(),reason)
 }
 try{
  await p.goto(url+'#lesson/1/1/0',{timeout:60000})
  await p.locator('#listen').waitFor()
  assert.deepEqual(requests,[],'No narration requested before the first gesture')
  await play()
  await tap('listen')
  const pausedAt=await p.evaluate(()=>window.players[0].currentTime)
  assert.ok(pausedAt>0)
  assert.ok(await p.evaluate(()=>window.players[0].paused))
  await play()
  await p.waitForFunction(t=>window.players[0].currentTime>t+.05,pausedAt)
  assert.equal(await p.evaluate(()=>window.players.length),1,'Resume the existing clip')
  await tap('stop')
  await released('Stop')
  for(const event of ['blur','visibilitychange','pagehide','freeze']){
   await play()
   await p.evaluate(event=>{
    if(event==='visibilitychange')Object.defineProperty(document,'hidden',{value:true,configurable:true})
    const target=['blur','pagehide'].includes(event)?window:document
    target.dispatchEvent(new Event(event))
    if(event==='visibilitychange'){
     delete document.hidden
     document.dispatchEvent(new Event(event))
    }
    if(event==='blur')window.dispatchEvent(new Event('focus'))
    if(event==='pagehide')window.dispatchEvent(new Event('pageshow'))
   },event)
   await released(event)
  }
  await play()
  await p.locator('.stepNav .primary').tap()
  await p.waitForURL('**/#lesson/1/1/1')
  await released('Next visual')
  await play()
  await p.evaluate(()=>location.hash='lesson/2/1/0')
  await p.waitForFunction(()=>document.querySelector('#listen')?.textContent==='Listen')
  await released('Change of lesson')
  await play('2-1')
  await tap('settings')
  await released('Settings')
  await p.check('#mute')
  await p.selectOption('#speed','0.8')
  await tap('close')
  assert.ok(await p.locator('#listen').isHidden(),'Silent mode')
  const before=requests.length
  await p.reload({timeout:60000})
  await p.locator('#tip[open]').waitFor()
  assert.ok(await p.locator('#listen').isHidden(),'Persisted silent mode')
  assert.equal(requests.length,before,'Reload stays silent')
  await tap('settings');await p.uncheck('#mute');await tap('close')
  await play('2-1')
  assert.equal(await p.evaluate(()=>window.players.at(-1).playbackRate),.8)
  await p.evaluate(()=>{const a=window.players.at(-1);a.currentTime=a.duration-.15})
  await p.waitForFunction(()=>document.querySelector('#listen')?.dataset.status==='ended')
  await released('Natural end')
  // Keep the explanation for the original bills out of the changed example.
  for(const part of [8,9]){
   await p.goto(url+'#lesson/3/'+part+'/0')
   await p.locator('.stageBottom .on[href="#lesson/3/'+part+'/0"]').waitFor()
   await play('3-'+part)
   await p.locator('#billCheck summary').tap()
   await released('Opening a different receipt')
   await p.locator('#billCheck [data-choice="0"]').tap()
   await released('Selecting a receipt stays silent')
  }
  for(const part of [1,3,4]){
   await p.goto(url+'#lesson/4/'+part+'/2')
   await p.locator('.stageBottom .on[href="#lesson/4/'+part+'/2"]').waitFor()
   await play('4-'+part)
   if(part===3){
    await p.locator('.stepNav .primary').tap()
    await released('Switching to a new square')
   }else{
    await p.locator('#posterLab summary').tap()
    await released('Opening the poster model')
    await play('4-'+part)
    await p.locator('#posterLab input').fill('5')
    await released('Changing the width')
   }
  }
  for(const step of [2,3]){
   await p.goto(url+'#lesson/4/9/'+step)
   await p.locator('.stageBottom .on[href="#lesson/4/9/'+step+'"]').waitFor()
   await play('4-9')
   await p.locator('#contactLab button').first().tap()
   await released('Changing a graph ends the current tip')
  }
  for(const part of [4,5]){
   const path='#lesson/3/'+part+'/2'
   await p.goto(url+path)
   await p.locator('.stageBottom .on[href="'+path+'"]').waitFor()
   await play('3-'+part)
   await p.locator('#scan summary').tap()
   await released('Opening a fare graph')
   await play('3-'+part)
   await p.locator('#scan input').press('ArrowRight')
   await released('Changing time or distance')
  }
  for(const [part,step] of [['6/2',1],['6/2',3],['5/4',1],['5/4',3],['5/8',1],['5/8',3],['4/5',1],['4/5',3],['5/6',1],['5/6',3],['4/6',1],['4/6',3],['4/8',1],['4/8',3],['3/10',1],['3/10',3],['4/7',1],['4/7',3],['3/6',1],['3/6',3],['3/7',1],['3/7',3],['3/4',1],['3/4',3],['3/5',1],['3/5',3],['1/10',1],['1/10',3],['2/6',1],['2/6',3],['1/9',1],['1/9',3],['2/5',1],['2/5',3],['1/8',1],['1/8',3],['2/4',1],['2/4',3],['1/6',1],['1/6',3],['1/11',1],['1/11',3],['1/4',1],['1/4',3],['1/5',1],['1/5',3],['4/10',0],['4/10',3],['5/3',2],['5/3',3],['5/9',1],['5/9',3],['6/1',1],['6/3',1],['6/3',2],['6/3',3],['6/10',1],['6/10',3],['7/1',1],['7/1',3],['7/8',1],['7/8',2],['7/8',3],['7/9',1],['7/9',2],['7/9',3],['7/10',1],['7/10',3],['8/1',1],['8/1',3],['8/2',1],['8/2',3],['8/3',1],['8/3',3],['8/4',1],['8/4',3],['8/5',1],['8/5',3],['9/1',1],['9/1',3],['9/2',1],['9/2',3],['9/3',1],['9/3',3],['9/4',1],['9/4',3],['9/5',1],['9/5',3],['9/6',1],['9/6',3],['10/2',1],['10/2',2],['10/2',3],['9/7',1],['9/7',3],['10/3',1],['10/3',3],['10/4',1],['10/4',3],['11/2',1],['11/2',3],['9/8',1],['9/8',3],['9/9',1],['9/9',3],['11/3',1],['11/3',3],['11/4',1],['11/4',3],['12/1',1],['12/1',3],['11/6',1],['11/6',3],['12/3',1],['12/3',3],['12/5',1],['12/5',3],['11/7',1],['11/7',3],['11/8',1],['11/8',3],['12/8',1],['12/8',3],['13/2',1],['13/2',3],['13/3',1],['13/3',3],['13/6',1],['13/6',3],['13/7',1],['13/7',3],['13/8',1],['13/8',3],['14/6',1],['14/6',3],['13/9',1],['13/9',3],['14/10',1],['14/10',3],['13/10',1],['13/10',3],['14/9',1],['14/9',3]]){
   const path='#lesson/'+part+'/'+step
   await p.goto(url+path)
   await p.locator('.stageBottom .on[href="'+path+'"]').waitFor()
   await play(part.replace('/','-'))
   await p.locator('#pairLab button,#savingLab button,.exampleLab button:not([aria-pressed=true])').first().tap()
   await released('Changing a visual example')
   if(part==='5/9'&&step===1){
    await play('5-9')
    await p.locator('#reverseLab input').fill('7')
    await released('Changing the envelope count')
   }
   if(part==='5/3'&&step===2){
    await play('5-3')
    await p.locator('#savingLab input').fill('3')
    await released('Changing the last day')
   }
  }
  for(const step of [1,2,3]){
   const path='#lesson/5/10/'+step
   await p.goto(url+path)
   await p.locator('.stageBottom .on[href="'+path+'"]').waitFor()
   await play('5-10')
   if(step===1)await p.locator('#budgetLab input').fill('4')
   else await p.locator('#budgetLab button').first().tap()
   await released('Change the film club spending example')
  }
  // Withhold a never-before-requested clip while leaving its lesson.
  let release
  const gate=new Promise(resolve=>{release=resolve})
  const pattern='**/assets/coach/14-10.mp3'
  await p.route(pattern,async route=>{
   await gate
   await route.continue().catch(()=>{})
  })
  try{
   await p.goto(url+'#lesson/14/10/0')
   await p.waitForFunction(()=>document.querySelector('.crumb button')?.textContent.includes('10 of 10'))
   const waiting=p.waitForRequest(pattern)
   await tap('listen')
   await waiting
   await p.locator('.stepNav .primary').tap()
   await p.waitForURL('**/#lesson/14/10/1')
   await released('Stop a loading clip')
  }finally{release();await p.unroute(pattern)}
  await p.waitForTimeout(300)
  await released('A late response cannot revive the clip')
  await play('14-10')
  await p.goBack()
  await released('Browser Back')
  // Close a real tab mid-clip. A second same-origin tab can inspect the
  // state recorded after the app's own cleanup listener during pagehide.
  const witness=await context.newPage()
  await witness.goto(url,{timeout:60000})
  await p.bringToFront()
  await play('14-10')
  await p.evaluate(()=>{
   window.addEventListener('pagehide',()=>{
    const silent=window.players.every(a=>a.paused&&!a.hasAttribute('src'))
    localStorage.setItem('test-close-audio',silent?'released':'active')
   },{once:true})
  })
  await p.close({runBeforeUnload:true})
  await witness.waitForFunction(()=>localStorage.getItem('test-close-audio')!==null)
  assert.equal(await witness.evaluate(()=>localStorage.getItem('test-close-audio')),'released','Tab closed mid-clip')
  assert.deepEqual(errors,[])
 }finally{await context.close()}
}

async function decode(browser){
 const p=await browser.newPage()
 try{
  await p.goto(url,{timeout:60000})
  const files=Object.entries(coach).flatMap(([ch,lines])=>lines.map((_,i)=>ch+'-'+(i+1)))
  const seconds=await p.evaluate(async files=>{
   const ctx=new OfflineAudioContext(1,1,24000)
   const durations=[]
   for(let start=0;start<files.length;start+=4){
    await Promise.all(files.slice(start,start+4).map(async file=>{
     const response=await fetch('assets/coach/'+file+'.mp3')
     if(!response.ok)throw Error(file+' returned '+response.status)
     const clip=await ctx.decodeAudioData(await response.arrayBuffer())
     if(clip.duration<2||clip.duration>40||!clip.getChannelData(0).some(v=>Math.abs(v)>.1))throw Error('Check '+file)
     durations.push(clip.duration)
    }))
   }
   return durations
  },files)
  assert.equal(seconds.length,files.length)
  console.log('Decoded',seconds.length,'lesson clips with audible signal,',Math.round(seconds.reduce((a,b)=>a+b)),'seconds.')
 }finally{await p.close()}
}
try{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:process.env.BROWSER_CHANNEL||'chrome'}:{})
  try{
   await playback(browser)
   console.log(engine.name(),url,'opt-in audio, pause, stop, lifecycle events, muted reload, delayed load, navigation and tab close passed.')
   if(engine===chromium)await decode(browser)
  }finally{await browser.close()}
 }
}finally{server?.close()}
