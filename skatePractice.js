// Hints follow the two distractors even when the screen shuffles them.
const card=(question,right,a,b,why,tipA,tipB)=>({
 label:'Skate challenge',item:[question,right,a,b,why],tips:[tipA,tipB]
})
const rounds=[
 // Read a graph. Test height zero, repeated contacts and a moving laser.
 [
  card('Duck draws y = −2x(x + 3). Where does the track meet the line y = 0?',
   '−3 and 0','0 and 3','Only −3',
   'Both x and x + 3 can switch the product off. At x = 0 the first factor vanishes, so the origin is both a zero-height point and the y-intercept.',
   'Try 3 in x + 3. Which sign would cancel the 3?', 'Keep the x outside the bracket. When is that factor zero?'),
  card('A jump follows y = 8 − 2(x − 1)². Which two x positions are at ground level?',
   '−1 and 3','−2 and 2','1 and 8',
   'At height zero, 2(x − 1)² = 8. So x − 1 is 2 or −2. Step two units either way from 1 to land at −1 and 3.',
   'Two units each way is right. Where is the centre of this jump?', 'The top of the jump is at (1, 8). Look for places where y drops to zero.'),
  card('Biscuit paints y = −3(x + 2)². What happens on the line y = 0?',
   'One touch at x = −2','One touch at x = 2','Two crossings at x = ±2',
   'The square vanishes only at −2. Every other height is negative, so the track touches from below and turns back. The root is repeated.',
   'Check 2 + 2. What input would give zero inside that bracket?', 'Two identical factors go silent together. Check the height at positive 2.'),
  card('The laser rises to y = 5. Where does it now meet the track y = (x + 1)² + 1?',
   '−3 and 1','Nowhere','−2 and 2',
   'Match heights. Set (x + 1)² + 1 equal to 5. Then (x + 1)² = 4, so x + 1 is −2 or 2. Subtract 1 to get −3 and 1.',
   'The track misses height zero, but the laser moved. Compare its height with the lowest point.', 'You found the two possible values of x + 1. Undo the plus one.')
 ],
 // Combine sum and product clues without guessing from the signs.
 [
  card('The zeroes of −2x² + 6x + 8 are p and q. Which pair of clues fits?',
   'Sum 3, product −4','Sum −3, product 4','Sum −6, product 8',
   'The leading coefficient is −2. The sum is −6 ÷ (−2) = 3. The product is 8 ÷ (−2) = −4. The zeroes −1 and 4 fit both.',
   'Keep the minus sign in the divisor. What is positive 8 divided by negative 2?', 'These clues still need dividing by the coefficient of x².'),
  card('The track 3x² + bx + 12 has a repeated zero at −2. Find b.',
   '12','−12','6',
   'Count both copies. Their sum is −4, so −b/3 = −4. Multiply by −3 to get b = 12. Check by expanding 3(x + 2)².',
   'A negative sum means −b is negative here. Which sign must b have?', 'That uses one copy of −2. Add the second copy before multiplying.'),
  card('Two real zeroes p and q add to 5 and multiply to 3. What is 1/p + 1/q?',
   '5/3','3/5','1/5',
   'Neither zero is 0 because their product is 3. Use the common denominator pq. The numerator becomes q + p, giving 5/3.',
   'Write both fractions over pq. Which clue gives the denominator?', 'Try adding 1/2 and 1/3. Do you get 1/5?'),
  card('Two laser marks p and q are the zeroes of 2x² − 4x − 6. How far apart are they?',
   '4 units','2 units','16 units',
   'The sum is 2 and the product is −3. The squared gap (p − q)² equals (p + q)² − 4pq. That gives 4 + 12 = 16. The distance is √16 = 4.',
   'The sum locates the midpoint once you halve it. For distance, use the difference.', 'You have the square of the distance. What positive length squares to 16?')
 ],
 // Rebuild a track from constraints, including a repeated zero and a vertical shift.
 [
  card('Design a track with zeroes −2 and 4 that passes through (1, 18). Which rule fits?',
   '−2(x + 2)(x − 4)','2(x + 2)(x − 4)','−2(x − 2)(x + 4)',
   'Start with (x + 2)(x − 4). At x = 1 the product is 3 × (−3) = −9. Multiply by 18 ÷ (−9) = −2 to reach height 18.',
   'The landing spots work. Check the sign of the height at x = 1.', 'Try x = −2. Which bracket should become zero?'),
  card('A quadratic touches y = 0 only at x = 3. Its height at x = 0 is 18. Pick the rule.',
   '2(x − 3)²','2(x + 3)²','6(x − 3)²',
   'One touch means a repeated zero, so use k(x − 3)². At x = 0 this gives 9k = 18, hence k = 2.',
   'The height at zero works. Where does x + 3 vanish?', 'At x = 0 the bracket is −3. Square that before multiplying.'),
  card('Slide the track y = x² − 4 three units right without changing its height. Pick the new rule.',
   'y = (x − 3)² − 4','y = (x + 3)² − 4','y = x² − 1',
   'The old lowest point was (0, −4). It moves to (3, −4). The squared bracket must vanish at 3, so replace x with x − 3.',
   'Where does x + 3 vanish? That moves the dip left.', 'Adding 3 to every height lifts the track. The dip should stay at height −4.'),
  card('Duck can only move y = (x − 2)² up or down. Can the new zeroes be −1 and 7?',
   'No, the centre would move','Yes, move down 9','Yes, move down 25',
   'The new zeroes would have midpoint (−1 + 7) ÷ 2 = 3. A vertical shift keeps the centre at x = 2. Duck needs a sideways move too.',
   'Moving down 9 makes −1 work. Test 7 as well.', 'Moving down 25 makes 7 work. What height do you get at −1?')
 ]
]
export function skateChallenge(id,round){
 const set=rounds[id-3]
 return set[round%set.length]
}
