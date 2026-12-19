import {serve} from './serve.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const live=process.argv.includes('--live')
const server=live?null:await serve()
let browser
try{
 const url=live?'https://jbvadher.github.io/TheMathGames/':'http://127.0.0.1:'+server.address().port+'/TheMathGames/'
 browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
 const page=await browser.newPage()
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000})
 const result=await page.evaluate(async()=>{
  const clips=['intro','ending',...Array.from({length:9},(_,i)=>'jump-'+i),'lab-6','lab-7','lab-8',...Array.from({length:7},(_,i)=>'skate-'+i),'lab-3','lab-4','lab-5',...Array.from({length:5},(_,i)=>'encore-'+i),'disco-0','disco-1','disco-2','disco-3',...[0,4].flatMap(i=>[0,1,2].map(j=>'practice-duck-'+i+'-'+j)),...Array.from({length:5},(_,i)=>'practice-'+i),...Array.from({length:42},(_,i)=>['story-'+i,'guide-'+i,'maths-'+i,'basics-'+i,'deeper-'+i]).flat()]
  const context=new OfflineAudioContext(1,1,24000)
  let seconds=0
  const pending=[...clips]
  async function decode(){
   while(pending.length){
    const file=pending.pop()
    const response=await fetch('assets/voice/'+file+'.mp3')
    if(!response.ok)throw Error(file+' '+response.status)
    const buffer=await context.decodeAudioData(await response.arrayBuffer())
    const samples=buffer.getChannelData(0)
    if(buffer.duration<2||buffer.duration>40||!samples.some(x=>Math.abs(x)>.1))throw Error('Check clip '+file)
    seconds+=buffer.duration
   }
  }
  await Promise.all(Array.from({length:4},decode))
  return {count:clips.length,seconds:Math.round(seconds)}
 })
 assert.equal(result.count,254)
 console.log('Decoded',result,url)
}finally{await browser?.close();server?.close()}
