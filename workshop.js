// Original short, guided problems in NCERT order. Each explanation doubles as a line of working.
const step = (question, choices, answer, why) => ({question, choices, answer, why})

export const workshops = [
  {
    title: 'The impossible ticket',
    prompt: 'Biscuit claims √5 can be printed as a fraction. Assume √5 = a/b, where a and b are positive integers with no common factor above 1. Can this hold?',
    steps: [
      step('Multiply by b and square. What follows?',
        ['a² = 5b', 'a² = 5b²', 'a = 5b²'], 1,
        'Squaring b√5 gives b² × 5. The whole left side becomes a².'),
      step('Since 5 is prime and divides a², what must be true?',
        ['a equals 5', 'a divides 5', '5 divides a'], 2,
        'Squaring repeats prime factors. A factor of 5 in a² must already occur in a.'),
      step('Write a = 5k. What does 25k² = 5b² give?',
        ['b² = k²', 'b² = 5k²', 'b² = 25k²'], 1,
        'Divide both sides by 5. Now 5 divides b², so it also divides b.'),
      step('Where is the contradiction?',
        ['a and b share 5', 'Squares are positive', 'k can be an integer'], 0,
        'The fraction was chosen in lowest terms. A common factor of 5 is impossible, so √5 is irrational.'),
      step('If 3 + 2√5 were a rational number r, which expression would force √5 to be rational?',
        ['(r − 3)/2', 'r − 3/2', '(r + 3)/2'], 0,
        'Subtract 3 and divide by 2. Both operations preserve rationality, contradicting the result above.')
    ],
    takeaway: 'A contradiction rules out every fraction at once. The same prime-factor argument works for √2 and √3.'
  },
  {
    title: 'Reverse the fireflies',
    prompt: 'Fireflies land where a quadratic graph meets the x-axis, at x = −2 and x = 3. Its leading coefficient is 2. Reconstruct the graph’s rule.',
    steps: [
      step('Which product has exactly those zeroes and that leading coefficient?',
        ['2(x − 2)(x + 3)', '(x + 2)(x − 3)', '2(x + 2)(x − 3)'], 2,
        'Each factor must vanish at its own zero. The multiplier 2 fixes the coefficient of x².'),
      step('Expand the product. Which polynomial results?',
        ['2x² + 2x − 12', '2x² − 2x − 12', '2x² − x − 6'], 1,
        'Inside the brackets, −3x + 2x = −x. Multiply every term of x² − x − 6 by 2.'),
      step('For ax² + bx + c, what are −b/a and c/a here, in order?',
        ['1 and −6', '−1 and −6', '2 and −12'], 0,
        'The sum is −(−2)/2 = 1 and the product is −12/2 = −6. Check them against −2 and 3.'),
      step('Biscuit points to the y-intercept. What point is it?',
        ['(−2, 0)', '(3, 0)', '(0, −12)'], 2,
        'Set x = 0 to find y = −12. At each x-intercept, y is zero instead.')
    ],
    takeaway: 'Expanding a(x − α)(x − β) gives the coefficient rules. The zeroes alone leave the multiplier a undetermined.'
  },
  {
    title: 'Receipts from two cafés',
    prompt: 'One chai costs ₹x and one bun costs ₹y. Two chais and a bun cost ₹50. One chai and two buns cost ₹40. Prices stay fixed.',
    steps: [
      step('Which pair records both purchases?',
        ['x + 2y = 50, 2x + y = 40', '2x + y = 50, x + 2y = 40', '2x + y = 50, 2x + 2y = 40'], 1,
        'A coefficient counts how many of that item were bought.'),
      step('Double the second equation, then subtract the first. What remains?',
        ['2y = 30', '3y = 30', '3x = 30'], 1,
        'Subtract 2x + y = 50 from 2x + 4y = 80. Both x terms cancel.'),
      step('What are the individual prices?',
        ['Chai ₹10, bun ₹20', 'Chai ₹15, bun ₹20', 'Chai ₹20, bun ₹10'], 2,
        'y = 10, so x + 20 = 40 gives x = 20. Both receipts balance at the point (20, 10).'),
      step('Replace the second receipt with 4x + 2y = 100. How many real pairs now fit?',
        ['Infinitely many', 'Exactly one', 'None'], 0,
        'This repeats the first equation doubled. The two lines coincide.'),
      step('Replace it instead with 4x + 2y = 101. What do the lines do?',
        ['Coincide', 'Cross once', 'Run parallel and apart'], 2,
        'The first equation requires 4x + 2y to equal 100. The new total is inconsistent.')
    ],
    takeaway: 'Two lines can cross once, coincide or be parallel and distinct. Always check whether the two conditions can both hold.'
  },
  {
    title: 'One perfect landing',
    prompt: 'A toy rocket’s height in metres is h = −t² + 6t + 7, where t is in seconds after launch. It lands when h = 0.',
    steps: [
      step('Set h = 0 and multiply through by −1. Which equation results?',
        ['t² − 6t − 7 = 0', 't² − 6t + 7 = 0', 't² + 6t − 7 = 0'], 0,
        'All signs reverse together. Now a = 1, b = −6 and c = −7.'),
      step('What is the discriminant D = b² − 4ac?',
        ['64', '8', '36'], 0,
        'D = (−6)² − 4 × 1 × (−7) = 36 + 28 = 64. It is positive, so there are two distinct real roots.'),
      step('Use t = (−b ± √D)/(2a). What are both roots?',
        ['14 and −2', '7 and −1', '1 and −7'], 1,
        'Divide both 6 + 8 and 6 − 8 by 2. Factorisation gives the same result from (t − 7)(t + 1) = 0.'),
      step('When does the toy land after launch?',
        ['At −1 s', 'At both times', 'At 7 s'], 2,
        'The model starts at t = 0. Only 7 lies in the flight interval.'),
      step('What if a sensor only detects h = 16? How many distinct times will it beep?',
        ['One', 'Two', 'Zero'], 0,
        'Now t² − 6t + 9 = (t − 3)² = 0. Its discriminant is zero. The toy reaches 16 m once, at 3 s.')
    ],
    takeaway: 'The discriminant counts real roots before context is considered. A negative discriminant means no real root.'
  },
  {
    title: 'The backwards parade',
    prompt: 'Biscuit hangs 4 flags on the first coach, 7 on the second and 10 on the third. The same increase continues for 12 coaches.',
    steps: [
      step('How many increases are there from coach 1 to coach 12?',
        ['12', '11', '13'], 1,
        'Draw a gap between each pair of neighbouring coaches. There are 12 − 1 gaps.'),
      step('How many flags hang on the last coach?',
        ['40', '36', '37'], 2,
        'Start at 4 and add 3 eleven times. The nth term is a + (n − 1)d.'),
      step('Place a reversed copy below the original list. Each column now totals how many flags?',
        ['37', '33', '41'], 2,
        'The first pair is 4 + 37, then 7 + 34. Every increase in one row cancels a decrease in the other.'),
      step('How many flags does the original train need?',
        ['246', '492', '222'], 0,
        'The 12 columns contain two copies of the train. Divide 12 × 41 by 2 to get 246.')
    ],
    takeaway: 'Pairing forwards and backwards gives Sₙ = n(first + last)/2. Remember whether you need one coach or the whole train.'
  },
  {
    title: 'A proof for the bridge',
    prompt: 'On triangular frame ABC, D lies between A and B, and E between A and C. DE is parallel to BC. Join BE and CD. Brackets like [ADE] mean triangle area.',
    steps: [
      step('Triangles ADE and BDE share the altitude from E to AB. What is [ADE]/[BDE]?',
        ['AD/AB', 'AD/DB', 'AB/DB'], 1,
        'Using AD and DB as bases cancels the shared height and the factor 1/2.'),
      step('Using bases on AC, which ratio follows directly from the shared altitude from D?',
        ['[ADE]/[CDE] = AE/EC', '[ADE]/[CDE] = AE/AC', '[ADE]/[CDE] = EC/AE'], 0,
        'The two bases are AE and EC, in that order.'),
      step('Why are [BDE] and [CDE] equal?',
        ['BD equals CE', 'Both triangles are equilateral', 'Same base DE and equal heights'], 2,
        'Both B and C lie on a line parallel to DE. The perpendicular distance to DE is constant along BC.'),
      step('With equal denominator areas, what follows?',
        ['AD/DB = EC/AE', 'AD/DB = AE/EC', 'AD = AE'], 1,
        'The ratios share numerator [ADE] and have equal denominators. This proves the Basic Proportionality Theorem.'),
      step('On a new frame, AD = 2, DB = 3, AE = 6 and EC = 9 cm. Which conclusion follows by the converse?',
        ['DE is parallel to BC', 'DE is perpendicular to BC', 'DE equals BC'], 0,
        'Both sides are divided in the same ratio, since 2/3 = 6/9. The converse certifies parallelism.')
    ],
    takeaway: 'The proof uses equal heights twice to compare bases, then parallel lines to equate two areas. Sketch the three triangles to reconstruct it.'
  },
  {
    title: 'A relay off-centre',
    prompt: 'A straight wire runs from A(−3, 2) to B(9, 7). Place P inside it so AP ∶ PB = 1 ∶ 3. Each grid unit represents one metre.',
    steps: [
      step('How far is B from A along the straight wire?',
        ['17 m', '√109 m', '13 m'], 2,
        'The horizontal and vertical changes are 12 and 5. Pythagoras gives √(144 + 25) = 13.'),
      step('What fraction of the way from A is P?',
        ['1/4', '1/3', '3/4'], 0,
        'One part from A and three more to B make four parts in total.'),
      step('Move that fraction of both coordinate changes. Where is P?',
        ['(6, 5.75)', '(0, 3.25)', '(3, 4.5)'], 1,
        'From A add 12/4 horizontally and 5/4 vertically. This gives (−3 + 3, 2 + 1.25).'),
      step('How much wire remains from P to B?',
        ['3.25 m', '6.5 m', '9.75 m'], 2,
        'Three quarters of 13 m remain. The two pieces are in the requested ratio.')
    ],
    takeaway: 'For AP ∶ PB = m ∶ n, start at A and add m/(m + n) of each displacement. Equal weights put P at the midpoint.'
  },
  {
    title: 'The shrinking spotlight',
    prompt: 'Two right triangles share an acute angle θ. For that angle, write O for the opposite side, J for the adjacent leg and H for the hypotenuse.',
    steps: [
      step('Why do both triangles have the same O/H?',
        ['Their areas match', 'Their corresponding sides scale together', 'Their hypotenuses match'], 1,
        'Both have a right angle and angle θ, so they are similar. Multiplying O and H by the same scale leaves their ratio unchanged.'),
      step('Divide O² + J² = H² by H². Which identity follows?',
        ['sin²θ + cos²θ = 1', 'sin θ + cos θ = 1', 'sin²θ − cos²θ = 1'], 0,
        'O/H is sin θ and J/H is cos θ. Squaring each ratio gives the two terms on the left.'),
      step('For θ = 60°, cos θ = 1/2. What is sin θ?',
        ['3/4', '1/2', '√3/2'], 2,
        'sin²θ = 1 − 1/4 = 3/4. For an acute angle take the positive square root.'),
      step('As the beam becomes vertical, θ reaches 90°. Which ratio becomes undefined?',
        ['sin θ', 'tan θ', 'cos θ'], 1,
        'At 90°, sin θ = 1 and cos θ = 0. The quotient sin θ / cos θ would divide by zero.')
    ],
    takeaway: 'Similarity explains why a ratio depends on the angle. Pythagoras explains the identity. Always check the denominator.'
  },
  {
    title: 'Two glimpses through fog',
    prompt: 'On level ground, a surveyor walks 20 m straight towards a tower. The angle of elevation to its top rises from 30° to 60°. The instrument is 1.5 m above ground both times.',
    steps: [
      step('If the nearer horizontal distance is x metres, what was the farther one?',
        ['x + 20', '20 − x', 'x − 20'], 0,
        'The farther distance includes the 20 m walked plus the remaining x metres.'),
      step('Let h metres be the rise above the instrument. Which equation uses the nearer reading?',
        ['h = x/√3', 'h = (x + 20)√3', 'h = x√3'], 2,
        'The tangent compares rise to horizontal distance. At the nearer point h/x = tan 60° = √3.'),
      step('The farther reading gives h = (x + 20)/√3. Equate the rises. What is x?',
        ['10 m', '20 m', '5 m'], 0,
        'Multiply x√3 = (x + 20)/√3 by √3 to get 3x = x + 20. Then 2x = 20.'),
      step('What is the tower’s full height?',
        ['10√3 m', '(10√3 + 1.5) m', '(10√3 − 1.5) m'], 1,
        'The rise from the instrument is 10√3 m. Add the instrument’s height above the tower base.'),
      step('From the tower top, what is the angle of depression to the nearer instrument?',
        ['60°', '30°', '90°'], 0,
        'The horizontals through the top and instrument are parallel. The sight line gives equal alternate interior angles.')
    ],
    takeaway: 'Draw the two horizontal distances first. The triangles share a rise, and the instrument height enters only once.'
  },
  {
    title: 'Twin cables, one post',
    prompt: 'From post P outside a circular pond centred at O, cables PT and PU touch the pond tangentially at T and U. The radius is 8 m and OP = 17 m.',
    steps: [
      step('Every point on the tangent line except T lies outside the circle. Which point on that line is closest to O?',
        ['P', 'The midpoint of PT', 'T'], 2,
        'OT is a radius. Every other point on this tangent is farther from O than the radius.'),
      step('The shortest segment from a point to a line is perpendicular. What is ∠OTP?',
        ['45°', '90°', '180°'], 1,
        'The radius OT is perpendicular to the tangent at T. The same argument gives a right angle at U.'),
      step('Why are triangles OTP and OUP congruent?',
        ['Equal areas alone', 'Right angles, common hypotenuse and equal radii', 'All their angles are 60°'], 1,
        'OP is the shared hypotenuse and OT = OU. Right angle–hypotenuse–side congruence gives PT = PU.'),
      step('How much cable is needed for PT and PU together?',
        ['30 m', '15 m', '34 m'], 0,
        'PT = √(17² − 8²) = √225 = 15 m. The other tangent has the same length.')
    ],
    takeaway: 'First prove that the radius meets the tangent at 90°. Then congruence explains why the two lengths from one external point match.'
  },
  {
    title: 'A straight cut in the moon',
    prompt: 'A circular brass dial has radius 6 cm. Two radii meet at 120°. Biscuit cuts the straight chord between their endpoints and keeps the smaller curved piece.',
    steps: [
      step('What is the area of the 120° sector before the straight cut?',
        ['4π cm²', '24π cm²', '12π cm²'], 2,
        '120° is one third of a turn. Take one third of π × 6².'),
      step('Drop a perpendicular from the centre to the chord. What is its length?',
        ['3 cm', '6√3 cm', '3√3 cm'], 0,
        'The two right triangles are congruent. Each central angle is 60°, so the adjacent leg is 6 cos 60° = 3 cm.'),
      step('Half the chord is 6 sin 60° = 3√3 cm. What is the whole triangle’s area?',
        ['18√3 cm²', '9√3/2 cm²', '9√3 cm²'], 2,
        'The full base is 6√3 cm. Multiply it by the height 3 cm and halve the product.'),
      step('What is the area of the smaller curved piece, the minor segment?',
        ['(12π + 9√3) cm²', '(12π − 9√3) cm²', '12π cm²'], 1,
        'The chord removes the central triangle from the sector. Both areas have square units.'),
      step('What length of trim fits the entire edge of that piece?',
        ['4π cm', '(4π + 12) cm', '(4π + 6√3) cm'], 2,
        'One third of the circumference is 4π cm. Add the straight chord of length 6√3 cm.')
    ],
    takeaway: 'Trace the edge before calculating. A segment has an arc and a chord. A sector has an arc and two radii.'
  },
  {
    title: 'Canvas before sunrise',
    prompt: 'A round tent has a cylindrical wall 2 m tall and a conical roof 4 m high. Both have radius 3 m. Ignore seams, openings and fabric thickness. The floor needs no canvas.',
    steps: [
      step('What slant height does the roof need?',
        ['4 m', '7 m', '5 m'], 2,
        'The radius and vertical roof height form perpendicular legs. The slant length is √(3² + 4²) = 5 m.'),
      step('Which surfaces need canvas?',
        ['Two curved surfaces', 'Both curves and the circular joint', 'Both curves and two discs'], 0,
        'The wall meets the roof around a rim. No disc separates the spaces inside. The floor is excluded.'),
      step('How much canvas is needed?',
        ['24π m²', '27π m²', '36π m²'], 1,
        'Wall area = 2π × 3 × 2 = 12π m². Roof area = π × 3 × 5 = 15π m².'),
      step('What is the volume of air inside?',
        ['33π m³', '30π m³', '27π m³'], 1,
        'The cylinder holds π × 9 × 2 = 18π m³. The cone holds π × 9 × 4/3 = 12π m³. Use vertical height for volume.')
    ],
    takeaway: 'Use only exposed surfaces when covering an object. Add the volumes of parts that meet without overlapping.'
  },
  {
    title: 'The delay detective',
    prompt: 'Delays in minutes are grouped into 0–10, 10–20, 20–30 and 30–40. The frequencies are 2, 5, 3 and 2 in order. Each interval includes its lower limit and excludes its upper limit.',
    steps: [
      step('Which list gives the cumulative frequencies?',
        ['2, 5, 3, 2', '5, 15, 25, 35', '2, 7, 10, 12'], 2,
        'Add the running counts. There are 12 journeys in total.'),
      step('The class marks are 5, 15, 25 and 35 minutes. What is the estimated mean?',
        ['230/12 min', '20 min', '80/12 min'], 0,
        'Weight each midpoint by its frequency. The total is 10 + 75 + 75 + 70 = 230. Divide by 12.'),
      step('Where does the cumulative count first exceed half of 12?',
        ['0–10 min', '20–30 min', '10–20 min'], 2,
        'The count rises from 2 to 7 in the second interval. This is the median class.'),
      step('Starting at 10, move (6 − 2)/5 of the class width of 10. What is the estimated median?',
        ['16 min', '18 min', '15 min'], 1,
        'Two journeys precede this class. Move four fifths of its width to get 10 + 8 = 18 minutes.'),
      step('The peak frequency is 5 with neighbours 2 and 3. Estimate the mode using 10 + 10 × (5 − 2)/(2 × 5 − 2 − 3).',
        ['16 min', '5 min', '18 min'], 0,
        'The fraction is 3/5. This places the estimated mode 6 minutes above the lower boundary of 10.')
    ],
    takeaway: 'Grouping hides individual times. The mean uses weighted midpoints, the median uses running counts and the mode uses the peak and its neighbours.'
  },
  {
    title: 'A suspicious pair of dice',
    prompt: 'The last gate uses two independent fair six-sided dice, one gold and one green. Each die shows 1 to 6. Biscuit thinks all sums from 2 to 12 have equal chances.',
    steps: [
      step('How many equally likely ordered pairs are there?',
        ['36', '11', '12'], 0,
        'Each of the six gold results can pair with six green results. The colours distinguish (1, 6) and (6, 1).'),
      step('How many pairs total 7?',
        ['3', '7', '6'], 2,
        'For each gold value from 1 to 6 there is exactly one matching green value, from 6 down to 1.'),
      step('How does the chance of a total of 7 compare with a total of 2?',
        ['The same chance', 'Six times as likely', 'Half as likely'], 1,
        'Only (1, 1) totals 2. Compare 6/36 with 1/36. Sums have different numbers of ways to occur.'),
      step('What is the chance the total is anything except 7?',
        ['5/6', '1/6', '10/11'], 0,
        'Subtract 6/36 from 1. The remaining 30 ordered pairs give 30/36 = 5/6.')
    ],
    takeaway: 'List equally likely outcomes before counting an event. A complement is often faster than listing every favourable case.'
  }
]
