import assert from 'node:assert/strict';
import { join } from 'node:path';
import { test } from 'node:test';
import { type Answer, readText } from '../../lib/day.ts';
import { part1, part2 } from './solution.ts';

const example = readText(join(import.meta.dirname, 'example.txt'));
const example2 = readText(join(import.meta.dirname, 'example2.txt'));

// Fill these in from the puzzle page. A part is skipped until its answer is set.
const expected1: Answer = 16;
const expected2: Answer = 32;

test('part 1 example', { skip: example === undefined || expected1 === undefined }, () => {
  assert.equal(part1(example!), expected1);
});

test('part 2 example', { skip: example2 === undefined || expected2 === undefined }, () => {
  assert.equal(part2(example2!), expected2);
});
