import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { type Answer, dayDir, parseDay, readText } from './lib/day.ts';

type Solution = Record<'part1' | 'part2', (input: string) => Answer>;

try {
  const day = parseDay(process.argv[2]);
  const solutionPath = join(dayDir(day), 'solution.ts');
  const inputPath = join(dayDir(day), 'input.txt');

  if (!existsSync(solutionPath)) throw new Error(`Day ${day} isn't set up. Run: pnpm new ${day}`);

  const input = readText(inputPath);
  if (input === undefined) throw new Error(`Paste your puzzle input into ${inputPath}`);

  const solution: Solution = await import(pathToFileURL(solutionPath).href);

  for (const part of ['part1', 'part2'] as const) {
    const start = performance.now();
    const answer = solution[part](input);
    const ms = (performance.now() - start).toFixed(1);
    console.log(`Day ${day} ${part}: ${answer ?? 'not solved yet'} (${ms} ms)`);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
