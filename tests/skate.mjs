import assert from 'node:assert/strict'
import {skateChallenge} from '../skatePractice.js'

// Solve by the expanded coefficients rather than using game parameters.
const sets=[
 [1,-4,0,-2,0],
 [2,4,0,-1,3],
 [1,0,-4,-3,-1],
 [2,8,0,1,3]
]
const answers=[
 ['−3 and 0','−1 and 3','One touch at x = −2','−3 and 1'],
 ['Sum 3, product −4','12','5/3','4 units'],
 ['−2(x + 2)(x − 4)','2(x − 3)²','y = (x − 3)² − 4','No, the centre would move']
]
const seen=new Set()
for(let id=3;id<=5;id++)for(let round=0;round<4;round++){
 const {item,tips}=skateChallenge(id,round)
 assert.equal(item[1],answers[id-3][round])
 assert.equal(new Set(item.slice(1,4)).size,3)
 assert.ok(tips.length===2&&tips.every(t=>t.length>10))
 seen.add(item[0])
}
assert.equal(seen.size,12)

export async function testSkate(page,click,state,fits){
 const tap=id=>page.locator('[data-sk="'+id+'"]').evaluate(b=>b.click())
 const misses=await page.evaluate(async()=>{
  const {challenge,quiz}=await import('./learn.js')
  const failures=[]
  const box=document.createElement('section')
  document.body.append(box)
  for(let id=3;id<=5;id++)for(let i=0;i<4;i++){
   const round=challenge(id,4+2*i)
   for(let j=0;j<2;j++){
    quiz(box,round)
    const options=[...box.querySelectorAll('button')]
    options.find(b=>b.textContent===round.item[j+2]).click()
    if(!box.innerText.includes(round.tips[j])||box.innerText.includes(round.tips[1-j]))failures.push([id,i,j])
   }
  }
  box.remove()
  return failures
 })
 assert.deepEqual(misses,[])
 await click('extra19')
 for(const [i,[k,b,c,left,right]] of sets.entries()){
  if(i)await click('again')
  await state('arcade')
  await fits('Skate hunt')
  const slide=page.locator('.skSlider')
  const zeros=[]
  for(let x=-5;x<=5;x++){
   const y=k*x*x+b*x+c
   if(!y)zeros.push(x)
   await slide.fill(String(x))
   const read=(await page.innerText('[data-val=x]')).replaceAll('−','-')
   assert.equal(read,'x = '+x+' · y = '+y)
   if(y){
    await tap('tag')
    assert.match(await page.innerText('.skNote'),y<0?/below/:/above/)
    if(x===0)assert.match(await page.innerText('.skNote'),/y-intercept/)
   }
  }
  assert.equal(zeros.length,2)
  const plot=page.locator('.skArt')
  const bounds=await plot.boundingBox()
  await plot.tap({position:{x:bounds.width*(150+24*zeros[0])/300,y:bounds.height*.45}})
  assert.equal(await slide.inputValue(),String(zeros[0]))
  assert.equal(await page.innerText('.skNote'),'')
  await tap('tag');await tap('tag')
  assert.match(await page.innerText('.skNote'),/Already tagged/)
  await tap('hint');await tap('hint')
  assert.equal(await slide.inputValue(),String(zeros[1]))
  await tap('tag');await tap('next')
  for(const answer of [1,0]){
   const guess=i%2?answer:2
   await tap('pick'+guess)
   assert.match(await page.innerText('.skAsk'),new RegExp('Actual · '+answer))
   assert.equal(await page.locator('.skContact').count(),answer)
   assert.equal(await page.locator('.skDouble').count(),answer)
   await tap('next')
  }
  await fits('Rebuild')
  assert.equal(await page.locator('.skTarget').count(),2)
  const errors=await page.evaluate(({k,left,right})=>{
   const errors=[]
   const tap=id=>document.querySelector('[data-sk="'+id+'"]').click()
   const read=name=>Number(document.querySelector('[data-val='+name+']').textContent.split('· ')[1].replace('−','-'))
   const go=(name,value)=>{
    const n=value-read(name)
    for(let j=0;j<Math.abs(n);j++)tap(name+(n<0?'Less':'More'))
   }
   let solutions=0
   for(let m=-2;m<=2;m++)for(let h=-8;h<=3;h++){
    go('m',m);go('h',h)
    const value=x=>k*x*x-2*k*m*x+k*m*m+h
    const ys=[value(left),value(right)]
    const actual=document.querySelector('.skRead').textContent.replaceAll('−','-').match(/-?\d+/g).map(Number)
    const expect=[left,ys[0],right,ys[1]]
    const msg=()=>document.querySelector('.skNote').textContent
    if(String(actual)!==String(expect)||msg()||document.querySelectorAll('.skContact').length!==(h<0?2:h===0?1:0))errors.push([m,h,actual,expect,msg()])
    if(!ys[0]&&!ys[1]){solutions++;continue}
    tap('check')
    const move=ys[0]===ys[1]?ys[0]>0?'down':'up':ys[0]>ys[1]?'left':'right'
    if(!msg().includes(move))errors.push([m,h,move,msg()])
   }
   if(solutions!==1)errors.push('Multiple solutions')
   return errors
  },{k,left,right})
  assert.deepEqual(errors,[])
  await tap('hint');await tap('hint')
  assert.match(await page.innerText('.skRead'),/= 0.*= 0/)
  await tap('check')
  await fits('Skatepark recap')
  assert.ok(await page.locator('.skRecap').isVisible())
  await tap('finish');await state('badge')
 }
 await click('return')
 const progress=await page.evaluate(()=>JSON.parse(localStorage.getItem('moonlight-express-v1')))
 assert.equal(progress.skates,4)
 assert.equal(progress.badges.filter(id=>id===19).length,1)
 console.log('Skatepark passed 44 positions, 240 rebuilds, prediction branches and 12 practice items.')
}
