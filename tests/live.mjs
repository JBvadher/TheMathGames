import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
 const url='https://jbvadher.github.io/TheMathGames/'
 await page.goto(url,{waitUntil:'networkidle',timeout:60000})
 const tap=op=>page.locator('[data-do='+op+']').first().tap({timeout:8000})
 await tap('play');await tap('board')
 await page.getByRole('button',{name:/increase carriages/i}).tap({timeout:5000})
 await tap('check')
 assert.match(await page.textContent('main'),/Solved without a hint/)
 await tap('seatfirefly')
 assert.match(await page.textContent('.cabReply'),/headlight/)
 await tap('forward')
 assert.match(await page.textContent('main'),/Blink and miss it/i)
 await tap('map')
 assert.equal(await page.locator('.stop').count(),14)
 await tap('journal')
 assert.equal(await page.locator('[data-seat=firefly]').getAttribute('aria-pressed'),'true')
 await tap('back')
 await tap('bonuses')
 for(const id of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]){
  await tap('extra'+id)
  await page.waitForSelector('#extra button')
  assert.equal(await page.locator('#extra [data-do=retryExtra]').count(),0,'Could not load game '+id)
  await tap('return')
 }
 await tap('stations')
 await tap('station6');await tap('round2')
 await tap('hint');await page.locator('dialog [data-do=hint]').tap()
 await tap('demo');await tap('check');await tap('film6')
 await page.waitForSelector('#movie [data-transport]')
 await page.keyboard.press('Escape');await tap('map')
 await tap('station14');await tap('round2')
 assert.match(await page.textContent('main'),/Roll for moonlight/i)
 assert.deepEqual(errors,[])
 console.log('Live Chrome smoke test passed for '+url)
}finally{await browser.close()}
