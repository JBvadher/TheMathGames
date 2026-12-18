import fs from 'node:fs'
const chapters = [
 'Real Numbers|identical cargo and signal cycles|confusing HCF and LCM',
 'Polynomials|firefly intercepts|mistaking a y-intercept for a zero',
 'Pair of Linear Equations in Two Variables|crossing tracks and cargo rates|assuming every pair has a unique solution',
 'Quadratic Equations|the flying laddu and the arch|ignoring the physical domain of a root',
 'Arithmetic Progressions|a string of station lamps|using n instead of n − 1 intervals',
 'Triangles|bridge cables|mismatching corresponding vertices',
 'Coordinate Geometry|location of the beacon|reversing section weights',
 'Introduction to Trigonometry|the searchlight|confusing opposite with adjacent when the angle moves',
 'Some Applications of Trigonometry|height of a tower|forgetting eye height',
 'Circles|the tangent rail|measuring the radius to the wrong point',
 'Areas Related to Circles|a brass moon dial|confusing an arc with an area',
 'Surface Areas and Volumes|the water tank|double-counting a hidden joint',
 'Statistics|a delay distribution|reading a frequency as the measured value',
 'Probability|the lottery drum|treating sums as equiprobable'
].map(x=>x.split('|'))
const lenses=[
 ['Syllabus editor','Compare each assessed verb against the official syllabus. Mark assessed, taught, enrichment and missing separately.','scope diff'],
 ['Proof builder','Derive a rule from definitions. State assumptions, justify every implication and find a counterexample outside the domain.','worked proof or derivation'],
 ['Misconception detective','Trigger the named misconception in a plausible student solution and teach recovery with one purposeful action.','failing case and diagnostic'],
 ['First-time tutor','Find the smallest missing prerequisite. Design a no-jargon guided rehearsal with a progressively faded cue.','scaffolded example'],
 ['Applications researcher','Verify a real application, units, physical constraints and limits of the story model.','sourced field note'],
 ['Game designer','Propose two manipulable systems. Prototype the one where the correct action has a visible mathematical effect.','playable mechanic'],
 ['Comedy writer','Write three short setups and a callback that rewards discovery, with no insult to the learner.','tested dialogue'],
 ['Motion director','Animate a meaningful invariant changing or holding. Supply the equivalent still under reduced motion.','responsive visual'],
 ['Memory researcher','Build a retrieval task in another station using a new surface context and no visible formula.','delayed variant'],
 ['Basic examiner','Build an original familiar-context task and a worked marking rationale with intermediate credit.','guided exam bridge'],
 ['Standard examiner','Build an unfamiliar multi-step transfer task. Accept equivalent correct methods.','transfer and rationale'],
 ['Sceptical tester','Try the misconception, boundary values and a correct alternative. Verify against an independent oracle.','regression test']
]
const cross=[
 'Continuing CBSE and NCERT research|Reconcile academic year, circulars, syllabus and sample papers at each release',
 'Executive producer|Prioritize the biggest observed obstacle to a memorable first session',
 'Narrative continuity|Check how every lost object and clue pays off on screen',
 'Character voice|Revise lines until characters can be identified without their names',
 'Indian setting|Check local details, units and idioms for familiarity and respect',
 'Comedy timing|Measure setup, reversal and callback beats during control handoffs',
 'Learner confidence|Remove punishment and shame from error states',
 'Working memory|Reduce simultaneous decisions for a first-time player',
 'Retrieval practice|Schedule low-stakes reviews and distinguish independent recall from support',
 'Interleaving|Mix confusable procedures in a discrimination challenge',
 'Metacognition|Elicit a prediction and compare it to a visible outcome',
 'Learning evidence|Check empirical claims against study populations and limitations',
 'Storyboarding|Draw the next shot and specify its transition and skip path',
 'Art direction|Check palette, silhouette, depth and icon clarity at phone size',
 'Character animation|Give Biscuit meaningful reactions to player choices',
 'Cinematography|Direct a short original story clip with captions and a still alternative',
 'Sound design|Tune opt-in audio feedback and its silent equivalent',
 'Interaction design|Make primary actions and recovery discoverable with one thumb',
 'Keyboard access|Complete a journey without a pointer and check focus order',
 'Screen reader access|Verify usable names, spoken equations and live regions',
 'Vestibular comfort|Audit motion, pause controls and reduced-motion fallback',
 'Performance|Profile first interaction, image weight and frame pacing',
 'Local saves|Test corrupt saves, upgrades, device reset and blocked storage',
 'Privacy|Audit outbound traffic and remove identifying data',
 'Security|Review dependency provenance, DOM sinks and publication paths',
 'Media rights|Track original assets and local font licence files',
 'Math quality|Independently recompute generator answers and equivalent forms',
 'Responsive layout|Exercise small phones, landscape and enlarged text',
 'Browser compatibility|Verify multiple real engines and report gaps',
 'Release engineering|Verify public paths, cache freshness and deployed asset hashes',
 'Playtest design|Specify consent-aware comprehension and fun measures without tracking children',
 'Independent editor|Try to falsify the release summary and record remaining gaps'
]
const roles=cross.map(row=>{const [name,task]=row.split('|');return {name,task,output:'evidence and a verified change or grounded decision'}})
chapters.forEach(([topic,prop,trap],i)=>lenses.forEach(([job,brief,output])=>roles.push({chapter:i+1,name:topic+' / '+job,task:brief+' Context: '+prop+'. Check for '+trap+'.',output})))
// Append-only IDs keep all existing review history meaningful.
const extension=[
 ['Analogy writer','Turn the hardest definition into a short scene from everyday life. Test it with the smallest example and name where the analogy breaks.','spoken example verified against the current values'],
 ['Visual tutor','Build a control that changes one quantity and animates its effect on the others. Make the same relationship legible with motion off.','phone-tested interactive model'],
 ['Difficulty editor','Replace the weakest repeated practice item with a new constraint, reversal or unfamiliar use. Preserve a way back to a simpler example.','challenging variant and independent solution'],
 ['Feedback auditor','Try a wrong answer, change one value, then correct it. Compare each displayed claim to the active controls, including negative signs and units.','reproduction and regression test'],
 ['Story and sound director','Write a two-voice exchange where a character changes their mind after seeing the maths. Keep a quiet alternative and listen for pronunciation.','auditioned dialogue and captions'],
 ['Transfer examiner','Find a novel use outside the train. Check each distractor and require the learner to distinguish the right method from a tempting alternative.','worked case and distractor audit'],
 ['Comprehension coach','Build one tiny action that exposes a misconception before solving. After help, check understanding with changed numbers and fade one cue.','miniature challenge and recovery path']
]
chapters.forEach(([topic,prop,trap],i)=>extension.forEach(([job,brief,output])=>roles.push({chapter:i+1,name:topic+' / '+job,task:brief+' Start with '+prop+'. Check for '+trap+'.',output})))
roles.push({name:'Cross-chapter story editor',task:'Connect two otherwise unrelated scenes through a decision that changes a later puzzle. Review continuity, agency and replay.',output:'tested story fork and return path'})
roles.push({name:'Learning cycle reviewer',task:'Read the last three reviews. Try to break a claimed improvement and define one more demanding check for the next round.',output:'independent release check and next experiment'})
roles.forEach((r,i)=>r.id='R'+String(i+1).padStart(3,'0'))
if (roles.length!==300 || new Set(roles.map(r=>r.name)).size!==300) throw Error('Invalid crew')
const file=new URL('./evidence.jsonl',import.meta.url)
const log=fs.existsSync(file)?fs.readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(x=>JSON.parse(x)):[]
const latest=id=>log.filter(x=>x.id===id).at(-1)
const [cmd='next',arg='4',...rest]=process.argv.slice(2)
const role=roles.find(r=>r.id===arg)
if(cmd==='record'){
 const [evidence,next]=rest
 if(!role||!evidence||!next) throw Error('record R001 "path + verified finding" "next improvement"')
 fs.appendFileSync(file,JSON.stringify({at:new Date().toISOString(),id:arg,evidence,next})+'\n')
}else if(cmd==='list') console.log(JSON.stringify(roles,null,2))
else if(cmd==='show'&&role) console.log(role,log.filter(x=>x.id===arg))
else if(cmd==='next'||cmd==='cycle'){
 const ordered=roles.slice(cmd==='cycle'?200:1).sort((a,b)=>(latest(a.id)?.at||'').localeCompare(latest(b.id)?.at||''))
 console.log([roles[0],...ordered.slice(0,Math.min(roles.length-1,Math.max(0,Number(arg)-1)))].map(r=>({...r,previous:latest(r.id)})))
}else if(cmd==='status') console.log(roles.filter(r=>latest(r.id)).length+' / 300 roles with evidence, '+log.length+' reviews')
else throw Error('Use list, next N, cycle N, status, show R001, or record R001 "evidence" "next"')
