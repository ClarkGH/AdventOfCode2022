import assert from 'node:assert/strict';
import { join } from 'node:path';
import { test } from 'node:test';
import { type Answer, readText } from '../../lib/day.ts';
import { part1, part2 } from './solution.ts';

// Fill these in from the puzzle page. A test is skipped until its answer is set.
const examples: { file: string; expected1: Answer; expected2: Answer }[] = [
  { file: 'example1.txt', expected1: 30, expected2: undefined },
  { file: 'example2.txt', expected1: 5, expected2: undefined },
  { file: 'example3.txt', expected1: 2, expected2: undefined },
  { file: 'example4.txt', expected1: 2, expected2: undefined },
  { file: 'example5.txt', expected1: undefined, expected2: 1 },
  { file: 'example6.txt', expected1: undefined, expected2: 1 },
  { file: 'example7.txt', expected1: undefined, expected2: 1 },
  { file: 'example8.txt', expected1: undefined, expected2: 6 },
  { file: 'example9.txt', expected1: undefined, expected2: 6 },
  { file: 'example10.txt', expected1: 1, expected2: 5 },
  { file: 'example11.txt', expected1: undefined, expected2: 196 },
];

for (const { file, expected1, expected2 } of examples) {
  const example = readText(join(import.meta.dirname, file));

  test(`part 1 ${file}`, { skip: example === undefined || expected1 === undefined }, () => {
    assert.equal(part1(example!), expected1);
  });

  test(`part 2 ${file}`, { skip: example === undefined || expected2 === undefined }, () => {
    assert.equal(part2(example!), expected2);
  });
}
