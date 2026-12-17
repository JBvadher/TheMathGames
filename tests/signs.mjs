import assert from 'node:assert/strict'
import {fit,jobs,corners} from '../signs.js'

// Targets and possible lengths derived from the stated pairs, independently
// of the fitter. In particular, test the tempting 6, 8, 9 near miss.
const answers=[10,65,60,7,6]
const stamps=['SSS','AA','SAS','SSS','SAS']
for(const [index,job] of jobs.entries()){
 assert.equal(job.kind,stamps[index])
 assert.equal(fit(job,job.piece[job.slot]),false)
 for(let n=job.range[0];n<=job.range[1];n+=job.step||1){
  assert.equal(fit(job,n),n===answers[index],job.name+' at '+n)
  const v=job.piece.slice();v[job.slot]=n
  const [a,b,c]=corners(job.kind,v)
  const len=([x,y],[X,Y])=>Math.hypot(X-x,Y-y)
  const angle=([x,y],[s,t],[X,Y])=>Math.acos(((x-s)*(X-s)+(y-t)*(Y-t))/(len([x,y],[s,t])*len([X,Y],[s,t])))*180/Math.PI
  const actual=job.kind==='SSS'?[len(a,b),len(a,c),len(b,c)]:
    job.kind==='AA'?[angle(b,a,c),angle(a,b,c),len(a,b)]:[len(a,b),len(a,c),angle(b,a,c)]
  for(let k=0;k<3;k++)assert.ok(Math.abs(actual[k]-v[k])<1e-6)
 }
}
export async function testSigns(page,click,state,fits){
 await click('stations');await click('station6')
 assert.equal(await page.locator('dialog [data-do=side6]').count(),1)
 await click('side15');await state('arcade')
 await click('return');await click('close');await click('bonuses')
 await click('extra15')
 await state('arcade')
 await page.setViewportSize({width:320,height:740})
 const ctl=op=>page.locator('[data-sign="'+op+'"]')
 const select=op=>ctl(op).evaluate(e=>e.click())
 for(const [i,delta] of [1,3,-5,1,-2].entries()){
  const rule=stamps[i]
  await select(rule)
  assert.match(await page.textContent('.sg-note'),/shapes still differ/)
  if(i>0)await select('turn')
  if(i===0)await ctl('plus').tap()
  else for(let n=0;n<Math.abs(delta);n++)await select(delta>0?'plus':'minus')
  await select(rule==='AA'?'SSS':'AA')
  assert.match(await page.textContent('.sg-note'),/sign fits/)
  await ctl(rule).press('Enter')
  await fits('Sign number '+(i+1))
  await select('next')
 }
 await state('badge')
 await click('return')
 await page.setViewportSize({width:360,height:780})
}
