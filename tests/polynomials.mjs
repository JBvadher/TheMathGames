// Solve the printed quadratics independently. Keep multiplicity for sums,
// but count distinct horizontal contacts for the graph questions.
import assert from 'node:assert/strict'
import {make} from '../puzzles.js'
import {mastery} from '../mastery.js'
import {checks} from '../checks.js'

const clean=s=>s.replaceAll('−','-').replaceAll(' ','')
function coefficients(text){
 const match=clean(text).match(/(\d*)x²([+-])(\d*)x([+-]\d+)/)
 assert.ok(match,text)
 return [Number(match[1]||1),Number(match[2]+(match[3]||1)),Number(match[4])]
}
const value=([a,b,c],x)=>(a*x+b)*x+c
function roots([a,b,c]){
 const d=b*b-4*a*c
 if(d<0)return []
 return [(-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a)]
}
function unique(item,works){
 const [question,key,a,b]=item
 assert.equal(new Set([key,a,b]).size,3,question)
 assert.deepEqual([key,a,b].filter(works),[key],question)
}
const answer=(item,target)=>unique(item,option=>clean(option)===clean(String(target)))
const pair=option=>option.replaceAll('−','-').split(' and ').map(Number)
const contacts=terms=>['None','One','Two'][new Set(roots(terms)).size]

const [graph,clues,build]=mastery.slice(3,6)
const [dip,repeat,edit]=checks.slice(3,6)

// A bounce touches the ground at a nonzero input. Raising a repeated
// root by one unit removes both real contacts for the upward parabola.
assert.match(graph[0][0],/ground at x = 3/)
const bounce=x=>(x-3)**2
assert.equal(bounce(3),0)
assert.ok(bounce(2)>0&&bounce(4)>0&&bounce(0)>0)
answer(graph[0],'Yes, the height is zero')
assert.match(graph[1][0],/x² − 9/)
unique(graph[1],option=>{
 const [p,q]=pair(option)
 return p!==q&&[p,q].every(x=>x*x===9)
})
assert.match(graph[2][0],/\(x − 2\)² is shifted up by 1/)
answer(graph[2],contacts([1,-4,4+1]))
assert.equal(contacts([1,-4,4-1]),'Two')
assert.match(dip[0],/\(x − 4\)²/)
answer(dip,contacts([1,-8,16]))
assert.match(repeat[0],/\(x \+ 3\)²/)
const twice=roots([1,6,9])
assert.deepEqual(twice,[-3,-3])
answer(repeat,twice[0]+twice[1])

// Each wrong pair passes exactly one clue. The leading coefficient
// changes both ratios in the scoreboard problem.
assert.match(clues[0][0],/−5 and multiply to −14/)
unique(clues[0],option=>{
 const [p,q]=pair(option)
 const matches=Number(p+q===-5)+Number(p*q===-14)
 assert.ok(matches>=1)
 return matches===2
})
const board=coefficients(clues[1][0])
assert.match(clues[1][0],/other is 3/)
assert.equal(value(board,3),0)
unique(clues[1],option=>{
 const [n,d=1]=option.split('/').map(Number)
 return n/d!==3&&value(board,n/d)===0
})
const vault=coefficients(clues[2][0])
const [p,q]=roots(vault)
assert.deepEqual([p,q],[-4,1])
answer(clues[2],p*p+q*q)

// Compare the actual rules at both required inputs and at x = 0.
// The output at zero gives the intercept, not a required root.
assert.match(build[0][0],/x = −5/)
const switches={'x + 5':x=>x+5,'x − 5':x=>x-5,'5x':x=>5*x}
unique(build[0],option=>switches[option](-5)===0)
assert.match(build[1][0],/2 and −3 and leading coefficient 3/)
unique(build[1],option=>{
 const f=coefficients(option)
 return f[0]===3&&value(f,2)===0&&value(f,-3)===0
})
assert.match(build[2][0],/1 and 4.*vertical axis at 8/)
unique(build[2],option=>{
 const [,scale]=clean(option).match(/^(\d*)\(x-1\)\(x-4\)$/)
 const f=x=>Number(scale||1)*(x-1)*(x-4)
 return f(0)===8&&f(1)===0&&f(4)===0
})
assert.match(edit[0],/\(x − 1\)\(x − 5\)/)
const transforms={
 'Triple the whole product':x=>3*(x-1)*(x-5),
 'Add 3 to the product':x=>(x-1)*(x-5)+3,
 'Replace 5 with 3':x=>(x-1)*(x-3)
}
unique(edit,option=>[1,5].every(x=>transforms[option](x)===0))

// Doubling the entire song waveform preserves its silences. Doubling
// just the leading coefficient moves them, and muting loses the curve.
const signal=x=>(x+2)*(x-3)
const samples=Array.from({length:11},(_,i)=>i-5)
for(const scale of [-1,0,1,2]){
 const zeros=samples.filter(x=>scale*signal(x)===0)
 assert.deepEqual(zeros,scale===0?samples:[-2,3])
}
for(const x of [-2,3])assert.notEqual(2*x*x-x-6,0)
assert.equal(contacts([2,0,1]),'None')
assert.equal(contacts([2,0,0]),'One')

for(let round=0;round<3;round++){
 for(let seed=0;seed<4;seed++){
  const {task,solution,lesson}=make(2,round,seed)
  const f=coefficients(round===2?lesson:task)
  const expected=roots(f)
  const actual=round===2?pair(task.match(/must be ([-−]?\d+ and [-−]?\d+)/)[1]):solution
  assert.deepEqual(expected,actual,task)
  assert.deepEqual(coefficients(lesson),f,task)
  assert.ok(actual[0]<actual[1]&&value(f,0)!==0,task)
  if(round===2){
   assert.equal(f[0],2)
   assert.deepEqual(solution,f.slice(1))
  }else{
   assert.equal(f[0],1)
   if(round===1)assert.ok(actual[0]<0&&actual[1]>0)
  }
 }
}
console.log('Polynomial checks passed for 9 challenges, 3 tutor checks and 12 story variants.')

export async function testPolynomialFeedback(browser,url){
 const page=await browser.newPage({viewport:{width:320,height:568},reducedMotion:'reduce'})
 try{
  await page.goto(url)
  const totals=await page.evaluate(async()=>{
   const {make}=await import('./puzzles.js')
   const box=document.createElement('div')
   const set=(range,n)=>{range.value=n;range.dispatchEvent(new Event('input'))}
   const count={crossing:0,forge:0}
   for(let seed=0;seed<4;seed++){
    const crossing=make(2,0,seed),markers=crossing.mount(box)
    const [left,right]=crossing.solution
    const [gold,green]=box.querySelectorAll('input[type=range]')
    for(let x=Number(gold.min);x<=Number(gold.max);x++){
     set(gold,x)
     for(let y=Number(green.min);y<=Number(green.max);y++){
      set(green,y)
      const {ok,feedback}=markers.check()
      const expected=x===right&&y===left?'Swap':
       x===right&&y===right?'Both found the larger':x===left&&y===left?'Both found the smaller':
       x===right?'Gold found':y===left?'Green found':x===0||y===0?'y-intercept':''
      if(ok!==(x===left&&y===right)||!feedback.includes(expected))
       throw Error(`Crossing ${seed}, positions ${x}, ${y}: expected ${expected}, got ${feedback}`)
      count.crossing++
     }
    }
    const forge=make(2,2,seed),arch=forge.mount(box)
    const [linear,constant]=box.querySelectorAll('input[type=range]')
    for(let b=Number(linear.min);b<=Number(linear.max);b++){
     set(linear,b)
     for(let c=Number(constant.min);c<=Number(constant.max);c++){
      set(constant,c)
      const {ok,feedback}=arch.check()
      const d=b*b-8*c
      if(ok!==(b===forge.solution[0]&&c===forge.solution[1])||
         /no real zeroes/i.test(feedback)!==(d<0)||
         /repeated zero/i.test(feedback)!==(d===0))
       throw Error(`Forge ${seed}, b=${b}, c=${c}, discriminant ${d}: ${feedback}`)
      count.forge++
     }
    }
   }
   return count
  })
  assert.deepEqual(totals,{crossing:256,forge:1700})
  console.log('Polynomial feedback passed for all 256 marker pairs and 1,700 coefficient settings.')
 }finally{await page.close()}
}
