import assert from 'node:assert/strict'

export async function testPractice(browser,url){
 const page=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 try{
  await page.goto(url)
  await page.waitForSelector('[data-do=map]')
  const failures=await page.evaluate(async()=>{
   const {skateChallenge}=await import('./skatePractice.js')
   const {checks}=await import('./checks.js')
   const {duckStories}=await import('./narration.js')
   const {mastery}=await import('./mastery.js')
   const {foundations}=await import('./foundations.js')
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
    const dialog=get('dialog')
    const fitsLesson=()=>dialog.scrollWidth<=dialog.clientWidth+1
    const stage=get('#stage').innerHTML
    tap('understand')
    check(fitsLesson()&&get('.tutor').textContent.includes(foundations[id][1]),'basics')
    get('.tutor nav [data-step="1"]').click()
    const preview=get('dialog .lesson').innerText
    check(fitsLesson()&&visible('dialog .lesson'),'tutor working')
    get('.tutor nav [data-step="2"]').click()
    check(fitsLesson()&&get('.tutor').textContent.includes(foundations[id][3]),'extension')
    const choose=(scope,item,tip)=>{
     const [question,right,wrong,,why]=item
     const box=get(scope+' .duckQuiz')
     const answers=Array.from(box.querySelectorAll('.answers button'))
     check(box.querySelector('p').textContent===question&&answers.length===3,'wrong challenge')
     answers.find(b=>b.textContent===wrong).click()
     if(tip)check(box.innerText.includes(tip),'specific feedback missing')
     check(!box.innerText.includes(why),'answer leaked')
     if(item===mastery[0][1])check(box.querySelectorAll('.tileHint span').length===6,'sticker count')
     if(item===mastery[4][0])check(box.innerText.includes('positive 5'),'signed nudge')
     box.querySelector('.reason summary').click()
     check(box.innerText.includes(why),'requested reasoning missing')
     check(!box.classList.contains('solved')&&box.textContent.includes(why),'missed reasoning')
     answers.find(b=>b.textContent===right).click()
     check(box.classList.contains('solved')&&answers.every(b=>b.disabled),'correct choice')
    }
    check(!mastery.flat().some(item=>item[0]===checks[id][0]),'repeated tutor question')
    choose('dialog',checks[id])
    check(fitsLesson(),'explanation overflow')
    tap('close')
    check(get('#stage').innerHTML===stage,'tutor changed puzzle')
    solve()
    const original=save()
    const example=get('main .lesson').innerText
    check(preview===example,'tutor values differ')
    tap('understand')
    check(visible('.tutor'),'help after solve')
    tap('close')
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
    const poly=id>=3&&id<=5
    for(let i=0;i<(poly?11:4);i++){
     if(i){tap('practice');solve()}
     check(get('[data-do=practice]').disabled,'advanced too early')
     const mix=Math.floor((i-3)/2)
     const skate=i>=4&&i%2===0?skateChallenge(id,(i-4)/2):null
     const item=skate?.item||(i<3?mastery[id][i]:mastery[id-id%3+(id+1+mix%2)%3][2-Math.floor(mix/2)])
     choose('main',item,skate?.tips[0])
     const scene=duckStories[id]?.[i]
     if(scene)check(get('main .reason p')?.textContent===scene[2],'missing story pay-off')
     check(!get('[data-do=practice]').disabled&&fits(),'practice progression')
     const latest=save().pages[id]
     check(latest.challenges===i+1&&latest.due===original.pages[id].due,'challenge save or due date')
    }
    tap('forward')
    if(id===41)check(document.body.dataset.view==='end','ending unavailable')
    else check(visible('[data-clip="story-'+(id+1)+'"]'),'next stop')
    tap('map')
   }
   return issues
  })
  assert.deepEqual(failures,[])
  await page.reload()
  await page.locator('[data-do=map]').first().waitFor()
  const pages=await page.evaluate(()=>JSON.parse(localStorage.getItem('moonlight-express-v1')).pages)
  for(let i=0;i<42;i++)assert.equal(pages[i].challenges,i>=3&&i<=5?11:4)
  assert.deepEqual(errors,[])
  console.log('42 tutor paths, 138 challenges, chapter mixes and return routes passed at 320 px.')
 }finally{await page.close()}
}
