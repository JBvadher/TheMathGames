import assert from 'node:assert/strict'

// Keep the asset list independent of the loader. Ignore retry query strings
// when counting requests, since browsers can cache a failed module import.
const games=['siding','lanterns','junction','fountain','lift','proofs','starlight','sextant',
 'survey','harbour','segments','foundry','ledger','booth','signs','inspector','disco','encore','skate','jump','interlude']
const assets=new Set(games.flatMap(game=>[game+'.js',game+'.css']))
const file=url=>new URL(url).pathname.split('/').at(-1)

export async function testOptional(browser,url){
 const page=await browser.newPage({viewport:{width:320,height:715},hasTouch:true,reducedMotion:'reduce'})
 const errors=[],requests=[],blocked=[]
 let release
 const hold=new Promise(resolve=>{release=resolve})
 try{
  page.setDefaultTimeout(10000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',request=>{
   const path=file(request.url())
   if(assets.has(path))requests.push(path)
  })
  for(const path of ['booth.js','foundry.css']){
   await page.route('**/'+path+'*',async route=>{
    blocked.push(path)
    await route.abort('failed')
   },{times:1})
  }
  const tap=id=>page.locator('[data-do="'+id+'"]:visible').first().tap()
  const map=async()=>{
   assert.equal(await page.getAttribute('body','data-view'),'map')
   assert.ok(await page.locator('.detours').isVisible(),'Return should keep the bonus tab open')
   assert.equal(await page.locator('#extra').count(),0)
  }

  await page.route('**/story.js',route=>route.abort('failed'),{times:1})
  await page.goto(url)
  const recover=page.getByRole('link',{name:'Try again'})
  await recover.waitFor()
  assert.match(await page.innerText('#boardingStatus'),/connection/)
  await recover.tap()
  await page.locator('[data-do=play]').waitFor()
  assert.equal(await page.locator('.boarding').count(),0)
  assert.deepEqual(requests,[],'Bonus code or styles were requested on the home screen')
  await tap('map');await tap('station1');await tap('round0')
  await page.locator('#stage input[type=range]').first().press('ArrowRight')
  await tap('check')
  assert.equal(await page.getAttribute('body','data-view'),'win')
  assert.deepEqual(requests,[],'The main story should not need bonus assets')
  await tap('map');await tap('bonuses');await map()

  for(const [id,path,control] of [[14,'booth.js','data-booth'],[12,'foundry.css','data-fd']]){
   await tap('extra'+id)
   const retry=page.locator('#extra [data-do=retryExtra]')
   await retry.waitFor({state:'visible'})
   assert.equal(blocked.at(-1),path)
   const message=page.locator('#extra [role=status],#extra [role=alert],#extra [aria-live],#extra p').filter({hasText:/\S/}).first()
   assert.ok(await message.isVisible(),'Explain the unavailable game when '+path+' fails')
   await retry.press('Enter')
   await page.locator('#extra button['+control+']').first().waitFor({state:'visible'})
   assert.ok(requests.filter(f=>f===path).length>=2,'Retry should request '+path+' again')
   assert.equal(await retry.count(),0)
   if(path.endsWith('.css')){
    assert.ok(await page.evaluate(name=>Array.from(document.styleSheets).some(sheet=>
     sheet.href&&!sheet.disabled&&new URL(sheet.href).pathname.endsWith('/'+name)),path),
    'The recovered stylesheet should be applied')
   }
   await tap('return');await map()
  }
  assert.deepEqual(blocked,['booth.js','foundry.css'])

  // The player can leave a slow download. A late import must not mount on
  // the map or replace the player's selected tab with an error screen.
  await page.route('**/lanterns.js*',async route=>{
   await hold
   await route.continue()
  },{times:1})
  const [pending]=await Promise.all([page.waitForRequest('**/lanterns.js*'),tap('extra2')])
  await tap('return');await map()
  release()
  const response=await pending.response()
  assert.ok(response?.ok(),'The delayed module should eventually load')
  await response.finished()
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  await map()
  await tap('extra2')
  await page.locator('#extra button[data-lp]').first().waitFor({state:'visible'})
  await tap('return');await map()
  // Replay the story scene from its earned clue. Fail the optional film once.
  await page.route('**/interlude.js*',route=>route.abort('failed'),{times:1})
  await tap('stations');await tap('station6');await tap('round2')
  await tap('hint');await page.locator('dialog [data-do=hint]').tap()
  await tap('demo');await tap('check');await tap('film6')
  await page.locator('#movie [data-do=film6]').tap()
  await page.locator('#movie .br-film').waitFor()
  await page.keyboard.press('Escape')
  assert.equal(await page.getAttribute('body','data-view'),'win')
  await tap('forward')
  assert.equal(await page.getAttribute('body','data-view'),'play')
  assert.deepEqual(errors,[])
 }finally{
  release()
  await page.close()
 }
}
