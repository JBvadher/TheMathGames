// A brief application of each tutor lesson, separate from Duck’s replay rounds.
// Each row holds the question, answer, two distractors and a worked reason.
export const checks = [
  // Real numbers
  ['Duck has 9 badges and 13 stickers. He keeps one of each. How many identical party bags can he fill at most using everything else?', '4 bags', '24 bags', '1 bag', 'Set aside Duck’s souvenirs first. Now split 8 badges and 12 stickers. Their highest common factor is 4. Each bag gets 2 badges and 3 stickers.'],
  ['A fountain sprays every 8 minutes. A frog sings every 12. They start together now. How long until the next duet?', '24 minutes', '4 minutes', '96 minutes', 'We need a time on both lists. The sprays land at 8, 16, 24… The songs come at 12, 24… The first match is their least common multiple, 24.'],
  ['Two machines stamp strips of 12 and 18 dots. To make the longest equal blocks with no leftover dots on either strip, which prime factors do we keep?', '2 × 3', '2² × 3²', '2² × 3', 'Write 12 as 2² × 3 and 18 as 2 × 3². Both strips can supply one 2 and one 3. Keep those shared copies for an HCF of 6 dots.'],

  // Polynomials
  ['A toy car follows a dip with height (x − 4)². How many different positions put it at height zero?', 'One', 'Two', 'None', 'Only x = 4 makes the bracket zero. Squaring repeats that root at the same spot.'],
  ['A game has the rule (x + 3)². Add its two zeroes, counting repeats. What do you get?', '−6', '−3', '6', 'Both brackets are x + 3. Both vanish at −3. Count that zero twice to get −3 + (−3) = −6.'],
  ['A graph has zeroes at 1 and 5. Which edit to (x − 1)(x − 5) keeps both?', 'Triple the whole product', 'Add 3 to the product', 'Replace 5 with 3', 'At either zero the product is 0. Tripling leaves 3 × 0 = 0. Adding 3 lifts the graph, and changing a bracket moves a zero.'],

  // Linear pairs
  ['Two doodle robots follow y = x + 1 and y = x + 4. How often do their lines meet?', 'Never', 'Once', 'Everywhere', 'At the same x, the second doodle is always 3 units higher. Equating the rules and cancelling x would give 1 = 4. Impossible!'],
  ['A ticket machine sells only ₹2 and ₹4 tickets. Biscuit claims he bought 3 tickets for ₹9. Can that happen?', 'Impossible', 'Yes, with one ₹4 ticket', 'Yes, with two ₹4 tickets', 'Every ticket costs an even number of rupees, so the total must be even too. One ₹4 ticket gives a total of ₹8 and two give ₹10.'],
  ['Duck multiplies both sides of x + y = 7 by zero. Which pair fits the new equation?', 'Every pair', 'Only (0, 0)', 'Only pairs adding to 7', 'Both sides become 0, whatever numbers you put in. Duck’s clue has vanished!'],

  // Quadratic equations
  ['A mat is 1 m longer than it is wide. Its area is 12 m². The width equation gives 3 and −4. Which width can we use?', '3 m', '−4 m', 'Both', 'A width must be positive. With 3 m across and 4 m along, the area is 3 × 4 = 12 m².'],
  ['A ball’s height follows a downward parabola on a time graph. It reaches balcony height 1 s and 5 s after launch. When is it highest?', '3 s', '4 s', '6 s', 'The climb and fall mirror each other. The peak is halfway between those times, at (1 + 5) ÷ 2 = 3 seconds.'],
  ['A drawn arch just kisses the floor at its turning point. What is the discriminant of its quadratic height equation?', 'Zero', 'Positive', 'Negative', 'One contact at the turn means the two roots coincide. The square root in the quadratic formula must be zero, so the discriminant is zero.'],

  // Arithmetic progressions
  ['Duck earns 5, 5, 5 and 5 points over four rounds. Is that an arithmetic progression?', 'Yes, the step is 0', 'Yes, the step is 5', 'No, it must increase', 'Subtract each score from the next. Every change is 5 − 5 = 0. A constant step of zero counts.'],
  ['A lift stops at floors 1, 5, 9, 13 and keeps adding 4. Which floor can you reach?', '21', '19', '20', 'After 13 come 17 and 21. The lift jumps right past 19 and 20.'],
  ['A drummer adds the same number of beats each round. Round 1 has 4 beats and round 5 has 12. How many in round 3?', '8', '6', '16', 'Round 3 is halfway through. Average the ends to get (4 + 12) ÷ 2 = 8 beats.'],

  // Triangles
  ['One triangular sail has sides of 2 and 3 m. Another has sides of 4 and 6 m. Which extra fact proves similarity?', 'Equal angles between those sides', 'Both have an acute angle', 'Both point north', 'The two side lengths double. Matching the angle where they meet locks in the shape. This is side–angle–side similarity.'],
  ['Two triangles share a base. Their opposite tips lie on a line parallel to that base. What must match?', 'Area', 'Perimeter', 'Every side length', 'The tips are the same perpendicular distance from the base. Same base and height give the same area, even if one tip slides sideways.'],
  ['A triangular flag has edges of 6 and 9 cm from its tip. Mark the first edge 2 cm from the tip. Where should the second mark go to make the join parallel to the base?', '3 cm from the tip', '2 cm from the tip', '6 cm from the tip', 'The first mark is 2/6 or one third of the way down. Take one third of 9 cm on the other edge too. That gives 3 cm.'],

  // Coordinate geometry
  ['A beetle crawls straight from (1, 2) to (4, 6). How far is the straight trip back?', '5 units', '7 units', '−5 units', 'Going back changes the steps to −3 and −4. Squaring gives 9 and 16. The distance is √25 = 5 either way.'],
  ['A skipping rope lies straight along a number line. One end is at 2 and its middle is at 5. Where is the other end?', '8', '7', '10', 'The first end is 3 steps left of 5. Take 3 steps right from 5 to reach 8.'],
  ['A trail goes straight from x = 0 to x = 12 along a number line. A snack stop splits the walk in the ratio 2 to 1, in walking order. Where is it?', 'x = 8', 'x = 4', 'x = 6', 'Three equal hops span 12 units. Walk two hops of 4 units from the start. That puts the snacks at 8, closer to the finish.'],

  // Introduction to trigonometry
  ['A ramp makes an angle θ above level ground with sin θ = 1/2. A model doubles both the rise and the sloping length. What is sin θ now?', '1/2', '1', '1/4', 'Rise divided by sloping length gives sine. Both double, so a ratio like 1/2 becomes 2/4, still 1/2.'],
  ['A spotlight points straight up. Why is the tangent of its angle above the floor undefined?', 'Its horizontal run is zero', 'Its height is zero', 'Its beam is too bright', 'Tangent divides rise by horizontal run. A vertical beam has no horizontal run, and division by zero is undefined.'],
  ['A camera tilts at an acute angle θ. If cos² θ = 3/4, what is sin² θ?', '1/4', '1/2', '3/4', 'The two squares add to 1. Subtract 3/4 from 1 to get 1/4. Taking the square root would give sine itself.'],

  // Heights and distances
  ['An owl looks down at Duck at 30° below horizontal. Duck looks back. How far above horizontal does Duck look?', '30°', '60°', '90°', 'Their horizontal lines are parallel. The same sight line crosses both, making equal alternate interior angles.'],
  ['A kite is 2√3 m away horizontally. You look up at 60°. How far above eye level is it?', '6 m', '2 m', '6√3 m', 'Multiply the horizontal run by tan 60°. That gives 2√3 × √3 = 2 × 3 = 6 metres.'],
  ['From 4 m away horizontally, a photographer looks up at a statue’s top at 60°. At the same eye height, how far away horizontally gives a 30° view?', '12 m', '8 m', '2 m', 'The rise stays fixed. Tan 60° is three times tan 30°, so the smaller angle needs three times the run. That is 3 × 4 = 12 m.'],

  // Circles
  ['A ruler’s straight edge is tangent to a round coin. Which angle does it make with the radius to that spot?', '90°', '45°', '0°', 'The touching spot is the nearest point on the ruler to the centre. That shortest path meets the ruler at a right angle.'],
  ['A post P outside a circular pond is 10 m from its centre O. To find the tangent contacts, draw a second circle with diameter OP. What radius should you use?', '5 m', '10 m', '20 m', 'Centre the second circle halfway from O to P. Its radius is half the 10 m diameter. At either crossing, the lines to O and P meet at a right angle.'],
  ['Two tangents from one peg to a circular rink form a 50° angle at the peg. The line to the centre splits it. How big is each half?', '25°', '50°', '100°', 'The two right triangles have the same hypotenuse and equal radii. Their angles at the peg match, so each gets 50° ÷ 2 = 25°.'],

  // Areas related to circles
  ['A pizza slice has area 10 cm². Keep the same central angle and double the radius. New area?', '40 cm²', '20 cm²', '10 cm²', 'The area scales with radius squared. Doubling gives a factor of 2 × 2 = 4, so the slice covers 40 cm².'],
  ['A fan has 8 cm of curved trim. A smaller fan has the same opening angle and half the radius. How much curved trim does it need?', '4 cm', '2 cm', '8 cm', 'The same angle takes the same share of the circumference. Halving the radius halves the arc length to 4 cm.'],
  ['One straight cut splits a round pancake of area 50 cm². The smaller piece covers 12 cm². How much does the bigger piece cover?', '38 cm²', '62 cm²', '25 cm²', 'The two segments fill the whole pancake. Take away the small one to get 50 − 12 = 38 cm².'],

  // Surface areas and volumes
  ['Juice stands 12 cm deep in a cylinder. Pour it all into a wider cylinder with twice the radius. New depth?', '3 cm', '6 cm', '24 cm', 'Twice the radius gives four times the base area. The same juice spreads out to a quarter of the depth, so 12 ÷ 4 = 3 cm.'],
  ['A hemispherical bowl has radius 6 cm. Pour a full bowl into an empty cylinder of the same radius with room to spare. What depth does it reach?', '4 cm', '6 cm', '9 cm', 'The hemisphere holds two thirds of a cylinder of radius and height 6 cm. Two thirds of 6 cm gives 4 cm.'],
  ['A dome is a hemisphere of radius 5 m. Its curved area matches a cylinder’s side area. If the cylinder also has radius 5 m, what height works?', '5 m', '10 m', '2.5 m', 'The dome has curved area 2πr². The cylinder’s side has area 2πrh. They match when h = r, here 5 m.'],

  // Statistics
  ['A café groups waits from 0 to under 10 minutes together. A wait changes from 2 to 8 minutes. What happens to the mean estimated from group midpoints?', 'Stays the same', 'Goes up', 'Goes down', 'Both waits are in the same group. The estimate uses 5 minutes for either one, even though the actual wait increased.'],
  ['A race report puts the median halfway through the 20 to 30 second group. What time does it estimate?', '25 s', '20 s', '15 s', 'The group spans 10 seconds. Going halfway adds 5 to the lower edge of 20 seconds.'],
  ['A histogram has equal widths. Three consecutive bar counts are 4, 10 and 4, with 10 the only peak. Where in the tallest bar is the estimated mode?', 'In the middle', 'At the left edge', 'At the right edge', 'Both neighbours fall short by 6. Sharing the width in the ratio 6 to 6 puts the estimate in the middle.'],

  // Probability
  ['A fair draw should give a 1/3 chance of winning. Which total number of equally likely tickets makes that possible?', '12', '10', '8', 'A third of 12 is 4 whole winning tickets. Neither 10 nor 8 can split into three equal groups of tickets.'],
  ['A bag has 2 blue, 3 red and 5 green marbles. Draw one at random, with every marble equally likely. Chance of any colour except blue?', '8/10', '2/10', '5/10', 'Blue takes 2 of the 10 chances. Its complement includes red and green, giving 3 + 5 = 8 chances out of 10.'],
  ['Roll two fair six-sided dice independently. Which total is as likely as 4?', '10', '7', '12', 'Switch each face to 7 minus that face. Every pair totalling 4 becomes a pair totalling 14 − 4 = 10. Both totals have three ways to appear.']
]
