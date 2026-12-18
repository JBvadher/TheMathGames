# The Math Games • Moonlight Express

[Board the train](https://jbvadher.github.io/TheMathGames/) · [Directing prompt](studio/MASTER_PROMPT.md) · [Class X field guide](studio/CURRICULUM.md) · [200 specialist briefs](studio/ROLES.json)

Luna has taken the night off. Biscuit, the cat conductor, needs a co-driver. Pack laddus, set signal clocks, steer fireflies and rebuild a projector on the way to the last show at Mirror Lake.

## How to play

Choose **Start adventure**. Use the sliders, arrow keys, plus and minus buttons or the handles on interactive diagrams. Try **Check** whenever you want. **Hint** gives a clue, then a worked nudge, then a demonstration. There are no lives or time limits. The station map lets you visit any chapter, replay a puzzle with different values and try an optional exam workshop. The game tracks whether you’ve finished each puzzle without opening Hint. The map offers optional reviews when due.

After the first puzzle, give the spare seat to Chutki, a firefly with headlight ambitions, or Golu, an owl who wants the stars dimmed. You can also leave it empty. Under **Station map → Travel journal**, switch passengers or tap the selected passenger to let them off. Finish the third puzzle at any station to unlock its scene, a passenger comment and a short question with a hidden explanation.

The story route has 14 stations, 42 puzzles, 14 pocket notebooks, 14 optional guided workshops and twelve bonus games. It draws on the 2026–27 CBSE Class X mathematics curriculum. It samples skills across every chapter. It is independent of CBSE and NCERT. Coverage, retention and exam readiness need separate verification.

No sign-in, ads or game analytics. The app saves progress and preferences in this browser only. Settings lets you clear the save, change motion, replay the opening film and toggle sounds. Ordinary requests for the website go to GitHub Pages. See [GitHub’s privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

Under **Station map → Bonus games**, switch a train onto the right track, place lanterns at polynomial zeroes, plot intersecting and parallel rails, tune fountain bells with quadratics, repair a lift’s erratic stops, assemble a proof, repair a railway sign, trace constellations, build trigonometric ratios, survey distances from a lookout, decode a grouped timetable or inspect mixed tickets. **Ticket mix-up** pairs the same numbers with different questions. Four sets rotate on completion, and the game tracks first tries without hints separately from the completion badge. The optional workshop scratchpad keeps your working on screen while you compare steps. It clears when you leave that workshop. See the [coverage audit](studio/COVERAGE.md) for what still needs practice.

## Run locally

Use Node.js 22+ with npm and Google Chrome installed.

```sh
npm ci --ignore-scripts
npm start
```

Open [the local game](http://127.0.0.1:4173/TheMathGames/). The game uses browser modules, so serve it over HTTP. No build, API key, cloud database or paid service is needed.

```sh
node tests/math.mjs
npm test
```

The first command independently recalculates generated answers from displayed inputs. The suite also uses Playwright with Chrome for a walkthrough and layout checks. The tests are software checks. They do not measure what a learner remembers. Recreate the original silent animated short with `node studio/film.mjs`.

## Continue production

Read [the master prompt](studio/MASTER_PROMPT.md), [curriculum](studio/CURRICULUM.md), [log](studio/LOG.md) and [interface](studio/CONTRACT.md). In an agent environment use the master prompt with a new explicitly authorized time window. Inspect the role queue with `node studio/crew.mjs next 4`. Run `node studio/crew.mjs status` for evidence counts and `node studio/crew.mjs list` for the entire register. The queue is local bookkeeping. It uses no model credentials and launches no background services. Scheduling and actual worker capacity belong to the host session.

GitHub Pages serves the root of main. Review changes, test, and publish only intended project files. Verify the live site after deployment. All game URLs are relative to the project root. The opening illustration is documented in [art direction](studio/ART.md). [Lilita One](assets/lilita-license.txt) and [Nunito Sans](assets/nunito-license.txt) are bundled under their font licences.
