import type { Answer } from '../../lib/day.ts';

// rgbrgbrgbr	3 colors	3 answers
// ?rv	2 color	2 answer
// ??b?????	1 color	1 answer
// ??bg?v??	3	color 4 answer
// o??v???y	3	color 5 answer
// ??? 0 color, 1 answer

// Pattern seen: the answer is never less than the amount of colors, but it is sometimes more
// Question: Is this always the case? How can we logically prove it without trial and error?
// Hamswer: The Pigeonhole Principle is the logical proof.
// Proof: If you have more pigeons than holes, you can only fill the amount of holes.
// Example: If a barcode shows 3 colors and you only have two instructions to fill, what happens to the third color?

// for each barcode:
//   if there are NO colors, and only ?'s, we return 1 for the barcode's answer
//   create a lookup set from the string, the size (-1 if there are '?'s) will be the starting index
//   create a list of characters to check against
//   line the chunks up vertically to the barcode cells so they form columns
//   SKIP any comparison when either character value is ?. 
//   look at the letters in a single column, if a column mismatches, same barcode with a length 1 bigger
//   the first one that works is the barcode's answer
// add up all the answers
// return the sum

export const part1 = (input: string): Answer => {
  return undefined;
};

export const part2 = (input: string): Answer => {
  return undefined;
};
