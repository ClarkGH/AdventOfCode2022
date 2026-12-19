import type { Answer } from '../../lib/day.ts';

export const part1 = (input: string): Answer => {
  const rows: Array<string> = input.split('\n');
  const rowLength: Number = rows.length;
  const columLength: Number | undefined = rows[0]?.length;

  // There must be an equivalent amount of rows and columns or the grid is not a square
  // Not really needed, but I did it
  // My friend hates it when people write a bunch of single line comments and would reject them at interviews because of it, LMAO!
  // Look, another one!
  // Womp
  // womp
  if (rowLength !== columLength ) return;

  let total = 0;
  /**
   * Brute Force solution:
   * 
   * 1. Iterate through each row, each column, save row/column indices WITH #'s in a map.
   *   a. O(n^2), I could say O(n*m), but since we're always a square, I square. Understand?
   * 2. From here we can iterate through each in the map that only has #'s (worst case O(n^3)) if every square has a #.
   *   a. (look right, are there more #'s? Might be a match!, look down equal amounts below left and right, if there are #'s).
   *   b. I can store all square coordinates in sets to prevent duplicates. I'm lazy and don't want to build out a duplicate check.
   * 3. return the length of the set, that's the answer.
   * 
   * Corrected Brute force Solution
   * 
   * 1. This is O(n^2) best case with no #'s, O(n^3) worst case with all #'s.
   * 2. Iterate all cells.
   *  a. For each cell that's a #, treat it as a top-left corner.
   * 3. Try each size that still fits in the grid.
   *  a. Iterate all the way to the right and look for another #.
   *  b. For each #, check underneath the equal amount of distance. If there's a #, check below the same amount under both TOP corners.
   * 4. If the other three corners are #s, add 1.
   * 5. Return total.
   */

  rows.forEach((row: string, i: number) => {
    row.split('').forEach((column, j) => {
      if (column === '#') {
        // k is the space away from the cell, both right and down and the combination thereof
        for (let k = 1; i + k < rows.length && j + k < rows.length; k++) {
          // Check against remaining space
          if (rows[i]?.[j + k] === '#' && rows[i + k]?.[j] === '#' && rows[i + k]?.[j + k] === '#' ) {
            total++;
          }
        }
      }
    })
  });

  return total;
};

/**
 * Prime Solution: Don't try every size and check for trees, only pair trees already found in the row
 * 
 * This is still o(n^3), but we look up to 10 times less checks.
 * I did not come up with solution, nor any solution commented out. These notes are for me to review and improve.
 * 
 * 1. Move across row and keep a list of found trees
 * 2. Each tree found is a top-right corner, each earlier tree in that row is a possible top-left
 * 3. The gap between them is the square's size.
 * 4. Look the size-space below both trees, if both under-cells are trees, we count.
 */

// export const part1 = (input: string): Answer => {
//   const rows = input.split('\n');
//   let total = 0;

//   rows.forEach((row, i) => {
//     const trees: number[] = [];

//     row.split('').forEach((cell, j) => {
//       if (cell !== '#') return;

//       for (const left of trees) {
//         const size = j - left;

//         if (rows[i + size]?.[left] === '#' && rows[i + size]?.[j] === '#') {
//           total++;
//         }
//       }

//       trees.push(j);
//     });
//   });

//   return total;
// };

/**
 * Figuring out how rotation works:
 * 
 * 1. There are 4 directions the top right position of any square can shift to dependent on there being space to shit/rotate
 * 2. If the top left shifts right, the top right will shift down the same amount.
 *  a. The bottom left shifts up, the bottom right shifts left, same amount.
 * 3. If the top left shifts left, the top right will shift up, same amount.
 *  a. The bottom left shifts down, the bottom left shifts right, same same.
 * 4. If the top left shifts down, the top right will shift left, same same.
 *  a. the bottom left shifts right, bottom right shifts down
 * 5. If the top left shifts up, the top right shifts right same.
 *  a. The bottom left shifts left, the bottom right shifts down
 * 
 * Ex. 1
 * 
 * Rotate this into a square
 * 
 * col:      0 1 2 3 4
 * row 0:    . # . . .
 * row 1:    . . . . #
 * row 2:    . . . . .
 * row 3:    # . . . .
 * row 4:    . . . # .
 * 
 * 1. Grab 2 trees. Say we have a as (0,1) and B as (1,4)
 * 2. Find the size of the step it takes to make a square
 * 3. Find the difference (B - A). (1,4) - (0,1) = (1,3), that's our step
 * 4. The step holds the length and tilt (1,3)
 * 5. Shift the step to 90 degrees right. (1,3) becomes (3,-1)
 * 6. Shift by the turned step to get the rotated C, tree position (similar to how we checked for squares)
 *  a. C row = B row + 3 = 1 + 3 = 4
 *  b. C col = B col + −1 = 4 + −1 = 3
 *  c. C = (4, 3)
 * 7. Shift by the turned step for D
 *  a. D row = A row + 3 = 0 + 3 = 3
 *  b. A col + −1 = 1 + −1 = 0
 *  c. D = (3, 0)
 * 8. From here we can check for square
 */

export const part2 = (input: string): Answer => {
  const rows: Array<string> = input.split('\n');
  const rowLength = rows.length;
  const columLength = rows[0]?.length;

  if (rowLength !== columLength ) return;

  const treeLocations: Array<[number, number]> = [];
  const treeLocationLookup: Set<string> = new Set;

  let total = 0;

  rows.forEach((row, i) => {
    row.split('').forEach((column, j) => {
      if (i >= row.length) return;

      if (column === '#') {
          treeLocations.push([i, j]);
          treeLocationLookup.add(`${i},${j}`);
      }
    });

  });

  treeLocations.forEach((tree, i) => {
    treeLocations.forEach((otherTree, j) => {
      if (j <= i) return;
 
      const step: [number, number] = [otherTree[0] - tree[0], otherTree[1] - tree[1]];
      const rotatedStep: [number, number] = [step[1], -step[0]]
      const anotherTree   = `${tree[0] + rotatedStep[0]},${tree[1] + rotatedStep[1]}`;
      const yetAnothaTree = `${otherTree[0] + rotatedStep[0]},${otherTree[1] + rotatedStep[1]}`

      if (treeLocationLookup.has(anotherTree) && treeLocationLookup.has(yetAnothaTree)) {
        total++;
      }

    });
  });

  return total / 2;
};

// Faster Solution. NOT MINE!

// export const part2 = (input: string): Answer => {
//   const grid = input.split('\n');
//   const trees: Array<[number, number]> = [];

//   grid.forEach((row, r) => {
//     for (let c = 0; c < row.length; c++) {
//       if (row[c] === '#') trees.push([r, c]);
//     }
//   });

//   const isTree = (r: number, c: number): boolean => grid[r]?.[c] === '#';

//   let found = 0;
//   for (let i = 0; i < trees.length; i++) {
//     const [r1, c1] = trees[i]!;
//     for (let j = i + 1; j < trees.length; j++) {
//       const [r2, c2] = trees[j]!;
//       const dr = r2 - r1;
//       const dc = c2 - c1;
//       if (isTree(r1 - dc, c1 + dr) && isTree(r2 - dc, c2 + dr)) found++;
//     }
//   }

//   // each square is found twice: by two parallel sides that point the same way
//   return found / 2;
// };
