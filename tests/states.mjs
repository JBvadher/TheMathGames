import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {serve} from '../tests/serve.mjs'
const server=await serve(),browser=await chromium.launch({channel:'chrome'})
try {
 const page=await browser.newPage()
 await page.goto('http://127.0.0.1:'+server.address().port+'/TheMathGames/')
 const report=await page.evaluate(async()=>{
  const {make:valley}=await import('./puzzles.js'),{make:summit}=await import('./sky.js')
  const box=document.createElement('div')
  const stats={checked:0,correct:0,wrong:0,pairs:0,errors:[],chapters:[]}
  for(let id=0;id<42;id++){
   const before=stats.checked
   for(let s=0;s<4;s++){
    const ch=Math.floor(id/3)+1,r=id%3
    const q=(id<21?valley:summit)(ch,r,s)
    let edits=0,game=q.mount(box,()=>edits++)
    const expect=(truth,...why)=>{if(!truth&&stats.errors.length<10)stats.errors.push([id,s,...why])}
    expect(edits===0,'mount fired change')
    const nums=[q.solution].flat()
    const check=ok=>{
      const result=game.check()
      expect(result.ok===ok,'bad result',ok,result.feedback)
      expect(result.feedback?.length>0&&!/undefined|Infinity|NaN|\/0\b/.test(result.feedback),'malformed text',result.feedback)
      stats.checked++
      if(ok)stats.correct++
      else stats.wrong++
      return result.feedback
    }
    if(id===41){
      const cells=[...box.querySelectorAll('button')]
      const target=Number(q.task.match(/adds to (\d+)/)[1])
      for(const [i,cell] of cells.entries()){
        const times=edits
        cell.click()
        const feedback=check(false)
        const a=Math.floor(i/6)+1,b=i%6+1
        if(a+b!==target)expect(feedback.includes(a+' + '+b+' is '+(a+b)+'.'),'bad roll',feedback)
        cell.click()
        expect(edits===times+2,'missed pair edit')
      }
      game.solve()
      check(true)
      continue
    }
    const sliders=[...box.querySelectorAll('input[type=range]')]
    const value=i=>+sliders[i].value
    const walk=index=>{
     if(index===sliders.length){
       const ok=nums.every((v,i)=>v===value(i))
       const line=check(ok)
       if(id===4){
        const [a,b]=sliders.map(x=>Number(x.value))
        const [_,sign,coef,abs]=q.task.match(/x² ([−+]) (\d*)x − (\d+)/)
        const sum=(sign==='+'?-1:1)*Number(coef||1),product=-Number(abs)
        expect(ok===(a+b===sum&&a*b===product&&a<b),'factor result',a,b)
        if(a+b!==sum)expect(line.includes(' = '+(a+b)+'.')&&line.includes('needs to be '+sum+','),'sum',line)
        else if(a*b!==product)expect(line.includes('product is '+(a*b)+'.')&&line.includes('multiply to '+product+' '),'product',line)
        else if(a>b)expect(line.includes('Swap'),'reversed',line)
        stats.pairs++
       }
       return
     }
     const slider=sliders[index]
     for(let n=+slider.min;n<=+slider.max;n+=Number(slider.step)||1){
      const times=edits,expected=value(index)===n?0:1
      slider.value=String(n);slider.dispatchEvent(new Event('input'))
      expect(edits===times+expected,'missed slider edit',index,n)
      walk(index+1)
     }
    }
    walk(0)
   }
   stats.chapters.push(stats.checked-before)
  }
  return stats
 })
 assert.deepEqual(report.errors,[])
 assert.equal(report.correct,42*4)
 console.log(report.checked,'control states checked, including',report.wrong,'incorrect attempts.')
}finally{await browser.close();server.close()}
