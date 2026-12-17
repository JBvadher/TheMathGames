// Pocket notes in NCERT chapter order. Keep the answer hidden during recall.
export const notes = [
  {
    idea: 'Imagine cutting two ribbons into identical pieces. The longest length that fits both exactly is their highest common factor (HCF). For two rhythms starting together, the first shared beat after the start is the least common multiple (LCM) of their repeat intervals.',
    example: 'Lay a 30 cm ribbon beside a 42 cm ribbon. Their prime factors are 2 × 3 × 5 and 2 × 3 × 7. The shared factors give 2 × 3 = 6 cm. Cut five pieces from one ribbon and seven from the other.',
    trap: 'Three centimetres also works. The word “longest” is why we keep looking.',
    challenge: 'A drummer hits a cymbal every 6 beats. A dancer spins every 8 beats. They start together on beat zero. When will they next coincide?',
    answer: 'Beat 24. The spins fall on 8, 16 and 24. Only the last of these is a multiple of 6.'
  },
  {
    idea: 'A zero is an input that makes the output zero. On a graph, look for places where the curve touches or crosses the horizontal axis. For ax² + bx + c with a ≠ 0, two real zeroes add to −b/a and multiply to c/a.',
    example: 'A school fair models its surplus in rupees as −10(x − 2)(x − 8), where x is the ticket price in rupees. At ₹2 or ₹8 one bracket vanishes. Both prices break even. At ₹5 the surplus is −10 × 3 × (−3) = ₹90.',
    trap: 'Read the input along the horizontal axis. A zero surplus can happen at a positive price.',
    challenge: 'A fountain jet follows y = −x² + 6x, with distances in metres. How far from its launch point at x = 0 will it return to ground level?',
    answer: 'Six metres. Factor the height as x(6 − x). At x = 6 the second factor vanishes.'
  },
  {
    idea: 'Each clue about two unknowns draws a line of possible answers. Where two lines cross, the same pair satisfies both clues. To eliminate a letter, make its coefficients equal and subtract the entire equations.',
    example: 'A bike stand has 9 bicycles and tricycles altogether, with 22 wheels. Let x count bicycles and y count tricycles. Then x + y = 9 and 2x + 3y = 22. Double the first equation and subtract it from the second. That leaves y = 4, so x = 5.',
    trap: 'Check both totals. Four bicycles and five tricycles fit the parking spaces but need 23 wheels.',
    challenge: 'A concert sells 10 tickets for ₹700. Each ticket costs either ₹50 or ₹100. How many cost ₹100?',
    answer: 'Four. Ten ₹50 tickets would bring ₹500. Each upgrade adds ₹50, so the extra ₹200 takes four upgrades.'
  },
  {
    idea: 'When an unknown gets multiplied by itself, look for a quadratic. Write ax² + bx + c = 0, with a ≠ 0. Try factoring, or calculate D = b² − 4ac. For D ≥ 0, x = (−b ± √D)/(2a).',
    example: 'A square poster gains a border 1 cm wide on every edge. Its new area is 121 cm². The old side x gains 2 cm, so (x + 2)² = 121. Taking both square roots gives x + 2 = ±11. The original side measures 9 cm.',
    trap: 'The other algebraic answer is −13. A paper cutter needs a positive length.',
    challenge: 'A photo club shakes hands in pairs. Everyone greets everyone else once. If there are 28 handshakes, how many people attended?',
    answer: 'Eight people. With n people each has n − 1 partners. Divide by two to avoid counting each handshake twice. Then n(n − 1) = 56 = 8 × 7.'
  },
  {
    idea: 'An arithmetic progression takes the same signed step d each time. Start at a. The nth term is a + (n − 1)d. For a total, multiply the average of the first and last terms by the number of terms.',
    example: 'Picture a stack of 40 cups. A stall serves 3 drinks every minute. Take one photo at opening and another every minute. You see 40 cups, then 37, then 34. The sixth photo shows 40 + 5 × (−3) = 25 cups.',
    trap: 'The first photo already exists before a single minute passes. Count the gaps between pictures.',
    challenge: 'You save ₹20 in week one, ₹25 in week two and ₹30 in week three. Keep adding ₹5 to each weekly deposit. Will six deposits cover a ₹200 book?',
    answer: 'You are ₹5 short. The sixth deposit is ₹45. The total is 6 × (20 + 45)/2 = ₹195.'
  },
  {
    idea: 'Similar triangles have the same shape, even if one is flipped. Match two equal angles to identify corresponding corners. The scale factor between the triangles stays the same for every matching pair of sides.',
    example: 'Stand a metre stick upright on level ground. Its shadow is 80 cm long. An upright tree beside it casts a 4 m shadow at the same instant. Both triangles have a right angle and the same sunlight angle. The tree’s shadow is 4 ÷ 0.8 = 5 times as long, so the tree is 5 m tall.',
    trap: 'Convert 80 cm to 0.8 m before comparing lengths. Match height to height and shadow to shadow.',
    challenge: 'A triangular badge has sides 3, 5 and 6 cm. An enlarged copy has longest side 15 cm. What is its shortest side?',
    answer: '7.5 cm. The scale factor is 15/6 = 2.5. Multiply the shortest side by 2.5 too.'
  },
  {
    idea: 'Draw an L between two points on a square grid. Its horizontal and vertical legs are the changes in x and y. The straight distance is √[(change in x)² + (change in y)²]. To split a segment in the ratio m to n, travel m/(m + n) of each change from the first point.',
    example: 'On a park map, a dog runs from (−2, 3) to (4, −5). It goes 6 units east and 8 south. The straight shortcut measures √(6² + (−8)²) = 10 units.',
    trap: 'Walking along both legs would take 14 units. Check which route the question asks for.',
    challenge: 'A mural runs straight from (2, 8) to (14, 2). The painter has covered one third of the length from the first end. Where is the brush?',
    answer: 'At (6, 6). Take one third of the changes 12 and −6. Add 4 and subtract 2 from the starting coordinates.'
  },
  {
    idea: 'Pick an acute angle θ in a right triangle. The longest side is the hypotenuse. The leg across from θ is opposite. The other leg is adjacent. Use sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse and tan θ = opposite/adjacent.',
    example: 'A stunt ramp is 13 m along its slope and rises 5 m. Measure θ from the ground. The horizontal run is √(13² − 5²) = 12 m. So sin θ = 5/13, cos θ = 12/13 and tan θ = 5/12.',
    trap: 'Move θ to the other acute corner and the two legs swap roles. The longest side stays put.',
    challenge: 'A taut 20 m kite string makes an angle θ above level ground. If cos θ = 4/5, how far above your hand is the kite?',
    answer: '12 m. The horizontal run is 20 × 4/5 = 16 m. The rise is √(20² − 16²) = 12 m.'
  },
  {
    idea: 'Sketch a horizontal line through the observer. Looking up from it gives an angle of elevation. Looking down gives depression. The vertical change equals horizontal distance × tan θ. For a line of sight of known length, multiply that length by sin θ instead.',
    example: 'A lifeguard’s eyes are 6 m above calm water. A buoy appears 30° below horizontal. The horizontal lines through the buoy and the lifeguard’s eyes are parallel, so the buoy sees the lifeguard at 30° above horizontal. Since tan 30° = 1/√3, the horizontal distance is 6√3 m.',
    trap: 'A slanted line of sight is the hypotenuse. Using it as the horizontal distance changes the answer.',
    challenge: 'A camera 2 m above level ground sees a drone 20 m away along its sight line, at an elevation of 30°. How high is the drone?',
    answer: '12 m above ground. The rise from the camera is 20 sin 30° = 10 m. Add the camera’s 2 m.'
  },
  {
    idea: 'A tangent touches a circle at one point. The radius to that point makes a right angle with the tangent. From a single point outside the circle, the two tangent segments to the circle have equal lengths.',
    example: 'Imagine a flat ruler resting against a round coaster of radius 4 cm. Mark a point on the ruler 3 cm from where it touches the rim. The distance from your mark to the centre is √(3² + 4²) = 5 cm.',
    trap: 'Put the right angle at the contact point. The segment joining the centre to your mark is the longest side.',
    challenge: 'Two straight paths leave the same gate and just touch a circular lawn at different points. Their combined length to the two contact points is 24 m. How long is each path?',
    answer: '12 m each. Equal tangent lengths split the 24 m total exactly in half.'
  },
  {
    idea: 'Picture a pizza slice with angle θ at the centre. Its fraction of a full turn is θ/360° when θ is in degrees. Multiply that fraction by πr² for sector area or by 2πr for arc length.',
    example: 'A sprinkler sweeps 90° and reaches 8 m. It wets a quarter of a disc, or 64π/4 = 16π m². The outside curve measures 16π/4 = 4π m. Fencing the entire patch would also take two straight sides of 8 m each.',
    trap: 'A chord joins the two ends of an arc. For a minor segment, subtract the central triangle from the smaller sector.',
    challenge: 'A fan opens through 60°. Its outer curved edge is 10π cm long. How long is each rib from the pivot to that edge?',
    answer: '30 cm. The fan spans one sixth of a turn, so the full circumference would be 60π cm. Divide by 2π.'
  },
  {
    idea: 'Imagine peeling the wrapper off a solid. Only exposed faces need paper. Volume counts the space inside. Add the volumes of pieces that meet without overlapping. A cylinder holds πr²h and a cone with the same base and height holds a third as much.',
    example: 'Stack two cubes, each 3 cm on a side, face to face. Two faces disappear into the join. Ten exposed squares need 10 × 9 = 90 cm² of paper. The stack occupies 2 × 27 = 54 cm³.',
    trap: 'Square units measure covering. Cubic units measure capacity. Check which quantity the customer wants.',
    challenge: 'A cylindrical jug and a conical cup both have inside radius 3 cm and vertical height 12 cm. How many full cups fill the empty jug?',
    answer: 'Three cups. The jug holds 108π cm³ and the cup holds 108π/3 = 36π cm³. Divide the two volumes.'
  },
  {
    idea: 'When measurements come in groups, picture each group gathered at its midpoint x. Its frequency f counts how many measurements it represents. Estimate the mean with Σfx/Σf. The symbol Σ means add up all the entries.',
    example: 'Three runners train for 10–20 minutes and seven for 20–30 minutes. Count a boundary time in the group starting there. Use midpoints 15 and 25. The estimated mean is (3 × 15 + 7 × 25)/10 = 22 minutes.',
    trap: 'Averaging the two midpoints gives 20. That gives the three runners as much weight as the seven.',
    challenge: 'A library records 4 visits lasting 0–10 minutes, 9 lasting 10–20 and 7 lasting 20–30. Which group contains the median visit?',
    answer: '10–20 minutes. There are 20 visits. The middle two are positions 10 and 11. The cumulative counts are 4, 13 and 20, so both positions lie in the second group.'
  },
  {
    idea: 'Count equally likely outcomes first. The probability of an event is the number of favourable outcomes divided by the total. The chance that it does not happen is 1 minus its probability.',
    example: 'Spin a fair wheel with eight equal slices. Three show mangoes, one shows a lime and four show bananas. The chance of landing on a mango is 3/8. The chance of missing mangoes is 1 − 3/8 = 5/8.',
    trap: 'Three fruit names do not give each fruit a one-third chance. The wheel picks a slice.',
    challenge: 'A school picks one day from a 30-day month that starts on a Friday. All dates have the same chance. What is the chance it picks a Saturday?',
    answer: '1/6. Saturdays fall on the 2nd, 9th, 16th, 23rd and 30th. Five of the thirty possible dates work, giving 5/30.'
  }
]
