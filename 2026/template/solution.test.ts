import assert from 'node:assert/strict';
import { join } from 'node:path';
import { test } from 'node:test';
import { type Answer, readText } from '../../lib/day.ts';
import { part1, part2 } from './solution.ts';

const example = readText(join(import.meta.dirname, 'example.txt'));

// Fill these in from the puzzle page. A part is skipped until its answer is set.
const expected1: Answer = undefined;
const expected2: Answer = undefined;

test('part 1 example', { skip: example === undefined || expected1 === undefined }, () => {
  assert.equal(part1(example!), expected1);
});

test('part 2 example', { skip: example === undefined || expected2 === undefined }, () => {
  assert.equal(part2(example!), expected2);
});
