import { DEVANAGARI_NUMERALS } from "./constants.js";

/** Converts Latin digits in a string to Devanagari numerals. */
export function toDevanagariNumerals(input: string): string {
  return input.replace(/\d/g, (digit) => DEVANAGARI_NUMERALS[Number(digit)]);
}
