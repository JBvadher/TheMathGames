import assert from 'node:assert/strict'

export async function testPractice(browser,url){
 const page=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 try{
  await page.goto(url)
  await page.waitForSelector('[data-do=map]')
  const failures=await page.evaluate(()=>{
   const issues=[]
   const get=selector=>document.querySelector(selector)
   const tap=action=>{
    const selector='[data-do="'+action+'"]'
    const button=get('dialog[open] '+selector)||get('main '+selector)||get('header '+selector)
    if(!button||button.disabled)throw Error('Missing action '+action)
    button.click()
   }
   const save=()=>JSON.parse(localStorage.getItem('moonlight-express-v1'))
   const solve=()=>{tap('hint');tap('hint');tap('demo');tap('check')}
   const visible=selector=>get(selector)?.getBoundingClientRect().height>0
   const fits=()=>document.documentElement.scrollWidth<=innerWidth+1
   tap('map')
   for(let id=0;id<42;id++){
    const check=(ok,message)=>{if(!ok)issues.push([id,message])}
    tap('station'+(1+Math.floor(id/3)))
    tap('round'+id%3)
    const task=get('.problem p').textContent
    const title=get('.problem h1').textContent
    solve()
    const original=save()
    const example=get('main .lesson').innerText
    check(visible('main .lesson li:last-child')&&fits(),'original working')
    tap('practice')
    check(visible('[data-clip^="practice-"]')&&fits(),'practice intro')
    check(get('.problem p').textContent!==task&&get('.problem h1').textContent===title,'same skill with new givens')
    check(save().last===original.last,'starting practice changed resume')
    tap('previous')
    check(get('dialog .lesson').innerText===example,'old solution changed')
    tap('close')
    tap('guide');tap('guide')
    check(visible('[data-clip^="practice-"]'),'return from help')
    solve()
    check(visible('main .lesson')&&fits(),'practice working')
    check(get('main .lesson').innerText!==example,'new solution missing')
    const now=save()
    check(now.pages[id].plays===2&&now.pages[id].due===original.pages[id].due,'review scheduling')
    check(Object.keys(now.pages).length===id+1&&now.last===original.last,'unexpected progress')
    tap('forward')
    if(id===41)check(document.body.dataset.view==='end','ending unavailable')
    else check(visible('[data-clip="story-'+(id+1)+'"]'),'next stop')
    tap('map')
   }
   return issues
  })
  assert.deepEqual(failures,[])
  assert.deepEqual(errors,[])
  console.log('All 42 practice routes, worked examples and return paths passed at 320 px.')
 }finally{await page.close()}
}
