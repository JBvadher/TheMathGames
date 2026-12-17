import assert from 'node:assert/strict'

// An AP lies on a straight line between its endpoints, even when horizontal.
const regular=xs=>xs.every((x,i)=>(x-xs[0])*(xs.length-1)===i*(xs.at(-1)-xs[0]))
const readings=[28,24,20,15,12],repairs=[]
for(const [i,x] of readings.entries())for(let y=0;y<=28;y++){
 const xs=readings.slice()
 xs[i]=y
 if(regular(xs))repairs.push([i+1,y-x])
}
assert.deepEqual(repairs,[[4,1]])

// Walk one descent at a time to independently enumerate all possible releases.
const descent=[]
for(let floor=28;floor>=0;floor-=4)descent.push(floor)
const matches=(xs,target)=>xs.flatMap((x,i)=>x===target?[i+1]:[])
const across=descent.findIndex((x,i)=>x>9&&descent[i+1]<9)
const bracket=[across+1,across+2]
assert.deepEqual(matches(descent,8),[6])
assert.deepEqual(matches(descent,9),[])
assert.deepEqual(bracket,[5,6])
const parked=[8,8,8,8],alternating=[8,5,8,5]
assert.ok(regular(parked)&&!regular(alternating))

export async function testLift(page,click,state,fits){
 const previous=page.viewportSize()
 await page.setViewportSize({width:320,height:715})
 await click('extra5');await state('arcade')
 const pick=id=>page.locator('#extra [data-lift="'+id+'"]')
 const tap=id=>pick(id).tap()
 const status=()=>page.textContent('#extra .lift-status')
 const retry=async()=>{
  assert.ok((await status()).trim(),'A retry needs feedback')
  assert.ok(!await pick('next').isVisible()||await pick('next').isDisabled(),'A wrong answer unlocked Next')
 }
 const classify=xs=>regular(xs)?'regular':'irregular'
 const finish=async label=>{await fits('Lift '+label);await tap('next')}

 // A matching first and second drop is insufficient. Repair one floor by one unit.
 await tap('regular');await retry()
 await pick(classify(readings)).press('Enter')
 const [[stop,delta]]=repairs
 await tap('floor'+stop)
 await tap('minus');await tap('test');await retry()
 for(let i=0;i<1+delta;i++)await tap('plus')
 await tap('test');await finish('repair')

 // Five jumps land at stop six. A wrong selection stays marked until toggled off.
 await tap('stop5');await tap('test');await retry()
 assert.match(await status(),/\b12\b/)
 await tap('stop5')
 for(const n of matches(descent,8))await pick('stop'+n).press('Space')
 await tap('test');await finish('negative step')

 // Rounding a fractional stop number cannot give an exact match.
 await tap('stop6');await tap('test');await retry()
 assert.match(await status(),/\b8\b/)
 await tap('stop6')
 await tap('test')
 await tap('stop'+bracket[1]);await tap('test');await retry()
 await tap('stop'+bracket[0]);await tap('test')
 await finish('between stops')

 // With zero change, every stop is a match. A lone correct stop is incomplete.
 const [first,...rest]=matches(parked,8)
 await tap('stop'+first);await tap('test');await retry()
 for(const n of rest)await tap('stop'+n)
 await tap('test');await finish('zero step')

 // Equal jump sizes in opposite directions do not make an AP.
 await tap('regular');await retry()
 await tap(classify(alternating));await finish('signed differences')
 await state('badge');await click('return');await state('map')

 // Run a second delivery with keyboard controls and inspect the actual shaft.
 await page.setViewportSize({width:320,height:568})
 await click('stations');await click('station5');await click('side5')
 const enter=async(...actions)=>{for(const a of actions)await pick(a).press('Enter')}
 const trip=async first=>{
  await enter('next')
  assert.ok(await page.locator('.lift h2').evaluate(h=>{
   const rect=h.getBoundingClientRect()
   return document.activeElement===h&&rect.top>=0&&rect.bottom<=innerHeight
  }))
  await page.keyboard.press('Tab')
  assert.ok(await pick(first).evaluate(b=>document.activeElement===b))
 }
 await enter('irregular','floor1','minus','floor4')
 assert.equal(await pick('floor1').textContent(),'28')
 await enter('plus','test')
 await trip('stop1')
 for(const n of [1,2,3,4,5,7,8,6]){
  await enter('stop'+n,'test')
  const position=await page.locator('.lift-car').evaluate(g=>g.getCTM().f/g.getCTM().d)
  assert.ok(Math.abs((180-position)/5-descent[n-1])<1e-6)
  if(n!==6){await retry();await enter('stop'+n)}
 }
 await trip('stop1')
 await enter('test','stop5','stop6','test')
 await trip('stop1')
 await enter('stop4','stop3','stop2','stop1','test')
 await trip('regular')
 await enter('irregular','next')
 await state('badge');await click('return');await click('close');await click('bonuses')
 await page.setViewportSize(previous)
}
