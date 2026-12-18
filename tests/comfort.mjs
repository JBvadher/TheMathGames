import assert from 'node:assert/strict'

// A separate context keeps these preference changes out of the game walkthrough.
export async function testComfort(browser,url){
 const page=await browser.newPage({viewport:{width:360,height:780},reducedMotion:'no-preference'})
 try{
  page.setDefaultTimeout(15000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  // Hold the audio clock at zero. A chord then has one playing voice and
  // pending voices, all of which must be stopped before their natural ends.
  await page.addInitScript(()=>{
   window.testVoices=[]
   window.AudioContext=class{
    currentTime=0
    destination={}
    resume(){return Promise.resolve()}
    createGain(){
     return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(target){return target}}
    }
    createOscillator(){
     const note={start:null,stop:null}
     return Object.assign(new EventTarget(),{
      frequency:{},
      connect(target){return target},
      disconnect(){},
      start(when=0){note.start=when;window.testVoices.push(note)},
      stop(when=0){note.stop=when}
     })
    }
   }
  })
  await page.goto(url)
  const click=id=>page.locator('[data-do="'+id+'"]:visible').last().click()
  const voices=()=>page.evaluate(()=>window.testVoices)
  const video=page.locator('video')
  const playing=()=>page.waitForFunction(()=>{
   const film=document.querySelector('video')
   return film&&!film.paused&&film.currentTime>0
  })
  const stopped=async label=>{
   await page.waitForFunction(()=>document.querySelector('video').paused,null,{timeout:2500})
   const time=await video.evaluate(v=>v.currentTime)
   await page.waitForTimeout(150)
   assert.ok(await video.evaluate((v,t)=>v.paused&&!v.ended&&v.currentTime===t,time),label)
  }

  await click('play');await playing()
  assert.equal(await video.evaluate(v=>v.muted),true)
  await page.emulateMedia({reducedMotion:'reduce'})
  await stopped('Switching the device preference should pause a running film')
  await page.emulateMedia({reducedMotion:'no-preference'})
  await stopped('Restoring the preference should not restart the film')
  await video.evaluate(v=>v.play());await playing()
  await click('settings');await click('motion')
  await stopped('Reducing motion in Settings should pause the film')
  await click('intro')
  await stopped('Reopening the film with motion reduced should start paused')
  await video.evaluate(v=>v.play());await playing()
  await click('board')
  assert.deepEqual(await voices(),[],'Navigation before sound opt-in should stay silent')

  await click('sound')
  const first=await voices()
  assert.ok(first.some(v=>v.start===0&&v.stop>0),'Expected an active tone')
  assert.ok(first.some(v=>v.start>0&&v.stop>v.start),'Expected a queued tone')
  await click('sound')
  assert.ok((await voices()).every(v=>v.stop===0),'Mute must stop active and queued tones')
  await click('settings')
  assert.equal((await voices()).length,first.length,'Muted button presses should stay silent')
  await click('sound')
  await click('erase')
  assert.ok((await voices()).some(v=>v.stop>0),'The erase test needs a pending voice')
  await click('confirm')
  assert.ok((await voices()).every(v=>v.stop===0),'Reset must stop all tones')
  assert.deepEqual(errors,[])
 }finally{await page.close()}
}
