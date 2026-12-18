# Mirror Lake · The duck’s cable shop

## Scope and missing actions

[CBSE Class X Mathematics, Unit IV.2, PDF page 6](https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf#page=6) requires proofs of perpendicularity at contact and equality of tangent lengths from one exterior point. [NCERT Chapter 10, pp. 144–149](https://ncert.nic.in/textbook/pdf/jemh110.pdf) also distinguishes line intersections from the number of possible tangents through a point. Both 2026–27 sources were checked on 18 December 2026.

The [main puzzles](../sky.js) rotate a rail about a fixed point on the shore, extend one tangent and balance two algebraic lengths. The fixed pivot prevents a complete miss. [Workshop 10](../workshop.js) and [Proof carriage 3](../proofs.js) guide the proofs. [Notebook 10](../notebook.js) splits a combined length. The [harbour crane](../harbour.js) adds a guided construction of both contacts and tests whether the equal-length rule transfers to a second post.

## Scene choice

- **Harbour crane.** Slide a straight boom across the lake. Predict where it hits water and move a winch to find both safe cable routes. This supports a first action with one finger, clear wrong turns and a fresh construction. Build this first.
- **Cable shop.** Route coloured string from two posts to the bank, then cut and swap reels. A short piece stops before the hook and spare cable coils on the dock. This makes equality tangible, but automatic routing could hide how contacts are found. Use it for the last order after the player builds the routes.

## Four orders

Use an overhead plan in metres. The circular shoreline has centre O = (0, 0) and radius 12. Draw rails as lines with arrows and cables as finite segments. Treat both as having zero width. Offer labelled stops and keyboard controls alongside dragging. The coordinates below are for testing.

1. **Keep the sandwiches dry.** Slide a horizontal rail to y = 10, 12 and 13. Predict and mark every shoreline crossing. The line cuts twice, touches once, then misses. At y = 10 the crossings are x = ±2√11. A cropped drawing can hide one. At y = 12 mark the contact T and draw OT. Ask why any other point on the tangent lies outside. A second boundary point or any interior point would make the line a secant. Hence T alone minimises the distance to O, so OT is perpendicular. Allow y = −12 as well when either shore is requested.
2. **Move the winch.** Slide a post along the positive x-axis to x = 11, 12 and 15. Predict **0, 1 and 2 tangent lines** respectively. At x = 12 show the vertical line x = 12 through the post. The zero-length segment there cannot supply a direction. Distinguish the number of lines through the post from the number of contacts on any one line.
3. **Two handles for one basket.** From P = (15, 0), mark the midpoint of OP and swing a circle with OP as diameter. Pin both intersections with the shoreline, A and B, in either order. The angle in a semicircle makes each cable perpendicular to its radius. Every other point on that cable line is farther from O by Pythagoras, proving tangency. Now hide the construction circle. Ask the player to mark the shared hypotenuse OP, the equal radii and the two right angles. RHS congruence gives PA = PB. Each cable measures √(225 − 144) = **9 m**.
4. **“One size fits all,” says the duck.** Put a second post Q at (−20, 0). Try a 9 m reel on a tangent from Q. It falls **7 m short** because √(400 − 144) = **16 m**. Both Q cables match each other. OP and OQ differ, so the P cables cannot match the Q ones. Move Q to (−15, 0) and try again. Distinct posts can have equal tangent lengths when equally far from the centre. Ask what actually changed.

## Independent geometry checks

For the rail, substitute y into x² = 144 − y². At y = 0, 10, 12, 13 and −12 the right sides are 144, 44, 0, −25 and 0. Negative means a miss. For a post (d, 0), use the following contact coordinates to test the drawing independently of compass motion.

| d | Contact x | Contact y | Cable length |
|---|---|---|---|
| 15 | 48/5 | ±36/5 | 9 |
| −20 | −36/5 | ±48/5 | 16 |
| −15 | −48/5 | ±36/5 | 9 |

Exact fraction checks passed for all six contacts. Each satisfies x² + y² = 144, x(x − d) + y² = 0, (x − d/2)² + y² = d²/4 and (x − d)² + y² = length². Reject duplicate pins. Use equal axis scales and snap to the analytic targets. The [browser checks](../tests/harbour.mjs) verify painted lengths, contacts, perpendicularity, both pin orders and the two sliders. The implemented crane uses the upper shore and offers marked pins. Independent construction and written proof remain untested.
