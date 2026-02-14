import { toBikramSambat } from "../utils/dateConversion.js";

/**
 * Checks if two dates fall in the same BS month and year.
 *
 * @param dateLeft The first date
 * @param dateRight The second date
 * @returns True if both dates are in the same BS month
 */
export function isSameMonth(dateLeft: Date, dateRight: Date): boolean {
  const bsLeft = toBikramSambat(dateLeft);
  const bsRight = toBikramSambat(dateRight);
  return bsLeft.year === bsRight.year && bsLeft.month === bsRight.month;
}
