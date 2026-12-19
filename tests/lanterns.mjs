import {routes} from '../lanterns.js'
import assert from 'node:assert/strict'
// Independent factorizations of the displayed polynomials.
const zeros=[[-2],[1],[],[-2,0,2],[-.5,2],[-.5,2]]
const check=[x=>x+2,x=>x*x-2*x+1,x=>x*x+1,x=>x*(x-2)*(x+2),x=>(2*x+1)*(2-x),x=>-2*(2*x+1)*(2-x)]
for(const [i,curve] of routes.entries()){
 const hits=[]
 for(let t=-96;t<=96;t++){
  const x=t/16
  assert.equal(curve.f(x),check[i](x)||0)
  if(curve.f(x)===0)hits.push(x)
 }
 assert.deepEqual(hits,zeros[i])
}
export async function testLanterns(page,click,state,fits){
 await page.setViewportSize({width:320,height:715})
 await click('extra2');await state('arcade')
 const pick=id=>page.locator('[data-lp="'+id+'"]')
 const tap=id=>pick(id).evaluate(b=>b.click())
 const slider=page.locator('.lp input')
 const move=x=>slider.evaluate((node,x)=>{node.value=x;node.dispatchEvent(new Event('input'))},x)
 await pick('mark').tap()
 await tap('test')
 assert.match(await page.textContent('.lp-tip'),/y-intercept/)
 const graph=page.locator('.lp-chart svg')
 const checkMoved=async()=>{
  assert.equal(await slider.inputValue(),'-2')
  assert.match(await page.textContent('.lp-val'),/y = 0/)
  assert.match(await page.textContent('.lp-tip'),/cursor moved/)
  assert.match(await page.textContent('.lp-selection'),/x = 0/)
  await tap('test')
  assert.match(await page.textContent('.lp-tip'),/y-intercept/)
 }
 await slider.fill('-2')
 await checkMoved()
 await graph.scrollIntoViewIfNeeded()
 const bounds=await graph.boundingBox()
 const target={x:bounds.width*84/368,y:bounds.height*115/252}
 await graph.tap({position:target})
 await checkMoved()
 const box=await graph.boundingBox()
 await page.mouse.move(box.x+box.width/2,box.y+target.y)
 await page.mouse.down()
 await page.mouse.move(box.x+target.x,box.y+target.y,{steps:4})
 await page.mouse.up()
 await checkMoved()
 await tap('clear')
 for(const [i,points] of zeros.entries()){
  await fits('Lantern patrol '+i)
  if(i===5)assert.match(await page.textContent('.lp-chart'),/Predict/)
  if(i===2){
   await tap('mark');await tap('test')
   assert.match(await page.textContent('.lp-tip'),/y-intercept/)
   await tap('mark')
  }
  for(const [j,x] of points.entries()){
   if(i===0){
    const graph=page.locator('.lp-chart svg')
    const box=await graph.boundingBox()
    await graph.tap({position:{x:box.width*84/368,y:box.height*115/252}})
    assert.equal(await slider.inputValue(),'-2')
   }else if(i===1){
    await slider.press('ArrowRight');await slider.press('ArrowRight')
    assert.equal(await slider.inputValue(),'1')
   }else await move(x)
   await tap('mark')
   if(i===3&&j===0){await tap('test');assert.match(await page.textContent('.lp-tip'),/remaining/)}
  }
  await tap('test')
  assert.equal(await page.locator('.lp-lantern').count(),points.length)
  if(i===4){
   const sum=page.locator('[name=sum]'),product=page.locator('[name=product]')
   await product.fill('1')
   for(const bad of ['3/0','1 1/0','1 -1/2','1½x','1 3/2','1.5 + 0']){
    await sum.fill(bad);await product.press('Enter')
    assert.match(await page.textContent('.lp-tip'),/sum format/)
   }
   await sum.fill('−1 1/2');await product.press('Enter')
   assert.match(await page.textContent('.lp-tip'),/first zero/)
   for(const good of ['3/2','1.5','1 1/2','1 2/4','1½']){
    await sum.fill(good)
    assert.match(await page.textContent('.lp-tip'),/mixed number/)
    await product.press('Enter')
    assert.match(await page.textContent('.lp-tip'),/negative number times/)
   }
   await product.fill('−1/0');await product.press('Enter')
   assert.match(await page.textContent('.lp-tip'),/product format/)
   await product.fill('−1')
   assert.match(await page.textContent('.lp-tip'),/mixed number/)
   await product.press('Enter')
   assert.match(await page.textContent('.lp-tip'),/1½/)
   await fits('Root arithmetic')
  }
  if(i===5)assert.match(await page.textContent('.lp-tip'),/nonzero constant/)
  await pick('next').press('Enter')
  if(i<zeros.length-1){
   const heading=page.locator('.lp h2.caps')
   assert.equal(await heading.textContent(),'Night watch '+(i+2)+' / '+routes.length+' · '+routes[i+1].title)
   assert.ok(await heading.evaluate(el=>{
    const box=el.getBoundingClientRect()
    return document.activeElement===el&&box.top>=0&&box.bottom<=innerHeight
   }),'Next route should focus its visible heading')
   await page.keyboard.press('Tab')
   assert.ok(await slider.evaluate(el=>document.activeElement===el),'Tab from the heading should reach the slider')
  }
 }
 await state('badge');await click('return')
 await page.setViewportSize({width:360,height:780})
}
