import { toBikramSambat } from "../utils/dateConversion.js";

/**
 * Checks if two dates fall in the same BS year.
 *
 * @param dateLeft The first date
 * @param dateRight The second date
 * @returns True if both dates are in the same BS year
 */
export function isSameYear(dateLeft: Date, dateRight: Date): boolean {
  return toBikramSambat(dateLeft).year === toBikramSambat(dateRight).year;
}
