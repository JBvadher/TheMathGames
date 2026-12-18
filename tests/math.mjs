// Independently check the answers against the numbers a player sees.
// Run with node tests/math.mjs. No DOM, no solve() and no hidden generator inputs.
import assert from 'node:assert/strict'
import {make as foothills} from '../puzzles.js'
import {make as summit} from '../sky.js'
import {workshops} from '../workshop.js'

function requireMatch(condition, message) {
  assert.ok(condition, message)
}

function close(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) < 1e-8, label + ' — expected ' + expected + ', received ' + actual)
}

function integers(from, through) {
  return Array.from({length: through - from + 1}, (_, i) => from + i)
}

// Parse printed signs, including implicit coefficients such as −x.
function roots(task, left, right) {
  const match = task.match(/x² ([−+]) (\d*)x ([−+]) (\d+)/)
  assert.ok(match, 'Could not read the displayed monic quadratic')
  const b = (match[1] === '−' ? -1 : 1) * Number(match[2] || 1)
  const c = (match[3] === '−' ? -1 : 1) * Number(match[4])
  requireMatch(left < right, 'Roots need to be distinct and ordered')
  for (const x of [left, right]) close(x*x + b*x + c, 0, 'Polynomial at ' + x)
}

function grouped(task, answer, round) {
  const rows = Array.from(task.matchAll(/(\d+)–(\d+) min × (\d+)/g), m => m.slice(1).map(Number))
  assert.equal(rows.length, 4, 'Expected four visible frequency groups')
  const [start, end] = rows[0]
  const width = end - start
  const counts = rows.map(([lo, hi, count], i) => {
    assert.equal(lo, start + i*width, 'Gap or overlap in groups')
    assert.equal(hi, lo + width, 'Class widths differ')
    return count
  })
  const data = rows.flatMap(([lo, hi, count]) => Array(count).fill((lo + hi)/2))
  if (round === 0) {
    // Expand the table into an ungrouped list of representative values.
    close(answer, data.reduce((sum, t) => sum + t, 0)/data.length, 'Mean of midpoint list')
  } else if (round === 1) {
    // Integrate the histogram up to the proposed median.
    const mass = rows.reduce((sum, [lo, hi, count]) =>
      sum + Math.max(0, Math.min(hi, answer) - lo) * count/width, 0)
    close(mass, data.length/2, 'Number of trains up to interpolated median')
  } else {
    // The diagonal lines from the modal bar to its two neighbours cross at the mode.
    const i = Math.floor((answer - start)/width)
    const peak = Math.max(...counts)
    assert.equal(counts[i], peak, 'Mode lies outside the peak group')
    assert.equal(counts.filter(n => n === peak).length, 1, 'Ambiguous modal class')
    const t = (answer - rows[i][0])/width
    close((1-t)*counts[i-1] + t*peak, (1-t)*peak + t*counts[i+1], 'Modal diagonals')
  }
}

function verify(ch, round, puzzle) {
  const {task, solution} = puzzle
  const steps=puzzle.lesson.split('\n')
  assert.equal(steps.length,3)
  assert.ok(steps.every(line=>line.length>10&&!/undefined|NaN|Infinity/.test(line)))
  const values = [solution].flat()
  requireMatch(values.length > 0 && values.every(Number.isInteger),
    'A solution is unavailable on integer controls or the dice grid')
  const [x, y] = values
  // Ignore superscript units. The first numbers in each task are its givens.
  const nums = (task.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
  const [a, b, c, d, e, f] = nums
  switch (ch) {
    case 1: {
      const commonDivisors = integers(1, Math.min(a,b)).filter(n => a%n === 0 && b%n === 0)
      if (round === 0) close(x, Math.max(...commonDivisors), 'Largest feasible carriage count')
      if (round === 1) {
        const sync = integers(1,a*b).find(n => n%a === 0 && n%b === 0)
        close(x, sync, 'First positive joint flash')
      }
      if (round === 2) close(2**x * 3**y, Math.max(...commonDivisors), 'Prime lock')
      break
    }
    case 2:
      if (round < 2) roots(task,x,y)
      else for (const z of [b,c]) close(a*z*z + x*z + y, 0, 'Rebuilt polynomial at ' + z)
      break
    case 3:
      if (round === 0) {
        close(y, x+a, 'Gold rail')
        close(x+y, b, 'Green rail')
      } else if (round === 1) {
        close(x+y, a, 'Parcel count')
        close(c*x + d*y, b, 'Parcel weight')
      } else {
        for (const t of [-1,0,1]) close(b*(t+a), x*t+y, 'Coincident routes at ' + t)
      }
      break
    case 4:
      if (round === 0) {
        requireMatch(x > 0, 'Negative garden width')
        close(x*(x+b), a, 'Garden area')
      }
      if (round === 1) roots(task,x,y)
      if (round === 2) close(a*a - 4*x, 0, 'Discriminant for a single touch')
      break
    case 5:
      if (round === 0) close(a + (b-1)*x, c, 'Final lamp height')
      if (round === 1) {
        close(b-a, c-b, 'AP differences')
        close(a + (x-1)*(b-a), d, 'Final bulb count')
      }
      if (round === 2) close(integers(0,x-1).reduce((sum,k) => sum+b+k*c, 0), a, 'Bulb budget')
      break
    case 6:
      if (round === 0) close(x/b, c/a, 'Horizontal and vertical scale factors')
      if (round === 1) close(a/b, c/x, 'Corresponding upper to lower ratios')
      if (round === 2) close(x/(a-x), b/c, 'Converse proportionality condition')
      break
    case 7:
      if (round === 0) close(x, Math.hypot(a-c,b-d), 'Shortest straight-line distance')
      else {
        close((x-a)*(d-b), (y-b)*(c-a), 'Relay lies on route')
        const ap = Math.hypot(x-a,y-b)
        const pb = Math.hypot(x-c,y-d)
        close(ap + pb, Math.hypot(a-c,b-d), 'Relay lies between endpoints')
        close(ap/pb, round === 1 ? 1 : e/f, 'Distance ratio from A')
      }
      break
    case 8:
      if (round === 0) close(x/c, a/b, 'Sine')
      if (round === 1) close(x/a, b/c, 'Tangent')
      if (round === 2) close(Math.sqrt(c*c - x*x)/c, a/b, 'Cosine from the rise')
      break
    case 9: {
      const tan = degrees => Math.tan(degrees*Math.PI/180)
      if (round === 0) close(x/a, tan(b), 'Elevation from ground')
      if (round === 1) close((x-a)/(b*Math.sqrt(c)), tan(d), 'Elevation from platform')
      if (round === 2) close(x/tan(c) - x/tan(d), a*Math.sqrt(b), 'Sensor separation')
      break
    }
    case 10:
      if (round === 0) {
        const end = task.includes('increase')?a+x:task.includes('decrease')?a-x:x
        close(end, 90, 'Radius–tangent angle')
      }
      if (round === 1) close(Math.hypot(x,b), a, 'Distance to pond centre')
      if (round === 2) close(a*x+b, x+c, 'Twin tangents from P')
      break
    case 11: {
      const pi = c/d
      if (round === 0) close(x/360 * pi*b*b, a, 'Sector area')
      if (round === 1) close(x/360 * 2*pi*b, a, 'Arc length')
      if (round === 2) {
        requireMatch([60,90,120].includes(a), 'Out-of-scope segment angle')
        close(a/360*pi*x*x - x*x*Math.sin(a*Math.PI/180)/2, b, 'Segment area')
      }
      break
    }
    case 12:
      if (round === 0) close(x*b*b, a, 'Cylinder volume in units of π')
      if (round === 1) close(x*b*b + 2*b**3/3, a, 'Domed tank volume in units of π')
      if (round === 2) close(2*x*b + 2*x*x, a, 'Painted area in units of π')
      break
    case 13:
      grouped(task,x,round)
      break
    case 14:
      if (round === 0) close(x/a, b/c, 'Gold probability')
      if (round === 1) close(a/(a+x), b/c, 'Teal probability')
      if (round === 2) {
        const winners = []
        for (let i=1; i<=6; i++) {
          const j = a-i
          if (j >= 1 && j <= 6) winners.push(6*(i-1) + j-1)
        }
        assert.deepEqual(values, winners, 'Dice grid indices of all favourable ordered pairs')
      }
      break
    default:
      assert.fail('Missing maths check for chapter ' + ch)
  }
}

let checked = 0
// 12 is the common period of the current 3- and 4-variant generators.
for (let ch=1; ch<=14; ch++) {
  for (let round=0; round<3; round++) {
    for (let seed=0; seed<12; seed++) {
      let puzzle
      try {
        puzzle = (ch <= 7 ? foothills : summit)(ch,round,seed)
        verify(ch,round,puzzle)
        checked++
      } catch (error) {
        const where = 'chapter ' + ch + ', round ' + round + ' (zero-based), seed ' + seed
        const context = puzzle ? puzzle.task + '\nAnswer ' + JSON.stringify(puzzle.solution) : 'Generator threw'
        throw new Error('Math check failed at ' + where + '\n' + context + '\n' + error.message, {cause:error})
      }
    }
  }
}
console.log(checked + ' independent puzzle checks passed')

assert.equal(workshops.length,14)
let questions = 0
for (const [chapter, workshop] of workshops.entries()) {
  const section = 'Chapter ' + (chapter+1) + ' ' + workshop.title
  assert.ok(workshop.title && workshop.prompt && workshop.takeaway, section)
  assert.ok(workshop.steps.length >= 3 && workshop.steps.length <= 5, section)
  for (const [i, step] of workshop.steps.entries()) {
    const where = section + ', step ' + (i+1)
    assert.ok(step.question && step.why, where)
    assert.equal(step.choices.length,3,where)
    assert.equal(new Set(step.choices).size,3,where)
    assert.ok(Number.isInteger(step.answer) && step.choices[step.answer],where)
    questions++
  }
}
console.log(questions + ' guided steps passed structural checks')
