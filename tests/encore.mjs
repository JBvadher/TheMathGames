import assert from 'node:assert/strict'

// Enumerate each instrument independently, then intersect the two sets.
function line(drum,cat,lag){
 const seconds=Array.from({length:180},(_,i)=>i)
 const drums=seconds.filter(t=>t%drum===0)
 const meows=seconds.filter(t=>t>=lag&&(t-lag)%cat===0)
 const [first,next]=drums.filter(t=>meows.includes(t))
 assert.ok(first>0&&next>first)
 assert.equal(next-first,seconds.find(t=>t>0&&t%drum===0&&t%cat===0))
 assert.ok(drums.every(t=>(t-lag-1)%cat!==0))
 return {first,next,meows,drum,cat,lag}
}
const sets=[line(6,8,2),line(6,10,4),line(4,6,2),line(8,10,4)]
export async function testEncore(page,click,state,fits){
 const tap=id=>page.locator('[data-jam="'+id+'"]').evaluate(el=>el.click())
 await click('extra18')
 for(let i=0;i<sets.length;i++){
  if(i)await click('again')
  const main=sets[i],remix=sets[(i+1)%sets.length]
  for(let step=0;step<3;step++){
   await state('arcade')
   const s=step===2?remix:main
   const answer=step===1?s.next:s.first
   const notes=await page.innerText('.jamParts')
   assert.deepEqual(notes.match(/\d+/g).map(Number),[0,s.drum,s.lag,s.cat])
   assert.equal(await page.locator('.jamText').count(),step===2?0:1)
   const results=await page.evaluate(({answer})=>{
    const results=[]
    for(const b of document.querySelectorAll('.jamPads button')){
     if(+b.dataset.jam===answer)continue
     b.click()
     results.push([+b.dataset.jam,document.querySelector('.jamAnswer').textContent])
     if(document.querySelector('.jamSolved'))throw Error('Wrong beat accepted')
    }
    return results
   },{answer})
   for(const [t,note] of results){
    assert.ok(note&&!/NaN|undefined/.test(note))
    if(t===0)assert.match(note,/starts at/)
    else if(t===s.first)assert.match(note,/first duet/)
    else if(t===s.next)assert.match(note,/earlier/)
    else{
     const before=s.meows.filter(n=>n<t).at(-1)
     assert.ok(note.includes('at '+before+' s and '+(before+s.cat)+' s'),note)
    }
   }
   await tap('guide');await tap('guide')
   assert.equal(await page.locator('.jamPads [aria-pressed=true]').getAttribute('data-jam'),String(answer))
   assert.equal(await page.locator('.jamSign.solo').count(),0)
   assert.match(await page.innerText('.jamAnswer'),new RegExp('Tap '+answer+' s'))
   await tap(answer)
   await fits('Encore beat '+step)
   assert.equal(await page.locator('.jamSolved').count(),1)
   await tap('next')
  }
  if(i%2===0){
   await tap('yes')
   assert.match(await page.innerText('.jamAnswer'),/still odd/)
  }
  await tap('no');await tap('next')
  assert.match(await page.innerText('.jam h2'),i%2===0?/Saved/:/Perfect/)
  assert.ok((await page.innerText('.jamRecap')).includes(main.first+' + '+(main.next-main.first)+' = '+main.next))
  await fits('Encore debrief')
  await tap('finish');await state('badge')
 }
 await click('return')
 const data=await page.evaluate(()=>JSON.parse(localStorage.getItem('moonlight-express-v1')))
 assert.equal(data.encores,4)
 assert.equal(data.badges.filter(n=>n===18).length,1)
 console.log('All four encore sets, first and later meetings, wrong beats, parity branches and badge passed.')
}
