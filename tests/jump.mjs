import assert from 'node:assert/strict'

// Use ground intercepts to calculate y, independently of the vertex form.
const sets=[[-2,4,5],[-3,1,3],[-5,1,8],[0,4,3]]
export async function testJump(page,click,state,fits){
 await page.setViewportSize({width:320,height:568})
 const tap=id=>page.locator('[data-jp="'+id+'"]').evaluate(b=>b.click())
 const note=()=>page.innerText('.jpNote')
 const count=()=>page.locator('.jumpContact').count()
 const pair=async(set,hidden)=>{
  const [a,b,y]=set
  const spots=[]
  for(let x=a;x<=b;x++)if((x-a)*(b-x)===y)spots.push(x)
  assert.equal(spots.length,2)
  assert.equal(await page.locator('.jumpArt').count(),hidden?0:1)
  const errors=await page.evaluate(([a,b,beam])=>{
   const bad=[]
   const tap=id=>document.querySelector('[data-jp="'+id+'"]').click()
   const tip=()=>document.querySelector('.jpNote').innerText.replaceAll('−','-')
   const height=x=>(x-a)*(b-x)
   for(let u=a;u<=b;u++)for(let v=a;v<=b;v++){
    if(u===v)continue
    const miss=[u,v].find(x=>height(x)!==beam)
    if(miss===undefined)continue
    tap(u);tap(v);tap('snap')
    const y=height(miss)
    if(!tip().includes('x = '+miss+', y = '+y+'.')||!tip().includes(y<beam?'closer':'farther'))bad.push([u,v,tip()])
    const svg=document.querySelector('.jumpArt')
    if(!svg.getAttribute('aria-label').includes('Selected x = '+miss+','))bad.push([u,v,'cursor'])
    if(!y&&!tip().includes('Street photo'))bad.push([u,v,'ground'])
    tap(u);tap(v)
    if(tip())bad.push([u,v,'stale'])
   }
   return bad
  },set)
  assert.deepEqual(errors,[])
  if(hidden){
   await tap('help');await tap('help')
   const selected=await page.locator('.jpKeys [aria-pressed=true]').evaluateAll(bs=>bs.map(b=>Number(b.dataset.jp)))
   assert.deepEqual(selected,spots)
  }else{
   const arc=page.locator('.jumpArt')
   const rect=await arc.boundingBox()
   await arc.tap({position:{x:rect.width*(160+26*spots[0])/320,y:rect.height*.6}})
   await page.locator('[data-jp="'+spots[1]+'"]').press('Enter')
  }
  await tap('snap')
  assert.equal(await count(),2)
  await fits('Two cameras')
 }
 for(let i=0;i<sets.length;i++){
  await click(i?'again':'extra20')
  await state('arcade')
  await pair(sets[i],false)
  const [a,b,beam]=sets[i],h=(b-a)**2/4,prank=i%2===1
  await tap(prank?'prank':'star')
  for(let j=0;j<beam;j++)await tap('lower')
  for(let y=0;y<=h+Number(prank);y++){
   if(y)await tap('raise')
   assert.equal(await note(),'')
   await tap('roll')
   const n=y<h?2:y===h?1:0
   assert.equal(await count(),n)
   assert.ok((await note()).startsWith(n+' shot'))
   if(y===h)assert.equal(await page.locator('.jumpDouble').count(),1)
  }
  assert.equal(await page.locator('.jumpPoster .jumpHero').count(),prank?0:1)
  await tap('next')
  await pair(sets[(i+1)%4],true)
  assert.match(await page.innerText('.jp h2'),prank?/invisible/:/passport/)
  await tap('again');await tap('finish');await state('badge')
 }
 await click('return')
 const data=await page.evaluate(()=>JSON.parse(localStorage.getItem('moonlight-express-v1')))
 assert.equal(data.jumps,4)
 assert.equal(data.badges.filter(x=>x===20).length,1)
 console.log('Four rooftop shoots passed ordered misses, camera settings and both endings.')
}
