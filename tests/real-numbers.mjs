// Independent checks of Real Numbers. Inputs come from the visible questions.
// Enumerate candidates rather than relying on a supplied solution or factorisation.
import assert from 'node:assert/strict'
import {mastery} from '../mastery.js'

const range=n=>Array.from({length:n},(_,i)=>i+1)
const divides=(a,b,d)=>a%d===0&&b%d===0
const hcf=(a,b)=>range(Math.min(a,b)).filter(n=>divides(a,b,n)).at(-1)
const lcm=(a,b)=>range(a*b).find(n=>n%a===0&&n%b===0)
const numbers=s=>s.match(/\d+/g).map(Number)
const [packing,rhythm,gears]=mastery
function answer(item,result){
 const [question,correct,a,b,why]=item
 assert.equal(correct,String(result),question)
 assert.equal(new Set([correct,a,b]).size,3,question)
 return why
}

{
 const [a,b]=numbers(packing[0][0])
 answer(packing[0],hcf(a,b)+' s')
 const [w,h]=numbers(packing[1][0])
 const side=hcf(w,h)
 const count=w*h/(side*side)
 assert.notEqual(side,count,'A side length and a sticker count must be distinguishable')
 assert.ok(answer(packing[1],count).includes(side+' cm'))
 const [red,blue]=numbers(packing[2][0])
 // A leftover really is a remainder, so size 1 cannot leave one sock.
 const valid=range(Math.min(red,blue)).filter(n=>red%n===1&&blue%n===1)
 assert.deepEqual(valid,[2,7,14])
 answer(packing[2],valid.at(-1)+' socks')
}
{
 const [start,a,b]=numbers(rhythm[0][0])
 answer(rhythm[0],'Beat '+(start+lcm(a,b)))
 const [x,y,z,end]=numbers(rhythm[1][0])
 answer(rhythm[1],range(end).filter(t=>[x,y,z].every(n=>t%n===0)).length)
 const [beat,first,cat,delay]=numbers(rhythm[2][0])
 const matches=range(beat*cat).filter(t=>t>=delay&&(t-first)%beat===0&&(t-delay)%cat===0)
 assert.deepEqual(matches,[18,42])
 assert.equal(matches[1]-matches[0],lcm(beat,cat))
 answer(rhythm[2],matches[0]+' s')
}
{
 assert.match(gears[0][0],/2³ × 5 and 2 × 5²/)
 answer(gears[0],hcf(8*5,2*25))
 const [a,b]=numbers(gears[1][0])
 answer(gears[1],lcm(a,b))
 const [factor,multiple,known]=numbers(gears[2][0])
 // Every possible partner must divide the claimed LCM. Check the whole range.
 const candidates=range(multiple).filter(n=>lcm(known,n)===multiple)
 assert.deepEqual(candidates,[144])
 assert.ok(candidates.every(n=>hcf(known,n)!==factor))
 const partner=factor*multiple/known
 assert.equal(partner,72)
 assert.notEqual(lcm(known,partner),multiple)
 answer(gears[2],'No, the HCF would be '+hcf(known,partner))
}
console.log('9 Real Numbers challenges passed, including units, offset rhythms and the impossible partner.')

// Play every wrong combination and solve last. The next visit via the map
// advances the variant, exercising all four sets without editing the save.
export async function testRealFeedback(browser,url){
 const page=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 try{
  await page.goto(url)
  await page.waitForSelector('[data-do=map]')
  const rounds=await page.evaluate(()=>{
   const get=s=>document.querySelector(s)
   function tap(action){
    const selector='[data-do="'+action+'"]'
    const button=get('dialog[open] '+selector)||get('main '+selector)||get('header '+selector)
    button.click()
   }
   const rounds=[]
   for(let seed=0;seed<4;seed++)for(let id=0;id<3;id++){
    tap('map');tap('station1');tap('round'+id)
    const question=get('.problem p').textContent
    const [a,b]=question.match(/\d+/g).map(Number)
    const sliders=[...document.querySelectorAll('#stage input[type=range]')]
    const steps=el=>Array.from({length:1+Number(el.max)-Number(el.min)},(_,i)=>Number(el.min)+i)
    const choices=steps(sliders[0]).flatMap(x=>sliders[1]?steps(sliders[1]).map(y=>[x,y]):[[x]])
    const size=([x,y])=>id===2?2**x*3**y:x
    const fits=values=>id===1?size(values)%a===0&&size(values)%b===0:a%size(values)===0&&b%size(values)===0
    const possible=choices.filter(fits)
    const best=id===1?possible[0]:possible.at(-1)
    const rows=[]
    for(const values of [...choices.filter(v=>v!==best),best]){
     sliders.forEach((el,i)=>{el.value=values[i];el.dispatchEvent(new Event('input'))})
     if(get('#feedback').textContent)throw Error('Old feedback still present for '+question)
     const strip=[...document.querySelectorAll('.mx-info span')].map(el=>el.textContent)
     tap('check')
     const win=document.body.dataset.view==='win'
     if(win!==(values===best))throw Error(question+' unexpected result for '+values)
     rows.push({values,strip,message:win?'':get('#feedback').textContent})
    }
    rounds.push({id,a,b,rows})
   }
   return rounds
  })
  assert.equal(new Set(rounds.map(({id,a,b})=>[id,a,b].join('/'))).size,12)
  for(const {id,a,b,rows} of rounds){
   const target=id===1?lcm(a,b):hcf(a,b)
   for(const {values:[x,y],strip:[first,second],message} of rows){
    const n=id===2?2**x*3**y:x
    assert.equal(!message,n===target)
    if(id===0){
     const cargo=(text,sweets,milk)=>{
      assert.deepEqual(numbers(text),[sweets,milk])
      assert.match(text,sweets===1?/\b1 laddu\b/:/\bladdus\b/)
      assert.match(text,milk===1?/\b1 bottle\b/:/\bbottles\b/)
     }
     cargo(first,Math.floor(a/x),Math.floor(b/x))
     if(divides(a,b,x)){
      assert.equal(second,'Nothing left over')
      if(message)assert.match(message,/more carriages/)
     }else{
      cargo(second,a%x,b%x)
      const amount=a%x?a:b
      assert.deepEqual(numbers(message),[amount,x,amount%x])
      assert.match(message,a%x?/laddus/:/bottles/)
     }
    }else if(id===1){
     assert.equal(first,'Gold · '+(x%a?'off':'flash!'))
     assert.equal(second,'Green · '+(x%b?'off':'flash!'))
     if(x%a||x%b){
      assert.deepEqual(numbers(message),[x,x%a?a:b])
      assert.match(message,x%a?/gold signal/:/green signal/)
     }else if(message)assert.match(message,/earlier/)
    }else{
     assert.ok(first.endsWith('= '+n))
     assert.deepEqual(numbers(second),[a%n,b%n])
     if(!message)continue
     const [prime]=numbers(message)
     assert.ok(prime===2||prime===3)
     if(divides(a,b,n))assert.ok(divides(a,b,n*prime))
     else{
      const power=prime===2?x:y
      assert.ok(!divides(a,b,prime**power))
     }
    }
   }
  }
  assert.deepEqual(errors,[])
  assert.equal(rounds.reduce((sum,r)=>sum+r.rows.length,0),208)
  console.log('Real Numbers feedback matched all 208 control states, including the later flash at minute 24.')
 }finally{await page.close()}
}
