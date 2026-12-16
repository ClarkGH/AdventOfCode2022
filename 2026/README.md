# Advent of Code 2026

My solutions to [Advent of Code](https://adventofcode.com/2026), a set of small programming puzzles released every December. Each puzzle has two parts, and each day gets its own folder here.

## Running it

Needs Node 24 or newer and pnpm. Node runs the TypeScript files directly, so there is no build step.

| Command | What it does |
| --- | --- |
| `pnpm install` | Installs the type checker |
| `pnpm new 1` | Creates the folder for day 1 |
| `pnpm day 1` | Runs day 1 on the real input |
| `pnpm test` | Runs the tests, including each day's example |
| `pnpm check` | Checks types |

## A day's folder

| File | What goes in it |
| --- | --- |
| `solution.ts` | `part1` and `part2` |
| `solution.test.ts` | The expected answers for the example |
| `input.txt` | Your puzzle input |
| `example.txt` | The example from the puzzle page |

The `.txt` files stay out of git because Advent of Code asks people not to share inputs or puzzle text. After cloning, add your own.

## Where the input comes from

You don't import or read the text file yourself. `pnpm day 1` reads `input.txt` and passes it to `part1` and `part2` as one long string. `pnpm test` does the same with `example.txt`.

```ts
export const part1 = (input: string): Answer => {
  const lines = input.split('\n'); // one string per line
  // solve it here, then return the answer
};
```

For one number per line, add `.map(Number)` after the split. Line breaks at the end of the file are already removed.
