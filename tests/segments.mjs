import assert from 'node:assert/strict'

const close=(value,target,tolerance=.000001)=>assert.ok(Math.abs(value-target)<tolerance,value+' differs from '+target)
const r=6,theta=Math.PI/3
const chord=2*r*Math.sin(theta/2),triangle=chord*Math.sqrt(r*r-chord*chord/4)/2
const minor=theta*r*r/2-triangle,major=Math.PI*r*r-minor
close(minor,6*Math.PI-9*Math.sqrt(3))
close(major,30*Math.PI+9*Math.sqrt(3))
close((2*Math.PI-theta)*r+chord,10*Math.PI+6)
close(theta*r+2*4+chord,2*Math.PI+14)

export async function testSegments(page,click,state,fits){
 const previous=page.viewportSize()
 await page.setViewportSize({width:320,height:715})
 await click('extra11');await state('arcade')
 const get=id=>page.locator('#extra [data-cut="'+id+'"]')
 const tap=id=>get(id).tap()
 const press=id=>get(id).press('Enter')
 const pathLength=id=>page.locator('#extra .cut-'+id).evaluate(path=>path.getTotalLength())
 const status=()=>page.textContent('#extra .cut-status')
 const retry=async pattern=>{
  assert.match(await status(),pattern)
  assert.equal(await get('next').count(),0)
  await fits('Mooncake retry')
 }
 const next=async()=>{
  await fits('Mooncake answer')
  await press('next')
  assert.ok(await page.locator('#extra h2').evaluate(h=>h===document.activeElement))
 }
 const pi=page.locator('#extra [name=pi]'),other=page.locator('#extra [name=other]')
 const answer=async(a,b)=>{
  await pi.fill(String(a));await other.fill(String(b));await other.press('Enter')
 }
 const geometry=async degrees=>{
  const scale=await pathLength('radii')/(2*r)
  close(await pathLength('chord')/scale,2*r*Math.sin(degrees*Math.PI/360),.005)
  close(await pathLength('long')/scale,r*(360-degrees)*Math.PI/180,.02)
  close(await pathLength('short')/scale,r*degrees*Math.PI/180,.02)
 }

 await geometry(120)
 await tap('90');await geometry(90);await tap('test');await retry(/longer/)
 await press('60');await geometry(60);await press('test')
 await next()

 // A sector also includes its triangle. Tap the cap in the drawing itself.
 const board=page.locator('#extra .cut-board svg')
 const bounds=await board.boundingBox()
 await board.tap({position:{x:bounds.width/2,y:bounds.height*32/232}})
 assert.equal(await get('cap').getAttribute('aria-pressed'),'true')
 await tap('triangle');await tap('test');await retry(/triangle/i)
 await press('triangle');await press('test')
 await answer('','?');await retry(/whole number/)
 await press('hint');await press('hint');assert.match(await status(),/3√3 cm/)
 await answer(6,9);await retry(/subtract/)
 await tap('sign')
 await answer(6,18);await retry(/equilateral/)
 await answer(6,9)
 await next()

 await tap('rest');await tap('test');await retry(/triangle/i)
 await tap('triangle');await tap('test')
 await tap('hint');assert.match(await status(),/36π/)
 await answer(36,9);await retry(/300/)
 await press('sign');await answer(30,9);await retry(/add/)
 await press('sign');await answer(30,9)
 await next()

 await geometry(60)
 await press('long');await press('radii');await press('test');await retry(/inside/)
 await press('radii');await press('chord');await press('test')
 await answer(10,12);await retry(/chord/)
 await answer(10,6)
 await next()

 const scale=await pathLength('base')/6
 close(await pathLength('short')/scale,theta*r,.01)
 close(await pathLength('sides')/scale,8)
 close(await pathLength('chord')/scale,6)
 for(const part of ['short','sides','chord','base','test'])await tap(part)
 await retry(/join/i)
 await tap('chord');await tap('test')
 await answer(2,20);await retry(/three straight/)
 await answer(2,14)
 await fits('Mooncake lunchbox')
 await tap('next');await state('badge');await click('return');await state('map')
 await page.setViewportSize(previous)
}
