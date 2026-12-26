# The Math Games · Class 10 visual maths

[Choose a chapter](https://jbvadher.github.io/TheMathGames/) · [Start with the photo wall](https://jbvadher.github.io/TheMathGames/#lesson/1/1/0) · [Watch a wheel measure its circumference](https://jbvadher.github.io/TheMathGames/#lesson/11/2/1)

Each of the 14 chapters has ten short, independent lessons. Take as long as you need on each screen. Start with a question, watch an example, see why the maths works and try a related problem. Open **Show worked answer** whenever you like. Finishing a lesson records a visit through the material. You can return to any part for another look.

- Use **Read all** to see the explanation together. Enlarge, pause or replay a diagram. Left and right arrows move between steps.
- Try changing [a pair of zeroes](https://jbvadher.github.io/TheMathGames/#lesson/2/9/2) or [the time on two fare graphs](https://jbvadher.github.io/TheMathGames/#lesson/3/4/2). Watch both calculations update.
- Lessons open silently. **Listen** plays one short tip and displays its text. Open settings for slower speech, silent reading or reduced motion.
- No sign-in. Bookmarks and completion stay in this browser. Older game saves remain separate and untouched. Clearing lesson progress only resets the visual course.

## Run locally

Use Node.js with npm and Google Chrome installed. From this directory run the following commands.

```sh
npm ci --ignore-scripts
npx playwright install webkit
npm start
```

Open [the local course](http://127.0.0.1:4173/TheMathGames/). Run `npm test` in another terminal for the current Chrome and WebKit suites. Run `npm run test:live` after the Pages build. Tests use isolated browser storage. The released site is static and requires no local build.

## Work on a lesson

[Teaching brief](studio/MASTER_PROMPT.md) · [Topic map](studio/COVERAGE.md) · [Voice production](studio/VOICES.md) · [Review log](studio/LOG.md)

The active entry point is `course.js`. Each lesson has a goal in `focus.js`, seven text fields in `algebra.js`, `geometry.js` or `measures.js`, illustrations in the matching Art module and an optional transcript in `coach.js`. The tests are `tests/course.mjs` and `tests/lessonAudio.mjs`. Earlier campaign files, individual game tests and workshop notes are historical material. The previous public build is preserved in Git at `7ca44cf`.
