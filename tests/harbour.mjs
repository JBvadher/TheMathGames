import assert from 'node:assert/strict'

// Closed-form coordinates from the radius-12 lake and right-angled triangles.
// Only the magnitude of y is listed. Each valid pair needs both signs.
const fixtures=new Map([
 [15, [48/5,36/5,9]],
 [-20,[-36/5,48/5,16]],
 [-15,[-48/5,36/5,9]]
])
const radius=12
const cableLength=d=>Math.sqrt(d*d-radius*radius)
const close=(actual,expected,label,tol=.05)=>
 assert.ok(Math.abs(actual-expected)<tol,label+' measured '+actual+', expected '+expected)

async function checkCables(page,d){
 const [x,y,length]=fixtures.get(d)
 assert.equal(length,cableLength(d))
 const cables=await page.locator('#extra circle.hb-lake').evaluate(lake=>{
  // Use the painted geometry so a flipped post or a stretched circle also fails.
  const m=lake.getScreenCTM()
  const cx=lake.cx.baseVal.value,cy=lake.cy.baseVal.value
  const origin=new DOMPoint(cx,cy).matrixTransform(m)
  const scale=Math.hypot(m.a,m.b)*lake.r.baseVal.value/12
  if(!(scale>0)||Math.abs(Math.hypot(m.c,m.d)-Math.hypot(m.a,m.b))>1e-5)
   throw Error('The lake needs one common positive scale')
  return Array.from(lake.ownerSVGElement.querySelectorAll('line.hb-cable'),line=>{
   const point=(x,y)=>{
    const pt=new DOMPoint(x.baseVal.value,y.baseVal.value).matrixTransform(line.getScreenCTM())
    return [(pt.x-origin.x)/scale,(origin.y-pt.y)/scale]
   }
   return [...point(line.x1,line.y1),...point(line.x2,line.y2)]
  })
 })
 assert.equal(cables.length,2,'Expected both tangents from post '+d)
 cables.sort((a,b)=>a[3]-b[3])
 for(const [i,[px,py,tx,ty]] of cables.entries()){
  close(px,d,'Post x');close(py,0,'Post y')
  close(tx,x,'Contact x');close(ty,i?y:-y,'Contact y')
  close(Math.hypot(tx,ty),radius,'Radius to contact')
  close(Math.hypot(px-tx,py-ty),length,'Tangent cable')
  // Normalised dot product of OT with TP should vanish at contact T.
  close((tx*(px-tx)+ty*(py-ty))/(radius*length),0,'Perpendicularity',.01)
 }
}

export async function testHarbour(page,click,state,fits){
 const previous=page.viewportSize()
 const control=id=>page.locator('#extra [data-hb="'+id+'"]')
 for(const keyboard of [false,true]){
  await page.setViewportSize(keyboard?{width:360,height:780}:{width:320,height:640})
  await click('extra10');await state('arcade')
  const choose=id=>keyboard?control(id).press('Enter'):control(id).tap()
  const wrong=async id=>{
   await choose(id)
   const status=page.locator('#extra .hb-status')
   assert.ok(await status.isVisible()&&(await status.innerText()).trim(),'Explain '+id)
   assert.ok(!await control('next').isVisible()||await control('next').isDisabled(),'Incorrect '+id+' advanced')
   await fits('Harbour retry '+id)
  }
  const predict=async count=>{
   // Try each of the two alternatives across the touch and keyboard passes.
   await wrong('count'+((count+(keyboard?2:1))%3))
   await choose('count'+count)
   await fits('Harbour prediction '+count)
  }
  const explore=async isPost=>{
   const slider=page.locator('.hb-explore input')
   await slider.press('Home')
   const last=isPost?20:15
   for(let n=6;n<=last;n++){
    const count=1+Math.sign(isPost?n-radius:radius*radius-n*n)
    assert.ok((await page.textContent('.hb-explore output')).startsWith(n+' m · '+count+' '))
    if(isPost&&n===15)await checkCables(page,n)
    if(n<last)await slider.press('ArrowRight')
   }
  }
  // The rail intersects wherever x² = r² − y².
  for(const y of [10,12,13]){
   await predict(1+Math.sign(radius*radius-y*y))
   if(y===13)await explore(false)
   await choose('next')
  }
  // For a post, the boundary case has one tangent line and no nonzero cable.
  for(const d of [11,12,15]){
   await predict(1+Math.sign(d-radius))
   if(d>radius){await checkCables(page,d);await explore(true)}
   await choose('next')
  }
  await wrong('mid12')
  await choose('mid'+15/2)
  await choose('pinC');await wrong('check');await choose('pinC')
  for(const pin of keyboard?['pinB','pinA']:['pinA','pinB'])await choose(pin)
  await choose('check');await checkCables(page,15)
  await fits('Harbour construction')
  await wrong('all');await choose('rhs');await choose('next')
  for(const d of [15,-20,-15]){
   // A reel from the previous post fails after each move.
   if(d<0&&!keyboard)await wrong('len'+(d===-20?9:16))
   await choose('len'+cableLength(d))
   if(d<0)await checkCables(page,d)
   await fits('Harbour post '+d)
  }
  await choose('next')
  await state('badge');await click('return');await state('map')
 }
 await page.setViewportSize(previous)
}
