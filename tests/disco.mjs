import assert from 'node:assert/strict'

export async function testDisco(page,click,state,fits){
 const dj=id=>page.locator('[data-dj="'+id+'"]').evaluate(el=>el.click())
 const shots=process.env.SHOTS
 await click('extra17')
 for(let gig=0;gig<4;gig++){
  if(gig)await click('again')
  await state('arcade')
  const [w,h]=(await page.innerText('.dj > p')).match(/\d+/g).map(Number)
  assert.deepEqual([w,h],[[54,36],[24,18],[20,12],[30,18]][gig])
  const divisors=Array.from({length:h},(_,i)=>i+1).filter(n=>w%n===0&&h%n===0)
  const side=divisors.at(-1)
  const time=Array.from({length:w*h},(_,i)=>i+1).find(n=>n%w===0&&n%h===0)
  const misses=await page.evaluate(({w,h,side})=>{
   const errors=[]
   const slider=document.querySelector('#djSize')
   const note=document.querySelector('.djNote')
   for(let n=1;n<=h;n++){
    if(n===side)continue
    slider.value=n
    slider.dispatchEvent(new Event('input'))
    if(note.textContent)errors.push(['stale',n])
    const read=document.querySelector('.djRead').textContent.match(/\d+/g).map(Number)
    const expected=[Math.floor(w/n),Math.floor(h/n)]
    if(w%n||h%n)expected.push(w%n,h%n)
    if(String(read)!==String(expected))errors.push([n,read,expected])
    document.querySelector('[data-dj=cover]').click()
    if(!note.textContent.includes(w%n||h%n?'uncovered':'No gaps'))errors.push([n,note.textContent])
   }
   return errors
  },{w,h,side})
  assert.deepEqual(misses,[])
  await dj('guide')
  await dj('guide')
  assert.equal(await page.locator('#djSize').inputValue(),String(side))
  await dj('less')
  assert.equal(await page.innerText('.djNote'),'')
  await page.locator('#djSize').fill(String(side))
  await fits('Disco wall')
  await dj('cover')
  const cols=w/side,rows=h/side
  await dj('count'+side)
  assert.match(await page.innerText('.djNote'),/cm measures/)
  await dj('count'+(cols+rows))
  assert.match(await page.innerText('.djNote'),/added/)
  await dj('count'+(cols*rows))
  await fits('Disco lights')
  // Every suggested move must be available and take one step toward
  // the first shared hit, including a pair that would meet too late.
  const fails=await page.evaluate(({w,h,time})=>{
   const errors=[]
   const tap=id=>document.querySelector('[data-dj="'+id+'"]').click()
   let prior=1
   for(let a=w;a<=2*time;a+=w){
    if(a>w)tap('next0')
    while(prior>1){tap('back1');prior--}
    for(let b=h;b<=2*time;b+=h){
     if(b>h){tap('next1');prior++}
     if(a===b)continue
     tap('sync')
     const text=document.querySelector('.djNote').textContent
     const hint=text.match(/(gold|mint) deck (back|forward)/)
     if(!hint){errors.push([a,b,text]);continue}
     const before=hint[1]==='gold'?a:b
     const gap=hint[1]==='gold'?w:h
     const after=before+(hint[2]==='back'?-gap:gap)
     if(after<gap||after>2*time||Math.abs(after-time)>=Math.abs(before-time))errors.push([a,b,text])
    }
   }
   for(let n=1;n<2*time/w;n++)tap('back0')
   for(let n=1;n<2*time/h;n++)tap('back1')
   return errors
  },{w,h,time})
  assert.deepEqual(fails,[])
  await dj('sync')
  assert.match(await page.innerText('.djNote'),new RegExp((w-h)+' seconds apart'))
  assert.match(await page.innerText('.djNote'),/mint deck forward/)
  await dj('next1')
  assert.equal(await page.innerText('.djNote'),'')
  await dj('back1')
  for(const [i,gap] of [w,h].entries()){
   for(let n=1;n<2*time/gap;n++)await dj('next'+i)
  }
  await dj('sync')
  assert.match(await page.innerText('.djNote'),/earlier/)
  for(const [i,gap] of [w,h].entries()){
   for(let n=0;n<time/gap;n++)await dj('back'+i)
  }
  await dj('back0')
  await dj('guide')
  await dj('guide')
  assert.match(await page.innerText('.djNote'),new RegExp('match is '+time+' seconds'))
  await dj('sync')
  const end=await page.innerText('.dj')
  assert.ok(end.includes('HCF = '+side+' cm')&&end.includes('LCM = '+time+' s'))
  await fits('Big reveal')
  if(shots&&!gig)await page.screenshot({path:'.tmp/disco-'+page.context().browser().browserType().name()+'.jpg',fullPage:true})
  await dj('finish')
  await state('badge')
 }
 await click('return')
 const progress=await page.evaluate(()=>JSON.parse(localStorage.getItem('moonlight-express-v1')))
 assert.equal(progress.discos,4)
 assert.equal(progress.badges.filter(id=>id===17).length,1)
 console.log('Four disco sets passed, including 90 poster sizes, all distractors and later shared flashes.')
}
