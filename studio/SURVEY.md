# Cloudpost · Finding the missing span

Four original survey orders in [Skyline survey](../survey.js), a Chapter 9 bonus game. [The current survey](../sky.js) adjusts tower height. [Workshop 09](../workshop.js) works through two observations from one side. The new action is to mark the horizontal, place the targets and stretch a measuring tape between the requested endpoints. The tape shows when a proposed length would cross the mast.

## Ground rules

[CBSE Class X Mathematics 041 and 241, 2026–27, Unit V.3, PDF page 6](https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf#page=6) limits these problems to at most two right triangles with elevation or depression angles of 30°, 45° or 60°. [NCERT Chapter 9, §9.1, printed pages 133–135](https://ncert.nic.in/textbook/pdf/jemh109.pdf) establishes the horizontal through the observer and the role of eye height. Both PDFs were checked on 18 December 2026.

Use a single vertical cross-section. The track is straight and level, the mast stands upright, and distances are in metres. Model lights and cameras as points at the given heights. Each downward sight line makes equal angles with parallel horizontals at its two ends. For vertical separation h and positive horizontal run r, tan θ = h/r. Give the mast coordinate 0, left negative and right positive. The tape length is |x₂ − x₁|. This also handles a reflected scene.

## Four independent orders

### 1 · The duck’s tall hat

A camera 14 m above the track looks down at a light 2 m above the track on the duck’s hat. The depression is 60°. Place the hat to the right. How far along the track from the mast is it?

Mark the camera’s horizontal, then the vertical drop to the light’s level. The drop is 14 − 2 = 12 m. The run is 12/√3 = **4√3 m**. Check by multiplying 4√3 by tan 60° to recover 12 m.

**Faulty construction.** Drawing 60° between the downward vertical and the sight line gives 30° below horizontal and a run of 12√3 m. Keep the target in view and let the player rotate the reference ray to level. The corrected sight line is steeper and its footprint is closer to the mast. A 45° trial would hide this error.

### 2 · Two runaway lunchboxes

A lookout 7√3 m above the track sees two lunchboxes at track level, both to the left. Their depressions are 30° and 60°. How much track separates them?

The 30° box lies at −21 m since (7√3)√3 = 21. The 60° box lies at −7 m since 7√3/√3 = 7. Stretch the tape from −21 to −7 for **14 m**. Check that 7 + 14 = 21. A 28 m answer puts a box across the mast.

### 3 · A whistle from each side

Two track-level whistles are 24 m apart. The mast stands between them. The left whistle sees the top at 30° elevation and the right one at 60°. Where should the mast stand, and how high is it?

Let the right run be r. Its rise is r√3, so the left run is (r√3)√3 = 3r. The tape crosses the mast, giving 4r = 24. Put the mast **18 m from the left whistle and 6 m from the right**. Its height is **6√3 m**. Check that 18/√3 = 6√3 and that the two runs use exactly 24 m.

### 4 · The sag-free ribbon

A camera over the track sees a red marker on the right at 45° depression. Its straight sight line is 10√2 m long. A blue marker on the same side appears at 30° depression. Both markers are at track level. Find the length of ribbon needed to connect them along the track.

The red triangle has equal legs, each 10√2/√2 = 10 m. The blue run is 10√3 m. Use **10(√3 − 1) m** of ribbon. Check that 10² + 10² = (10√2)² and 10/(10√3) = tan 30°. If the player lays 10√2 along the track, highlight the slanted edge the camera actually measured.

## Acceptance checks

- Keep a common scale on both axes. Start each angle arc at the observer’s horizontal ray pointing towards its target. Offer the same endpoint choices through labelled buttons and keyboard controls.
- Accept equivalent exact values, including 12/√3 and 4√3 in order 1, and 10√3 − 10 in order 4. Avoid grading rounded pixel positions.
- The seven sight lines were checked independently using atan2(vertical separation, positive run). The largest discrepancy from the stated angles was below 10⁻⁹ degrees. [Browser tests](../tests/survey.mjs) check the rendered directions, angles and uniform scale of the seven sight lines. They also exercise both equivalent forms of the hat distance and the final ribbon length. The checks do not measure independent transfer or retention.
