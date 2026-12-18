import assert from 'node:assert/strict'

// Independently reconstruct the four surveys from the observations, in metres.
const radians=degrees=>degrees*Math.PI/180
const angle=(dx,rise)=>Math.atan2(rise,Math.abs(dx))*180/Math.PI
const close=(a,b,tolerance=1e-9)=>assert.ok(Math.abs(a-b)<tolerance,a+' should be close to '+b)
const run=(h,degrees)=>h/Math.tan(radians(degrees))
const drop=14-2,hat=run(drop,60)
close(hat,4*Math.sqrt(3));close(hat,12/Math.sqrt(3))
const lookout=7*Math.sqrt(3),far=run(lookout,30),near=run(lookout,60)
close(far,21);close(near,7);close(far-near,14)
// The two rising lines intersect when x tan 30° = (24 − x) tan 60°.
const left=24*Math.tan(radians(60))/(Math.tan(radians(30))+Math.tan(radians(60)))
const mast=left*Math.tan(radians(30))
close(left,18);close(mast,6*Math.sqrt(3))
const slant=10*Math.sqrt(2),red=slant*Math.cos(radians(45)),height=slant*Math.sin(radians(45))
const blue=run(height,30)
close(red,10);close(blue,10*Math.sqrt(3));close(blue-red,10*(Math.sqrt(3)-1))
// Signed vectors from observer to target. The third order looks UP from both ends.
const rays=[
 [[hat,-drop]],
 [[-far,-lookout],[-near,-lookout]],
 [[left,mast],[left-24,mast]],
 [[red,-height],[blue,-height]]
]
async function checkDrawing(page,order){
 const lines=await page.locator('#extra line.survey-ray').evaluateAll(nodes=>nodes.map(line=>{
  const matrix=line.getScreenCTM()
  const start=new DOMPoint(line.x1.baseVal.value,line.y1.baseVal.value).matrixTransform(matrix)
  const end=new DOMPoint(line.x2.baseVal.value,line.y2.baseVal.value).matrixTransform(matrix)
  return [end.x-start.x,start.y-end.y]
 }))
 const byAngle=([x,y],[X,Y])=>angle(x,y)-angle(X,Y)
 const expected=rays[order-1].slice().sort(byAngle)
 assert.equal(lines.length,expected.length,'Sight line count for survey '+order)
 lines.sort(byAngle)
 const scale=lines[0][1]/expected[0][1]
 assert.ok(scale>0,'Check elevation versus depression')
 for(const [i,[dx,rise]] of lines.entries()){
  const [run,vertical]=expected[i]
  close(angle(dx,rise),angle(run,vertical),0.25)
  close(dx,scale*run,1)
  close(rise,scale*vertical,1)
 }
}

export async function testSurvey(page,click,state,fits){
 const previous=page.viewportSize()
 const control=op=>page.locator('#extra [data-survey="'+op+'"]')
 const option=text=>page.locator('#extra .survey-options').getByText(text,{exact:true})
 for(const alternate of [false,true]){
  await page.setViewportSize(alternate?{width:360,height:780}:{width:320,height:715})
  await click('extra9');await state('arcade')
  const activate=button=>alternate?button.press('Enter'):button.tap()
  const choose=async text=>{await activate(option(text));await activate(control('check'))}
  const retry=async()=>{
   assert.ok((await page.textContent('#extra .survey-status')).trim(),'Explain the wrong construction')
   assert.ok(!await control('next').isVisible()||await control('next').isDisabled())
   await fits('Survey feedback')
  }
  const finish=async order=>{
   await checkDrawing(page,order)
   await fits('Survey '+order)
   await activate(control('next'))
  }
  if(!alternate){await activate(control('vertical'));await retry()}
  await activate(control('horizontal'))
  await choose('12');await choose(alternate?'12/√3':'4√3')
  await finish(1)
  await choose('21');await choose('7')
  if(!alternate){await choose('28');await retry()}
  await choose('14');await finish(2)
  await choose('18');await choose('6√3');await finish(3)
  if(!alternate){await choose('10√2');await retry()}
  await choose('10');await choose('10√3')
  await choose(alternate?'10(√3 − 1)':'10√3 − 10')
  await finish(4)
  await state('badge');await click('return');await state('map')
 }
 // Drive every movable handle from the diagram, including the two vertical ones.
 await page.setViewportSize({width:320,height:568})
 await click('stations');await click('station9');await click('side9')
 await control('horizontal').tap()
 const drag=async(u,v,label)=>{
  const svg=page.locator('.survey svg')
  await svg.scrollIntoViewIfNeeded()
  const rect=await svg.boundingBox()
  const grip=await page.locator('.survey-ring').boundingBox()
  await page.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2)
  await page.mouse.down()
  await page.mouse.move(rect.x+rect.width*u/360,rect.y+rect.height*v/236,{steps:6})
  await page.mouse.up()
  assert.equal(await page.locator('.survey-options [aria-pressed=true]').textContent(),label)
  await control('check').press('Enter')
 }
 await drag(52,180,'14')
 assert.match(await page.textContent('.survey-status'),/2 m/)
 await drag(52,160,'12')
 await drag(52+10*hat,180,'4√3')
 await control('next').press('Enter')
 await drag(260-10*far,180,'21')
 await drag(260-10*near,180,'7')
 await drag(260-10*near,219,'14')
 await control('next').press('Enter')
 await drag(36+12*left,180,'18')
 await drag(36+12*left,180-12*mast,'6√3')
 await control('next').press('Enter')
 await drag(32+8*red,180,'10')
 await drag(32+8*blue,180,'10√3')
 await drag(32+8*blue,219,'10(√3 − 1)')
 await checkDrawing(page,4)
 await control('next').press('Enter')
 await state('badge');await click('return');await click('close');await click('bonuses')
 await page.setViewportSize(previous)
}
