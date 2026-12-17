// Lines 1–14 follow the clues. The last line plays only at the lake.
const passengers={
 firefly:{
  name:'Chutki',kind:'Firefly',
  hello:'Front seat! I’m training to be a headlight. Watch me do high beam.',
  lines:[
   'A silver ticket! Hold it up. I can shine right through the scratch marks. Oh. Those are my fingerprints.',
   'That’s my whole family spelling ROW 4! The dot on the end is Nana. He fell asleep.',
   'Three thousand four hundred kilometres? I’ve got a cousin who knits. Give her a century.',
   'My light goes off every few seconds. Imagine having to ask first.',
   'Fourteen envelopes in a row. Thirteen gaps. I checked by flying through each one.',
   'Same paw print, half the size on the model. Still guilty.',
   'Tell Luna I tried looking in the water once. I thought I’d made a friend.',
   'My headlight audition! Wait. Why are all the owls wearing sunglasses?',
   'We could put a light on each side of the lake. I’ll take this side. NANA!',
   'One touch and we’re past the lake. My wings are dry. My reflection is soaked.',
   'I’ll trace the arc. You do the two straight edges. Race you!',
   'Forget steam. Put me in the projector. I can hold a glow for a whole sec—',
   'I made it here in one minute! That’s going to do wonders for the average.',
   'Row four again! Nana, wake up. We’re in the credits.'
  ],
  end:'I got the job! Luna hired me to light the aisle. Low beam. Apparently that part’s important.'
 },
 owl:{
  name:'Golu',kind:'Owl',
  hello:'I’m here to file a complaint about bright lights. Kindly dim the stars.',
  lines:[
   'One silver ticket. No seat number. I shall put this in my file marked “Hmm”.',
   'Row four. I had the lower berth. I woke up with frost on my eyebrows.',
   'A hat that big would block every streetlight in town. May I borrow it?',
   'A night off seems reasonable. I take one every day.',
   'That paw looks familiar. I’ve seen it on all my rejected complaints.',
   'A scale model of the bridge. Excellent. I shall submit a proportionally smaller complaint.',
   'I sent my regards by radio. Biscuit thinks I said “send pakoras”. Let’s leave it.',
   'The strongly worded hoot was mine. The second was an echo. Please log both.',
   'Measured from eye level, you say? Then I shall stay seated.',
   'A tangent touches the lake once. That’s one more bath than I had planned.',
   'The duck wants gold trim on the arc. His bill includes two straight edges. I object.',
   'I painted only the outside. Any objections from inside the tank must be made in writing.',
   'I timed every delay. The most common excuse was “cat on track”. It was the same cat.',
   'One duck, three hats, one ticket. I’ve never enjoyed enforcing a rule so much.'
  ],
  end:'I withdraw my complaint. The lights can stay. Luna saved me the seat in her shadow.'
 }
}
const owl=`<path d="M12 26 9 7l20 10q11-4 22 0L71 7l-3 21q14 43-28 44T12 26" fill="#c87346" stroke="#572946" stroke-width="3"/>
 <path d="M14 49Q40 34 66 49Q61 70 40 70T14 49" fill="#ffd789"/>
 <path d="M19 55q21 6 42 0L52 65H28Z" fill="#4e9cae"/><path d="m40 53 8 6-8 7-8-7Z" fill="#ec5750"/>
 <circle cx="26" cy="36" r="17" fill="#fff2cc"/><circle cx="54" cy="36" r="17" fill="#fff2cc"/>
 <g class="owlEyes" fill="#2d2046"><circle cx="26" cy="37" r="10"/><circle cx="54" cy="37" r="10"/>
 <path d="M15 32h22m6 0h22" stroke="#ad6448" stroke-width="6"/><path d="M29 36h1m27 0h1" stroke="white" stroke-width="5" stroke-linecap="round"/></g>
 <path d="m33 45 7-5 7 5-7 8Z" fill="#f8a32e"/> `
const firefly=`<path fill="#bafdf9" d="M37 49Q0 31 2 55Q4 71 36 57M43 49Q80 31 78 55Q76 71 44 57"/>
 <circle cx="40" cy="59" r="16" fill="#fff16e" stroke="#f9ad30" stroke-width="4" class="lampTail"/>
 <path d="M29 19 19 8m32 11L61 8" stroke="#8bebd8" stroke-width="4"/>
 <g fill="#ffe772"><circle cx="18" cy="7" r="5"/><circle cx="62" cy="7" r="5"/></g>
 <rect x="11" y="15" width="58" height="42" rx="21" fill="#22989b"/>
 <g stroke="#ffad3b" fill="#163356" stroke-width="4"><circle cx="26" cy="32" r="13"/><circle cx="54" cy="32" r="13"/></g>
 <path d="M28 29h1m27 0h1" stroke="white" stroke-width="7" stroke-linecap="round"/><path d="M33 46h14q-7 14-14 0" fill="#fff"/> `
export const avatar=id=>id?`<svg class="passenger ${id}" width="80" height="80" viewBox="0 0 80 80" aria-hidden="true">${id==='owl'?owl:firefly}</svg>`:''
export const nameOf=id=>passengers[id]?.name||''
export function remark(id,ch){
 if(!id)return ''
 const friend=passengers[id]
 return `<div class="cabLine">${avatar(id)}<div><strong>${friend.name}</strong> ${ch===15?friend.end:friend.lines[ch-1]}</div></div>`
}
export const welcome=id=>id?nameOf(id)+' · '+passengers[id].hello:'Optional · Tap again to leave the seat empty.'
export function seating(id){
 return `<div class="seating"><div class="caps">One spare seat · Pick a passenger</div>
 <div class="cabSeats">${Object.entries(passengers).map(([key,p])=>
 `<button class="glass" data-seat="${key}" data-do="seat${key}" aria-pressed="${key===id}">${avatar(key)}<span>${p.name}<small>${p.kind}</small></span></button>`).join('')}</div>
 <div class="cabReply" role="status">${welcome(id)}</div></div>`
}

// Unscored, reveal-on-request prompts. Each uses a clue as a retrieval cue.
export const memories=[
 ['A silver ticket flashes every 4 seconds, a lamp every 6. They flash together now. How long to the next match?', '12 seconds. The first shared positive multiple of 4 and 6 is 12.'],
 ['A firefly follows y = (x − 4)². How many places does it meet the rail y = 0?', 'Just one. Only x = 4 makes the square zero. The curve touches the rail there.'],
 ['One tape reads x + y = 8, another reads 2x + 2y = 16. How many real pairs fit?', 'Infinitely many. Doubling the first equation gives the second, so both show the same line.'],
 ['Chalk reads x² + 4 = 0. Can a real number fit?', 'No. The square would have to be −4, but a real square is always at least zero.'],
 ['Biscuit stamps 8, 8, 8, 8 forms on four nights. Is that an arithmetic progression?', 'Yes. The difference is always zero. A constant sequence counts.'],
 ['On a model, a 6 cm print shrinks to 2 cm. What happens to a matching 9 cm print at the same scale?', 'It becomes 3 cm. Every length is multiplied by 2/6, or one third.'],
 ['A relay sits halfway from (−4, 2) to (2, 6). Where is it?', 'At (−1, 4). Average the two x values and the two y values separately.'],
 ['The beam rises 3 m over a horizontal run of 4 m. What is the tangent of its angle above the horizontal?', '3/4. Divide the rise by the horizontal run. The beam length is the hypotenuse.'],
 ['You look down at the duck at 45° from 7 m above the water. How far across the water is he from the point directly below you?', '7 m. The angle of elevation is also 45°, so the right triangle has equal legs.'],
 ['A straight track touches a circular lake just once. What angle does it make with the radius there?', '90°. The radius to the point of contact is perpendicular to the tangent.'],
 ['A quarter dial has radius 4 cm. Is 2π cm enough trim for its whole boundary?', 'No. That covers the arc. Add two radii for a total of (2π + 8) cm.'],
 ['Two solid cubes of side 1 m join face to face. How much outside area can the duck paint?', '10 m². Two of the twelve square faces are hidden where the cubes meet.'],
 ['Delays of 2, 2 and 14 minutes. Is the mean the most frequent delay?', 'No. The mean is 18 ÷ 3 = 6 minutes. The mode is 2 minutes.'],
 ['Two ordinary six-sided dice show numbers 1 to 6. Could the sum be 13? Will it always be below 13?', 'The largest sum is 12. A sum of 13 is impossible, with probability 0. A sum below 13 is certain, with probability 1.']
]
