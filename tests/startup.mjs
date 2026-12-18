// Optional local Chrome benchmark. Each run uses a clean browser context.
// Timings include the touch actions. These are observations, not test thresholds.
import {serve} from './serve.mjs'
import {chromium} from 'playwright'
const s=await serve()
let b
try{
 b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
 for(let i=0;i<3;i++){
  const p=await b.newPage({viewport:{width:320,height:650},hasTouch:true,reducedMotion:'reduce'})
  const url='http://127.0.0.1:'+s.address().port+'/TheMathGames/'
  const client=await p.context().newCDPSession(p)
  await client.send('Network.enable')
  await client.send('Network.emulateNetworkConditions',{offline:false,latency:90,downloadThroughput:240*1024,uploadThroughput:120*1024})
  let total=0
  p.on('request',()=>total++)
  await p.goto(url,{waitUntil:'domcontentloaded'})
  await p.locator('[data-do=play]').waitFor()
  const startButtonMs=await p.evaluate(()=>performance.now())
  await p.locator('[data-do=play]').tap()
  await p.locator('[data-do=board]').tap()
  const firstPuzzleMs=await p.evaluate(()=>performance.now())
  await p.waitForLoadState('networkidle')
  const sizes=await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>/\.(js|css)$/.test(r.name)).map(r=>r.decodedBodySize))
  console.log(JSON.stringify({startButtonMs,firstPuzzleMs,codeRequests:sizes.length,decodedCodeBytes:sizes.reduce((a,b)=>a+b,0),total}))
  await p.close()
 }
}finally{await b?.close();s.close()}
