// One row per puzzle, in station order. Each trio moves from a quick check
// to a new application to a harder deduction. Shuffle choices in the view.
// Fields: prompt, answer, distractor, distractor, reasoning.
export const mastery = [
  // 1. Real numbers
  [
    ['A DJ cuts 18 s and 24 s loops into equal clips with no scraps. Longest possible clip?', '6 s', '3 s', '72 s', 'Six seconds fits 3 times in 18 and 4 times in 24. Any common clip must also fit the extra 24 − 18 = 6 seconds exactly.'],
    ['Cover a 54 cm by 36 cm poster with the largest identical square stickers that fit. No gaps, cuts or overlaps. How many stickers?', '6', '18', '5', 'HCF(54, 36) = 18 cm gives the side length. Three stickers fit across and two fit down, so we need 3 × 2 = 6.'],
    ['A robot sorts 43 red and 57 blue socks. Each bag holds the same number of socks, all one colour. One of each colour is left over. Largest bag size?', '14 socks', '7 socks', '2 socks', 'Set aside the two lonely socks. We need a size that divides both 42 and 56. HCF(42, 56) = 14, giving 3 red bags and 4 blue bags.']
  ],
  [
    ['Two drummers hit together on beat 0. One hits every 6 beats and the other every 8. When is their next shared hit?', 'Beat 24', 'Beat 2', 'Beat 48', 'Count by eights. Of 8, 16 and 24, the first multiple of 6 is 24.'],
    ['Three game bosses attack every 6, 10 and 15 minutes. All attack now. How many more triple attacks in the next 100 minutes?', '3', '4', '1', 'Their LCM is 30. Count minutes 30, 60 and 90. The current attack is already happening.'],
    ['A beat drops every 6 s starting at second 0. A cat meows every 8 s starting at second 2. When does the cat first meow on the beat?', '18 s', '24 s', '10 s', 'The cat hits 2, 10, 18… The beat hits 0, 6, 12, 18… The first match is at 18 s. The LCM of 24 s tells us how long until they match again.']
  ],
  [
    ['Two passwords have values 2³ × 5 and 2 × 5². What is their HCF?', '10', '200', '5', 'Both contain at least one 2 and one 5. A second copy of either prime would fail for one password.'],
    ['A lock needs the smallest positive number divisible by both 72 and 90. Which code works?', '360', '18', '720', '72 = 2³ × 3² and 90 = 2 × 3² × 5. Keep the larger power of each prime to get 360.'],
    ['Biscuit claims two positive whole numbers have HCF 6 and LCM 144. He remembers one number is 12. Can his story be true?', 'No, the HCF would be 12', 'Yes, the other number is 72', 'Yes, the other number is 144', 'HCF × LCM must equal the product, so the partner would be 6 × 144 ÷ 12 = 72. But 12 divides 72 exactly. Their HCF is 12. Biscuit, check those notes!']
  ],
  // 2. Polynomials
  [
    ['A drone path touches the ground at x = 3 and bounces back up. Does 3 count as a zero of the height graph?', 'Yes, the height is zero', 'No, it must cross', 'Only if x is zero', 'A zero is any input giving output zero. Touching the axis is enough.'],
    ['A game awards a bonus whenever x² − 9 is zero. Negative positions count. Where are both bonuses?', '−3 and 3', '0 and 9', '−9 and 9', 'x² − 9 = (x − 3)(x + 3). Either bracket can vanish.'],
    ['A graph of y = (x − 2)² is shifted up by 1. How many distinct real zeroes now?', 'None', 'One', 'Two', 'A square is at least zero. After adding 1, even the lowest point sits above the axis.']
  ],
  [
    ['Two zeroes add to −5 and multiply to −14. Which pair survives both checks?', '−7 and 2', '7 and −2', '−3 and −2', 'A negative product needs opposite signs. We owe 7 and earn 2. That gives −7 + 2 = −5 and (−7) × 2 = −14. Flip both signs and the sum becomes +5.'],
    ['A scoreboard hides one zero of 2x² − 7x + 3. The other is 3. Find the hidden zero.', '1/2', '4', '1', 'In ax² + bx + c, the zeroes multiply to c/a. Here that gives 3/2. Divide by the known zero 3 to get 1/2. The sum checks out too, 3 + 1/2 = 7/2.'],
    ['The zeroes p and q of x² + 3x − 4 unlock a vault. Its code is p² + q². What do you enter?', '17', '1', '9', 'p + q = −3 and pq = −4. Squaring the sum counts 2pq too, so subtract it. That gives 9 − 2 × (−4) = 17.']
  ],
  [
    ['A switch must turn off at x = −5. Which factor makes that happen?', 'x + 5', 'x − 5', '5x', 'Put −5 into each option. Only −5 + 5 gives zero.'],
    ['Build a quadratic with zeroes 2 and −3 and leading coefficient 3.', '3x² + 3x − 18', '3x² − 3x − 18', 'x² + x − 6', 'Start with (x − 2)(x + 3) = x² + x − 6. Multiply every term by 3.'],
    ['A quadratic has zeroes 1 and 4. Its graph hits the vertical axis at 8. Which rule made it?', '2(x − 1)(x − 4)', '(x − 1)(x − 4)', '8(x − 1)(x − 4)', 'Use k(x − 1)(x − 4). At x = 0 the output is 4k, so 4k = 8 and k = 2.']
  ],
  // 3. Linear pairs
  [
    ['A treasure lies on both y = x + 2 and x + y = 8. Which pin finds it?', '(3, 5)', '(4, 6)', '(5, 3)', 'Both clues must hold. 5 = 3 + 2 and 3 + 5 = 8. Each other pin breaks one clue.'],
    ['A café charges ₹40 plus ₹5 per song. Its rival charges ₹10 plus ₹8 per song. When do the bills match?', '10 songs', '6 songs', '15 songs', 'The ₹30 head start shrinks by ₹3 per song. After 10 songs both bills are ₹90.'],
    ['A taxi charges ₹30 + ₹4 per km. A rival charges ₹10 + ₹6 per km. They match once. If both raise their starting fee by ₹7, what changes?', 'Same distance, ₹7 more', '7 km farther', 'They never match', 'Adding 7 to both bills preserves equality. They still meet at 10 km, now at ₹77 instead of ₹70.']
  ],
  [
    ['There are 8 bicycles and tricycles with 19 wheels altogether. How many tricycles?', '3', '5', '6', 'Eight bicycles would have 16 wheels. Each tricycle adds one, so the three extra wheels mean three tricycles.'],
    ['A jar holds 12 coins worth ₹42 in total. Each coin is ₹2 or ₹5. How many ₹5 coins?', '6', '9', '8', 'Twelve ₹2 coins give ₹24. Each swap adds ₹3. To gain ₹18, swap six coins.'],
    ['A snack stall sells 2 wraps and 3 juices for ₹210, or 3 wraps and 2 juices for ₹240. Price of one wrap?', '₹60', '₹30', '₹90', 'Add the orders. Five of each cost ₹450, so one of each costs ₹90. Remove two pairs from the ₹240 order to leave one ₹60 wrap.']
  ],
  [
    ['A copier turns x + y = 5 into 2x + 2y = 10. How many common points?', 'Infinitely many', 'Exactly one', 'None', 'Halve the copy and the original line reappears. Every point on that line works for both.'],
    ['Two map rules read 3x − y = 4 and 6x − 2y = 9. How many places satisfy both?', 'None', 'One', 'Infinitely many', 'Double the first rule. The same left side would need to equal both 8 and 9. Those lines are parallel.'],
    ['The equations 2x + 3y = 7 and 4x + ky = 15 need exactly one solution. Which k values work?', 'Every k except 6', 'Only 6', 'Only 14', 'Subtract twice the first equation. You get (k − 6)y = 1. Every k except 6 gives one y and then one x.']
  ],
  // 4. Quadratics
  [
    ['A square dance floor covers 49 m². Which side length can the builder use?', '7 m', '−7 m', '24.5 m', 'Both 7 and −7 square to 49. A physical length must be positive.'],
    ['A phone screen is 5 cm taller than it is wide. Its area is 84 cm². Width?', '7 cm', '12 cm', '6 cm', 'Look for factors of 84 that differ by 5. They are 7 and 12, with the smaller one as the width.'],
    ['A square photo gets a 2 cm border on every side. The framed area is 144 cm². Original photo area?', '64 cm²', '100 cm²', '128 cm²', 'The full frame is √144 = 12 cm wide. Take off 2 cm at both ends to get 8 cm. The photo covers 8² = 64 cm².']
  ],
  [
    ['A bouncing ball reaches a painted line when (t − 2)(t − 5) = 0. How long between hits?', '3 s', '7 s', '10 s', 'The hits occur at seconds 2 and 5. The time between them is 5 − 2.'],
    ['A drone lands when t² − 4t − 5 = 0. Time starts at launch, t = 0. Which time counts?', '5 s', '−1 s', '4 s', 'Factor as (t − 5)(t + 1). The roots are 5 and −1. Only 5 falls after launch.'],
    ['A ball’s height in metres is 12t − t² at time t seconds. How long is it above 32 m?', '4 s', '8 s', '12 s', 'At 32 m, (t − 4)(t − 8) = 0. The path bends down and is above 32 between seconds 4 and 8.']
  ],
  [
    ['A skate ramp follows y = (x + 2)². Where does it touch y = 0?', 'x = −2', 'x = 2', 'x = 4', 'The only way a square becomes zero is for the bracket itself to be zero.'],
    ['A roller coaster follows y = x² − 8x + 17. How many times does it meet the horizontal axis?', 'Zero', 'One', 'Two', 'Rewrite the height as (x − 4)² + 1. Even the lowest part of the track sits one unit above the axis.'],
    ['Which positive k makes 2x² − kx + 8 = 0 have one repeated root?', '8', '4', '16', 'Set b² − 4ac to zero. Here k² = 4 × 2 × 8 = 64, so the positive choice is 8.']
  ],
  // 5. Arithmetic progressions
  [
    ['A battery goes from 92% to 85% to 78%. What is the common change?', '−7 percentage points', '+7 percentage points', '−14 percentage points', 'Subtract each earlier reading from the next. Both steps are 85 − 92 = 78 − 85 = −7.'],
    ['A comic starts with 12 panels on page 1 and has 32 on page 6. Same increase per page. How much?', '4 panels', '5 panels', '20 panels', 'The increase is 20 panels over five gaps. Divide 20 by 5.'],
    ['A game gives 23 coins at stage 4 and 53 at stage 10. Rewards rise evenly. What was the stage 1 reward?', '8 coins', '3 coins', '13 coins', 'Six steps add 30 coins, so each adds 5. Stage 1 is three steps back from stage 4. Subtract 15 from 23.']
  ],
  [
    ['A robot starts at tile 2 and jumps forward 3 tiles each time. Will it land on tile 18?', 'No, it skips from 17 to 20', 'Yes, on jump 6', 'Yes, on jump 5', 'Every move adds 3. To reach 18 from 2 would take 16 ÷ 3 jumps, which is not a whole number.'],
    ['A leaky bucket holds 40 litres at the first reading and loses 3 litres per reading. Which reading shows 13 litres?', '10th', '9th', '11th', 'The loss is 27 litres, or nine drops of 3. Include the first reading to reach reading 10.'],
    ['In the arithmetic progression 7, 13, 19, … which is the first term greater than 100?', '103, the 17th term', '101, the 16th term', '109, the 18th term', 'Fifteen jumps of 6 reach 97. One more jump reaches 103. Sixteen jumps after the first term land on term 17.']
  ],
  [
    ['Six rows of seats hold 5, 7, 9, 11, 13 and 15 people. Total capacity?', '60', '90', '45', 'Pair the ends. Each pair totals 20, and there are three pairs.'],
    ['A reader finishes 8 pages on day 1 and 3 more each day. How many pages in 10 days?', '215', '350', '230', 'Day 10 has 8 + 9 × 3 = 35 pages. Average the ends and multiply by 10.'],
    ['A comic artist draws 3 frames on day 1, then 5, 7, 9… When does the running total first reach 120?', 'Day 10', 'Day 11', 'Day 9', 'On day n the artist draws 3 + 2(n − 1) = 2n + 1 frames. Average the first and last counts to get n + 2. The total n(n + 2) is 99 on day 9 and 120 on day 10.']
  ],
  // 6. Triangles
  [
    ['A triangular logo is enlarged by a factor of 3. What happens to its angles?', 'They stay the same', 'They triple', 'They shrink to one third', 'Scaling changes the lengths of the sides together and preserves every angle.'],
    ['A triangular sail has sides 6, 8 and 10 m. A similar sail has shortest side 9 m. Its longest side?', '15 m', '13 m', '12 m', 'Shortest matches shortest, giving scale 9/6. Multiply the longest side by the same factor to get 15 m.'],
    ['A triangular flag is enlarged so every side is 50% longer. How much fabric does the new flag need?', '2.25 times as much', '1.5 times as much', '3 times as much', 'The base and perpendicular height both scale by 1.5. Area scales by 1.5 × 1.5 = 2.25.']
  ],
  [
    ['A kite has a triangular top. A strip parallel to the base meets one sloping edge halfway. Where does it meet the other?', 'Halfway', 'One quarter from the top', 'It depends on the edge length', 'A parallel strip divides both edges in the same ratio. Halfway means 1 to 1 on both.'],
    ['On a triangular tent, a seam parallel to the floor splits the left edge 3 to 5 from the top. The right edge is 24 cm. Length above the seam on the right?', '9 cm', '15 cm', '14.4 cm', 'Three of the eight equal shares lie above the seam. The right edge gives 24 × 3/8 = 9 cm.'],
    ['A triangle is 18 cm wide at the base. A parallel cut splits one side into 4 cm above and 8 cm below. How long is the cut?', '6 cm', '9 cm', '12 cm', 'The small triangle has scale 4/(4 + 8) = 1/3 relative to the whole. The parallel cut is its base, so 18 ÷ 3 = 6 cm.']
  ],
  [
    ['Two edges of a triangular sign are split 2 to 3 and 4 to 6, both from the tip. Is the join parallel to the base?', 'Yes', 'No', 'Only for a right triangle', 'The ratios match, since 4/6 = 2/3. The converse of the proportionality theorem gives a parallel join.'],
    ['A ribbon joins two sides of a triangle. It lies 6 cm down a 15 cm side and 9 cm down a 21 cm side, both from the tip. Is it parallel to the base?', 'No, the fractions differ', 'Yes, both numbers rise by 3', 'Yes, both cuts are above halfway', 'A parallel cut would give equal fractions. Here 6/15 = 2/5 and 9/21 = 3/7, which differ.'],
    ['A parallel seam must split two edges into top and bottom parts of x and 4 cm on one side, and 9 and x cm on the other. Find x.', '6 cm', '5 cm', '13 cm', 'Match top to bottom. x/4 = 9/x gives x² = 36. Only the positive root is a length.']
  ],
  // 7. Coordinate geometry
  [
    ['A game sprite moves from (−3, 2) to (5, 2). How far is the straight move?', '8 units', '2 units', '6 units', 'The height stays fixed. Crossing zero takes 3 units to the right, then 5 more.'],
    ['A drone flies directly from (−2, 1) to (4, 9). Distance in grid units?', '10', '14', '100', 'The changes are 6 and 8. The straight distance is √(6² + 8²) = 10.'],
    ['A portal on the x-axis is 5 units from (2, 4). Which x-coordinates are possible?', '−1 and 5', '−3 and 3', '−2 and 6', 'The vertical gap is 4, so the horizontal gap is √(25 − 16) = 3. Move 3 either way from x = 2.']
  ],
  [
    ['A picnic spot is halfway between (−4, 6) and (4, 2). Where is it?', '(0, 4)', '(4, 4)', '(0, 8)', 'The opposite x-values average to zero. The y-values average to (6 + 2)/2 = 4.'],
    ['A zip line starts at (1, −2). Its midpoint is (4, 3). Find the far end.', '(7, 8)', '(5, 1)', '(3, 5)', 'From start to midpoint the move is 3 across and 5 up. Repeat that move from the midpoint.'],
    ['A parallelogram dance mat has opposite corners (0, 2) and (8, 6). A third corner is (3, 7). Find the fourth.', '(5, 1)', '(4, 4)', '(11, 11)', 'The diagonals share midpoint (4, 4). From (3, 7) to that point is one right and three down. Repeat to reach (5, 1).']
  ],
  [
    ['A bottle sits at P on a straight path from A to B. AP and PB are in the ratio 1 to 3. How far from A is P?', 'One quarter of the way', 'One third of the way', 'Three quarters of the way', 'There are four shares altogether. The stretch from A gets the first share.'],
    ['A checkpoint splits A(−2, 5) to B(10, −1) in the ratio AP to PB = 2 to 1. Where is P?', '(6, 1)', '(2, 3)', '(4, 2)', 'One third of the trip is 4 right and 2 down. Take two such steps from A.'],
    ['A tunnel from A(−6, 3) to B(9, −7) crosses the y-axis at P. What is AP to PB?', '2 to 3', '3 to 2', '3 to 7', 'The horizontal changes are 6 before the crossing and 9 after it. Along a straight route the same ratio applies to lengths, so 6 to 9 becomes 2 to 3.']
  ],
  // 8. Introductory trigonometry
  [
    ['A 5 m ladder reaches 4 m up a wall. What is the sine of its angle with level ground?', '4/5', '3/5', '4/3', 'The opposite side is the height, 4 m. Divide it by the sloping ladder length, 5 m.'],
    ['A kite string is straight, 18 m long and tilted 30° above level ground. How far above the hand is the kite?', '9 m', '9√3 m', '18√3 m', 'The rise is the string length times sin 30°. That is 18 × 1/2 = 9 m.'],
    ['A straight slide makes angle θ with level ground. Its vertical drop is 5 m and sin θ = 5/13. Find its horizontal span.', '12 m', '13 m', '8 m', 'The slide length is 5 ÷ (5/13) = 13 m. The horizontal span is √(13² − 5²) = 12 m.']
  ],
  [
    ['A skateboard ramp rises 3 m over a horizontal run of 4 m. Tangent of its angle to the ground?', '3/4', '3/5', '4/3', 'Tangent compares rise with horizontal run, so divide 3 by 4.'],
    ['A hill rises 6 m over a 10 m run. A model uses a 15 cm run at the same angle. Model rise?', '9 cm', '10 cm', '25 cm', 'The slope stays 6/10. Multiply 15 cm by 6/10 to get 9 cm.'],
    ['In a right triangle, one acute angle has tangent 7/24. What is the tangent of the other acute angle?', '24/7', '7/25', '24/25', 'Changing to the other acute angle swaps the opposite and adjacent sides. That flips the fraction.']
  ],
  [
    ['A right triangle has an acute angle θ. If cos θ = 4/5, what is sin θ?', '3/5', '1/5', '9/25', 'sin² θ = 1 − 16/25 = 9/25. Take the positive square root for an acute angle.'],
    ['A camera’s tilt θ is acute and tan θ = 5/12. Find cos θ.', '12/13', '5/13', '12/5', 'Imagine a right triangle with rise 5 and run 12. Its sloping side is 13, giving cosine 12/13.'],
    ['A puzzle lock says sin θ + cos θ = 7/5 for an acute angle. What is sin θ × cos θ?', '12/25', '24/25', '7/10', 'Square the sum. The two squares add to 1, leaving twice the product equal to 49/25 − 1 = 24/25. Halve it.']
  ],
  // 9. Heights and distances
  [
    ['A cat looks up at a bird. Where does the angle of elevation begin?', 'A horizontal line at its eyes', 'A vertical line through the cat', 'The bird’s wing', 'Measure up from the level line through the observer’s eyes to the line of sight.'],
    ['A camera on level ground is 18 m from a tree’s base. It looks up 30° to the top. How tall is the tree?', '6√3 m', '18√3 m', '9 m', 'Use height = run × tan 30°. That is 18/√3 = 6√3 m.'],
    ['A tree casts a 12 m shadow when the sun is at 30° elevation. On level ground, how long is its shadow at 60°?', '4 m', '6 m', '36 m', 'The same height equals 12 × tan 30° and the new shadow times tan 60°. Divide the first result by √3 to get 4 m.']
  ],
  [
    ['A camera 2 m above level ground sees a rooftop 9 m above the lens. How high is the roof above the ground?', '11 m', '7 m', '9 m', 'Start at the ground, climb 2 m to the camera, then another 9 m to the roof.'],
    ['From a lens 6 m above level ground, the base of a snack cart appears 30° below horizontal. Horizontal distance?', '6√3 m', '2√3 m', '12 m', 'The angle looking up from the cart is also 30°. So 6 ÷ distance = 1/√3. Multiply 6 by √3.'],
    ['A camera 4 m up sees a tree’s base at 30° below horizontal and its top at 60° above. The ground is level. Tree height?', '16 m', '12 m', '8 m', 'The horizontal run is 4 ÷ tan 30° = 4√3. The top rises 4√3 × tan 60° = 12 m above the lens. Add 4 m.']
  ],
  [
    ['Two cameras on level ground see the same drone at 30° and 60°. Which camera is closer to the point directly beneath it?', 'The 60° camera', 'The 30° camera', 'They are equally close', 'For a fixed height, horizontal distance equals height divided by tangent. The larger tangent gives the shorter run.'],
    ['A flagpole stands between two ground cameras 24 m apart on a straight level path. Both see the top at 45°. Height?', '12 m', '24 m', '6 m', 'At 45° each horizontal distance equals the pole’s height. Those two distances add to 24 m.'],
    ['Two ground cameras 20 m apart on a level line have a balloon directly above a point between them. Elevations are 30° and 60°. Height?', '5√3 m', '10√3 m', '15 m', 'For height h, the horizontal distances are h√3 and h/√3. They add to 20, so 4h/√3 = 20. Multiply by √3 and divide by 4 to get h = 5√3 m.']
  ],
  // 10. Circles
  [
    ['A straight laser crosses a circular target at two points. Is it tangent?', 'No, it is a secant', 'Yes, it touches the edge', 'Only if it passes the centre', 'A tangent has exactly one point in common with the circle. A line cutting through twice is a secant.'],
    ['A circle has radius 8 cm. The shortest distance from its centre to a straight line is 8 cm. How many intersections?', 'One', 'Two', 'None', 'The perpendicular from the centre ends on the circle. Every other point on the line is farther away.'],
    ['From P, a tangent touches a circle at T. O is the centre and angle OPT is 34°. Find angle POT.', '56°', '34°', '146°', 'Radius OT meets the tangent at 90°. The two other triangle angles add to 90°, so subtract 34°.']
  ],
  [
    ['A point is 4 cm from the centre of a circle of radius 5 cm. How many tangents can it send to the circle?', 'Zero', 'One', 'Two', 'The point is inside. Every line through it cuts the circle in two places.'],
    ['A straight string from P touches a wheel at T. PT is 12 cm and the radius is 5 cm. Distance from P to the centre?', '13 cm', '7 cm', '17 cm', 'The tangent and radius meet at 90°. The required distance is the hypotenuse, √(12² + 5²).'],
    ['A point lies 4 cm beyond a circle’s nearest edge. Its tangent to the circle is 8 cm long. Radius?', '6 cm', '4 cm', '10 cm', 'The centre is r + 4 away. Pythagoras gives (r + 4)² = r² + 64. Cancel r² to get 8r + 16 = 64.']
  ],
  [
    ['Two straight ropes from one peg just touch the same circular rink. One reaches its contact point in 7 m. How long is the other to its contact point?', '7 m', '14 m', 'It depends on the radius', 'Tangents from the same external point to the same circle have equal lengths.'],
    ['Two tangents from P touch a circle at A and B. PA = 3x − 2 and PB = x + 8. Find the length of PA.', '13', '5', '10', 'Set the lengths equal. Then 2x = 10, so x = 5. Substitute into PA to get 15 − 2 = 13.'],
    ['A circular fountain touches all four sides of a courtyard. Three consecutive side lengths are 9, 12 and 11 m. Find the fourth.', '8 m', '14 m', '10 m', 'The tangent pieces from each corner match. Each pair of opposite sides therefore has the same total. So 9 + 11 = 12 + x.']
  ],
  // 11. Areas related to circles
  [
    ['A pizza slice has a central angle of 120°. What fraction of the pizza is it?', '1/3', '1/2', '1/4', 'A whole turn is 360°. The share of the pizza is 120/360 = 1/3.'],
    ['A garden sprinkler sweeps 60° with a reach of 6 m. What area gets wet?', '6π m²', '12π m²', '3π m²', 'The full circle would cover 36π m². A 60° sweep covers one sixth of that.'],
    ['A fan-shaped sticker gets twice the radius and half the central angle. How does its area change?', 'It doubles', 'It stays the same', 'It quadruples', 'The radius is squared, so doubling it gives four times the area. Halving the angle halves that result.']
  ],
  [
    ['A painter outlines a semicircle, including its straight edge. Radius r. How much line is needed?', 'πr + 2r', 'πr', '2πr + 2r', 'Half the circumference gives πr. The straight edge is a diameter, which adds 2r.'],
    ['A robot skates along a 120° arc of a rink with radius 9 m. How far does it go?', '6π m', '3π m', '27π m', 'The full rim measures 18π m. Take a third of that for 120°.'],
    ['A sector has radius 8 cm and its arc measures 6π cm. What is its area?', '24π cm²', '48π cm²', '12π cm²', 'The arc takes 6π/(16π) = 3/8 of the circumference. Take the same share of the full 64π cm² area.']
  ],
  [
    ['A straight cut across a round cookie leaves a small piece bounded by a chord and an arc. What is that piece?', 'A segment', 'A sector', 'A radius', 'The straight cut is the chord. A sector would have two straight sides meeting at the centre.'],
    ['A round badge has radius 4 cm. A chord makes a 90° angle at the centre. Area of the smaller segment?', '(4π − 8) cm²', '4π cm²', '(4π − 4) cm²', 'Start with a quarter of 16π. Remove the right triangle with area 4 × 4 ÷ 2 = 8.'],
    ['A chord in a circle of radius 6 cm subtends 60° at the centre. Area of the smaller segment?', '(6π − 9√3) cm²', '(6π − 18) cm²', '(12π − 9√3) cm²', 'The sector covers one sixth of 36π. The two radii form an equilateral triangle with the chord. Its area is √3 × 6²/4 = 9√3.']
  ],
  // 12. Surface areas and volumes
  [
    ['A juice can keeps its height but doubles its radius. What happens to capacity?', 'It quadruples', 'It doubles', 'It grows eightfold', 'Volume is πr²h. A radius twice as large gives four times the base area.'],
    ['A cylinder has diameter 10 cm and volume 200π cm³. Find its height.', '8 cm', '2 cm', '4 cm', 'Halve the diameter to get radius 5. Divide 200π by the base area 25π.'],
    ['A cylindrical glass of radius 3 cm holds juice 16 cm deep. Pour it all into a cylindrical glass of radius 4 cm with room to spare. New depth?', '9 cm', '12 cm', '16 cm', 'The volume stays 3² × 16 × π = 144π cm³. Divide by the wider base area 16π to get 9 cm.']
  ],
  [
    ['Two solid hemispheres of radius 3 cm join flat face to flat face. Total volume?', '36π cm³', '18π cm³', '27π cm³', 'The two halves make one sphere. Its volume is (4/3) × π × 3³ = 36π.'],
    ['An ice cream has a filled cone of height 9 cm and a hemispherical scoop. Both radii are 3 cm. Total ice cream volume?', '45π cm³', '63π cm³', '27π cm³', 'The cone holds π × 3² × 9/3 = 27π. The scoop adds 2π × 3³/3 = 18π. Together they hold 45π cm³.'],
    ['A capsule has two hemispherical ends and a cylinder, all radius 3 cm. Its total length is 14 cm. Volume?', '108π cm³', '162π cm³', '90π cm³', 'The two ends use 6 cm of length, leaving an 8 cm cylinder. Add the cylinder’s 72π and the two halves’ 36π.']
  ],
  [
    ['A closed cylindrical tin has radius r and height h. Which area gets a label wrapped once around its side only?', '2πrh', '2πrh + 2πr²', 'πr²h', 'Unroll the label into a rectangle. Its width is the circumference and its height is h.'],
    ['A hemispherical bowl of radius 7 cm needs glaze on its curved inside only. How much area?', '98π cm²', '147π cm²', '49π cm²', 'Half the curved area of a sphere gives 2πr². The open top contributes nothing.'],
    ['Two solid cubes of side 4 cm are glued along one whole face. How much outside area can you paint?', '160 cm²', '192 cm²', '176 cm²', 'Start with 12 square faces. Gluing hides one face on each cube. The 10 visible faces each have area 16 cm².']
  ],
  // 13. Statistics
  [
    ['A gaming club groups screen time into 20 to under 40 minutes. Which value represents this class in a midpoint estimate?', '30 min', '20 min', '40 min', 'The middle lies halfway between the boundaries. (20 + 40)/2 = 30.'],
    ['Two players average 10 points each. Six others average 20 each. Mean for all eight?', '17.5', '15', '18.75', 'Combine the points, 2 × 10 + 6 × 20 = 140. Divide by all eight players.'],
    ['A café groups waits into three classes with midpoints 5, 15 and 25 minutes. Counts are 4, a mystery number and 2. The estimated mean is 13 minutes. Missing count?', '4', '2', '6', 'Call it x. Total estimated minutes are 70 + 15x for 6 + x orders. Set 70 + 15x = 13(6 + x). Then 2x = 8.']
  ],
  [
    ['Quiz scores are 1, 2, 5, 8 and 9. The last score changes to 90. What is the new median?', '5', '90', '8', 'The middle score remains the third one. Moving the largest score farther away leaves that spot untouched.'],
    ['A shop groups 40 bills by price. The first three groups contain 9, 15 and 16 bills in order. Which group contains the median?', 'Second', 'First', 'Third', 'Cumulative totals are 9, 24 and 40. Both middle positions, 20 and 21, lie in the second group.'],
    ['Of 50 race times, 17 are below 20 s and 20 more are from 20 to under 30 s. Estimate the grouped median.', '24 s', '25 s', '28 s', 'The halfway count is 25. Move (25 − 17)/20 = 8/20 of the way across the 10-second class. That adds 4 to 20.']
  ],
  [
    ['A meme gets 2, 5, 5, 6 and 12 shares on five days. What is the mode?', '5', '12', '6', 'Mode means the most frequent value. Five appears twice. Every other value appears once.'],
    ['In a histogram with equal widths, the tallest bar spans 30 to 40. Both neighbouring bars are shorter and match each other. Estimated grouped mode?', '35', '30', '40', 'The tallest bar exceeds each neighbour by the same amount. Equal gaps put the estimate halfway through the class.'],
    ['The modal class runs from 10 to 20 with frequency 14. Its left neighbour has frequency 8. All widths match. The grouped mode is 16. Right neighbour’s frequency?', '10', '4', '12', 'The mode sits 6/10 across the class. That fraction equals the left gap divided by both gaps added together. Left gap = 14 − 8 = 6. Right gap = 10 − 6 = 4. So the frequency is 14 − 4 = 10.']
  ],
  // 14. Probability
  [
    ['A spinner has eight equal slices. Three show ducks. Chance of a duck on one fair spin?', '3/8', '3/5', '1/3', 'Three of eight equally likely slices are ducks. Use the full eight as the denominator.'],
    ['A bag has 5 stars and 7 moons. How many stars must you add so a uniform random draw gives a star half the time?', '2', '1', '7', 'Half means equal counts of stars and moons. Bring stars from 5 up to 7. The result is 7 out of 14.'],
    ['A jar has 15 red and blue marbles in total. After adding 3 red ones, a uniform draw has a 2/3 chance of red. How many were red originally?', '9', '10', '12', 'There are now 18 marbles, with 18 × 2/3 = 12 red. Subtract the 3 added ones to get 9.']
  ],
  [
    ['A game chest gives a rare pet with probability 0.18. Chance of no rare pet?', '0.82', '0.18', '1.18', 'The two possibilities cover everything. Subtract 0.18 from 1.'],
    ['In a fair raffle with 24 entries, the probability of losing is 5/8. How many winning entries?', '9', '15', '3', 'The winning fraction is 1 − 5/8 = 3/8. Multiply by 24 to get 9.'],
    ['Two fair coins are tossed independently. Chance of at least one head?', '3/4', '1/2', '1/4', 'The only way to miss is two tails. That has probability 1/2 × 1/2 = 1/4. Subtract from one.']
  ],
  [
    ['Roll two fair six-sided dice independently. Which total is more likely, 2 or 3?', '3', '2', 'Equally likely', 'Only (1, 1) makes 2. Both (1, 2) and (2, 1) make 3.'],
    ['Roll two fair six-sided dice independently. Chance their sum is at least 10?', '1/6', '1/4', '1/12', 'There are three ways to make 10, two to make 11 and one to make 12. That gives 6 of 36 pairs.'],
    ['Roll two fair six-sided dice independently. You learn their sum is 8. Given that clue, what is the chance of doubles?', '1/5', '1/6', '1/36', 'Only five pairs remain. They start with 2, 3, 4, 5 or 6. Just (4, 4) is a double, so the chance is one in five.']
  ]
]
