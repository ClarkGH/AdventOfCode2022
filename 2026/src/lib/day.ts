import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Answer = string | number | bigint | undefined;

export const LAST_DAY = 12;
export const DAYS_DIR = join(import.meta.dirname, '..', 'days');

export const parseDay = (arg: string | undefined): number => {
  const day = Number(arg);

  if (!arg || !/^\d+$/.test(arg) || day < 1 || day > LAST_DAY) {
    throw new Error(`Expected a day from 1 to ${LAST_DAY}, got "${arg ?? ''}".`);
  }

  return day;
};

export const dayDir = (day: number, root = DAYS_DIR): string =>
  join(root, `day${String(day).padStart(2, '0')}`);

// Only trailing newlines go: leading spaces can be part of a puzzle's input.
export const cleanText = (text: string): string =>
  text.replace(/\r\n/g, '\n').replace(/\n+$/, '');

export const readText = (path: string): string | undefined => {
  if (!existsSync(path)) return undefined;

  return cleanText(readFileSync(path, 'utf8')) || undefined;
};
