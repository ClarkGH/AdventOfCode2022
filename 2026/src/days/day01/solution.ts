import type { Answer } from '../../lib/day.ts';

export const part1 = (input: string): Answer => {
  const nums = input.split('\n').map(Number);
  const freqMap = new Map<number, number>();

  for (const num of nums) {
    const count = freqMap.get(num);

    if (count) {
      freqMap.set(num, count + 1);
    } else {
      freqMap.set(num, 1);
    }
  }

  const sortedIds = [...freqMap].sort((a, b) => b[1] - a[1]);

  return sortedIds.slice(0, 3).reduce((product, [num]) => product * num, 1);
};

export const part2 = (input: string): Answer => {
  const nums = input.split('\n').map(Number);
  const freqMap = new Map<number, number>();

  for (const num of nums) {
    const count = freqMap.get(num);

    if (count) {
      freqMap.set(num, count + 1);
    } else {
      freqMap.set(num, 1);
    }
  }

  const sortedIds = [...freqMap].sort((a, b) => a[1] - b[1]);

  return sortedIds.slice(0, 3).reduce((product, [num]) => product * num, 1);
};
