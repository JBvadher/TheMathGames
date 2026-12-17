import assert from 'node:assert/strict'
export async function testFountain(page,click,state,fits){
 await page.setViewportSize({width:320,height:720})
 await click('extra4');await state('arcade')
 const pick=id=>page.locator('[data-fn="'+id+'"]')
 const tap=id=>pick(id).evaluate(el=>el.click())
 const note=()=>page.textContent('.fn-note')
 await fits('Build a quadratic from measurements')
 await pick('tile2').tap();await tap('tile0');await tap('tile3');await tap('check')
 assert.match(await note(),/distances/)
 await tap('undo');await tap('tile1');await tap('check')
 await tap('op0');await tap('check')
 assert.match(await note(),/both terms/)
 await tap('op2');await tap('check')
 const input=page.locator('#fn-d')
 for(const [h,d,roots] of [[6,16,[1,3]],[8,0,[2]],[10,-16,[]],[4,32,[2-Math.SQRT2,2+Math.SQRT2]]]){
  assert.match(await page.textContent('.fn-equation'),new RegExp('2x² − 8x \\+ '+h+' = 0'))
  assert.ok(await page.locator('.fn-spray').count()===0)
  await input.fill('1');await tap('check')
  assert.match(await note(),/Check D/)
  await input.fill(String(Math.abs(d)))
  if(d<0)await tap('flip')
  await tap('op'+((roots.length+1)%3));await tap('check')
  assert.match(await note(),/D is correct/)
  await tap('op'+roots.length);await tap('check')
  if(roots.length===2){
   const goal=h===6?1:2
   for(let i=0;i<=4;i++)if(i!==goal){
    await tap('op'+i);await tap('check')
    assert.match(await note(),new RegExp('reaches '+(8-2*i)+' m'))
   }
   await pick('op'+goal).press('Enter')
   const markers=await page.locator('.fn-bell').evaluateAll(nodes=>nodes.map(n=>n.parentNode.transform.baseVal.getItem(0).matrix.e))
   for(const [i,root] of roots.entries())assert.ok(Math.abs((markers[i]-55)/62-root)<1e-5)
   await tap('check')
  }
  if(h===4){
   await tap('check');assert.match(await note(),/closed half/)
   await tap('move');await tap('check')
   roots.shift()
  }
  await fits('Fountain cue '+h)
  const bells=await page.locator('.fn-bell').evaluateAll(nodes=>nodes.map(n=>n.parentNode.transform.baseVal.getItem(0).matrix.e))
  assert.equal(bells.length,roots.length)
  for(const [i,pos] of bells.entries()){
   const x=(pos-55)/62
   assert.ok(Math.abs(x-roots[i])<1e-5)
   assert.ok(Math.abs(8-2*(x-2)**2-h)<1e-4)
  }
  if(h===4)assert.match(await page.textContent('.fn-ask'),/2 ± √2/)
  await tap('next')
 }
 await state('badge');await click('return')
 await page.setViewportSize({width:360,height:780})
}
