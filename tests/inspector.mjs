import {bundle} from '../inspector.js'
import assert from 'node:assert/strict'
// Compute the answers from each ticket's public text. The HCF/LCM checks
// enumerate solutions instead of using the Euclidean algorithm.
function solve(q){
 const n=q.question.match(/\d+/g).map(Number)
 const [x,y,z]=n
 switch(q.id){
  case 'cargo0':return Array.from({length:x},(_,i)=>x-i).find(t=>x%t===0&&y%t===0)
  case 'cargo1':for(let t=1;t<=x*y;t++)if(t%x===0&&t%y===0)return t;break
  case 'lamps0':case 'lamps1':{
   const parts=Array.from({length:z},(_,i)=>x-i*y)
   assert.ok(parts.every(t=>t>0))
   return q.id==='lamps0'?parts.at(-1):parts.reduce((s,v)=>s+v)
  }
  case 'trim0':return (2*x*22/7)/4
  case 'trim1':return x*(2+11/7)
  case 'raffle0':return x*100/y
  case 'raffle1':return (x-y)*100/x
 }
 throw Error(q.question)
}
for(let v=0;v<4;v++){
 const cards=bundle(v)
 assert.equal(new Set(cards.map(q=>q.id)).size,8)
 for(const [i,q] of cards.entries()){
  assert.ok(Math.abs(solve(q)-q.answer)<1e-8,q.title)
  const other=cards.findIndex(c=>c!==q&&c.chapter===q.chapter)
  assert.ok(Math.abs(i-other)>=3)
  assert.deepEqual(q.describe,cards[other].describe)
  assert.notEqual(q.answer,cards[other].answer)
 }
}
export async function testInspection(page,click,state,fits){
 await click('extra16')
 const pick=id=>page.locator('[data-tk="'+id+'"]').evaluate(el=>el.click())
 const input=page.locator('#tk-value')
 await page.setViewportSize({width:320,height:740})
 for(let v=0;v<2;v++){
  for(const [i,q] of bundle(v).entries()){
   assert.equal(await page.textContent('.tk-paper h2'),q.title)
   if(!i&&!v)await pick(1-q.method)
   if(i===1&&!v)await pick('hint')
   await pick(q.method)
   if(i===2&&!v)await pick('example')
   if(i===0&&!v){
    await input.fill('36');await input.press('Enter')
    assert.match(await page.textContent('.tk-message'),/cycles meet/)
   }
   if(i===3&&!v){
    await input.fill('1e0');await input.press('Enter')
    assert.match(await page.textContent('.tk-message'),/number/)
    await input.fill('0');await input.press('Enter')
    assert.ok(await page.textContent('.tk-message'))
   }
   await input.fill(String(solve(q)))
   await input.press('Enter')
   await fits(q.title)
   await pick('next')
  }
  await state('badge')
  assert.match(await page.textContent('main'),v?/8\/8 this trip/:/4\/8 this trip/)
  if(!v)await click('again')
 }
 await click('return')
 await page.setViewportSize({width:360,height:780})
}
