import type { Answer } from '../../lib/day.ts';

// My solution is to make a character keyed map with a character key-number map, iterate, and sum

type Color = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

const charDistanceMap: Record<Color, Record<Color, number>> = {
  'r': {
    'o': 1,
    'y': 2,
    'g': 3,
    'b': 4,
    'v': 5,
    'r': 6
  },
  'o': {
    'o': 6,
    'y': 1,
    'g': 2,
    'b': 3,
    'v': 4,
    'r': 5
  },
  'y': {
    'o': 5,
    'y': 6,
    'g': 1,
    'b': 2,
    'v': 3,
    'r': 4
  },
  'g': {
    'o': 4,
    'y': 5,
    'g': 6,
    'b': 1,
    'v': 2,
    'r': 3
  },
  'b': {
    'o': 3,
    'y': 4,
    'g': 5,
    'b': 6,
    'v': 1,
    'r': 2
  },
  'v':  {
    'o': 2,
    'y': 3,
    'g': 4,
    'b': 5,
    'v': 6,
    'r': 1
  }
};

export const part1 = (input: string): Answer => {
  if (!input) return;

  // There's always an r starting point not included in the input
  // I missed that
  const steps = ['r', ...input.split('')] as Color[];

  let total = 0;

  for (let i = 0; i < steps.length; i++) {
    const from = steps[i];
    const to = steps[i + 1];

    if (!from || !to) break;

    total += charDistanceMap[from][to];
  }

  return total;
};

// Alternative: math instead of a table. O(n) time, O(1) space.
//
// A color's position in COLORS is its place in the pattern (r = 0 ... v = 5),
// so the distance is how far apart two positions are, going forward only.
//
//   r to b: 4 - 0 = 4
//   b to o: 1 - 4 = -3, which is backward. Add 6 to go around: 3
//
// + 6 stops the result going negative, and % 6 removes the extra lap when it wasn't needed.
// || 6 handles the same color twice: that gives 0, but the next one is a full lap away.
//
// const COLORS = 'roygbv';
//
// export const part1 = (input: string): Answer => {
//   let current = 0; // the robot starts on red
//   let total = 0;
//
//   for (const step of input) {
//     const next = COLORS.indexOf(step);
//     total += (next - current + 6) % 6 || 6;
//     current = next;
//   }
//
//   return total;
// };

/**
 * Part 2 has a sequence it will always follow to find the greatest distance
 * 
 * Priority list:
 * r -- r, v, b, g, y, o
 * o -- o, r, v, b, g, y
 * y -- y, o, r, v, b, g
 * g -- g, y, o, r, v, b
 * b -- b, g, y, o, r, v
 * v -- v, b, g, y, o, r 
 * 
 * We never revisit
 * 
 * So in the case of roygbvroygbv
 * 
 * rrvvbbggyyoo
 * 
 * In the case of rorororororbvrgv
 * 
 * rrrrrrrvvbgooooo
 * 
 * Then we can run the first problem's input through
 */

export const part2 = (input: string): Answer => {
  if (!input) return;

  const steps = ['r', ...input.split('')] as Color[];
  const priortyOrder: Color[] = ['r', 'v', 'b', 'g', 'y', 'o'];
  const sortedColors: Color[] = [];

  //O(n) * O(6) sort
  for (const color of priortyOrder) {
    for (const step of steps) {
      if (step === color) sortedColors.push(step);
    }
  }
    
  let total = 0;

  for (let i = 0; i < sortedColors.length; i++) {
    const from = sortedColors[i];
    const to = sortedColors[i + 1];

    if (!from || !to) break;

    total += charDistanceMap[from][to];
  }

  return total;
};
