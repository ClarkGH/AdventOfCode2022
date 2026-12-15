import { cpSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { dayDir, parseDay } from './lib/day.ts';

try {
  const day = parseDay(process.argv[2]);
  const dir = dayDir(day);

  if (existsSync(dir)) throw new Error(`${dir} already exists.`);

  cpSync(join(import.meta.dirname, '..', 'template'), dir, { recursive: true });
  writeFileSync(join(dir, 'input.txt'), '');
  writeFileSync(join(dir, 'example.txt'), '');
  console.log(`Created ${dir}\nPuzzle: https://adventofcode.com/2026/day/${day}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
