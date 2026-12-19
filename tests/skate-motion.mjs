import assert from 'node:assert/strict'
import {serve} from './serve.mjs'
import {chromium,webkit} from 'playwright'
const live=process.argv.includes('--live'), server=live?null:await serve(),url=live?'https://jbvadher.github.io/TheMathGames/':'http://127.0.0.1:'+server.address().port+'/TheMathGames/'
try{
for(const engine of [chromium,webkit]){
 const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
 try{
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'no-preference'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(13000)
 await p.goto(url)
 const tap=op=>p.locator('[data-do="'+op+'"]:visible').last().tap()
 const sk=id=>p.locator('[data-sk="'+id+'"]').tap()
 const get=sel=>p.locator(sel).getAttribute('transform')
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('moonlight-express-v1')))
 for(const op of ['map','station2','round0','hint','hint','demo','check','side19'])await tap(op)
 await sk('xLess');await sk('xLess')
 await p.waitForTimeout(430)
 assert.equal(await get('.skDuck'),(await get('.skLaser')).replace('translate(0 ','translate(150 '))
 await sk('tag');await p.locator('.skSlider').fill('4');await sk('tag')
 await sk('next');await sk('pick1')
 await p.waitForTimeout(950)
 assert.equal(await p.locator('.skDouble').count(),1)
 await sk('next');await sk('pick0')
 await p.waitForTimeout(950)
 assert.equal(await p.locator('.skContact').count(),0)
 await sk('next')
 for(const op of ['mLess','hLess'])for(let i=0;i<3;i++)await sk(op)
 await sk('check');await sk('finish');await tap('extra20')
 const shot=id=>p.locator('[data-jp="'+id+'"]').tap()
 await shot(-1);await shot(3);await shot('snap')
 await p.waitForFunction(()=>document.querySelector('.jumpDuck')?.getAttribute('transform')==='translate(264 180)')
 await shot('prank')
 await shot('help');await shot('help');await shot('roll')
 assert.equal(await p.locator('.jumpContact').count(),0)
 await shot('next')
 await shot(0);await shot(-2);await shot('snap');await shot('finish');await tap('return')
 assert.equal(await p.getAttribute('body','data-view'),'win')
 const page=(await saved()).pages[3]
 await p.reload()
 assert.deepEqual((await saved()).pages[3],page)
 assert.equal((await saved()).jumps,1)
 assert.ok((await saved()).badges.includes(20))
 assert.equal((await saved()).skates,1)
 assert.ok((await saved()).badges.includes(19))
 await tap('map');await tap('bonuses');await tap('extra19')
 assert.match(await p.innerText('.skRule'),/2\(x \+ 1\)/)
 assert.deepEqual(errors,[])
 console.log(engine.name(),url,'motion, manual rebuild from chapter, save, return and replay passed')
 }finally{await browser.close()}
}
}finally{server?.close()}
