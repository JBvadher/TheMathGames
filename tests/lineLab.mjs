import assert from 'node:assert/strict'

export async function testLineLab(browser,url){
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'reduce'})
 try{
  await p.goto(url)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const count=await p.evaluate(async()=>{
   const {mountLine}=await import('./lineLab.js')
   const {make}=await import('./puzzles.js')
   const dialog=document.querySelector('dialog')
   dialog.innerHTML='<div class="model"></div>'
   dialog.showModal()
   const lab=dialog.querySelector('.model')
   const pick=s=>lab.querySelector('[data-line="'+s+'"]')
   const tap=s=>pick(s).click()
   let states=0
   const check=(a,b,text)=>{
    const actual=Array.from(lab.querySelectorAll('.lineRead b')).map(node=>Number(node.textContent.replace(/\D/g,'')))
    if(a!==actual[0]||b!==actual[1]||!lab.innerText.includes(text)) throw Error([a,b,text,lab.innerText])
    if(dialog.scrollWidth>dialog.clientWidth+1||lab.scrollWidth>lab.clientWidth+1)throw Error('width')
    states++
   }
   for(let k=0;k<4;k++){
    for(let r=0;r<3;r++){
     const puzzle=make(3,r,k)
     const start=JSON.stringify(puzzle)
     mountLine(lab,r+6,puzzle)
     const [u,v]=puzzle.task.match(/\d+/g).map(Number)
     if(r===0){
      for(let x=0;x<=v;x++){
       const y1=x+u,y2=v-x
       check(y1,y2,y1===y2?'Truce':y1<y2?'Pour one':'Put one')
       tap('plus')
      }
      check(v+u,0,'Put one')
     }else if(r===1){
      for(let y=0;y<=u;y++){
       const w=2*(u-y)+3*y
       check(u-y,y,w===v?'Delivered!':w>v?'too heavy':'too light')
       if(!lab.innerText.includes('= '+w+' kg'))throw Error(lab.innerText)
       tap('plus')
      }
     }else{
      for(const op of ['one','none','all']){
       tap(op)
       for(let i=0;i<4;i++)tap('minus')
       for(let x=0;x<=3*v;x+=v){
        const m=op==='one'?v+1:v,b=op==='all'?u*v:v*(u-1)
        const one=x+u,two=(m*x+b)/v
        check(one,two,op==='one'?(one===two?'Same bill!':'Different bills!'):op==='none'?'no solution':'infinitely many')
        if(pick(op).getAttribute('aria-pressed')!=='true')throw Error('missing pressed')
        tap('plus')
       }
      }
     }
     if(start!==JSON.stringify(puzzle))throw Error('mutated puzzle')
    }
   }
   window.draw=id=>mountLine(lab,id,make(3,id-6,0))
   return states
  })
  for(const id of [6,7,8]){
   await p.evaluate(id=>window.draw(id),id)
   const plus=p.locator('[data-line=plus]')
   await plus.tap()
   if(id===8)await p.locator('[data-line=all]').tap()
   await plus.press('Enter')
   await p.locator('[data-line=minus]').press('Space')
  }
  assert.deepEqual(errors,[])
  assert.equal(count,116)
  console.log(count,'linear tutor checks passed across twelve variants.')
 }finally{await p.close()}
}
