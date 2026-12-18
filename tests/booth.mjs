import assert from 'node:assert/strict'

// Enumerate outcomes independently. Bits distinguish the two lamp positions.
const outcomes=[0,1,2,3]
const pair=n=>(n&2?'G':'R')+(n&1?'G':'R')
const greens=n=>(n>>1)+(n&1)
const events=[n=>n===1,n=>n===2,n=>n>=1,n=>n===3,n=>n<=2]
const winners=events.map(event=>outcomes.filter(n=>event(greens(n))).map(pair))
assert.deepEqual(winners.map(set=>set.length),[2,1,3,0,4])
assert.deepEqual(winners[0],['RG','GR'])
assert.deepEqual(outcomes.map(pair).filter(id=>!winners[2].includes(id)),['RR'])
assert.deepEqual(outcomes.map(pair).filter(id=>!winners[3].includes(id)),winners[4])

export async function testBooth(page,click,state,fits){
 const previous=page.viewportSize()
 const control=id=>page.locator('#extra [data-booth="'+id+'"]')
 const num=page.locator('#extra input[name="num"]')
 const den=page.locator('#extra input[name="den"]')
 const feedback=async label=>{
  const status=page.locator('#extra .booth-status')
  assert.ok(await status.isVisible()&&(await status.innerText()).trim(),'Explain '+label)
  await fits('Booth retry '+label)
 }
 const submit=async(n,d)=>{
  await num.fill(String(n))
  await den.fill(String(d))
  await den.press('Enter')
 }
 for(const keyboard of [false,true]){
  await page.setViewportSize(keyboard?{width:360,height:780}:{width:320,height:640})
  await click('extra14');await state('arcade')
  const choose=id=>keyboard?control(id).press('Enter'):control(id).tap()
  const retrySubset=async label=>{
   if(await control('check').isEnabled()){
    await choose('check')
    await feedback(label)
   }
   assert.ok(!await num.isVisible(),label+' should not unlock the fraction')
  }
  await fits('Booth opening')
  // Swap left and right to capture all four photos in two different orders.
  const [a,b]=keyboard?['left','right']:['right','left']
  await choose('snap')
  await choose(a);await choose('snap')
  await choose('snap');await feedback('duplicate photo')
  await choose(b);await choose('snap')
  assert.ok(await control('snap').isVisible(),'Three distinct photos cannot complete the strip')
  await choose(a);await choose('snap')
  await choose('groups');await feedback('three groups')
  await choose('pairs')
  for(const [i,set] of winners.entries()){
   await fits('Booth event '+i)
   if(!keyboard&&i===0){
    // Correct cardinality alone must not pass for exactly one green.
    await choose('RR');await choose('GG')
    await retrySubset('wrong pair identities')
    await choose('RR');await choose('GG')
   }
   if(!set.length){
    await retrySubset('empty selection')
    await choose('none')
   }else{
    for(const id of set)await choose(id)
   }
   await choose('check')
   assert.ok(await num.isVisible()&&await den.isVisible(),'Fraction for event '+i)
   if(!keyboard){
    // Include 0/0, which passes a naive cross-multiplication check.
    await submit(set.length,0)
    assert.ok(await den.isVisible()&&await den.isEditable(),'Reject zero denominator')
    const wrong=i===0?[1,3]:[outcomes.length-set.length,outcomes.length]
    await submit(...wrong)
    await feedback(i===0?'group denominator':'complement instead of event')
    assert.ok(await num.isEditable(),'Retry the fraction')
   }
   const divisor=keyboard?1:set.length===2?2:set.length%4===0?4:1
   await submit(set.length/divisor,outcomes.length/divisor)
   await fits('Booth probability '+i)
   await choose('next')
  }
  // Progress must never depend on a lucky batch, or even running one.
  assert.ok(await control('finish').isEnabled())
  if(!keyboard){
   let previousCounts=[0,0,0]
   for(const total of [20,40,60]){
    await choose('trial')
    const counts=(await page.locator('#extra .booth-counts b').allTextContents()).map(Number)
    assert.equal(counts.length,3)
    assert.ok(counts.every((value,index)=>Number.isInteger(value)&&value>=previousCounts[index]))
    assert.equal(counts.reduce((sum,n)=>sum+n,0),total)
    previousCounts=counts
    await fits('Booth trials '+total)
   }
  }
  await choose('finish')
  await state('badge');await click('return');await state('map')
 }
 await page.setViewportSize(previous)
}
