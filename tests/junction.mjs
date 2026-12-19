import assert from 'node:assert/strict'
import {relation} from '../junction.js'

// Independent oracle: two lattice points from the first line and evaluate
// the second equation along their direction. No division by a zero coefficient.
const families=[[1,0,2],[0,1,-1],[1,1,1],[1,-1,1],[1,2,3],[-1,2,-3]]
for(const l of families){
 const points=[]
 for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)if(l[0]*x+l[1]*y===l[2])points.push([x,y])
 assert.ok(points.length>=2)
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a||b)for(let c=-6;c<=6;c++){
  const [v,w]=points.map(([x,y])=>a*x+b*y)
  assert.equal(relation(l,[a,b,c]),v!==w?'one':v===c?'all':'none')
 }
}

export async function testJunction(page,click,state,fits){
 await click('extra3')
 const find=id=>page.locator('[data-jn='+id+']')
 const hit=id=>find(id).evaluate(e=>e.click())
 const point=(x,y)=>page.locator('[data-point="'+((3-y)*7+x+3)+'"]')
 const pin=(x,y)=>point(x,y).evaluate(e=>e.click())
 const note=()=>page.textContent('.jn-status')
 await page.setViewportSize({width:320,height:700})
 await fits('Rail chart')
 await point(0,0).tap()
 assert.match(await note(),/gives 0/)
 await page.keyboard.press('ArrowRight')
 await page.keyboard.press('ArrowRight')
 await page.keyboard.press('Enter')
 assert.match(await note(),/fits/)
 await point(2,0).tap()
 assert.match(await note(),/second point/)
 await hit('hint')
 assert.match(await note(),/Keep \(2, 0\).*Try \(2, 1\) for gold/)
 await point(2,1).tap()
 await hit('hint')
 assert.match(await note(),/Try \(0, 1\) for teal/)
 await hit('undo');await pin(2,2)
 await pin(-2,1);await pin(3,1)
 await hit('none');await hit('one');await hit('next')
 for(const [pins,answer] of [
  [[[1,0],[0,1],[1,1],[2,0]],'none'],
  [[[0,-1],[1,0],[1,0],[0,-1]],'all']
 ]){
  for(const [i,p] of pins.entries()){
   await hit('hint')
   const hint=(await note()).replaceAll('−','-')
   const match=hint.match(/Try \((-?\d+), (-?\d+)\) for (gold|teal)/)
   assert.ok(match,hint)
   const x=+match[1],y=+match[2]
   assert.equal(match[3],i<2?'gold':'teal')
   if(i%2)assert.notDeepEqual([x,y],pins[i-1])
   if(answer==='none')assert.equal(x+y,i<2?1:2)
   else assert.equal(x-y,1)
   await pin(...p)
  }
  await hit('one')
  assert.match(await note(),answer==='none'?/Divide/:/same pins/)
  await hit(answer);await hit('next')
 }
 for(const [round,commands] of [['more','more','more'],['less'],['more']].entries()){
  await hit('check')
  assert.match(await note(),/That choice/)
  const probes=await page.evaluate(()=>{
   const get=selector=>document.querySelector(selector)
   const press=id=>get('[data-jn='+id+']').click()
   const current=()=>Number(get('.jn-dial b').textContent.split(' = ')[1].replace('−','-'))
   const start=current()
   const rows=[]
   while(current()>-6)press('less')
   for(let k=-6;k<=6;k++){
    if(k>-6)press('more')
    const cleared=get('.jn-status').textContent
    press('hint')
    rows.push([current(),cleared,get('.jn-status').textContent])
   }
   while(current()>start)press('less')
   return rows
  })
  for(const [k,cleared,clue] of probes){
   assert.match(cleared,/hidden/)
   const correct=[k/2===3,k/2!==2,k!==2][round]
   assert.equal(clue.includes('Keep this k'),correct,clue)
   if(correct)assert.doesNotMatch(clue,/Change k|Move it away/)
   if(round===1)assert.ok(clue.replaceAll('−','-').includes(' = '+k/2+'.'),clue)
  }
  for(const id of commands)await hit(id)
  await hit('hint')
  assert.match(await note(),/Keep this k/)
  await hit('check')
  if(round===2)assert.match(await note(),/x = 2 and y = 2 − x = 0/)
  await fits('Rail dispatch')
  await hit('next')
 }
 await state('badge')
 await click('return')
 await page.setViewportSize({width:360,height:780})
}
