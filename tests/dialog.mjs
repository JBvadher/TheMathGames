import assert from 'node:assert/strict'

// Use real keyboard events in a fresh save. An element.click() walkthrough
// can pass even when the element that held focus has been removed.
export async function testDialog(browser,url){
 const context=await browser.newContext({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'reduce'})
 try{
  const page=await context.newPage()
  page.setDefaultTimeout(10000)
  const dialog=page.locator('#pop[open]')
  const control=id=>page.locator('#game [data-do="'+id+'"]')
  const focused=locator=>locator.evaluate(el=>el===document.activeElement)
  const key=code=>page.keyboard.press(code)
  const heading=async title=>{
   const node=dialog.locator('#popTitle')
   assert.equal(await node.textContent(),title)
   assert.equal(await node.getAttribute('tabindex'),'-1')
   assert.ok(await focused(node),'Focus should follow the new dialog heading for '+title)
   assert.ok(await node.evaluate(el=>{
    const box=el.getBoundingClientRect()
    return box.top>=0&&box.bottom<=innerHeight
   }),'The dialog heading must be visible')
  }
  const clue=async()=>{
   await heading('A clue from Biscuit')
   const describedBy=await dialog.locator('#popTitle').getAttribute('aria-describedby')
   assert.ok(describedBy,'The clue should be announced with the focused heading')
   const copy=dialog.locator('p').first()
   assert.equal(describedBy,await copy.getAttribute('id'))
   return copy.textContent()
  }
  const escapeTo=async opener=>{
   await key('Escape')
   assert.equal(await dialog.count(),0)
   assert.ok(await focused(control(opener)),'Escape should restore focus to '+opener)
  }
  await page.goto(url)
  for(const id of ['play','board','hint'])await control(id).press('Enter')
  const first=await clue()
  await key('Tab')
  await key('Tab')
  assert.ok(await focused(dialog.locator('[data-do=hint]')))
  await key('Enter')
  const second=await clue()
  assert.ok(first.trim()&&second.trim()&&first!==second,'Another clue must expose new text')
  await escapeTo('hint')

  await control('map').press('Enter')
  await control('station1').press('Enter')
  await heading('Sweet Junction')
  await dialog.locator('[data-do=notes]').press('Enter')
  await heading('Real Numbers')
  await dialog.locator('[data-do=leaveNotes]').press('Enter')
  await heading('Sweet Junction')
  await escapeTo('station1')

  await control('station1').press('Enter')
  await dialog.locator('[data-do=workshop]').press('Enter')
  await control('opt2').press('Enter')
  assert.ok(await control('opt2').isDisabled())
  assert.ok(await control('opt0').isEnabled())
  assert.ok(await focused(control('opt0')),'A miss on the last option should wrap to the first enabled choice')
  await key('Tab')
  assert.ok(await focused(control('opt1')))
  await key('Enter')
  assert.ok(await focused(control('advance')))
 }finally{await context.close()}
}
