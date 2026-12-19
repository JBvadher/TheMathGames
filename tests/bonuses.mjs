import {testJump} from './jump.mjs'
import {testSkate} from './skate.mjs'
import {testEncore} from './encore.mjs'
import {testDisco} from './disco.mjs'
import {testFoundry} from './foundry.mjs'
import {testBooth} from './booth.mjs'
import {testSegments} from './segments.mjs'
import {testHarbour} from './harbour.mjs'
import {testSurvey} from './survey.mjs'
import {testLanterns} from './lanterns.mjs'
import {testLift} from './lift.mjs'
import {testFountain} from './fountain.mjs'
import {testInspection} from './inspector.mjs'
import {testSigns} from './signs.mjs'
import {testJunction} from './junction.mjs'
import assert from 'node:assert/strict'
export async function bonuses(page,click,state,fits){
 const choose=async(type,id)=>page.locator('[data-'+type+'="'+id+'"]').evaluate(el=>el.click())
 const pf=id=>choose('pf',id),fact=id=>choose('fact',id)
 await click('extra6')
 await fact('drop')
 assert.match(await page.textContent('.pf-status'),/squared/)
 await fact('even')
 assert.match(await page.textContent('.pf-status'),/missing/)
 for(const order of [['square','even','replace','clash'],['right','equal','left','ratio'],['radii','closest','normal','congruent','twins'],['isolate','square3','factor','insert','impossible']]){
  await fits('Proof')
  await fact(order[0]);await pf('undo')
  if(order[0]==='isolate'){
   for(const id of ['sign','square3','factor','insert','impossible'])await fact(id)
   await pf('check');assert.match(await page.textContent('.pf-status'),/line 1/)
  }
  for(const id of order)await fact(id)
  if(order[0]==='isolate')await pf('check')
  await pf('next')
 }
 await state('badge');await click('return')
 await click('extra8')
 const sx=id=>choose('sx',id)
 await sx('run');await sx('beam')
 assert.match(await page.textContent('.sx-status'),/rise over beam/)
 const pairs=[['rise','beam'],['run','beam'],['rise','run'],['run','rise'],['beam','run'],['beam','rise']]
 for(const deg of [45,30,60,0,90]){
  const theta=deg*Math.PI/180
  const lengths={rise:Math.sin(theta),run:Math.cos(theta),beam:1}
  for(const [a,b] of pairs){
   if(Math.abs(lengths[b])<1e-8)await sx('undefined')
   else{await sx(a);await sx(b)}
  }
  const displayed=await page.locator('.sx-grid b').allTextContents()
  for(const [k,[a,b]] of pairs.entries()){
   if(Math.abs(lengths[b])<1e-8)assert.equal(displayed[k],'undefined')
   else{
    const parts=displayed[k].split('/').map(v=>v[0]==='√'?Math.sqrt(Number(v.slice(1))):Number(v))
    assert.ok(Math.abs(parts[0]/(parts[1]??1)-lengths[a]/lengths[b])<1e-8,'wrong ratio for '+deg+' degrees')
   }
  }
  await fits('Signal school')
  await sx('next')
 }
 for(const side of ['beam','run','rise']){await sx(side);await sx('next')}
 await state('badge');await click('return')
 await click('extra13')
 const ld=id=>choose('ld',id)
 await ld('tile10');await ld('check')
 assert.match(await page.textContent('.ld-status'),/midpoint is 15/)
 for(const [a,h] of [[0,1],[25,1],[25,10],[35,10]]){
  for(const mid of [15,25,35])await ld('tile'+(mid-a)/h)
  await fits('Delay bureau')
  await page.locator('.ld input').fill('25')
  await ld('check')
  assert.match(await page.textContent('.ld-status'),/Work out/)
  await page.locator('.ld input').fill('26')
  await page.locator('.ld input').press('Enter')
  await ld('next')
 }
 await state('badge');await click('return')
 await testJunction(page,click,state,fits)
 await testSigns(page,click,state,fits)
 await testInspection(page,click,state,fits)
 await testFountain(page,click,state,fits)
 await testLanterns(page,click,state,fits)
 await testLift(page,click,state,fits)
 await testSurvey(page,click,state,fits)
 await testHarbour(page,click,state,fits)
 await testSegments(page,click,state,fits)
 await testFoundry(page,click,state,fits)
 await testBooth(page,click,state,fits)
 await testDisco(page,click,state,fits)
 await testEncore(page,click,state,fits)
 await testSkate(page,click,state,fits)
 await testJump(page,click,state,fits)
 const count=await page.locator('.detour').count()
 assert.equal(count,20)
 assert.match(await page.textContent('[data-do=bonuses]'),new RegExp(count+'/'+count+'$'))
 await page.reload()
 await page.waitForSelector('[data-do=map]')
 await click('map')
 assert.match(await page.textContent('[data-do=bonuses]'),new RegExp(count+'/'+count+'$'))
}
