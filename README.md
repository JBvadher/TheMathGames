# The Math Games • Moonlight Express

[Board the train](https://jbvadher.github.io/TheMathGames/) · [Directing prompt](studio/MASTER_PROMPT.md) · [Class X field guide](studio/CURRICULUM.md) · [300 specialist briefs](studio/ROLES.json)

Luna has taken the night off. Biscuit, the cat conductor, needs a co-driver. Pack laddus, set signal clocks, steer fireflies and rebuild a projector on the way to the last show at Mirror Lake.

## How to play

Choose **Start adventure**. Use the sliders, arrow keys, plus and minus buttons or the handles on interactive diagrams. Try **Check** whenever you want. **Hint** gives a clue, then a worked nudge, then a demonstration. There are no lives or time limits. The station map lets you visit any chapter, replay a puzzle with different values and try an optional exam workshop. The game tracks whether you’ve finished each puzzle without opening Hint, How to solve, Did not understand or the previous example. The map offers optional reviews when due.

Tap **Listen** to hear Biscuit and Mira talk through the problem. **How to solve** gives you a short, spoken guide when sound is on. After you finish, Biscuit asks a question and Mira explains the idea. Three worked steps appear automatically using your puzzle’s numbers. Use the speaker to mute the game or **Settings → Voice speed** for slower speech. All 42 story puzzles have [two free, pre-recorded synthetic voices](studio/VOICES.md). You can play silently using the same text.

Tap **Did not understand** during a puzzle or after the answer. **Picture it** walks through a separate example. **Your puzzle** uses the current numbers. **Go further** adds a deeper idea and a quick check with a reason for the answer. Each of the 42 checks is separate from the replay questions. After a miss you can try again or tap **Explain the answer**. All nine puzzles across the first three chapters have controls inside the explanation. At Station 3, try pouring lemonade, swapping the cats’ backpacks or comparing scooter fares. The examples follow your puzzle’s numbers. Try **Your puzzle** at Firefly Pass. Find both zeroes by moving a firefly along the graph, compare factor pairs or stretch the arch while keeping its zeroes fixed. Close it to return to your attempt.

Choose **Try another** after any story puzzle to practise the same skill with a different task. **Review last solution** lets you compare the previous example without losing your current attempt. It counts as help. Extra practice keeps your scheduled review time and your place in the story. Each puzzle cycles through three or four versions. After each extra solve, Duck offers a challenge. Answer to advance through three levels of questions, then practise a mix from the chapter. You can always continue the story. At Firefly Pass, 12 harder skate questions alternate with the chapter mix. Try finding the gap between two zeroes or deciding whether a vertical shift alone can put them where you want. The 138 questions have written explanations, and two routes have their own narrated side stories. Try the silent disco at The snack express or the vault at The missing pair.

After the first puzzle, give the spare seat to Chutki, a firefly with headlight ambitions, or Golu, an owl who wants the stars dimmed. You can also leave it empty. Under **Station map → Travel journal**, switch passengers or tap the selected passenger to let them off. Finish the third puzzle at any station to unlock its scene, a passenger comment and a short question with a hidden explanation.

After the third puzzle at **Whisker Bridge**, watch **The holiday stamp** to see Biscuit discover his mistake. You can replay the film in the travel journal. With reduced motion, step through the four captioned illustrations at your own pace.

The story route has 14 stations, 42 puzzles, 14 pocket notebooks, 14 optional guided workshops and 20 bonus games. It draws on the 2026–27 CBSE Class X mathematics curriculum. It samples skills across every chapter. It is independent of CBSE and NCERT. Coverage, retention and exam readiness need separate verification.

No sign-in, ads or game analytics. The app saves progress and preferences in this browser only. Settings lets you clear the save, change motion, replay the opening film and toggle sounds. Ordinary requests for the website go to GitHub Pages. See [GitHub’s privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Bonus games

Choose **Station map → Bonus games**. Every game is open from the start.

In **Duck’s rooftop shoot**, move Duck to catch two photos at the green camera line. Choose a close-up or play a prank on Biscuit. Your choice changes the task, the film poster and the ending. Then set up two cameras on a new jump before seeing its graph. **Did not understand** brings back the graph and a spoken clue. **Show me** places both cameras. Complete the shoot to rotate through four jumps.

In **Midnight skatepark**, tap the track or use the slider to help Duck tag both spots at height zero. Predict what happens as the track rises. Then rebuild it to hit two new targets. For a clue and a demonstration, tap **Did not understand** and then **Show me**. Collect the badge to advance to the next of four tracks.

In **The late meow**, Biscuit misses his cue. Tap the drumbeat that matches his first duet and find the next one. The remix changes the numbers and hides the dots until you ask for help or guess. When Duck moves the mic by one second, decide whether the rhythms can ever meet. Four sets rotate on completion.

Try **Duck’s silent disco** to hear Biscuit and Mira turn a poster into a light show. Adjust the sticker side until the largest squares cover the whole poster, then count them. Turn the gold and mint decks to find their first shared flash. The numbers stay the same as the units change. Use **Hint** followed by **Show me** for a demonstration. Replay to cycle through four sets.

| Game | What you do |
|---|---|
| Duck’s rooftop shoot | Compare zeroes with camera heights, direct the shot and predict a new pair. |
| Midnight skatepark | Skate through zeroes, predict a repeated zero and rebuild the curve. |
| The late meow | Help Biscuit sing on the beat when his first meow comes late. |
| Duck’s silent disco | Fit square stickers and sync two lights. |
| The shunting yard | Switch tracks to load factors and multiples. |
| Lantern patrol | Find zeroes and check their sum and product. Hints clear as you move or edit. Enter 1½, 1 1/2, 3/2 or 1.5 for one and a half. |
| Junction detective | Plot two lines and investigate where they meet. |
| Fountain orchestra | Place bells where a jet of water reaches them. |
| The duck’s express lift | Repair the floor log and find a skipped stop. |
| The proof carriage | Put a mathematical argument together. |
| The sign shop | Match and repair triangular signs. |
| The star atlas | Trace a constellation on a coordinate grid. |
| Signal school | Build the six trigonometric ratios. |
| Skyline survey | Aim a camera and measure the gap between lunchboxes. |
| The harbour crane | Route two tangent cables to a circular shore. |
| Mooncake workshop | Glaze a segment and trace its boundary. |
| Moon moulds | Carve a hollow, then paint the exposed surfaces. |
| The delay bureau | Investigate a grouped timetable using three methods. |
| Signal photo booth | Photograph every possible pair of lamps and test the odds with simulated flashes. |
| Ticket mix-up | Decide which method to use when two stories share the same numbers. |

In **Ticket mix-up**, four sets rotate on completion, and the game tracks first tries without hints separately from the completion badge. The optional workshop scratchpad keeps your working on screen while you compare steps. It clears when you leave that workshop. See the [coverage audit](studio/COVERAGE.md) for what still needs practice.

## Run locally

Use Node.js 22+ with npm and Google Chrome installed.

```sh
npm ci --ignore-scripts
npm start
```

Open [the local game](http://127.0.0.1:4173/TheMathGames/). The game uses browser modules, so serve it over HTTP. No build, API key, cloud database or paid service is needed.

```sh
node tests/math.mjs
node tests/states.mjs
npm test
```

The first command independently recalculates generated answers from displayed inputs. The second checks control states and wrong-answer feedback. The suite also uses Playwright with Chrome for a walkthrough and layout checks. The tests are software checks. They do not measure what a learner remembers. Recreate the original silent animated short with `node studio/film.mjs`.

Run `node tests/startup.mjs` for three cold starts in Chrome at 320 px with simulated 90 ms latency and 240 KiB/s downloads. This local benchmark includes automated taps. Actual phones and connections will vary.

For the mobile checks, use the Chrome and WebKit browser engines with Playwright touch profiles. These emulate phones on a computer. The audio test decodes all 254 clips.

```sh
npx playwright install webkit
node tests/mobile.mjs --full
node tests/skate-motion.mjs
node tests/audio.mjs
```

Append `--live` to any of the three test commands to check the public release.

## Continue production

Read [the master prompt](studio/MASTER_PROMPT.md), [curriculum](studio/CURRICULUM.md), [log](studio/LOG.md) and [interface](studio/CONTRACT.md). In an agent environment use the master prompt under the authorized production schedule. Inspect the role queue with `node studio/crew.mjs next 4` or rotate through the 100 new learning specialists with `node studio/crew.mjs cycle 4`. Run `node studio/crew.mjs status` for evidence counts and `node studio/crew.mjs list` for the entire register. The queue is local bookkeeping. It uses no model credentials and launches no background services. Scheduling and actual worker capacity belong to the host session.

GitHub Pages serves the root of main. Review changes, test, and publish only intended project files. Verify the live site after deployment. All game URLs are relative to the project root. The opening illustration is documented in [art direction](studio/ART.md). [Lilita One](assets/lilita-license.txt) and [Nunito Sans](assets/nunito-license.txt) are bundled under their font licences.
