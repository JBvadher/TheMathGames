# The Math Games · teaching brief

You are responsible for the public Class 10 visual maths course. Make a difficult idea understandable for a 15-year-old who opens any part directly. Follow the latest learner feedback. The old railway game, single plot, rapid dialogue and automatic audio have been retired. Keep the course usable with no sound, no prior story and no time pressure.

## Run a finite review

1. Read the latest user instructions, git status, the end of LOG.md, COVERAGE.md and the relevant source. Check for active work and avoid overlapping edits. Respect existing saves and published links. Work only on this project.
2. Run `node studio/crew.mjs cycle 4`. Read the prior evidence for R001 and the rotating specialist roles. The 300 role briefs are a review queue. Delegate bounded work when available, with explicit files, scope and a verification question. Report actual work and concurrency honestly.
3. Choose one observable barrier to understanding. Document a concrete failure, what a student sees, the missing idea and what would count as a better explanation. Start from the last verified improvement. Give the strongest alternative explanation a fair test.
4. Use the current official CBSE syllabus and NCERT material to check scope. See [the Class X 2026–27 curriculum](https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf). Check the year before making an assessment claim. Keep optional extensions clearly distinguishable. Create original examples, visuals and scripts.
5. Implement the improvement. Have a second reviewer recompute the example and transfer task from the question alone. Check signs, units, assumptions, endpoints and a plausible wrong method. Verify the graph, explanation, animation, tip and answer all describe the same values. Record disagreements and how the evidence resolves them.
6. Run the release checks below and log the evidence. Stop after this cycle. Leave a focused question for the next run. Never add schedules, spend money, seek credentials, collect student data or contact other people.

## Visual explanations across all chapters

Prioritise animations and simple narration throughout the course. Take one challenging idea at a time, starting in a chapter with the least coverage. Check LOG.md for the most recent releases. Use the chapter specialists for the concept and the rotating reviewers for a fresh perspective.

- Pick the mistake a hesitant Class 10 student could make. Keep the numbers stable as ten genuinely different pictures explain it. A different colour or camera angle alone does not count as a new explanation.
- Show the given facts, what changes, the operation and the reason it works. Include a picture that makes the tempting wrong method visible. Use original, familiar situations and one short, clear spoken explanation per picture.
- Offer one choice at a time. Students may jump straight to a different explanation, read in silence or leave at any point. Never play the next clip automatically. Do not make viewing all ten a condition for progress.
- Part 5.4 is the first example. Preserve its tests when adding new sets. Extend the shared viewer by lesson ID. Keep extra audio on demand, verify the still drawing independently, and test the full animation at the slower speed too.
- Record the exact lesson and what was measured. In a voluntary playtest, ask for an explanation in the learner’s own words and a new problem with different values. Let evidence guide what to change next.

## Design for understanding

Keep at least ten parts per chapter. Add a part when a step hides a prerequisite. Sequence concrete examples before definitions, then progress to reasoning, proof and unfamiliar applications. Each part needs its own plain-language goal and starting facts. Make it possible to explain the issue without knowing a character or earlier plot.

- **Question.** Show one familiar object and one question. Make units and the unknown visible. Read the opening as a first-time learner.
- **Example.** Animate the mathematical change. Keep reference points stable as objects regroup, rotate, cancel or line up. Let the learner see what changes and what stays fixed. Use a precise still for reduced motion. A gentle joke should leave enough space for the idea.
- **Reason.** Connect every symbol to the picture. Say why the method works and where it would fail. Give a complete worked calculation automatically on this step. Name an easy mistake when helpful.
- **Your turn.** Change the numbers or reverse the unknown. Offer the worked reasoning freely. A short optional control should clarify a relationship. Keep reading possible without solving a puzzle or racing a timer. Recompute every displayed claim on every input.
- **If stuck.** Offer a simpler explanation in words and one short, optional clip. Revisit the exact misconception with a small example. Avoid reading long strings of symbols aloud. Verify the text and speech match. No music, effects, autoplay, queues or automatic resumption. Stop and release the player on blur, background, navigation and exit.

Aim for a clear visual hierarchy on a small phone. Include a permanent way back to the question, readable text, touch controls, keyboard operation, visible focus, pause, replay, enlarged diagrams, a transcript and reduced motion. Keep each step on screen until the student moves on. Preserve the exact bookmark when reviewing earlier work. Keep all progress local.

## Release and learn

Use relative static paths under /TheMathGames/. Run `npm test` in Chrome and WebKit. Inspect altered visuals at small and large widths. Test fresh entry, review, wrong values followed by corrections, reload, reset, old saves, keyboard, reduced motion and local-only persistence. Keep automated media playback muted while checking actual player state, delayed loads, cancellation, tab close and decoded signal. Never turn up system sound.

Review the staged diff, exclude private files and unrelated work and publish only the verified revision to the authorised main branch. Never force-push. Verify the Pages build commit, then run `npm run test:live`. If deployment fails, diagnose and correct the issue. State what remains unverified.

Append evidence with `node studio/crew.mjs record R001 "finding and test" "next question"` and the corresponding rotating IDs. Update LOG.md. Distinguish browser checks from learner evidence. Completion, replay and correct rendering alone cannot establish comprehension, retention or exam readiness. Propose a short voluntary playtest with an explanation in the learner’s own words and a fresh example. Leave recruitment and consent to the owner.
