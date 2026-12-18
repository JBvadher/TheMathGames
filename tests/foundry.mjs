import assert from 'node:assert/strict'

// Independently count cube and cuboid surface rectangles and use the full sphere
// to check the two half-sphere jobs. The cone's 3–4–5 cross-section has slant 5.
const sphere={volume:4*27/3,area:4*9}
const cube={block:8**3,area:6*8**2,disc:9,piece:sphere.volume/2,wall:sphere.area/2}
const cuboid={block:12*10*7,area:2*120+2*84+2*70,disc:16,piece:16*3/3,wall:4*5}
const orders=[{...cube,cut:true},{...cube,cut:false},{...cuboid,cut:true}]

export async function testFoundry(page,click,state,fits){
 const previous=page.viewportSize()
 await page.setViewportSize({width:320,height:670})
 await click('extra12');await state('arcade')
 const pick=id=>page.locator('#extra [data-fd="'+id+'"]')
 const field=id=>page.locator('#extra [name="'+id+'"]')
 const fill=async(id,n)=>field(id).fill(String(n))
 const press=id=>pick(id).press('Enter')
 const note=()=>page.textContent('.fd-note')
 const retry=async pattern=>{
  await press('check')
  assert.match(await note(),pattern)
  assert.equal(await pick('next').count(),0)
 }
 for(const [i,j] of orders.entries()){
  await fits('Foundry '+i)
  if(i){
   assert.ok(await page.locator('.fd h2').evaluate(h=>document.activeElement===h))
   await page.keyboard.press('Tab')
   assert.ok(await pick('cut').evaluate(b=>document.activeElement===b))
  }
  await retry(/tool/)
  if(i===0){
   await press('hint');await press('hint')
   assert.match(await note(),/18π/)
   await page.locator('.fd-model [data-fd-tap]').first().tap()
   assert.equal(await pick('cut').getAttribute('aria-pressed'),'true')
  }
  await pick(j.cut?'stack':'cut').tap()
  await retry(j.cut?/takes material/:/rises above/)
  await press(j.cut?'cut':'stack')
  // Inspect the actual cut. Check depth and plan radius in the two projections.
  const {y,radius}=await page.locator('.fd-model').evaluate(m=>{
   const arc=m.querySelector('[data-piece=curve]')
   return {y:arc.getPointAtLength(arc.getTotalLength()/2).y,radius:m.querySelector('[data-piece=opening]').r.baseVal.value}
  })
  assert.ok(Math.abs((y-74)/14-(j.cut?3:-3))<.01)
  assert.equal(radius,i===2?40:45)
  await fill('block',j.area)
  await retry(/Multiply/)
  await fill('block',j.block);await fill('piece',j.wall+1)
  await retry(i===2?/Cone volume/:/sphere/)
  await fill('piece',j.piece);await field('piece').press('Enter')
  assert.match(await note(),/Cast!/)
  await fits('Paint '+i)
  await fill('block',j.block);await retry(/six faces/)
  await fill('block',j.area);await retry(/pink disc/)
  if(i===1)await page.locator('.fd-model [data-fd-tap=disc]').tap()
  else await pick('disc').tap()
  await fill('disc',i===2?120:64);await retry(/Only the circular patch/)
  await fill('disc',j.disc);await retry(/brush/)
  if(i===1)await page.locator('.fd-model [data-fd-tap=curve]').tap()
  else await press('curve')
  if(i===2){
   await press('hint');await press('hint')
   assert.match(await note(),/548 cm²/)
  }
  await fill('curve',i===2?4*3:3*j.disc)
  await retry(i===2?/slant height/:/flat base/)
  await fill('curve',j.wall)
  assert.equal(await page.textContent('.fd-result'),j.area+' − '+j.disc+'π + '+j.wall+'π cm²')
  await press('check')
  const totals=await page.locator('.fd-work p').allTextContents()
  assert.deepEqual(totals,['Solid · '+j.block+(j.cut?' − ':' + ')+j.piece+'π cm³','Paint · '+j.area+' + '+(j.wall-j.disc)+'π cm²'])
  await fits('Foundry totals '+i)
  await press('next')
 }
 await state('badge');await click('return');await state('map')
 await page.setViewportSize(previous)
}
