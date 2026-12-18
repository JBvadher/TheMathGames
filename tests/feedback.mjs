import assert from 'node:assert/strict'

// Feedback must belong to the attempt that is still on the screen. In
// particular, a correct graph must never coexist with the previous error.
export async function testFeedback(browser,url){
 const p=await browser.newPage({viewport:{width:360,height:740},hasTouch:true,reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 try{
  await p.goto(url)
  const tap=id=>p.locator('[data-do="'+id+'"]:visible').last().tap()
  const feedback=p.locator('#feedback')
  const clear=async()=>{
   assert.equal(await feedback.textContent(),'')
   assert.equal(await feedback.evaluate(el=>el.classList.contains('ok')),false)
  }
  // Approach the reported replay from the map. Its two controls start
  // at −5 and 5. First check the wrong sum, then correct the pair.
  await p.evaluate(()=>localStorage.setItem('moonlight-express-v1',JSON.stringify({
   pages:{4:{due:1,rank:1,plays:1,solo:true}}
  })))
  await p.reload()
  for(const action of ['map','station2','round1','hint','hint','demo','check','practice','check'])await tap(action)
  const ranges=p.locator('#stage input[type=range]')
  assert.match(await p.innerText('.problem'),/x² \+ 3x − 4/)
  assert.match(await feedback.textContent(),/-5 \+ 5 = 0/)
  await ranges.first().press('ArrowRight')
  await clear()
  await tap('check')
  assert.match(await feedback.textContent(),/-4 \+ 5 = 1/)
  await ranges.last().fill('1')
  assert.match(await p.textContent('.mx-info'),/Sum · -3.*Product · -4/)
  await clear()
  await tap('understand')
  await p.locator('.tutor nav [data-step="1"]').tap()
  assert.match(await p.innerText('.miniLab strong'),/sum of −3/)
  await p.getByRole('button',{name:'Previous factor pair'}).tap()
  await p.getByRole('button',{name:'Previous factor pair'}).tap()
  assert.match(await p.innerText('.miniLab .labNote'),/Both clues match/)
  if(process.env.SHOTS)await p.screenshot({path:'.tmp/firefly-'+browser.browserType().name()+'.jpg'})
  await p.keyboard.press('Escape')
  await clear()
  await tap('check')
  assert.equal(await p.getAttribute('body','data-view'),'win')
  await tap('map')
  await tap('station1');await tap('round0')
  await tap('check')
  const diagram=p.locator('#stage svg')
  const bounds=await diagram.boundingBox()
  await diagram.tap({position:{x:bounds.width*.88,y:bounds.height*.6}})
  await clear()
  await tap('map')
  await tap('station14');await tap('round0');await tap('check')
  assert.ok(await feedback.textContent())
  await p.locator('#stage [data-sky-index="0"]').tap()
  await clear()
  await tap('map')

  const failures=await p.evaluate(async()=>{
   const issues=[]
   const get=s=>document.querySelector(s)
   function tap(id){
    const s='[data-do="'+id+'"]'
    const b=get('dialog[open] '+s)||get('main '+s)||get('header '+s)
    if(!b)throw Error('Missing action '+id)
    b.click()
   }
   for(let id=0;id<42;id++){
    tap('station'+(1+Math.floor(id/3)));tap('round'+id%3)
    const feedback=get('#feedback')
    const expect=(ok,why)=>{if(!ok)issues.push([id,why,feedback.textContent])}
    const edit=()=>{
     const range=get('#stage input[type=range]')
     if(range){
      const next=+range.value+(+range.step||1)<=+range.max
      const buttons=range.parentElement.querySelectorAll('button')
      buttons[next?1:0].click()
     }else get('#stage .sky-board button').click()
     expect(!feedback.textContent&&!feedback.classList.contains('ok'),'edit left old feedback')
    }
    tap('check')
    expect(feedback.textContent,'missing wrong-answer feedback')
    edit()
    tap('reset')
    tap('check')
    expect(feedback.textContent,'missing feedback after reset')
    edit()
    tap('hint');tap('hint');tap('demo')
    expect(feedback.textContent&&feedback.classList.contains('ok'),'missing demonstration')
    edit()
    tap('map')
   }
   // Independently recover sum and product from the printed polynomial.
   // Probe the full 11 × 11 grid for each of its four versions.
   const {make}=await import('./puzzles.js')
   const box=document.createElement('div')
   for(let seed=0;seed<4;seed++){
    const q=make(2,1,seed),game=q.mount(box)
    const [,sign,coef,constant]=q.task.match(/x² ([−+]) (\d*)x − (\d+)/)
    const sum=(sign==='+'?-1:1)*Number(coef||1),product=-Number(constant)
    const [first,second]=box.querySelectorAll('input[type=range]')
    const set=(range,n)=>{range.value=n;range.dispatchEvent(new Event('input'))}
    for(let a=-5;a<=5;a++){
     set(first,a)
     for(let b=-5;b<=5;b++){
      set(second,b)
      const {ok,feedback}=game.check()
      const valid=a+b!==sum ? !ok&&feedback.includes(' = '+(a+b)+'.')&&feedback.includes('needs to be '+sum+',') :
        a*b!==product ? !ok&&feedback.includes('product is '+(a*b)+'.')&&feedback.includes('multiply to '+product+' ') :
        a>b ? !ok&&feedback.includes('Swap') : ok
      if(!valid)issues.push([seed,a,b,feedback])
     }
    }
   }
   return issues
  })
  assert.deepEqual(failures,[])
  assert.deepEqual(errors,[])
  console.log('Feedback passed for 42 rounds, resets, guided demos, the −4, 1 practice pair and all 484 signed pairs.')
 }finally{await p.close()}
}
