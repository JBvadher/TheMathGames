# Moonlight Express · Class X coverage audit

**19 December 2026 · release snapshot.** The main route offers three interactive puzzles in each of 14 chapters. Twenty bonus games include guided proof construction, special-angle ratios and three estimates for the same grouped distribution. Priority gaps remain in independent vertex matching, building algebraic models from word problems and independent transfer. The game checks selected mathematical statements. It cannot grade a proof written in the scratchpad.

## How to read this audit

The scope comes from the [CBSE 2026–27 Class X mathematics syllabus, pages 3–9](https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf). The order follows the [NCERT 2026–27 textbook contents](https://ncert.nic.in/textbook/pdf/jemh1ps.pdf). [The field guide](CURRICULUM.md) has worked examples and source links. A result explained only in that guide gets no in-game credit here.

| Evidence | What the player does | Where to look |
|---|---|---|
| **Play** | Manipulates a model, selects objects or plots a point. The game checks a resulting state. | [Valley puzzles](../puzzles.js) for 01–07, [summit puzzles](../sky.js) for 08–14. Numbers after a function name identify rounds **1–3** in play order. Code uses indices 0–2. |
| **Bonus** | Makes checked decisions in a separate optional game. | [Shunting yard](../siding.js) jobs 1–3, [Lantern patrol](../lanterns.js), [Junction detective](../junction.js), [Fountain orchestra](../fountain.js), [The duck’s express lift](../lift.js), [Star atlas](../starlight.js) charts 1–3, [Proof carriage](../proofs.js), [Sign shop](../signs.js), [Signal school](../sextant.js), [Skyline survey](../survey.js), [Harbour crane](../harbour.js), [Mooncake workshop](../segments.js), [Moon moulds](../foundry.js), [Delay bureau](../ledger.js), [Signal photo booth](../booth.js) [Ticket mix-up](../inspector.js), [Duck’s silent disco](../disco.js), [The late meow](../encore.js), [Midnight skatepark](../skate.js) and [Duck’s rooftop shoot](../jump.js). |
| **Guided** | Chooses one of three next steps and sees the reasoning. | [Exam workshops](../workshop.js). W06 means workshops[5], for example. |
| **Shown** | Reads a hint, a worked result or a self-check with a revealable answer. | [Pocket notebook](../notebook.js) and [travel journal](../passengers.js). N06 means notes[5]. The journal provides one unscored recall prompt per clue. Also covers puzzle feedback and workshop explanations. |
| **Gap** | No matching learner activity, or the required reasoning is still supplied by the game. | The last column names the missing aspect even when part of the skill is present. |

[Progress](../progress.js) records whether a puzzle was ever finished without opening Hint, workshop completion and bonus badges separately. A player can reach the ending with help on all main puzzles. The notebook’s recall questions have no answer checker. Repeating a control sequence, selecting the right statement and writing a justification supply different evidence.

### 01 · Real Numbers

| Subskill | Evidence | What still needs work |
|---|---|---|
| Identify factors, use prime multiplicities and explain unique factorisation | **Bonus** yard job 1 checks divisibility. **Play** primeLock adjusts exponents. **Shown** its lesson states uniqueness up to order. | **Gap** Build the prime factorisation from a composite number and compare two different factor trees. |
| Decide between a greatest common divisor and a first common multiple | **Play** splitCargo, signalSync and primeLock. **Bonus** yard jobs 2–3 use the minimum and maximum required copies. **Shown** N01 uses ribbons and rhythms. **Bonus** Ticket mix-up pairs cutting fabric and synchronising music with the same two numbers. **Bonus** [Duck’s silent disco](../disco.js) checks maximum square size, sticker count and the first joint flash, rejecting later coincidences. **Bonus** [The late meow](../encore.js) checks an offset first meeting, the repeat interval and an odd versus even impossibility as enrichment. | Explain the method without a menu of choices. |
| Irrationality of √2, √3 and √5 and simple consequences | **Guided** W01 builds a contradiction for √5 and extends it to 3 + 2√5. **Bonus** Proof carriage 1 and 4 require a contradiction for √2 and 2 + √3 using divisibility of squares. | Repeat on blank paper without statement tiles. |

### 02 · Polynomials

| Subskill | Evidence | What still needs work |
|---|---|---|
| Connect zeroes with graph contacts and substitution | **Play** fireflies 1–2 locate two integer zeroes. **Play** [Firefly Pass tutor](../polyLab.js) traces height from x = 0 to each x-axis intersection. **Shown** N02 explains touching and crossing. **Play** 04 tangent demonstrates a repeated root. **Bonus** Lantern patrol 1–4 distinguishes a straight-line crossing, a single touch, no real zero and three contacts on a cubic graph. **Bonus** [Midnight skatepark](../skate.js) asks for predictions as two contacts merge and disappear, then checks a track rebuilt from two new zeroes. **Bonus** [Duck’s rooftop shoot](../jump.js) contrasts ground zeroes with the two solutions at camera height and asks for a fresh pair before drawing the graph. Matching a raised camera is enrichment. | Find zeroes on a new graph without an equation or live readout. |
| Relate quadratic zeroes to coefficients | **Play** fireflies 2–3 use sum and product in both directions. **Shown** The forge tutor toggles between one and two times the whole polynomial. **Guided** W02 expands a non-monic quadratic and checks the y-intercept. **Bonus** Lantern patrol 5–6 checks the sum and product for −½ and 2, then asks for a prediction after scaling all coefficients by −2. **Play** [skate challenges](../skatePractice.js) include negative leading coefficients, a reciprocal sum and a distance recovered from the sum and product. | Ask learners to explain why a nonzero scale preserves the zeroes before revealing the reason. |

### 03 · Pair of Linear Equations in Two Variables

| Subskill | Evidence | What still needs work |
|---|---|---|
| Graph two lines and interpret their common points | **Play** crossing locates an intersection on supplied lines. reroute makes two lines coincide. **Guided** W03 includes distinct parallel lines. **Bonus** Junction detective 1–3 require two different points on each line and a classification of all three cases. **Play** [the tutor](../lineLab.js) shows one meeting, no meeting or identical fares with a constant per-minute rate. | Try a non-integer intersection and justify why it lies between grid points. |
| Test consistency algebraically | **Guided** W03 compares a doubled receipt with a changed total. **Bonus** Junction detective 4–6 vary a parameter to produce a coincident, parallel or intersecting pair. A vertical line is included. | Derive a general criterion for arbitrary triples and explain the exceptional parameter value. |
| Model, substitute and eliminate | **Play** freight and crossing check values. The tutor preserves total packs when a cat changes bags and total liquid when pouring between two glasses. **Shown** their hints and lessons supply the transformations. **Guided** W03 models purchases and eliminates x. N03 shows wheel counts. | **Gap** Independently build both equations, choose an operation and justify the transformed equation. Check both original conditions. |

### 04 · Quadratic Equations

| Subskill | Evidence | What still needs work |
|---|---|---|
| Convert a situation to standard form and interpret admissible roots | **Play** garden checks width. **Guided** W04 changes signs, obtains roots and rejects a negative time. **Shown** N04 uses a border and handshakes. **Bonus** Fountain orchestra asks players to assemble 2x(4 − x) from pool distances, expand it and later choose the acceptable root on a restricted rack. | Translate a different context without factor tiles. |
| Factorise and apply the quadratic formula to real roots | **Play** catchSnack checks two times. **Shown** garden factors and catchSnack shows the formula. **Guided** W04 walks through a perfect-square discriminant. **Bonus** Fountain orchestra checks 2 ± √2 with exact distance controls and demonstrates substitution. | Have the learner simplify √32 without a supplied menu. |
| Connect the discriminant to real root count | **Play** tangent targets D = 0 and displays other states. **Guided** W04 compares two roots with a double root. **Shown** its takeaway explains D below zero. **Bonus** Fountain orchestra checks the discriminant and predicts the number of distinct hits before revealing the graph. A 10 m rack lies above the 8 m maximum. | Rebuild a quadratic with a specified number of real roots and justify the change. |

### 05 · Arithmetic Progressions

| Subskill | Evidence | What still needs work |
|---|---|---|
| Identify the common difference, find a term or recover an index | **Play** lamps 1–2. **Shown** N05 includes a falling sequence. Journal 05 asks about a constant sequence. **Bonus** Ticket mix-up checks a decreasing progression. The duck’s express lift checks one faulty reading, a negative step, a target between stops, a stuck lift and a reversal of direction. | Check an increasing route on a different scale with a fractional step. Explain from scratch why a target is unreachable. |
| Derive and apply the nth term and first-n sum | **Play** lamps 3 sets an arch count for a fixed budget. **Guided** W05 counts gaps and pairs reversed rows. **Shown** N05 totals weekly deposits. **Bonus** Ticket mix-up contrasts the last arch and the whole lighting order. | Reconstruct the symbolic argument for arbitrary n. |

### 06 · Triangles

| Subskill | Evidence | What still needs work |
|---|---|---|
| Distinguish similar figures, congruence and near misses | **Play** scaleModel matches two right triangles. **Shown** N06 discusses reflections and shadows. **Bonus** Sign shop 1–5 require repairs of near misses, a reflected pair sharing one angle and a rotated congruent copy. | Identify matching vertices independently without the printed correspondence. |
| Apply similarity criteria to a particular pair | **Play** scaleModel uses two legs and the included right angle. **Shown** N06 and **Guided** W08 use equal angles. **Bonus** Sign shop requires both a physical fit and a justified choice from AA, SSS and SAS using only the supplied measurements. | Try a non-included angle distractor and explain why a claimed SAS argument fails. |
| Prove basic proportionality, apply the result and use its converse | **Play** rigging 2–3. **Guided** W06 compares triangle areas with common heights and applies the converse. **Bonus** Proof carriage 2 accepts all six orders of the three independent area facts before the conclusion. | Ask learners to add the construction lines, name equal areas and complete the proof from a blank diagram. Only the forward theorem requires a general proof. |

### 07 · Coordinate Geometry

| Subskill | Evidence | What still needs work |
|---|---|---|
| Read coordinates, compute displacement and derive distance | **Bonus** atlas charts 1–2 use negative coordinates, direction and exact square roots. **Play** distance sets a minimum range. **Shown** N07 explains the right triangle. | Ask the player to assemble the general formula using two arbitrary points and compare horizontal and vertical special cases. |
| Find midpoints and internal section points, reverse the calculation | **Play** beacon 2–3. **Bonus** atlas chart 3 finds missing endpoints. **Guided** W07 uses a fractional coordinate. | **Gap** A checked fractional result outside a choice list, or a derivation from proportional displacements. External division belongs outside the core route. |

### 08 · Introduction to Trigonometry

| Subskill | Evidence | What still needs work |
|---|---|---|
| Identify sides, calculate ratios and explain why scale cancels | **Play** searchlight 1–3 use sine, tangent and cosine. **Guided** W08 justifies scale invariance. **Shown** N08 changes the reference angle. **Bonus** Signal school builds the three reciprocal ratios from side lengths. | Let players change the reference angle themselves. |
| Evaluate standard values and check where ratios exist | **Guided** W08 calculates sin 60° and identifies tan 90° as undefined. **Shown** 09 survey uses 30°, 45° and 60°. **Bonus** Signal school builds all 30 ratio and angle combinations, including zero divisors. | Practise reconstructing exact values with the length labels hidden. |
| Prove and use simple identities | **Guided** W08 divides Pythagoras by the squared hypotenuse. **Play** searchlight 3 checks a missing rise. **Bonus** Signal school chooses the correct divisors to produce three identities and explains domain restrictions. | Complete an unfamiliar identity proof from scratch. |

### 09 · Some Applications of Trigonometry

| Subskill | Evidence | What still needs work |
|---|---|---|
| Choose a horizontal reference, handle observer height and depression | **Play** survey 1–2 vary ground and platform readings. **Guided** W09 compares alternate angles. **Shown** N09 gives a buoy and drone example. **Bonus** Skyline survey 1 sets the reference, drop and horizontal run. Using the vertical sends the beam to a visibly different point. | Draw and label a complete diagram independently, without the snap positions. |
| Combine one or two right triangles | **Play** survey 3 uses two same-side sensors. **Guided** W09 combines a change of position with eye height. **Bonus** [Skyline survey 2–4](SURVEY.md) positions targets on one side, places a mast between two observers, and distinguishes a sloping sight line from a horizontal run. | Transfer to a new scale without a menu of exact distances. Keep to at most two right triangles and 30°, 45°, 60°. |

### 10 · Circles

| Subskill | Evidence | What still needs work |
|---|---|---|
| Identify tangency and prove the radius is perpendicular | **Play** tangents 1–2 rotate a rail and use the right triangle. **Guided** W10 identifies the nearest point. **Bonus** Proof carriage 3 orders the nearest-point and perpendicular deductions. **Shown** N10 uses a ruler and coaster. **Bonus** Harbour crane 1–2 contrasts secants, tangents and misses with the number of tangent lines through a moving point. | Ask for a written reason why every other point on the tangent lies farther from the centre. |
| Prove and use equal tangent lengths from a common external point | **Play** tangents 3 balances expressions. **Guided** W10 and **Bonus** Proof carriage 3 use right angle–hypotenuse–side congruence. **Bonus** [Harbour crane 3–4](TANGENTS.md) places a compass centre, pins both contacts, checks a congruence reason and tries reels at three post positions. | Construct without marked points and give an independent written proof. |

### 11 · Areas Related to Circles

| Subskill | Evidence | What still needs work |
|---|---|---|
| Relate central angle to sector area, arc length and perimeter | **Play** dial 1–2 invert the area and arc calculations. **Shown** N11 explains adding the two straight sides. **Bonus** Ticket mix-up checks a quarter-circle arc and a full perimeter with the same radius. Mooncake workshop 5 traces a curved roof and three outer edges. | Compare a different mixed outline without a list of edges. |
| Calculate segment areas and perimeters | **Play** dial 3 uses a 90° minor segment. **Guided** W11 derives a 120° segment and its chord. **Bonus** Mooncake workshop 1–4 checks a 60° cut, glazes minor and major segments, checks exact area coefficients and traces the major perimeter. | Vary the radius and ask learners to generate the full expression. |

### 12 · Surface Areas and Volumes

| Subskill | Evidence | What still needs work |
|---|---|---|
| Find capacity and exposed area of two joined solids | **Play** boiler 1–3 uses a cylinder and a hemispherical cap. **Guided** W12 combines a cone and cylinder and finds slant height. **Shown** N12 joins two cubes. **Bonus** Moon moulds adds a hemispherical lid to a cube and checks the area hidden by the joint. | Add a full sphere in a fresh context. |
| Subtract material and include exposed interior surfaces | **Shown** the general distinction between paint and capacity appears in N12. **Bonus** Moon moulds 1 and 3 subtract a hemispherical or conical hollow. Each requires the volume removed, original surface, missing disc, exposed lining and signs. | Use different dimensions and accept independent algebraic expressions. |

### 13 · Statistics

| Subskill | Evidence | What still needs work |
|---|---|---|
| Compute a grouped mean | **Play** timetable 1 checks the direct method’s result. **Guided** W13 uses weighted midpoints. **Shown** N13 contrasts weighted and unweighted averages. **Bonus** Delay bureau shifts 1–4 check the direct method, assumed mean and step deviation, including a change of origin. | Vary frequencies and use a new class width. |
| Locate and estimate grouped median and mode | **Play** timetable 2–3. **Guided** W13 builds cumulative counts and selects neighbouring frequencies. **Shown** N13 finds the median interval. | Add fractional estimates, a different common class width and a distinction between an interval and an estimated value. Use a unique modal class. |

### 14 · Probability

| Subskill | Evidence | What still needs work |
|---|---|---|
| Count equally likely outcomes and use a complement | **Play** tickets 1–2 varies the favourable count and total. **Shown** N14 uses a spinner and calendar. Journal 14 contrasts impossible and certain sums on two dice. **Bonus** Ticket mix-up alternates a red draw and the complementary event as percentages. Signal photo booth checks which outcomes are equally likely, then asks for explicit impossible and certain events. | Try a single device with unequal sectors and explain why counting colours alone can fail. |
| Interpret simple events with unequal numbers of underlying outcomes | **Play** dice marks ordered pairs. **Guided** W14 compares two sums and their chances. **Bonus** Signal photo booth builds all four ordered pairs from scratch, groups them into events and accepts equivalent probabilities. Optional simulated trials compare sample shares with theoretical probabilities. | Ask for a written sample space without four ready-made slots or a choice of denominators. |

## Original priorities and follow-up checks

1. **Retest the new workshop scratchpad and proof builder.** Start with W01, W06, W08 and W10. Let players hide the suggested steps, sketch or write locally, then compare a model solution line by line. Ask for the missing justification on a new diagram. Track self-checks separately from checked answers. A revealed proof or a solved slider cannot establish independent proof writing.
2. **Extend Signal school.** Build a rotatable triangle, six ratio labels and a choice for undefined values. A passing test distinguishes sec 90° from cos 90°, and cosec 0° from sin 0°. Include a proof step that checks the divisor before dividing.
3. **Regression case for the delay bureau.** Use class marks 15, 25, 35 and frequencies 2, 5, 3. Direct mean is 260/10 = 26. With assumed mean 25, the weighted deviation total is 10. With step 10 the weighted coded total is 1. All three must give 26, including after a different assumed mean is chosen.
4. **Challenge automatic pattern matching in algebra and geometry.** Test x = 3 against x = 4, 2x = 6 and y = 3. Require zero, infinitely many and one solution respectively. Then match triangular signs of sides 3, 4, 5 and 6, 8, 10 and reject 6, 8, 9. Ask why each decision is justified.
5. **Extend the physical models.** Cut a 60° segment, paint a recessed block, then revisit a negative-step AP and a quadratic with irrational real roots. Verify exact answers independently. Change the controls first wherever valid answers cannot be selected.

### Basic and Standard practice

The two papers share content. The [official question paper designs](https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf#page=8) put more emphasis on recall and understanding in Basic and more on application and higher reasoning in Standard. Both need method, interpretation and mathematical justification. Compare the [sample papers and marking schemes](https://cbseacademic.nic.in/SQP_CLASSX_2026-27.html) when designing tasks.

For **Basic practice**, start with a labelled diagram and small numbers, model one step, then remove one cue at a time. Include short proofs. For **Standard practice**, vary the representation, mix chapters, remove method labels and ask the player to defend or reject a proposed solution. Let any learner choose either support level. The current build has no separate paper simulations or validated score conversion.

### Verification and maintenance

Run `node tests/math.mjs` for [independent arithmetic checks](../tests/math.mjs). The audit run passed 504 comparisons across 42 puzzle templates and 12 seed positions, including repeats. The [Real Numbers tests](../tests/real-numbers.mjs) cover nine challenges and 208 feedback states. The maths script checked the structure of 63 workshop steps. [Browser checks](../tests/check.mjs) cover navigation, assisted completions, notebook access and bonus paths. These checks cannot establish a learner’s retention, independent written fluency or likely examination result. At the next release, update the affected row only after identifying the actual player action, what is checked and what still requires a supplied explanation.
