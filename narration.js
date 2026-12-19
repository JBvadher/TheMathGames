// Each row holds the goal, optional tip, Mira’s explanation and Biscuit’s question.
export const opening = "Every night, the Moonlight Express carries Luna across the sky. Tonight, she’s jumped off early. You’re Biscuit’s new co-driver. Can you find the missing moon?"
export const tracks = [
  [
    "Relax, I packed snacks. Can you split them evenly across as many carriages as possible?",
    "Tap plus to add a carriage. Check what’s left over. Try each number of carriages, and keep the biggest one that leaves no sweets and no bottles behind.",
    "You packed too well! Every carriage got two sweets and three bottles. We can’t split those into smaller identical loads. That’s how we know we found the highest common factor.",
    "Hang on. Where’s my leftover laddu?"
  ],
  [
    "Cute. Let’s find the first minute both lights flash again.",
    "Follow the gold flashes from left to right. Skip the start. Stop at the first gold flash with a green flash directly below it.",
    "Go on! Each light skips along in its own rhythm. We wanted their first match after the start. That first shared number is the least common multiple.",
    "Can I blink now? My eyes are watering."
  ],
  [
    "Put the shiny one back, Biscuit. We need the biggest gear that fits both wheels.",
    "Look at the little numbers above the twos. Set the first dial to the smaller one. Do the same for the threes.",
    "Keep it for later. Each dial counts copies of a prime. If one wheel only has one three, we can only use one three. That’s how we get the biggest gear both can use.",
    "So my spare three doesn’t fit anywhere?"
  ],
  [
    "They want two landing spots. Can you park one firefly at each crossing?",
    "Start on the left. Slide gold to the first crossing. Move green to the second. Check that both heights read zero.",
    "Yep! Zero is their height. Their spots along the ground are different. Each spot gives a different input that makes the polynomial come out to zero.",
    "Two zeroes? They look miles apart."
  ],
  [
    "That was a pretty good meow. Let’s try two numbers that fit both clues.",
    "The product is negative, so put a negative number on the left and a positive one on the right. Try factor pairs until their sum matches too.",
    "They’re picky. A negative product needs one negative number and one positive number. The sum tells us which pair works. Watch how both checks fit your numbers.",
    "I tried two positive numbers. The fireflies booed."
  ],
  [
    "Deal. You pick the shape. I’ll tell the fireflies to hold still.",
    "Add the two landing numbers, double the sum and flip its sign. Set b to that. Multiply the two landing numbers and double the result for c.",
    "Look at the two in front of x squared. Each bracket gives us one landing spot. Doubling the whole thing keeps both spots and gives the arch the right shape.",
    "Why did we double everything? Are we paying per firefly?"
  ],
  [
    "Meet me where the rails cross. I want to try on that giant one.",
    "Trace the gold rail until it crosses the green one. Tap there. Check the same pair of numbers in both route rules.",
    "The other train, hopefully. Your spot works on both maps at once. Try its two numbers in each equation. They both fit, and the rails only cross once.",
    "We found the meeting point! Who brought the hats?"
  ],
  [
    "Sure. Let’s figure out how many of each colour we packed. No opening presents.",
    "Pretend every parcel is gold. Double the parcel count to get the weight. Each swap to green adds one kilogram. How many more kilograms do you need?",
    "Here’s the trick. Count two kilos for every parcel first. Each extra kilo means one of them was green. Removing that shared weight is called elimination.",
    "Wait. You weighed the parcels without opening them?"
  ],
  [
    "Let’s find out. Can you make the green track cover every bit of gold?",
    "Look at the number in front of y on the green map. Multiply every part of the gold equation by that number. Now match the two settings.",
    "It’s right under the first one! Multiplying every part of an equation by the same nonzero number keeps every answer. That’s why these lines share every point.",
    "My second track’s vanished. Should I file a report?"
  ],
  [
    "Fine, but he’s doing the weeding. Let’s find a width that fits all the tiles.",
    "Change the width one tile at a time. Multiply the width by the longer side. If you have too few tiles, make the garden wider.",
    "Only if you can grow negative flowers. The equation gives two roots, but a width has to be positive. Multiply your two side lengths to check the area.",
    "Can I have the negative garden? Rent must be cheap."
  ],
  [
    "Heads up! When does it pass the hatch on the way up and again on the way down?",
    "The flat line marks the hatch. Move the first marker to the rising crossing and the second to the falling crossing. Both heights should read zero.",
    "I saw. Same hatch, two different times. Once on the way up, once on the way down. Those two times are the roots of our height equation.",
    "Two chances to catch it. I missed both."
  ],
  [
    "Your secret’s safe. Let’s get the cable to touch the rail just once.",
    "Watch the lowest point. If the cable crosses twice, lift it. If there’s a gap, lower it. Stop when its lowest point sits on the rail.",
    "Exactly one boop. The two crossings met at the lowest point. We call that a repeated root. The number under the square root in the quadratic formula is zero here.",
    "So the cable just gave the rail a tiny boop?"
  ],
  [
    "Luna does love a pattern. How big a step will get us to that last lamp?",
    "Subtract the first height from the last. Count the gaps between lamps. Divide the total climb by that many gaps.",
    "Stand at the first lamp. How many jumps have you made? Zero! So there’s one fewer gap than lamps. The rise across each gap is the common difference.",
    "I counted the lamps. Why am I one jump ahead?"
  ],
  [
    "Very brave. Let’s stop at the string with exactly the right number of lights.",
    "Subtract the first bulb count from the second to find one jump. Count how many jumps get you from the first count to the target. Then add one.",
    "It’s the one we started on. One jump takes you to string two. Two jumps take you to string three. The string number is always one ahead of your jump count.",
    "Why add one? Is there a secret string?"
  ],
  [
    "I’ll put you down for a solid “lots”. How many whole arches can we actually light?",
    "Try a number of arches. Average the first and last bulb counts. Multiply that average by the number of arches. Compare it with your supply.",
    "Nope. Pair the first arch with the last. Move in one arch at each end. One gains exactly what the other loses. So the average of the ends works for the whole row.",
    "Did you really count all those bulbs?"
  ],
  [
    "Definitely the model. Let’s make it bigger without squashing it.",
    "Divide the new height by the old height. That tells you how many times bigger the model gets. Multiply the old width by the same number.",
    "Try stretching both ways by the same factor. The corner stays square, and the shape stays the same. That’s what makes the two triangles similar.",
    "I stretched just the top. It looked like a sad sandwich."
  ],
  [
    "I remember. My socks still smell like chai. How long is the missing piece?",
    "Compare the two top pieces. The right one is twice as long as the left. Try doubling the bottom left length too.",
    "Almost. The brace runs parallel to the deck. That makes the top and bottom pieces grow in the same proportion. Here, both lengths doubled from left to right.",
    "Can we test it with tea now?"
  ],
  [
    "Excellent supervision. Can we get that brace level with the deck?",
    "Add the two left pieces. Divide the upper piece by that total. Take the same fraction of the whole right cable.",
    "You put the brace the same fraction of the way down each cable. Matching those fractions guarantees it runs parallel to the deck. We just used the rule backwards.",
    "My tea’s still in the cup. That’s new."
  ],
  [
    "Good call. Let’s get the signal to that peak without wasting power.",
    "Count the steps across and the steps up or down. Square each count, add the squares, then take the square root. Set that range.",
    "It can skip the detour. Picture the steps across and the steps up or down. Square both, add them, and take the square root. That gives the straight distance.",
    "My signal wanted to take the scenic route."
  ],
  [
    "Let’s put it exactly halfway. I refuse to carry this thing any further.",
    "Start with the two horizontal coordinates. Add them and divide by two. Repeat for the vertical coordinates. Tap where those answers meet.",
    "You carry it. I’ll do the averages. Halfway between the two horizontal numbers gives one coordinate. Halfway between the vertical ones gives the other.",
    "If we meet halfway, who carries the radio?"
  ],
  [
    "Rude. Let’s move it closer to one end, in the ratio on the map.",
    "Add the two numbers in the ratio to count the equal steps. Start at the first peak. Move towards the second peak by the first number of steps.",
    "Because one side gets a bigger share this time. Split the trip into equal steps. The first number in the ratio tells you how many to take from the start.",
    "Why can’t I just put it in the middle again?"
  ],
  [
    "I see a very awake owl. How high should the light go if the beam stays the same length?",
    "Picture the beam split into five equal pieces. Divide its length by five. The lamp needs to rise by the length of three of those pieces.",
    "Just imagine five equal pieces of light. The height is as long as three pieces. That’s sine, the rise divided by the whole sloping beam.",
    "Three fifths of a beam? Who sliced it?"
  ],
  [
    "Fair complaint. Let’s keep the distance across fixed and change the height.",
    "For every two metres across, go three metres up. Halve the horizontal distance and multiply by three. Set the lamp to that height.",
    "They’ve got a case. For every two metres across, we go three up. Tangent is rise divided by run. When the rise is bigger, tangent goes above one.",
    "The owls say the beam is too steep. Can they prove it?"
  ],
  [
    "I can barely see my hand. Can we work out the height from the beam and the ground?",
    "Cosine tells you how much of the beam’s length to use for the horizontal side. Square the beam length, subtract the horizontal side squared, then take the square root.",
    "Cosine gave us the distance across. The beam is the longest side. Pythagoras gives us the missing height, even in the fog.",
    "How did you find the height? I can’t even find my paws."
  ],
  [
    "Let’s save all nine. We can measure it from down here.",
    "Imagine walking straight to the tower, then climbing up. At forty-five degrees, the climb is just as long as the walk. Match the two distances.",
    "At forty-five degrees, the two short sides match. However far we are from the base, that’s how high the tower is. It’s why the tangent of forty-five degrees is one.",
    "You measured a tower without climbing it?"
  ],
  [
    "Shoes on, please. Let’s work out the height all the way from the ground.",
    "Multiply the distance across by the square root of three. Two square roots of three multiplied together give three. Now add the platform height.",
    "Those would be enormous shoes. Your eyes started two metres above the ground. The angle gave us the rise from there. Adding the platform gives the whole height.",
    "I was two metres short. I blame my shoes."
  ],
  [
    "I believe in you. Can we get both sensors to agree on one tower height?",
    "The steeper view is closer. The far sensor is three times as far from the tower. Halve the gap to get the near distance. Multiply that by the square root of three.",
    "They’re both right. The steeper view is closer. For these angles, the far distance is three times the near one. That leaves two near distances between the sensors.",
    "Two sensors. One tower. Why are they arguing?"
  ],
  [
    "Dry paws, got it. Swing the track until it touches the water in just one spot.",
    "Imagine the radius as one edge of a square. Swing the rail until it forms the next edge. Watch for a square corner at the shore.",
    "A square corner. A tangent just brushes the circle once. At that spot, the radius and the track meet at ninety degrees.",
    "Dry paws! What was the magic angle?"
  ],
  [
    "Good point. How much track gets us from the shore to the station?",
    "Find the longest side, from the centre to the station. Square that distance. Subtract the radius squared, then take the square root.",
    "Look across from the square corner. The line from the centre to the station is the longest. That’s the one we start with when we use Pythagoras to find the track.",
    "I nearly used the track as the longest side."
  ],
  [
    "He charges rent in breadcrumbs. Can you get both tracks to reach the same station?",
    "Set the two lengths equal. Take one x away from both sides. Now subtract the extra number beside the remaining x.",
    "Very helpful. Draw a line from the station to the centre. The right triangles on either side share that line and have equal radii. So the two tracks match.",
    "I asked the duck which track was shorter. He said yes."
  ],
  [
    "One moon coming up. Let’s light just the slice the dial asks for.",
    "Find the whole circle’s area by multiplying pi by the radius squared. Divide the target area by that whole area. Take that fraction of a full turn.",
    "Absolutely. Half a turn gets half the pizza. A quarter turn gets a quarter. A sector takes the same share of the area as its angle takes of a full turn.",
    "Does this work on pizza?"
  ],
  [
    "Of course he does. How far around the rim should the gold go?",
    "Double the radius and multiply by pi to get the full distance around. Divide the gold length by that distance. Turn through that fraction of a circle.",
    "Fancy! We only needed the bendy bit. That’s the arc. The distance around the entire slice includes the two straight edges as well.",
    "I ordered gold for the two straight edges too."
  ],
  [
    "Aw, it’s duck sized. Let’s fit the curved piece above that straight cut.",
    "Try a radius. Find a quarter of the circle’s area. Take away the triangle inside it, which is half the radius squared. Compare what’s left with the target.",
    "I did. We started with a quarter of a circle and cut straight across it. The little curved piece left behind is called a segment.",
    "Who took a triangle out of my slice?"
  ],
  [
    "I’ll get the popcorn. Can you work out how deep the water needs to be?",
    "Find the area of the round base. Divide the water volume by that area. Both have a factor of pi, so you can cancel it.",
    "That’s actually a great picture. Each layer has the same round base. Multiply its area by the depth and you get the volume. Now I want pancakes.",
    "So this tank is basically a stack of pancakes?"
  ],
  [
    "Then he can pay for the roof. How tall should the straight part be?",
    "Find the dome’s volume. It’s two thirds times pi times the radius cubed. Subtract that from the total. Divide what’s left by the area of the round base.",
    "Look up! The dome holds some too. It’s half a sphere. Once we take away its share of the water, we can work out how tall the cylinder needs to be.",
    "I filled the cylinder. Why is there water left?"
  ],
  [
    "That’s one way to leave footprints. What radius lets us use exactly this much paint?",
    "Try a radius. The wall needs the distance around the tank times its height. The dome needs twice the area of a circle of that radius. Add them.",
    "Ask him how he plans to get in there. We only need paint for the curved wall and dome. The circle where they join is hidden inside.",
    "The duck wants to paint the bit under the roof."
  ],
  [
    "I’ll stall him. Can you find the average delay for all the trains?",
    "Use the middle time of each bar. Multiply it by the number of trains in that bar. Add those results and divide by the total number of trains.",
    "Give every train a vote instead. A bar with four trains gets four copies of its middle time. That’s a weighted mean, and it’s an estimate because the exact times are missing.",
    "I gave every bar one vote. Very democratic."
  ],
  [
    "Let’s line them up from earliest to latest. Where’s the halfway point?",
    "Count from the left until you reach half the trains. See how many you needed from that last bar. Take that fraction of the bar’s time range, starting at its lower end.",
    "Let’s count trains instead. The median splits the trains in half. We know which time group contains the middle, so we spread its trains evenly to estimate where it falls.",
    "I found the middle of the chart. Close enough?"
  ],
  [
    "Tell it we’re almost done. Which delay seems to be the most common?",
    "Find the tallest bar. Measure how much taller it is than each neighbour. Divide the left difference by the sum of both differences. Move that fraction across the tallest bar.",
    "One more look. The tallest bar gives us a whole time range. Its neighbours help us estimate where the busiest spot falls inside it. That estimate is the grouped mode.",
    "The tallest bar wins. Can we go now?"
  ],
  [
    "Nice try, duck. How many tickets should we turn gold for a fair shot at this prize?",
    "The bottom number of the fraction tells you how many equal groups to make. The top number tells you how many of those groups to turn gold.",
    "Only if someone peeks. In a fair draw, every ticket gets the same chance. The share of tickets that are gold is the probability of picking gold.",
    "Does a shiny ticket get picked more often?"
  ],
  [
    "Hang on. If he adds more gold, what happens to the chance of picking teal?",
    "The teal count stays fixed. Divide it by the top number of the target fraction. Multiply by the bottom number to get the total. Fill the remaining places with gold.",
    "You added gold! The same teal tickets now share a bigger pile. That makes their fraction smaller. The chances of gold and teal still add up to one.",
    "I didn’t touch the teal tickets. How did their chance shrink?"
  ],
  [
    "I’ll dim the lights. Can you spot every pair of dice that hits our target?",
    "Take one row at a time. Subtract the first die from the target. If the answer is from one to six, tap that column. Then try the next row.",
    "If the numbers differ, yes! A two on the first die and a five on the second is a different square from five and two. Every square has the same chance.",
    "Hang on. Does swapping the dice really count?"
  ]
]

// The same skill comes back with a different task. No plot spoilers on a retry.
export const practiceChats = [
  ['I’ve shuffled the numbers. Very professionally.', 'He used a paw. Try the same idea on this one.'],
  ['My turn! I’m thinking really hard.', 'Biscuit, you’re purring. What would you try first?'],
  ['I brought a pencil. And a spare pencil. And snacks.', 'We’re all set, then. Which part of the last solution can you reuse?'],
  ['Can I give a hint?', 'Give them a moment, Biscuit. The last solution’s here if you want a peek.'],
  ['I remember the answer!', 'New question, mate. Let’s see if the same trick works again.']
]

// Each extra round starts with a conversation. The final line is revealed
// in print when the player gets Duck out of this particular jam.
export const duckStories = {
  0: [
    ['Duck’s throwing a silent disco. Why is the floor shaking?', 'He gave the headphones to the speakers. Help him cut the music into equal clips after we pack.', 'The DJ starts the set. Three monkeys immediately request the banana song.'],
    ['I made a disco poster. It’s mostly my face.', 'Of course it is. Once we’ve packed, let’s help Duck cover it with square stickers.', 'Six stickers later, you can still see a whisker. Biscuit calls it a teaser.'],
    ['Why is everyone dancing in socks?', 'Duck put the dance floor through the wash. One last load of snacks, then help his robot sort the socks.', 'Two spare socks! Duck pulls one over each speaker. At last, a silent disco.']
  ],
  4: [
    ['Duck hired two fireflies to guard a vault. They’ve already lost the keys.', 'They left us two clues. After this arch, find a new pair that fits both the sum and the product.', 'The fireflies light up a scoreboard. One number is hiding under a feather.'],
    ['Duck, move your tail! We need that number.', 'He’s sitting on it. Let’s use the number we can see to figure out the missing one.', 'Duck stands up. Your number was underneath him the whole time. Now the vault wants a code.'],
    ['What’s in this vault, anyway? Gold? Diamonds?', 'Duck just whispered, “Lunch.” After this arch, we’ll square the two numbers and add them to get inside.', 'Click! Inside is a single breadcrumb on a velvet cushion. Duck insists it’s a family heirloom.']
  ]
}

// Speak to the controls in the tutor, which differ from the main puzzle.
export const labTips = {
  3:'One firefly, two landing spots. Slide along the curve. When the height reaches zero, a green dot marks the spot. Can you light up both?',
  4:'Watch the arrows. Go left for a negative number, then right for a positive one. Every pair here gets the product right. Switch pairs until you land on the sum we need.',
  5:'Tap the two times button. Watch the height where x is zero. Even the dip gets twice as deep! Now check the two green dots. Why did they stay put?'
}
