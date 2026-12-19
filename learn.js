import {skateChallenge} from './skatePractice.js'
import {mountLine,lineTips} from './lineLab.js'
import {mountPoly} from './polyLab.js'
import {checks} from './checks.js'
import {mastery} from './mastery.js'
import {foundations} from './foundations.js'
import {mountModel} from './models.js'
import {tracks,labTips} from './narration.js'

// Three challenges per skill. After those, mix in the other two skills in
// the chapter. Each round stays fixed until the player completes it.
export function challenge(id,completed){
 let mix=completed-3
 if(mix<0)return {label:['Level 2 · Spot it','Level 3 · Apply it','Level 4 · Crack it'][completed],item:mastery[id][completed]}
 if(id>=3&&id<=5){
  if(mix%2===1)return skateChallenge(id,(mix-1)/2)
  mix/=2
 }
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

// Give a different next move for each distractor. The question object is
// shared with chapter mixes, so the nudge follows it there as well.
const nudges=new Map([
 [checks[0],['More bags than badges? Put at least one badge in each bag.', 'One bag works. Try splitting it into two equal piles, then try again.']],
 [checks[1],['Four minutes is too soon for even one spray. Count forwards by eights.', 'Both happen at minute 96. Look for an earlier meeting.']],
 [checks[2],['That block has 36 dots. It needs to fit inside the shorter strip.', 'A block of 12 leaves six dots on the 18-dot strip. Check which prime you copied twice.']],
 [mastery[0][0],['Three seconds fits. Can you join pairs of those clips without leaving any out?', 'A 72-second clip is longer than either loop. We need a length that fits inside both.']],
 [mastery[0][1],['18 cm is the side of one square. Count the stars in one row, then count the rows.', 'Adding rows and columns misses some squares. How many stars are in two rows of three?']],
 [mastery[0][2],['Seven fits both piles after the leftovers. Try joining two bags of each colour.', 'Two works. Do the remaining bag counts, 21 and 28, share a factor?']],
 [mastery[1][0],['On beat 2 neither drummer has played a second hit. Count up in sixes.', 'They do play together then. Did they also meet halfway there?']],
 [mastery[1][1],['Did you count the attack already happening? Start with the next one.', 'The attacks keep repeating. Add the same interval until you pass minute 100.']],
 [mastery[1][2],['The cat started two seconds late. Does 24 minus that delay divide evenly by 8?', 'The cat meows at 10, but 10 is between beats 6 and 12. Try the next meow.']],
 [mastery[2][0],['200 is bigger than both passwords. Look for powers they can both spare.', 'Both have a 5. Is there a 2 in each password too?']],
 [mastery[2][1],['18 divides both numbers. The lock wants a number both can divide into.', '720 is divisible by both. Does half of it work too?']],
 [mastery[2][2],['That matches the product. Now check whether 12 divides 72 exactly.', '144 gives the right LCM. What is the greatest factor it shares with 12?']],
 [checks[3],['Both factors vanish at the same position. Count different spots on the ground.', 'Try putting 4 in place of x. What is zero squared?']],
 [checks[4],['That’s one root. The square gives two identical factors. Count both.', 'A plus inside the bracket needs a negative input to cancel it.']],
 [checks[5],['At x = 1, adding 3 changes the output from zero to three.', 'Try x = 5 in the changed bracket. Does it still vanish?']],
 [mastery[3][0],['A touch is enough. What height does the drone reach at the bounce?', 'The height needs to be zero. The horizontal position can be anywhere.']],
 [mastery[3][1],['At x = 0 the output is −9. Which number squared makes 9?', 'Squaring either of those gives 81. We need a square of 9.']],
 [mastery[3][2],['It touched once before the lift. Can the lowest point still reach zero?', 'A square is never negative. Could it cancel the extra 1?']],
 [mastery[5][0],['At −5 this gives −10. What would cancel the minus five?', 'Five times −5 is −25. Look for a way to make zero.']],
 [mastery[5][1],['Check x = 2. The middle term needs to cancel the other two terms.', 'Both zeroes fit. Now multiply the whole expression to get the requested leading coefficient.']],
 [mastery[5][2],['At x = 0 the output is 4. What would scale it to 8?', 'At x = 0 the brackets already give 4. Multiplying by 8 takes us to 32.']],
 [mastery[4][0],['7 + (−2) gives positive 5. Flip the signs and check both clues.', 'The sum works! Two negatives multiply to a positive. We need opposite signs.']],
 [mastery[4][1],['The leading coefficient is 2. Divide 7 by 2 before subtracting the known zero.', 'The product is 3 divided by 2. Can 3 times 1 give that?']],
 [mastery[4][2],['Each square is positive and one zero is already 1. Add the other square too.', 'Squaring the sum counts an extra 2pq. Remember that pq is negative.']]
])

export function quiz(el,{label,item,payoff,tips},onSolve){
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
   button.setAttribute('aria-label',answer+(correct?' · correct':' · try again'))
   button.classList.add(correct?'hit':'miss')
   button.disabled=true
   const reply=correct?(missed?'Got it on the rebound!':'Nailed it!'):'One more go?'
   if(correct||missed)reason.textContent=reply+' '+why
   else{
    const hint=document.createElement('details')
    const summary=document.createElement('summary')
    summary.textContent='Explain the answer'
    hint.append(summary,why)
    const nudge=(tips||nudges.get(item))?.[answer===a?0:1]
    reason.replaceChildren(reply+' '+(nudge||'Try another choice or open the explanation.'),hint)
    if(item===mastery[0][1]){
     hint.insertAdjacentHTML('beforebegin','<div class="tileHint" role="img" aria-label="Two rows of three square stickers. Each side measures 18 centimetres.">'+
      '<span aria-hidden="true">★</span>'.repeat(6)+'</div>')
    }
   }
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
 const tip=lineTips[id]||labTips[id]
 const file=['basics-',tip?'lab-':'guide-','deeper-'][step]+id
 const tabs=names.map((name,i)=>`<button data-step="${i}" ${step===i?'aria-current="step"':''}>${name}</button>`).join('')
 const lesson=[
  `<div class="caps">A separate example</div><p>${basic}</p><div class="model"></div><p class="watchFor">${bridge}</p>`,
  `<p>${tip||tracks[id][1]}</p><div class="model"></div>${worked(puzzle)}`,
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
 if(step===2)quiz(panel.querySelector('.duckQuiz'),{label:'Quick check',item:checks[id]})
 else if(step===1&&lineTips[id])mountLine(panel.querySelector('.model'),id,puzzle)
 else if(step===1&&(id===3||id===5))mountPoly(panel.querySelector('.model'),id,puzzle)
 else if(step===(id===4?1:0))mountModel(panel.querySelector('.model'),id,puzzle)
 bind(panel.querySelector('[data-clip]'),file)
}
