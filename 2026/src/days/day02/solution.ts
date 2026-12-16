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
  if (!input || input.length < 2) return;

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

export const part2 = (input: string): Answer => {
  return undefined;
};
