import {mastery} from './mastery.js'
import {foundations} from './foundations.js'
import {mountModel} from './models.js'
import {tracks} from './narration.js'

// Three challenges per skill. After those, mix in the other two skills in
// the chapter. Each round stays fixed until the player completes it.
export function challenge(id,completed){
 const mix=completed-3
 if(mix<0)return {label:['Level 2 · Spot it','Level 3 · Apply it','Level 4 · Crack it'][completed],item:mastery[id][completed]}
 const other=id-id%3+(id+1+mix%2)%3
 return {label:'Chapter mix',item:mastery[other][2-Math.floor(mix%6/2)]}
}

const duck=`<svg class="quizDuck" aria-hidden="true" viewBox="0 0 84 80">
 <circle cx="42" cy="40" r="37" fill="#185577"/>
 <path fill="#fff5d9" d="M21 61Q28 57 24 40Q17 24 34 14Q36 6 25 4Q41 1 46 12Q52 4 60 8L54 15Q73 24 65 47Q59 60 68 66Q45 86 21 71Z"/>
 <path fill="#ffad42" d="M46 39Q52 37 58 41L79 43Q80 50 60 53Q47 55 42 49Z"/>
 <path fill="none" stroke="#ba541b" stroke-width="2" stroke-linecap="round" d="M51 47q10 2 18 0"/>
 <g class="shades" fill="#081938" stroke="#081938" stroke-width="3"><path d="M18 29h54M29 29q3 20 17 8l2-8m7 0q4 20 14 4v-4"/>
 <path stroke="#93dfed" d="m36 34 3-3m21 3 3-3"/></g></svg>`

export function quiz(el,{label,item,payoff},onSolve){
 const [prompt,right,a,b,why]=item
 el.innerHTML=`<div class="quizHeading">${duck}<div><strong>${label}</strong><span>Duck’s challenge</span></div></div>
 <p class="quizQuestion"></p><div class="answers"></div><div class="reason" tabindex="-1" role="status"></div>`
 el.querySelector('p').textContent=prompt
 const reason=el.querySelector('.reason')
 const answers=el.querySelector('.answers')
 const options=[a,b]
 if(Math.random()<.5)options.reverse()
 options.splice(Math.floor(Math.random()*3),0,right)
 let missed=false
 for(const answer of options){
  const button=document.createElement('button')
  button.className='glass'
  button.type='button'
  button.textContent=answer
  answers.append(button)
  button.onclick=()=>{
   const correct=answer===right
   button.setAttribute('aria-pressed','true')
   button.classList.add(correct?'hit':'miss')
   button.disabled=true
   const reply=correct?(missed?'Got it on the rebound!':'Nailed it!'):'One more go?'
   reason.textContent=reply+' '+why
   if(correct){
    if(payoff){
     const ending=document.createElement('p')
     ending.textContent=payoff
     reason.append(ending)
    }
    el.classList.add('solved')
    for(const child of answers.children)child.disabled=true
    onSolve?.()
   }else missed=true
   const target=correct?reason:answers.querySelector(':enabled')
   target.focus({preventScroll:true})
   reason.scrollIntoView({block:'nearest'})
  }
 }
}

export function tutor(id,puzzle,step,{modal,listen,worked,bind}){
 const [,basic,bridge,stretch]=foundations[id]
 const names=['Picture it','Your puzzle','Go further']
 const file=['basics-','guide-','deeper-'][step]+id
 const tabs=names.map((name,i)=>`<button data-step="${i}" ${step===i?'aria-current="step"':''}>${name}</button>`).join('')
 const lesson=[
  `<div class="caps">A separate example</div><p>${basic}</p><div class="model"></div><p class="watchFor">${bridge}</p>`,
  `<p>${tracks[id][1]}</p><div class="model"></div>${worked(puzzle)}`,
  `<p>${stretch}</p><section class="duckQuiz"></section>`
 ]
 modal('Let’s unpack it',`<section class="tutor">
 <nav aria-label="Explanation steps">${tabs}</nav>${listen(file)}
 ${lesson[step]}
 <div class="tutorNav"><button class="textbtn" data-do="close">Back to game</button>
 ${step<2?`<button class="gold" data-step="${step+1}">${names[step+1]} →</button>`:''}</div></section>`)
 const panel=document.querySelector('#pop .tutor')
 for(const next of panel.querySelectorAll('[data-step]')){
  next.onclick=()=>tutor(id,puzzle,Number(next.dataset.step),{modal,listen,worked,bind})
 }
 if(step===2)quiz(panel.querySelector('.duckQuiz'),{label:'Quick check',item:mastery[id][0]})
 else if(step===(id===4?1:0))mountModel(panel.querySelector('.model'),id,puzzle)
 bind(panel.querySelector('[data-clip]'),file)
}
