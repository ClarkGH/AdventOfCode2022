import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { cleanText, dayDir, parseDay, readText } from './day.ts';

test('parseDay accepts the first and last day', () => {
  assert.equal(parseDay('1'), 1);
  assert.equal(parseDay('12'), 12);
});

test('parseDay rejects anything else', () => {
  for (const arg of [undefined, '', '0', '13', '-1', '1.5', 'one', '../1']) {
    assert.throws(() => parseDay(arg), /Expected a day/);
  }
});

test('dayDir pads the day so folders sort in order', () => {
  assert.equal(dayDir(3, 'days'), join('days', 'day03'));
});

test('cleanText keeps leading spaces and blank lines between groups', () => {
  assert.equal(cleanText('  a\r\n\r\nb\r\n\r\n'), '  a\n\nb');
});

test('readText treats missing and empty files the same', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'aoc-'));
  t.after(() => rmSync(dir, { recursive: true }));
  writeFileSync(join(dir, 'empty.txt'), '\n');
  writeFileSync(join(dir, 'full.txt'), '1\n2\n');

  assert.equal(readText(join(dir, 'missing.txt')), undefined);
  assert.equal(readText(join(dir, 'empty.txt')), undefined);
  assert.equal(readText(join(dir, 'full.txt')), '1\n2');
});
